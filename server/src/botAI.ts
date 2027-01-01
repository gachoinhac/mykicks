import {formation, formats} from '../../shared/formats'
import {clamp} from '../../shared/physics'
import {buttons, type Difficulty, type InputState, type Match, type PlayerSnapshot} from '../../shared/types'

type Point = {x:number;z:number}
/** A person's teammates play at a level of their own, whatever the rivals' is. */
export type Level=Difficulty|'mate'
/** What separates the levels. Ticks are sixtieths of a second. */
const levels:Record<Level,{
  /** Top running speed, as a share of a person's. */
  pace:number
  /** Ticks a bot has the ball before it plays it. */
  settle:number
  /** Ticks between tackles. */
  tackle:number
  /** How far off a shot can be aimed, 0 to 1. */
  error:number
  /** Ticks before a keeper moves for a shot. */
  reaction:number
  /** How much of the goal a keeper covers. */
  cover:number
  /** Farthest shot on the smallest pitch, in metres. */
  range:number
  /** How close the ball must be for a bicycle kick. */
  bicycle:number
  /** How far ahead a bot reads a loose ball, in seconds. */
  reads:number
}>={
  rookie:{pace:.74,settle:38,tackle:110,error:.9,reaction:18,cover:.24,range:11,bicycle:0,reads:.14},
  mate:{pace:.91,settle:20,tackle:46,error:.45,reaction:11,cover:.34,range:12,bicycle:1.5,reads:.22},
  street:{pace:.85,settle:24,tackle:68,error:.58,reaction:12,cover:.32,range:12,bicycle:1.5,reads:.22},
  champions:{pace:.92,settle:17,tackle:38,error:.38,reaction:9,cover:.36,range:12,bicycle:2.3,reads:.24},
}
/** A steady number from -1 to 1 for this player and moment, so the same match always plays out the same way. */
const waver=(seed:number)=>{
  const n=Math.sin(seed*12.9898)*43758.5453
  return (n-Math.floor(n))*2-1
}
const gap=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.z-b.z)

function steer(p:PlayerSnapshot,target:Point,actions=0):InputState {
  const x=target.x-p.x, z=target.z-p.z
  const n=Math.max(.9,Math.hypot(x,z))
  return {x:x/n,z:z/n,buttons:actions,seq:0}
}

/** Bots run in bursts and stop before they are worn out. Close to the ball they always go for it. */
const burst=(p:PlayerSnapshot,near=false)=>near || p.stamina>(p.dashing?.08:.45)?buttons.dash:0

