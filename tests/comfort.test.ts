import assert from 'node:assert/strict'
import {test} from 'node:test'
import {BallCamera} from '../client/src/game/camera'
import {cameraModes,type CameraMode} from '../client/src/game/cameraModes'
import {RoomManager} from '../server/src/roomManager'
import {formats} from '../shared/formats'
import {goalPauseTicks,hz,makeMatch,shortGoalTicks,step} from '../shared/physics'
import {decode,version,type ServerMessage} from '../shared/protocol'
import {formatIds,type Match} from '../shared/types'
import {botInputs} from '../server/src/botAI'

function shoot(mode:CameraMode,format:Match['format'],aspect:number) {
  const camera=new BallCamera(),m=makeMatch(format)
  camera.resize(aspect*900,900)
  camera.setMode(mode)
  let travel=0,still=0,outside=0,frames=0,last=camera.lens.position.clone()
  for (let i=0;i<40*hz;i++) {
    step(m,botInputs(m,new Map()))
    camera.update(m,formats[format].count-1,1/hz,0)
    camera.lens.updateMatrixWorld()
    const moved=camera.lens.position.distanceTo(last)
    last=camera.lens.position.clone()
    if (m.pause || i<2) continue
    frames++
    travel+=moved
    if (moved*hz<.25) still++
    const at=camera.focus.clone().set(m.ball.x,m.ball.y,m.ball.z).project(camera.lens)
    if (Math.abs(at.x)>1 || Math.abs(at.y)>1) outside++
  }
  return {travel,still:still/frames,outside:outside/frames}
}

test('the default camera moves far less than the chasing one and keeps the ball in view',()=>{
  assert.equal(new BallCamera().mode,'steady')
  for (const format of formatIds) {
    const calm=shoot('steady',format,16/9),chase=shoot('auto',format,16/9)
    assert.ok(calm.travel<chase.travel*.6,`${format}: ${calm.travel} against ${chase.travel}`)
    assert.ok(calm.outside<.01,`${format}: ball outside ${calm.outside}`)
  }
  for (const mode of cameraModes) assert.ok(shoot(mode,'3v3',.46).outside<.03,`${mode} upright`)
  assert.ok(shoot('wide','3v3',16/9).still>.95,'the whole small pitch fits, so the wide view stands still')
})

class Socket {
  readyState=1
  bufferedAmount=0
  inbox:ServerMessage[]=[]
  send(data:string) { this.inbox.push(JSON.parse(data)) }
  close() {}
  get state() { return this.inbox.filter(m=>m.type==='state').at(-1) as Extract<ServerMessage,{type:'state'}>|undefined }
}
const wait=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms))
async function until(done:()=>boolean,ms=4000) {
  const end=performance.now()+ms
  while (!done()) {
    if (performance.now()>end) assert.fail('timed out')
    await wait(10)
  }
}

test('an online replay is skipped only when every connected player votes, on the same tick for all',async()=>{
  const rooms=new RoomManager(2),a=new Socket(),b=new Socket()
  const as=(s:Socket)=>s as unknown as Parameters<RoomManager['create']>[0]
  try {
    rooms.create(as(a),'3v3')
    const welcome=a.inbox[0]
    assert.ok(welcome.type==='welcome')
    rooms.join(as(b),welcome.code)
    const match=[...rooms['rooms'].values()][0].match
    const goal=async()=>{
      await until(()=>match.pause===0)
      Object.assign(match.ball,{owner:null,x:formats['3v3'].length/2-.1,z:0,y:.33,vx:25,vz:0,lock:9})
      await until(()=>match.pause>0 && match.event?.kind==='goal')
    }
    rooms.voteSkip(as(a))
    assert.equal([...rooms['rooms'].values()][0].skips.size,0,'no vote outside a goal break')
    await goal()
    rooms.voteSkip(as(a))
    rooms.voteSkip(as(a))
    await until(()=>a.state?.skip?.[0]===1)
    assert.deepEqual(a.state!.skip,[1,2])
    assert.deepEqual(b.state!.skip,[1,2])
    await wait(150)
    assert.ok(match.pause>shortGoalTicks,'one vote of two keeps the replay')
    rooms.voteSkip(as(b))
    await until(()=>match.pause<=shortGoalTicks,300)
    await until(()=>match.pause===0,2000)
    await wait(80)
    assert.equal(a.state!.match.tick,b.state!.match.tick)
    assert.equal(a.state!.skip,undefined,'votes do not carry over')

    // Two players on auto-skip vote at once and still get the short celebration.
    await goal()
    const scored=match.event!.id
    rooms.voteSkip(as(a))
    rooms.voteSkip(as(b))
    await until(()=>match.pause===0,2500)
    assert.ok(Math.abs(match.tick-scored-shortGoalTicks)<=6,`break lasted ${match.tick-scored} ticks`)

    await goal()
    rooms.voteSkip(as(a))
    await until(()=>a.state?.skip?.[0]===1)
    rooms.disconnect(as(b))
    await until(()=>match.pause<=shortGoalTicks,300)
  } finally { rooms.dispose() }
})

test('the skip message is versioned and a skipped goal still shows a short celebration',()=>{
  assert.equal(decode(JSON.stringify({v:version,type:'skip'}))?.type,'skip')
  assert.equal(decode(JSON.stringify({v:version-1,type:'skip'})),null)
  assert.ok(shortGoalTicks>=hz && shortGoalTicks<goalPauseTicks/2)
})
