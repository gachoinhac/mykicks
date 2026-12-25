import assert from 'node:assert/strict'
import {test} from 'node:test'
import {ClientNet} from '../client/src/net/clientNet'
import {formats} from '../shared/formats'
import {contactTick,dashSeconds,freshAgain,recoverSeconds,goalPauseTicks,hz,makeMatch,matchSeconds,restartSeconds,step} from '../shared/physics'
import {decode,version} from '../shared/protocol'
import {buttons,formatIds,idle,type InputState,type Match} from '../shared/types'
import {GoalReplay} from '../client/src/game/goalReplay'
import {claimDaily,level,xpInLevel,loadProfile} from '../client/src/game/progression'
import {matchDurationMinutes,virtualMatchTicks} from '../shared/physics'

function input(m:Match,buttons:number,x=0,z=0,id=formats[m.format].count-1) {
  const state:InputState={buttons,x,z,seq:m.tick+1}
  step(m,new Map([[id,state]]))
}

test('all formats field complete teams with keepers, and stay within bounds',()=>{
  for (const format of formatIds) {
    const m=makeMatch(format), f=formats[format]
    assert.equal(m.players.length,f.count*2)
    assert.equal(m.players.filter(p=>p.keeper).length,2)
    for (let n=0;n<650;n++) input(m,buttons.dash,1,1)
    assert.ok(m.players.every(p=>Math.abs(p.x)<f.length/2 && Math.abs(p.z)<f.width/2))
  }
})

test('dashing burns energy, stops when empty and works again after a rest',()=>{
  const m=makeMatch('11v11'),p=m.players[10]
  m.ball={...m.ball,owner:null,x:0,z:20}
  // Runs in circles, so the touchline never slows the player.
  const run=(held:number,n=m.tick)=>input(m,held,Math.cos(n/20),Math.sin(n/20),p.id)
  for (let n=0;n<30;n++) run(0)
  assert.equal(p.dashing,false)
  assert.equal(p.stamina,1)
  const jog=Math.hypot(p.vx,p.vz)
  let ticks=0
  while (!p.tired && ticks<1000) { run(buttons.dash);ticks++ }
  assert.ok(Math.abs(ticks-dashSeconds*hz)<=2,`lasted ${ticks} ticks`)
  assert.ok(Math.hypot(p.vx,p.vz)>jog*1.2)
  for (let n=0;n<30;n++) run(buttons.dash)
  assert.equal(p.dashing,false,'holding the button does nothing while tired')
  assert.ok(Math.hypot(p.vx,p.vz)<jog*1.1)
  ticks=30
  while (p.tired && ticks<1000) { run(0);ticks++ }
  assert.ok(Math.abs(ticks-freshAgain*recoverSeconds*hz)<=2,`rested ${ticks} ticks`)
  run(buttons.dash)
  assert.equal(p.dashing,true)
  for (let n=0;n<recoverSeconds*hz;n++) run(0)
  assert.equal(p.stamina,1)
  input(m,buttons.dash,0,0,p.id)
  assert.equal(p.dashing,false,'standing still is not a dash')
})

test('a tired player cannot take the ball by dashing',()=>{
  for (const tired of [false,true]) {
    const m=makeMatch('3v3'),owner=m.players[2],rival=m.players[5]
    Object.assign(rival,{x:owner.x+.9,z:owner.z,stamina:tired?.1:1,tired})
    m.ball.lock=0
    input(m,buttons.dash,0,0,rival.id)
    assert.equal(m.ball.owner,tired?owner.id:rival.id)
  }
})

test('PASS, THRU and CHIP have distinct trajectories',()=>{
  const pass=makeMatch('3v3'), thru=makeMatch('3v3'), chip=makeMatch('3v3')
  input(pass,buttons.pass)
  input(thru,buttons.thru)
  input(chip,buttons.chip)
  assert.equal(pass.event?.kind,'pass')
  assert.equal(thru.event?.kind,'thru')
  assert.equal(chip.event?.kind,'chip')
  assert.ok(chip.ball.vy>thru.ball.vy)
  assert.notEqual(pass.ball.vx,thru.ball.vx)
})

test('self chip leads to an airborne shot at the authored contact tick',()=>{
  const m=makeMatch('3v3')
  input(m,buttons.chip|buttons.dash)
  assert.equal(m.event?.kind,'chip')
  for (let n=0;n<11;n++) input(m,0)
  input(m,buttons.shot)
  assert.equal(m.players[2].move,'bicycle')
  for (let n=1;n<contactTick;n++) input(m,0)
  assert.equal(m.event?.kind,'chip')
  input(m,0)
  assert.equal(m.event?.kind,'bicycle')
})