/** One level for both teams, or one for each, so a person's teammates stay the same while the rivals get harder. */
export function botInputs(m:Match,humans:ReadonlyMap<number,InputState>,difficulty:Level|readonly [Level,Level]='mate'):Map<number,InputState> {
  const output=new Map(humans)
  const f=formats[m.format], b=m.ball
  const owner=b.owner===null?null:m.players[b.owner]
  const shotAge=m.event && (m.event.kind==='shot' || m.event.kind==='bicycle')?m.tick-m.event.id:Infinity
  for (const team of [0,1] as const) {
    const level=levels[typeof difficulty==='string'?difficulty:difficulty[team]]
    const range=level.range*Math.sqrt(f.length/36)
    const lead=clamp(level.reads+Math.max(0,b.y-.6)*.12,.12,.62)
    const landing={x:clamp(b.x+b.vx*lead,-f.length*.47,f.length*.47),z:clamp(b.z+b.vz*lead,-f.width*.47,f.width*.47)}
    const dir=team===0?1:-1
    const ownGoal=-dir*f.length/2
    const squad=m.players.filter(p=>p.team===team)
    const field=squad.filter(p=>!p.keeper)
    const opponents=m.players.filter(p=>p.team!==team)
    const available=field.filter(p=>!humans.has(p.id))
    const intended=!owner && m.event?.team===team && m.tick-m.event.id<65?m.event.receiver:undefined
    const challenger=available.find(p=>p.id===intended)??available.reduce<PlayerSnapshot|undefined>(
      (best,p)=>!best || gap(p,landing)<gap(best,landing)?p:best,undefined,
    )
    for (const p of squad) {
      if (humans.has(p.id)) continue
      if (owner?.id===p.id) {
        const rival=opponents.some(q=>gap(q,p)<2.3)
        const outlet=field.filter(q=>q!==p && gap(q,p)>2).map(q=>{
          const space=Math.min(7,...opponents.map(r=>gap(r,q)))
          const lane={x:(p.x+q.x)*.5,z:(p.z+q.z)*.5}
          const clearance=Math.min(6,...opponents.map(r=>gap(r,lane)))
          return {q,space,ahead:(q.x-p.x)*dir,value:space+clearance+clamp((q.x-p.x)*dir*.5,-6,7)-gap(p,q)*.1,clearance}
        }).sort((a,c)=>c.value-a.value)[0]
        const shotRange=f.length/2-p.x*dir
        let action=0
        if (!p.cooldown && b.held>=level.settle) {
          if (p.keeper) action=rival?buttons.chip:buttons.pass
          else if (shotRange<(rival?range:range*.62) && Math.abs(p.z)<f.width*.39) action=buttons.shot
          // Under pressure the ball goes forward, or back only as a last resort; otherwise it goes to someone free far ahead.
          else if (outlet && (rival && outlet.ahead>1 || opponents.some(q=>gap(q,p)<1.3) && waver(Math.floor(m.tick/40)+p.id)>.5)) action=outlet.clearance<2?buttons.chip:
            outlet.ahead>3?buttons.thru:buttons.pass
          else if (outlet && outlet.ahead>7 && outlet.space>3 && outlet.clearance>3) action=buttons.pass
          else if ((p.x-ownGoal)*dir<f.length*.29 && m.tick%32===0) action=buttons.pass
        }
        if (action===buttons.shot && !(p.held&action)) {
          // Picks the corner away from the keeper, then misses it by as much as the level allows.
          const guard=opponents.find(q=>q.keeper)
          const corner=(guard && Math.abs(guard.z)>.4?-Math.sign(guard.z):waver(m.tick+p.id)>0?1:-1)*.85
          output.set(p.id,{x:dir*.3,z:clamp(corner+waver(m.tick*3+p.id)*level.error,-1,1),buttons:action,seq:0})
          continue
        }
        if (outlet && action && action!==buttons.shot && !(p.held&action)) {
          output.set(p.id,steer(p,outlet.q,action))
          continue
        }
        output.set(p.id,steer(p,{x:dir*f.length*.48,z:p.z*.65},(action&~p.held)||burst(p)))
        continue
      }
      if (p.keeper) {
        const inGoalArea=(b.x-ownGoal)*dir<Math.min(f.length*.22,12)
        const sweep=!owner && inGoalArea && Math.hypot(b.vx,b.vz)<9 && b.y<1.35 && gap(p,landing)<(f.count>=7?7:5)
        const seen=shotAge<level.reaction?b.z-b.vz*shotAge/60:b.z
        const projectedZ=b.vx*dir< -4 && shotAge>=level.reaction?b.z+b.vz*clamp((ownGoal-b.x)/b.vx,0,.44):seen*.55
        const guard={x:ownGoal+dir*Math.min(f.length*.09,Math.max(.8,Math.abs(b.x-ownGoal)*.16)),z:clamp(projectedZ,-f.goal*level.cover,f.goal*level.cover)}
        output.set(p.id,steer(p,sweep?landing:guard,sweep?buttons.dash:0))
        continue
      }
      if (p===challenger && !owner && f.length/2-dir*b.x<range && b.vy<0 && b.y>.95 && b.y<2.9 && gap(p,b)<level.bicycle && !p.cooldown && !(p.held&buttons.shot)) {
        output.set(p.id,steer(p,landing,buttons.shot))
        continue
      }
      if (p===challenger && owner?.team!==team && (level!==levels.rookie||gap(p,owner??landing)<13)) {
        const intercept=owner?{x:owner.x+owner.vx*.16,z:owner.z+owner.vz*.16}:landing
        // A tackle needs a fresh press: let go for a moment, then press again.
        const beat=(m.tick+p.id*7)%level.tackle,close=Boolean(owner) && gap(p,owner!)<2
        output.set(p.id,steer(p,intercept,close?beat===0?0:beat===1?buttons.dash:p.held&buttons.dash:burst(p,gap(p,intercept)<1.8)))
        continue
      }
      const home=formation(m.format,p.id%f.count)
      const attack=owner?.team===team
      const supportX=home.x+clamp(b.x*dir*.50,-f.length*.12,f.length*.23)+(attack?f.length*.20:0)
      const lateral=home.z || (p.id%2===0?-1:1)*f.width*.29
      output.set(p.id,steer(p,{x:dir*supportX,z:clamp(lateral+(attack?.20:.34)*b.z,-f.width*.45,f.width*.45)}))
    }
    for (const p of squad) {
      const input=humans.has(p.id)?undefined:output.get(p.id)
      // A shot keeps its full aim.
      if (input && !(input.buttons&buttons.shot)) {input.x*=level.pace;input.z*=level.pace}
    }
  }
  return output
}
