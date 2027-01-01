import assert from 'node:assert/strict'
import {test} from 'node:test'
import {Drill} from '../client/src/game/drill'
import {drills,loadProfile,unlockEarned} from '../client/src/game/progression'
import {botInputs,type Level} from '../server/src/botAI'
import {formats} from '../shared/formats'
import {makeMatch,step,stumbleTicks,tackleTicks} from '../shared/physics'
import {buttons,idle,type Format,type InputState,type Match} from '../shared/types'

const press=(held:number,x=0,z=0):InputState=>({buttons:held,x,z,seq:1})
/** Everyone else out of the way, so only the players under test matter. */
function clear(m:Match,...keep:number[]) {
  const f=formats[m.format]
  for (const p of m.players) if (!keep.includes(p.id)) Object.assign(p,{x:-f.length*.45,z:f.width*.46})
}

// ---- Shots and keepers
/** A shot with only the keeper in the way. */
function shoot(level:Level,range:number,z:number,aim:number,kind:'shot'|'bicycle'='shot') {
  const m=makeMatch('5v5'),f=formats['5v5'],p=m.players[4],keeper=f.count
  clear(m,p.id,keeper)
  let saved=false
  const tick=(input:InputState)=>{
    step(m,new Map([[p.id,input],[keeper,botInputs(m,new Map(),level).get(keeper)!]]))
    saved||=m.event?.kind==='save'
  }
  for (let n=0;n<40;n++) {Object.assign(p,{x:f.length/2-range,z,vx:0,vz:0});tick(idle)}
  if (kind==='shot') tick(press(buttons.shot,.3,aim))
  else {
    Object.assign(m.ball,{owner:null,lock:0,x:p.x+.3,z,y:1.8,vx:0,vy:2,vz:0})
    for (let n=0;n<12;n++) tick(press(n?0:buttons.shot,0,aim))
  }
  for (let n=0;n<110 && !m.score[0] && m.ball.owner!==keeper;n++) tick(idle)
  return {goal:m.score[0]===1,saved}
}
const rate=(level:Level,range:number,kind:'shot'|'bicycle'='shot')=>{
  let goals=0,tries=0
  for (const aim of [-1,-.5,0,.5,1]) for (let z=-4;z<=4;z++) {tries++;goals+=Number(shoot(level,range,z,aim,kind).goal)}
  return goals/tries
}

test('a shot can be aimed at either corner, and aiming matters',()=>{
  for (const aim of [-1,1]) {
    const m=makeMatch('3v3')
    step(m,new Map([[2,press(buttons.shot,.3,aim)]]))
    assert.equal(Math.sign(m.ball.vz),aim)
  }
  const corner=[-1,1].some(aim=>shoot('street',8,0,aim).goal)
  assert.ok(corner,'a shot into the corner from 8 m goes in')
  assert.ok(!shoot('street',8,0,0).goal,'a shot at the keeper does not')
})

test('shots from close score often enough to be worth it, far ones rarely, and a better keeper lets in fewer',()=>{
  const near=rate('street',8),far=rate('street',17)
  assert.ok(near>.15 && near<.6,`near ${near}`)
  assert.ok(far<near*.6,`far ${far}, near ${near}`)
  assert.ok(rate('rookie',10)>rate('champions',10))
})

test('a bicycle kick is no longer a sure goal',()=>{
  assert.ok(rate('street',5,'bicycle')<.6)
})

test('a keeper holds a ball at the body and pushes away one at the fingertips',()=>{
  for (const [offset,held] of [[.3,true],[1.45,false]] as const) {
    const m=makeMatch('3v3'),keeper=m.players[3]
    clear(m,3)
    Object.assign(keeper,{x:17,z:0})
    Object.assign(m.ball,{owner:null,lock:0,x:15.9,z:offset,y:.5,vx:25,vy:0,vz:0})
    for (let n=0;n<4 && m.event?.kind!=='save';n++) step(m,new Map())
    assert.equal(m.event?.kind,'save')
    assert.equal(m.ball.owner===keeper.id,held)
    if (!held) assert.ok(m.ball.vx<0 && m.ball.vz>0,'pushed out and wide')
    assert.equal(m.score[0],0)
  }
})

