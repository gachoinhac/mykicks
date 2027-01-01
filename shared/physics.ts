import {buttons,idle, type Match,type PlayerSnapshot,type InputState,type Team,type RestartKind} from './types'
import {formats,formation,type Pitch} from './formats'
export const hz=60
export const matchSeconds=5*60
export const restartSeconds=6
export const goalPauseTicks=270
/** Celebration that stays even when everyone skips the replay. */
export const shortGoalTicks=75
export const watchingGoal=(m:Match)=>m.pause>0 && !m.restart && m.event?.kind==='goal'
/** Cuts a goal break short, keeping the short celebration. Safe to call on every tick. */
export function skipGoalBreak(m:Match) {
  if (watchingGoal(m)) m.pause=Math.min(m.pause,Math.max(1,shortGoalTicks-(m.tick-m.event!.id)))
}
const dt=1/hz
const bicycleDamping=.86
export const clamp=(x:number,min:number,max:number)=>Math.min(max,Math.max(min,x))
const distance=(a:{x:number;z:number},b:{x:number;z:number})=>Math.hypot(a.x-b.x,a.z-b.z)
const direction=(team:Team)=>team===0?1:-1
const opponent=(team:Team):Team=>team===0?1:0
const ballAt=(x=0,z=0)=>({x,y:.33,z,vx:0,vy:0,vz:0,owner:null,lock:0,held:0})
export const matchDurationMinutes=(format:Match['format'])=>format==='11v11'?90:30
export const virtualMatchTicks=(format:Match['format'],clockRate=6)=>matchDurationMinutes(format)*60*hz/clockRate
export function makeMatch(format:Match['format'],venue:Match['venue']='park'):Match {
  const m:Match={
    format,venue,tick:0,round:1,remainingTicks:virtualMatchTicks(format),restartTicks:0,
    score:[0,0],players:[],ball:ballAt(),pause:0,event:null,
  }
  reset(m,0)
  return m
}
function reset(m:Match,team:Team) {
  const f=formats[m.format]
  m.players=Array.from({length:f.count*2},(_,id)=>{
    const side:Team=id<f.count?0:1
    const slot=id%f.count
    const home=formation(m.format,slot)
    const kickoff=side===team && slot===f.count-1
    return {id,team:side,keeper:slot===0,x:kickoff?-.65*direction(side):home.x*direction(side),z:kickoff?0:home.z,vx:0,vz:0,facing:side===0?0:Math.PI,ack:m.players[id]?.ack??0,held:m.players[id]?.held??0,cooldown:0,stamina:1,tired:false,dashing:false,tackle:0,stumble:0,move:'run',animation:0}
  })
  m.ball=ballAt()
  m.ball.owner=team*f.count+f.count-1
  m.lastTouch=team
  m.offside=undefined
  m.restart=undefined
}

function award(m:Match,kind:RestartKind,team:Team,x:number,z:number) {
  m.restart={kind,team,x,z}
  m.ball=ballAt(x,z)
  m.offside=undefined
  m.pause=54
}

function takeRestart(m:Match) {
  const restart=m.restart!
  const {team,kind,x,z}=restart
  const players=m.players.filter(p=>p.team===team && p.keeper===(kind==='goalKick'))
  const taker=players.reduce((best,p)=>distance(p,restart)<distance(best,restart)?p:best)
  const receiver=m.players.filter(p=>p.team===team && p!==taker && !p.keeper)
    .reduce((best,p)=>distance(p,restart)<distance(best,restart)?p:best)
  const dx=receiver.x-x, dz=receiver.z-z
  const range=Math.hypot(dx,dz)
  const n=range||1
  const speed=clamp(range*1.55,5,17)
  Object.assign(taker,{x,z,facing:Math.atan2(dz,dx),vx:0,vz:0,animation:16,move:kind==='throwIn'?'throw':'kick'})
  Object.assign(m.ball,{vx:dx/n*speed,vz:dz/n*speed,vy:kind==='offside'?.8:4,lock:14,y:kind==='throwIn'?1.8:.34})
  m.lastTouch=team
  m.restart=undefined
}

