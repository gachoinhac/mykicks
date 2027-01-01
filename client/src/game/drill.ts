import type {Match} from '../../../shared/types'

type Kind=NonNullable<Match['event']>['kind']
/** The moves each drill asks for, in order. The first two are about running with the ball, not about a move. */
const moves:readonly (readonly Kind[])[]=[[],[],['pass'],['thru'],['chip'],['shot'],['shot'],['pass','thru','shot'],['bicycle']]
/** Ticks after a sprint in which a shot still counts as coming out of it. */
const afterSprint=45

/** Follows one drill and tells when the player, not a teammate, has done it. */
export class Drill {
  /** How many of the moves are done. */
  done=0
  private lastEvent=0
  private sprinted=-Infinity
  constructor(readonly index:number) {}
  /** The move asked for now, if this drill is made of more than one and has begun. */
  get next():Kind|undefined { return this.done?moves[this.index][this.done]:undefined }

  /** Call once after each step of the match. True when the drill is complete. */
  observe(match:Match,player:number) {
    const p=match.players[player],owns=match.ball.owner===player
    if (p.dashing) this.sprinted=match.tick
    const event=match.event && match.event.id>this.lastEvent?match.event:null
    if (event) this.lastEvent=event.id
    if (this.index===0) return owns
    if (this.index===1) return owns && p.dashing && Math.hypot(p.vx,p.vz)>8
    if (event?.actor===player && event.kind===moves[this.index][this.done] && (this.index!==5 || match.tick-this.sprinted<=afterSprint)) this.done++
    return this.done===moves[this.index].length
  }
}
