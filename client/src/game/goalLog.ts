import {hz} from '../../../shared/physics'
import type {Match,Team} from '../../../shared/types'

/** A kick this old did not lead to the goal. */
const memory=4*hz
export interface Goal {
  team:Team
  /** Missing for an own goal, or when the kick was not seen. */
  actor?:number
  kind?:string
  remainingTicks:number
}

/** Writes down who scored, how and when. The goal event itself only names the team. */
export class GoalLog {
  goals:Goal[]=[]
  private lastEvent=0
  private round=0
  /** The fifth goal stops the clock at once, so keep the time from just before. */
  private clock=0
  private kicks:({actor?:number;kind:string;tick:number}|undefined)[]=[]

  reset() {
    this.goals=[]
    this.lastEvent=0
    this.round=0
    this.kicks=[]
  }

  record(match:Match) {
    if (match.round!==this.round) {
      this.reset()
      this.round=match.round
    }
    if (match.remainingTicks) this.clock=match.remainingTicks
    const event=match.event
    if (!event || event.id<=this.lastEvent) return
    this.lastEvent=event.id
    if (event.kind==='save') return
    if (event.kind!=='goal') {
      this.kicks[event.team]={actor:event.actor,kind:event.kind,tick:event.id}
      return
    }
    const kick=this.kicks[event.team]
    const scored=kick && event.id-kick.tick<=memory?kick:undefined
    this.goals.push({team:event.team,actor:scored?.actor,kind:scored?.kind,remainingTicks:this.clock})
    this.kicks=[]
  }
}