test('goals trigger celebration and restart with the conceding team',()=>{
  const m=makeMatch('5v5')
  m.ball={...m.ball,owner:null,x:formats[m.format].length/2-.1,vx:25}
  step(m,new Map())
  assert.deepEqual(m.score,[1,0])
  assert.equal(m.event?.kind,'goal')
  assert.ok(m.players.filter(p=>p.team===0).every(p=>p.move==='celebrate'))
  const remaining=m.remainingTicks
  while (m.pause>0) step(m,new Map())
  assert.equal(m.ball.owner,9)
  assert.equal(m.remainingTicks,remaining)
})

test('full time preserves the final score and rolls into a new round with monotonic ticks and inputs',()=>{
  const m=makeMatch('3v3')
  assert.equal(m.remainingTicks,matchSeconds*hz)
  for (let n=1;n<matchSeconds*hz;n++) step(m,new Map())
  assert.equal(m.remainingTicks,1)
  m.ball={...m.ball,owner:null,x:formats[m.format].length/2-.1,vx:25}
  input(m,0)
  assert.equal(m.remainingTicks,0)
  assert.equal(m.restartTicks,restartSeconds*hz)
  assert.deepEqual(m.score,[1,0])
  const finalEvent=m.event!.id
  const finalPosition=m.players[2].x
  const celebrationTicks=m.pause
  assert.ok(celebrationTicks>0)
  for (let n=0;n<celebrationTicks;n++) input(m,buttons.shot,1)
  assert.equal(m.restartTicks,restartSeconds*hz)
  for (let n=1;n<restartSeconds*hz;n++) input(m,buttons.shot,1)
  assert.equal(m.players[2].x,finalPosition)
  assert.deepEqual(m.score,[1,0])
  input(m,buttons.shot,1)
  assert.equal(m.round,2)
  assert.equal(m.remainingTicks,matchSeconds*hz)
  assert.equal(m.tick,(matchSeconds+restartSeconds)*hz+celebrationTicks)
  assert.equal(m.players[2].ack,m.tick)
  assert.equal(m.players[2].held,buttons.shot)
  assert.equal(m.ball.owner,5)
  assert.deepEqual(m.score,[0,0])
  assert.equal(m.event,null)
  input(m,buttons.pass,0,0,5)
  assert.ok(m.event!.id>finalEvent)
})

test('online full time freezes prediction and the next round starts from its own kickoff snapshot',()=>{
  const net=new ClientNet('ws://localhost')
  const sent:string[]=[]
  const socket:Pick<WebSocket,'readyState'|'bufferedAmount'|'send'>={
    readyState:WebSocket.OPEN,
    bufferedAmount:0,
    send:message=>{sent.push(String(message))},
  }
  net['socket']=socket as WebSocket
  net.status='connected'
  net.player=2
  const active=makeMatch('3v3')
  net['accept'](active)
  net.update({...idle,x:1})
  assert.ok(net.draw()!.players[2].x>active.players[2].x)

  const final=structuredClone(active)
  final.remainingTicks=0
  final.restartTicks=1
  final.players[2].x=10
  net['accept'](final)
  net.update({...idle,x:1})
  assert.equal(sent.length,2)
  assert.equal(net['predicted']!.x,10)
  assert.equal(net.draw()!.players[2].x,10)

  const next=structuredClone(final)
  step(next,new Map())
  net['accept'](next)
  assert.equal(net.draw()!.round,2)
  assert.deepEqual(net.draw()!.players.map(({x,z})=>[x,z]),next.players.map(({x,z})=>[x,z]))
})

test('protocol rejects invalid vector bounds, old versions and nonpositive sequences',()=>{
  const message={v:version,type:'input',input:{...idle,seq:1}}
  assert.ok(decode(JSON.stringify(message)))
  assert.equal(decode(JSON.stringify({...message,v:version-1})),null)
  assert.equal(decode(JSON.stringify({...message,input:{...message.input,x:2}})),null)
  assert.equal(decode(JSON.stringify({...message,input:idle})),null)
})

test('larger formats award touchline and end-line restarts by last touch',()=>{
  for (const format of ['5v5','7v7','11v11'] as const) {
    const f=formats[format]
    const m=makeMatch(format)
    const sendOut=(x:number,z:number,team:0|1)=>{
      Object.assign(m.ball,{x,z,y:1,owner:null,vx:0,vy:0,vz:0})
      m.lastTouch=team
      step(m,new Map())
      const call=m.restart
      while (m.pause>0) step(m,new Map())
      assert.equal(m.restart,undefined)
      return [call?.kind,call?.team]
    }
    assert.deepEqual(sendOut(2,f.width/2+.1,0),['throwIn',1])
    assert.deepEqual(sendOut(f.length/2+.1,f.goal,1),['corner',0])
    assert.deepEqual(sendOut(f.length/2+.1,f.goal,0),['goalKick',1])
  }
})