function markOffside(m:Match,p:PlayerSnapshot) {
  const dir=direction(p.team)
  const defenders=m.players.filter(q=>q.team!==p.team).map(q=>q.x*dir).sort((a,b)=>b-a)
  const line=Math.max(0,m.ball.x*dir,defenders[1])
  m.offside=m.players.filter(q=>q.team===p.team && q!==p && q.x*dir>line+.12).map(q=>q.id)
}
/** Seconds a full bar of energy lasts, seconds to refill it, and the level where a tired player can dash again. */
export const dashSeconds=3
export const recoverSeconds=5
export const freshAgain=.3
function spendEnergy(p:PlayerSnapshot,i:InputState) {
  p.dashing=(i.buttons&buttons.dash)!==0 && !p.tired && p.move!=='bicycle' && Math.hypot(i.x,i.z)>.15
  p.stamina=clamp(p.stamina+(p.dashing?-dt/dashSeconds:dt/recoverSeconds),0,1)
  if (p.stamina===0) p.tired=true
  else if (p.stamina>=freshAgain) p.tired=false
}
/**
 * A tackle is a fresh press of DASH near a rival on the ball. It wins the ball only from the front of the tackler
 * and within reach; one that misses leaves the player slow and short of breath, so timing beats holding the button.
 */
export const tackleTicks=14
export const tackleReach=1.15
export const stumbleTicks=20
const tackleRange=2.1
const tackleArc=Math.cos(70*Math.PI/180)
const tackleCost=.15
/** Ticks the ball is safe after it was won in a tackle. */
const wonBallTicks=36
/** A keeper holds what comes close to the body and pushes away what the fingertips reach. */
export const catchReach=1.05
export const parryReach=1.6
/** How far from the middle a shot can be aimed, as a share of the goal's width. */
const widestShot=.43
function reaches(p:PlayerSnapshot,b:{x:number;z:number}) {
  const gap=distance(p,b)
  return gap<tackleReach && (gap<.35 || ((b.x-p.x)*Math.cos(p.facing)+(b.z-p.z)*Math.sin(p.facing))/gap>tackleArc)
}
/** How close to a player the ball will come if it keeps its course. */
const passes=(p:PlayerSnapshot,b:Match['ball'])=>Math.abs((b.x-p.x)*b.vz-(b.z-p.z)*b.vx)/(Math.hypot(b.vx,b.vz)||1)
export function movePlayer(p:PlayerSnapshot,i:InputState,f:Pitch,carrying=false) {
  const n=Math.max(1,Math.hypot(i.x,i.z))
  spendEnergy(p,i)
  const speed=(p.dashing?10.6:7.2)*(carrying?.88:1)*(p.stumble?.45:1)
  p.stumble=Math.max(0,p.stumble-1)
  if (p.move==='bicycle') {
    p.vx*=bicycleDamping
    p.vz*=bicycleDamping
  } else {
    p.vx+=(i.x/n*speed-p.vx)*.24
    p.vz+=(i.z/n*speed-p.vz)*.24
    if (!(p.move==='kick' && p.animation>=10) && Math.hypot(i.x,i.z)>.15) p.facing=Math.atan2(i.z,i.x)
  }
  p.x=clamp(p.x+p.vx*dt,-f.length/2+.35,f.length/2-.35)
  p.z=clamp(p.z+p.vz*dt,-f.width/2+.35,f.width/2-.35)
  p.ack=i.seq
}
export const contactTick=8
export const bicycleTicks=24
// Distance an initial speed of one covers before contact under per-tick air damping.
const bicycleTravel=dt*bicycleDamping*(1-bicycleDamping**contactTick)/(1-bicycleDamping)

function acknowledgeInputs(m:Match,inputs:ReadonlyMap<number,InputState>) {
  for (const p of m.players) {
    const i=inputs.get(p.id)??idle
    p.ack=i.seq
    p.held=i.buttons
    p.dashing=false
    p.tackle=p.stumble=0
  }
}