// ---- Tackles
function duel(x:number,z=0,facing=Math.PI) {
  const m=makeMatch('3v3'),owner=m.players[2],rival=m.players[5]
  clear(m,2,5)
  step(m,new Map())
  Object.assign(owner,{x:0,z:0,vx:0,vz:0,facing:0})
  Object.assign(rival,{x,z,vx:0,vz:0,facing})
  step(m,new Map())
  m.ball.lock=0
  return {m,rival}
}
test('a tackle needs a fresh press: holding the button does nothing',()=>{
  const {m,rival}=duel(1.5)
  rival.held=buttons.dash
  for (let n=0;n<20;n++) step(m,new Map([[5,press(buttons.dash)]]))
  assert.equal(m.ball.owner,2)
  step(m,new Map([[5,idle]]))
  step(m,new Map([[5,press(buttons.dash)]]))
  assert.equal(m.ball.owner,5)
})
test('a tackle from behind or facing away misses, and a miss costs speed and energy',()=>{
  for (const [x,facing] of [[-.6,0],[1.5,0]] as const) {
    const {m,rival}=duel(x,0,facing)
    for (let n=0;n<=tackleTicks;n++) step(m,new Map([[5,press(buttons.dash)]]))
    assert.equal(m.ball.owner,2,`from ${x}`)
    assert.ok(rival.stumble>0 && rival.stumble<=stumbleTicks)
    assert.ok(rival.stamina<.9)
  }
})
test('a sprint started far from the ball is not a tackle',()=>{
  const {m,rival}=duel(6)
  for (let n=0;n<30;n++) step(m,new Map([[5,press(buttons.dash,0,1)]]))
  assert.equal(rival.stumble,0)
})
test('a ball just won cannot be taken straight back',()=>{
  const {m}=duel(1.5)
  step(m,new Map([[5,press(buttons.dash)]]))
  assert.equal(m.ball.owner,5)
  for (let n=0;n<20;n++) step(m,new Map([[2,press(n%2?buttons.dash:0)]]))
  assert.equal(m.ball.owner,5)
})

// ---- Difficulty
function margin(format:Format,level:Level,matches=6) {
  let goals=0
  for (let n=0;n<matches;n++) {
    const m=makeMatch(format)
    for (const p of m.players) if (!p.keeper) p.z+=Math.sin(n*7+p.id)*1.5
    while (m.remainingTicks>0) step(m,botInputs(m,new Map(),['mate',level]))
    goals+=m.score[0]-m.score[1]
  }
  return goals/matches
}
for (const format of ['3v3','5v5'] as const) test(`${format}: each level is harder than the one before`,()=>{
  const [easy,medium,hard]=(['rookie','street','champions'] as const).map(level=>margin(format,level))
  assert.ok(easy>medium && medium>hard,`goal difference ${easy}, ${medium}, ${hard}`)
  assert.ok(easy>2,'the easiest rivals lose clearly')
})
test('bots on big pitches attack instead of passing in circles',()=>{
  let goals=0
  for (let n=0;n<3;n++) {
    const m=makeMatch('7v7')
    for (const p of m.players) if (!p.keeper) p.z+=Math.sin(n*7+p.id)
    while (m.remainingTicks>0) step(m,botInputs(m,new Map()))
    goals+=m.score[0]+m.score[1]
  }
  assert.ok(goals>=6,`${goals} goals in 3 matches`)
})

// ---- Drills and rewards
test('the bicycle kick drill can be completed against the rivals it is played with',()=>{
  const m=makeMatch('3v3'),drill=new Drill(8),me=2
  let done=false
  for (let n=0;n<240 && !done;n++) {
    const held=n===30?buttons.dash|buttons.chip:n===42?buttons.shot:0
    step(m,botInputs(m,new Map([[me,press(held)]]),['mate','rookie']))
    done=drill.observe(m,me)
  }
  assert.ok(done)
})
test('every drill can be completed, and only by the player',()=>{
  const moves=[[],[],['pass'],['thru'],['chip'],['shot'],['shot'],['pass','thru','shot'],['bicycle']] as const
  assert.equal(moves.length,drills.length)
  moves.forEach((kinds,index)=>{
    for (const actor of [1,2]) {
      const m=makeMatch('3v3'),drill=new Drill(index),p=m.players[2]
      Object.assign(p,{dashing:true,vx:9})
      m.ball.owner=actor
      let done=false
      for (const kind of kinds.length?kinds:['pass'] as const) {
        m.event={id:++m.tick,kind,team:0,actor}
        done=drill.observe(m,2)
      }
      assert.equal(done,actor===2,`drill ${index} by player ${actor}`)
    }
  })
  const m=makeMatch('3v3'),drill=new Drill(5)
  m.event={id:++m.tick,kind:'shot',team:0,actor:2}
  assert.equal(drill.observe(m,2),false,'the sprint drill needs the sprint')
})
test('outfits open at 250 XP and 10 goals, once',()=>{
  const profile=loadProfile()
  Object.assign(profile,{xp:249,goals:9})
  assert.deepEqual(unlockEarned(profile),[])
  profile.xp=250
  assert.deepEqual(unlockEarned(profile),['neon-boots'])
  profile.goals=10
  assert.deepEqual(unlockEarned(profile),['champion-kit'])
  assert.deepEqual(unlockEarned(profile),[])
  assert.equal(profile.unlocked.filter(id=>id==='neon-boots').length,1)
})