test('an attacker in an offside position is called when attempting to receive',()=>{
  const m=makeMatch('5v5')
  const passer=m.players[4], receiver=m.players[3]
  receiver.x=23
  input(m,buttons.pass,1,0,passer.id)
  assert.ok(m.offside?.includes(receiver.id))
  assert.equal(m.restart,undefined)
  Object.assign(m.ball,{x:receiver.x,z:receiver.z,y:.33,owner:null,lock:0,vx:0,vy:0,vz:0})
  step(m,new Map())
  const restart=(m as Match).restart
  assert.equal(restart?.kind,'offside')
  assert.equal(restart?.team,1)
})

test('career progression grants daily reward once and derives player level from XP',()=>{
  const profile=loadProfile()
  profile.xp=275
  profile.dailyProgress=3
  assert.equal(level(profile),2)
  assert.equal(xpInLevel(profile),25)
  assert.equal(claimDaily(profile),true)
  assert.ok(profile.unlocked.includes('gold-trail'))
  assert.equal(profile.xp,375)
  assert.equal(claimDaily(profile),false)
})

test('virtual match clock uses two 15-minute halves, or two 45-minute halves for 11v11',()=>{
  assert.equal(matchDurationMinutes('3v3'),30)
  assert.equal(matchDurationMinutes('11v11'),90)
  assert.equal(virtualMatchTicks('3v3',6),30*60*60/6)
  assert.equal(virtualMatchTicks('11v11',6),90*60*60/6)
  assert.equal(makeMatch('3v3').remainingTicks,30*60*60/6)
  assert.equal(makeMatch('11v11').remainingTicks,90*60*60/6)
})

test('first team to five goals ends the round for local and server-authoritative matches',()=>{
  const m=makeMatch('3v3')
  m.score=[4,2]
  m.ball={...m.ball,owner:null,x:formats[m.format].length/2-.1,vx:25}
  step(m,new Map())
  assert.deepEqual(m.score,[5,2])
  assert.equal(m.finishReason,'firstToFive')
  assert.equal(m.remainingTicks,0)
  assert.equal(m.restartTicks,restartSeconds*hz)
  assert.equal(m.event?.kind,'goal')
})

function recordGoal(replay:GoalReplay,brief=false) {
  const m=makeMatch('3v3')
  for (const p of m.players) p.z=9
  Object.assign(m.ball,{owner:null,x:8,z:0,vx:16,y:.33})
  for (let i=0;i<400 && m.event?.kind!=='goal';i++) {
    step(m,new Map())
    for (const p of m.players) p.z=9
    replay.record(m,brief)
  }
  assert.equal(m.event?.kind,'goal')
  return m
}

test('a goal replay survives the frozen celebration and ends by itself when untouched',()=>{
  const replay=new GoalReplay(),m=recordGoal(replay)
  replay.record(m)
  replay.record(m)
  assert.equal(replay.active,true)
  assert.equal(replay.draw(.1),null,'the live celebration shows first')
  let shown=0
  for (let i=0;i<1500 && replay.active;i++) if (replay.draw(1/60)) shown++
  assert.ok(shown>60)
  assert.equal(replay.active,false)
  assert.equal(replay.library.length,1)
})

test('replay controls pause, step, seek, change speed and reopen saved goals',()=>{
  const replay=new GoalReplay()
  recordGoal(replay)
  assert.equal(replay.open(-1),true)
  replay.draw(.2)
  replay.toggle()
  const held=replay.progress
  replay.draw(1)
  assert.equal(replay.progress,held)
  assert.equal(replay.cameraShot.rate,0)
  replay.step(1)
  assert.ok(replay.progress>held)
  replay.seek(1)
  assert.equal(replay.draw(0)?.event?.kind,'goal')
  assert.ok(replay.cameraShot.after>1)
  replay.restart()
  assert.equal(replay.progress,0)
  replay.cycleSpeed()
  replay.draw(.5)
  assert.equal(replay.cameraShot.rate,1)
  for (let i=0;i<900;i++) replay.draw(1/60)
  assert.equal(replay.active,true,'a replay in use waits at the end')
  replay.reset()
  assert.equal(replay.active,false)
  assert.equal(replay.library.length,1)
})

test('online goal replays fit inside the goal pause',()=>{
  const replay=new GoalReplay()
  recordGoal(replay,true)
  let seconds=0
  while (replay.active && seconds<20) {replay.draw(1/60);seconds+=1/60}
  assert.ok(seconds<=goalPauseTicks/hz,`took ${seconds.toFixed(2)}s`)
})