export function step(m:Match,inputs:ReadonlyMap<number,InputState>) {
  m.tick++
  if (m.remainingTicks===0) {
    acknowledgeInputs(m,inputs)
    if (m.pause>0) {
      m.pause--
      return
    }
    if (--m.restartTicks===0) {
      m.round++
      m.remainingTicks=virtualMatchTicks(m.format)
      m.score=[0,0]
      m.finishReason=undefined
      m.pause=0
      m.event=null
      reset(m,m.round%2===0?1:0)
    }
    return
  }
  if (m.pause>0) {
    acknowledgeInputs(m,inputs)
    if (--m.pause===0) {
      if (m.restart) takeRestart(m)
      else reset(m,m.event?.team===0?1:0)
    }
    return
  }
  m.remainingTicks--
  const f=formats[m.format], b=m.ball
  const rules=f.count>=5
  const emit=(kind:NonNullable<Match['event']>['kind'],team:Team,actor?:number,receiver?:number)=>{
    m.event={id:m.tick,kind,team,actor,receiver,point:actor===undefined?undefined:{x:b.x,y:b.y,z:b.z}}
  }
  b.lock=Math.max(0,b.lock-1)
  b.held=b.owner===null?0:b.held+1
  // Who comes first takes turns, so neither team wins every tie for the ball.
  const turn=m.tick%2?m.players:[...m.players].reverse()
  for (const p of turn) {
    const i=inputs.get(p.id)??idle
    const pressed=i.buttons&~p.held
    p.held=i.buttons
    p.cooldown=Math.max(0,p.cooldown-1)
    if (p.animation>0 && --p.animation===0) p.move='run'
    movePlayer(p,i,f,b.owner===p.id)
    const close=distance(p,b)
    const triesBicycle=p.move==='bicycle' && p.animation===bicycleTicks-contactTick && close<3.6 && b.y>.7 && b.y<4
    if (rules && m.remainingTicks>0 && !b.lock && b.owner===null && m.offside?.includes(p.id) &&
      (triesBicycle || p.move!=='bicycle' && close<.96 && b.y<.8)) {
      award(m,'offside',opponent(p.team),p.x,p.z)
      return
    }
    const previousOwner=b.owner
    const incoming=p.keeper && b.owner===null && b.y<2.35 && Math.abs(p.x)>f.length*.32 && Math.hypot(b.vx,b.vz)>7 && !b.lock
    if (incoming && close<catchReach) {
      b.owner=p.id
      b.lock=22
      emit('save',p.team)
    } else if (incoming && close<parryReach && b.vx*direction(p.team)<0 && passes(p,b)>=catchReach) {
      // Pushed out and to the side it was going, so a rebound is there to be won.
      const side=Math.sign(b.z-p.z)||1
      b.vx*=-.32
      b.vz=b.vz*.3+side*6
      b.vy=1.2
      b.lock=10
      m.lastTouch=p.team
      m.offside=undefined
      emit('save',p.team)
    }
    if (p.move!=='bicycle' && b.owner===null && b.y<.8 && close<.96 && !b.lock) {
      b.owner=p.id
      b.lock=24
    }
    const rival=b.owner!==null && m.players[b.owner].team!==p.team
    if (pressed&buttons.dash && rival && close<tackleRange && !p.tackle && !p.stumble && !p.tired && !p.keeper && p.move==='run') {
      p.tackle=tackleTicks
      p.move='kick'
      p.animation=14
    }
    if (p.tackle) {
      if (rival && !b.lock && reaches(p,b)) {
        b.owner=p.id
        b.lock=wonBallTicks
        p.tackle=0
      } else if (!rival) p.tackle=0
      else if (--p.tackle===0) {
        p.stumble=stumbleTicks
        p.stamina=Math.max(0,p.stamina-tackleCost)
        if (p.stamina===0) p.tired=true
      }
    }
    if (b.owner===p.id && previousOwner!==p.id) {
      m.lastTouch=p.team
      m.offside=undefined
      b.held=0
    }
    if (triesBicycle && b.owner===null && !b.lock) {
      const dx=direction(p.team)*f.length/2-b.x, dz=clamp(b.z*.12+i.z*f.goal*.36,-f.goal*widestShot,f.goal*widestShot)-b.z
      const n=Math.hypot(dx,dz)||1
      b.vx=dx/n*27; b.vz=dz/n*27; b.vy=2.4; b.lock=6
      m.lastTouch=p.team
      if (rules) markOffside(m,p)
      emit('bicycle',p.team,p.id)
    }
    if (!pressed || p.cooldown) continue
    if (pressed&buttons.shot && b.owner===null && close<2.5 && b.y>.95 && b.y<3.7) {
      const aimX=b.x+b.vx*contactTick*dt-p.x, aimZ=b.z+b.vz*contactTick*dt-p.z
      const reach=Math.hypot(aimX,aimZ)
      if (reach>.15) {
        p.facing=Math.atan2(aimZ,aimX)
        const travel=clamp(reach-.72,0,.95)/bicycleTravel
        p.vx=aimX/reach*travel
        p.vz=aimZ/reach*travel
      }
      p.move='bicycle'; p.animation=bicycleTicks; p.cooldown=30
      continue
    }
    if (b.owner!==p.id) continue
    const kind=pressed&buttons.shot?'shot':pressed&buttons.chip?'chip':pressed&buttons.thru?'thru':pressed&buttons.pass?'pass':null
    if (!kind) continue
    const dir=direction(p.team)
    const teammates=m.players.filter(q=>q.team===p.team && q.id!==p.id && !q.keeper)
    const ax=Math.hypot(i.x,i.z)>.25?i.x:dir, az=i.z
    const rank=(q:PlayerSnapshot)=>distance(q,p)-(q.x-p.x)*ax*.8-(q.z-p.z)*az*.8
    teammates.sort((a,c)=>rank(a)-rank(c))
    const target=teammates[0]
    const selfChip=kind==='chip' && (i.buttons&buttons.dash)!==0 && !p.keeper
    const dx=kind==='shot'?dir*f.length/2-p.x:selfChip?Math.cos(p.facing):target.x-p.x+(kind==='thru'?dir*5:0)
    const dz=kind==='shot'?clamp(p.z*.1+az*f.goal*.42,-f.goal*widestShot,f.goal*widestShot)-p.z:selfChip?Math.sin(p.facing):target.z-p.z+target.vz*.22
    const n=Math.hypot(dx,dz)||1
    const speed=kind==='shot'?25:kind==='thru'?clamp(n*1.6,13,23):selfChip?3.2:kind==='chip'?clamp(n/0.95,6,21):clamp(n*2,8,22)
    m.lastTouch=p.team
    if (rules) markOffside(m,p)
    b.x=p.x+dx/n*.9; b.z=p.z+dz/n*.9; b.y=.38
    b.owner=null; b.vx=dx/n*speed; b.vz=dz/n*speed; b.vy=kind==='chip'?7.6:kind==='shot'?1.8:0; b.lock=kind==='shot'?6:7
    p.move='kick'; p.animation=16; p.cooldown=selfChip?10:20
    if (dx!==0 || dz!==0) p.facing=Math.atan2(dz,dx)
    emit(kind,p.team,p.id,kind==='shot'||selfChip?undefined:target.id)
  }
  if (b.owner!==null) {
    const p=m.players[b.owner]
    b.x=p.x+Math.cos(p.facing)*.68; b.z=p.z+Math.sin(p.facing)*.68; b.y=.33
    b.vx=p.vx; b.vz=p.vz; b.vy=0
  } else {
    b.x+=b.vx*dt; b.z+=b.vz*dt; b.y+=b.vy*dt; b.vy-=15*dt
    if (b.y<=.33) {
      b.y=.33; b.vy=b.vy< -1.7?-b.vy*.37:0
      b.vx*=.982; b.vz*=.982
    }
  }
  if (Math.abs(b.z)>f.width/2) {
    if (rules && m.remainingTicks>0) {
      award(m,'throwIn',opponent(m.lastTouch??0),clamp(b.x,-f.length/2+.4,f.length/2-.4),Math.sign(b.z)*(f.width/2-.36))
      return
    }
    b.z=clamp(b.z,-f.width/2,f.width/2); b.vz*=-.76; b.owner=null
  }
  if (Math.abs(b.x)>f.length/2) {
    if (Math.abs(b.z)<f.goal/2-.2 && b.y<2.65) {
      const team:Team=b.x>0?0:1
      m.score[team]++; m.pause=goalPauseTicks
      for (const p of m.players) if (p.team===team) p.move='celebrate'
      emit('goal',team)
      if (m.score[team]>=5) m.remainingTicks=0,m.finishReason='firstToFive'
    } else if (rules && m.remainingTicks>0) {
      const attack:Team=b.x>0?0:1
      const corner=m.lastTouch===opponent(attack)
      award(m,corner?'corner':'goalKick',corner?attack:opponent(attack),
        Math.sign(b.x)*(f.length/2-(corner?.36:4.4)),corner?Math.sign(b.z||1)*(f.width/2-.36):0)
      return
    } else {
      b.x=clamp(b.x,-f.length/2,f.length/2); b.vx*=-.76; b.owner=null
    }
  }
  if (m.remainingTicks===0) {
    m.finishReason??='time'
    m.restartTicks=restartSeconds*hz
    b.vx=b.vy=b.vz=0
    for (const p of m.players) {
      p.vx=p.vz=0
      p.move='run'
      p.animation=0
    }
  }
}
