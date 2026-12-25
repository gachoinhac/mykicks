import {formation, formats} from '../../shared/formats'
import {clamp} from '../../shared/physics'
import {buttons, type InputState, type Match, type PlayerSnapshot} from '../../shared/types'

type Point = {x:number;z:number}
const gap=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.z-b.z)

function steer(p:PlayerSnapshot,target:Point,actions=0):InputState {
  const x=target.x-p.x, z=target.z-p.z
  const n=Math.max(.9,Math.hypot(x,z))
  return {x:x/n,z:z/n,buttons:actions,seq:0}
}

/** Bots run in bursts and stop before they are worn out. Close to the ball they always go for it. */
const burst=(p:PlayerSnapshot,near=false)=>near || p.stamina>(p.dashing?.08:.45)?buttons.dash:0

export function botInputs(m:Match,humans:ReadonlyMap<number,InputState>,difficulty:'rookie'|'street'|'champions'='street'):Map<number,InputState> {
  const output=new Map(humans)
  const f=formats[m.format], b=m.ball
  const owner=b.owner===null?null:m.players[b.owner]
    const lead=clamp((difficulty==='rookie'?.12:difficulty==='champions'?.36:.22)+Math.max(0,b.y-.6)*.12,.12,.62)
  const landing={x:clamp(b.x+b.vx*lead,-f.length*.47,f.length*.47),z:clamp(b.z+b.vz*lead,-f.width*.47,f.width*.47)}
  for (const team of [0,1] as const) {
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
        const rival=opponents.some(q=>gap(q,p)<2.8)
        const outlet=field.filter(q=>q!==p && gap(q,p)>2).map(q=>{
          const space=Math.min(7,...opponents.map(r=>gap(r,q)))
          const lane={x:(p.x+q.x)*.5,z:(p.z+q.z)*.5}
          const clearance=Math.min(6,...opponents.map(r=>gap(r,lane)))
          return {q,value:space+clearance+clamp((q.x-p.x)*dir*.18,-3,3)-gap(p,q)*.1,clearance}
        }).sort((a,c)=>c.value-a.value)[0]
        const shotRange=f.length/2-p.x*dir
        let action=0
        if (!p.cooldown && m.tick>(difficulty==='rookie'?42:difficulty==='champions'?8:20)) {
          if (p.keeper) action=rival?buttons.chip:buttons.pass
          else if (shotRange<Math.min(f.length*(difficulty==='champions'?.48:.40),difficulty==='champions'?25:21) && Math.abs(p.z)<f.width*.39) action=buttons.shot
          else if (rival && outlet) action=outlet.clearance<2?buttons.chip:
            (outlet.q.x-p.x)*dir>3?buttons.thru:buttons.pass
          else if ((p.x-ownGoal)*dir<f.length*.29 && m.tick%32===0) action=buttons.pass
        }
        const aim=action===buttons.shot?(p.z>0?-1:1)*f.width*.48:p.z*.65
        if (outlet && action && action!==buttons.shot && !(p.held&action)) {
          output.set(p.id,steer(p,outlet.q,action))
          continue
        }
        output.set(p.id,steer(p,{x:dir*f.length*.48,z:aim},(action&~p.held)||burst(p)))
        continue
      }
      if (p.keeper) {
        const inGoalArea=(b.x-ownGoal)*dir<Math.min(f.length*.22,12)
        const sweep=!owner && inGoalArea && b.y<1.35 && gap(p,landing)<(f.count>=7?7:5)
        const projectedZ=b.vx*dir< -4?b.z+b.vz*clamp((ownGoal-b.x)/b.vx,0,.44):b.z
        const guard={x:ownGoal+dir*Math.min(f.length*.09,Math.max(1.25,Math.abs(b.x-ownGoal)*.16)),z:clamp(projectedZ,-f.goal*.43,f.goal*.43)}
        output.set(p.id,steer(p,sweep?landing:guard,sweep?buttons.dash:0))
        continue
      }
      if (p===challenger && !owner && dir*b.x>0 && b.y>.95 && b.y<2.9 && gap(p,b)<(difficulty==='rookie'?1.35:difficulty==='champions'?3.1:2.15) && !p.cooldown && !(p.held&buttons.shot)) {
        output.set(p.id,steer(p,landing,buttons.shot))
        continue
      }
      if (p===challenger && owner?.team!==team && (difficulty!=='rookie'||gap(p,owner??landing)<13)) {
        const intercept=owner?{x:owner.x+owner.vx*.16,z:owner.z+owner.vz*.16}:landing
        output.set(p.id,steer(p,intercept,burst(p,gap(p,intercept)<1.8)))
        continue
      }
      const home=formation(m.format,p.id%f.count)
      const attack=owner?.team===team
      const supportX=home.x+clamp(b.x*dir*.50,-f.length*.12,f.length*.23)+(attack?f.length*.20:0)
      const lateral=home.z || (p.id%2===0?-1:1)*f.width*.29
      output.set(p.id,steer(p,{x:dir*supportX,z:clamp(lateral+(attack?.20:.34)*b.z,-f.width*.45,f.width*.45)}))
    }
  }
  return output
}
