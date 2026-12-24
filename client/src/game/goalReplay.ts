import {hz} from '../../../shared/physics'
import type {Match,PlayerSnapshot,Team} from '../../../shared/types'

const captureTicks=4*hz
const briefTicks=Math.round(1.6*hz)
const minimumTicks=Math.round(.35*hz)
/** Ticks kept after a bicycle kick that has not become a goal. */
const followTicks=Math.round(1.1*hz)
/** Extra seconds after the ball crosses the line, for the net and the celebration. */
const tailSeconds=1.1
const revealSeconds=1.15
const librarySize=8

export const replayAngles=['cinema','tv','goal','ball','free'] as const
export type ReplayAngle=typeof replayAngles[number]
export const replaySpeeds=['auto',1,.5,.25] as const
export type ReplaySpeed=typeof replaySpeeds[number]
type EventKind=NonNullable<Match['event']>['kind']
export interface ReplayMark {tick:number;kind:EventKind;team:Team;actor?:number}
export interface ReplayClip {
  kind:'goal'|'bicycle'
  team:Team
  scorer?:number
  score:[number,number]
  frames:Match[]
  marks:ReplayMark[]
  start:number
  end:number
  tail:number
}
export interface ReplayCameraShot {
  team:Team
  progress:number
  angle:ReplayAngle
  /** Match seconds per real second right now. Zero while paused. */
  rate:number
  /** Seconds since the ball crossed the line. */
  after:number
  orbit:{yaw:number;pitch:number;zoom:number}
}

const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const clamp=(x:number,min:number,max:number)=>Math.min(max,Math.max(min,x))

function interpolatePlayer(a:PlayerSnapshot,b:PlayerSnapshot,t:number):PlayerSnapshot {
  const turn=Math.atan2(Math.sin(b.facing-a.facing),Math.cos(b.facing-a.facing))
  return {
    ...a,
    facing:a.facing+turn*t,
    x:mix(a.x,b.x,t),
    z:mix(a.z,b.z,t),
    vx:mix(a.vx,b.vx,t),
    vz:mix(a.vz,b.vz,t),
    animation:a.move===b.move?mix(a.animation,b.animation,t):a.animation,
  }
}

/** Records play, keeps the latest highlights, and plays them back under the viewer's control. */
export class GoalReplay {
  readonly library:ReplayClip[]=[]
  angle:ReplayAngle='cinema'
  speed:ReplaySpeed='auto'
  playing=true
  /** True once the viewer has touched a control. The clip then waits for them at the end. */
  engaged=false
  readonly orbit={yaw:.5,pitch:.28,zoom:9}
  private history:Match[]=[]
  private marks:ReplayMark[]=[]
  private lastEvent=0
  private pending?:{mark:ReplayMark;score:[number,number]}
  private clip?:ReplayClip
  private cursor=0
  private reveal=0
  private rate=0

  get active() { return this.clip!==undefined }
  get visible() { return this.active && this.reveal<=0 }
  get current() { return this.clip }
  get index() { return this.clip?this.library.indexOf(this.clip):-1 }
  private get length() { return this.clip?this.clip.end-this.clip.start+this.clip.tail:1 }
  get progress() { return this.cursor/this.length }
  /** Timeline position, 0..1, of a recorded action. */
  place(mark:ReplayMark) { return this.clip?clamp((mark.tick-this.clip.start)/this.length,0,1):0 }
  get cameraShot():ReplayCameraShot {
    const clip=this.clip
    return {
      team:clip?.team??0,progress:this.progress,angle:this.angle,rate:this.rate,orbit:this.orbit,
      after:clip?Math.max(0,this.cursor-(clip.end-clip.start))/hz:0,
    }
  }

  /** Forgets the running match. Saved highlights stay. */
  reset() {
    this.history=[]
    this.marks=[]
    this.lastEvent=0
    this.pending=undefined
    this.skip()
  }

  skip() {
    this.clip=undefined
    this.cursor=0
    this.reveal=0
    this.rate=0
    this.engaged=false
  }

  record(match:Match,brief=false) {
    const previous=this.history.at(-1)
    if (previous && (match.tick<previous.tick || match.round!==previous.round || match.format!==previous.format)) this.reset()
    if (this.history.at(-1)?.tick===match.tick) return
    const event=match.event
    const fresh=event && event.id>this.lastEvent?event:undefined
    if (fresh) {
      this.lastEvent=fresh.id
      this.marks.push({tick:fresh.id,kind:fresh.kind,team:fresh.team,actor:fresh.actor})
    }
    const goal=fresh?.kind==='goal' && match.pause>0
    // Frozen post-goal snapshots add no useful lead-in to a future goal.
    if (!goal && (match.pause || match.restartTicks)) return
    if (this.history.length && previous && match.tick-previous.tick>hz) this.history=[]
    this.history.push({
      ...match,
      event:null,
      score:[...match.score],
      ball:{...match.ball},
      players:match.players.map(player=>({...player})),
    })
    // Retain the preceding sample so sub-tick interpolation can start at the window edge.
    const start=match.tick-captureTicks
    while (this.history.length>1 && this.history[1].tick<=start) this.history.shift()
    this.marks=this.marks.filter(mark=>mark.tick>=start)
    if (goal) {
      this.pending=undefined
      const own=this.marks.filter(mark=>mark.team===fresh!.team && (mark.kind==='shot'||mark.kind==='bicycle')).at(-1)
      const clip=this.save('goal',fresh!.team,own?.actor,match,brief?briefTicks:captureTicks)
      this.history=[]
      if (clip) this.play(clip,revealSeconds)
      return
    }
    if (fresh?.kind==='bicycle') this.pending={mark:this.marks.at(-1)!,score:[...match.score]}
    else if (this.pending && match.tick>=this.pending.mark.tick+followTicks) {
      const {mark}=this.pending
      this.pending=undefined
      this.save('bicycle',mark.team,mark.actor,match,captureTicks)
    }
  }

  private save(kind:ReplayClip['kind'],team:Team,scorer:number|undefined,match:Match,window:number) {
    const first=this.history[0],end=match.tick
    if (!first || first.tick>end-minimumTicks) return
    const start=Math.max(first.tick,end-window)
    const clip:ReplayClip={
      kind,team,scorer,score:[...match.score],frames:this.history.slice(),
      marks:this.marks.filter(mark=>mark.tick>=start).map(mark=>({...mark})),
      start,end,tail:kind==='goal'?tailSeconds*hz:0,
    }
    this.library.push(clip)
    if (this.library.length>librarySize) this.library.shift()
    return clip
  }

  private play(clip:ReplayClip,reveal=0) {
    this.clip=clip
    this.cursor=0
    this.reveal=reveal
    this.playing=true
    this.engaged=false
  }

  /** Opens a saved highlight. Negative indices count from the newest. */
  open(index:number) {
    const clip=this.library.at(index)
    if (!clip) return false
    this.play(clip)
    this.engaged=true
    return true
  }

  toggle() {
    this.engaged=true
    if (this.cursor>=this.length) this.cursor=0,this.playing=true
    else this.playing=!this.playing
  }
  restart() {
    this.engaged=true
    this.cursor=0
    this.playing=true
  }
  seek(progress:number) {
    this.engaged=true
    this.playing=false
    this.cursor=clamp(progress,0,1)*this.length
  }
  /** Moves by single match ticks. */
  step(ticks:number) {
    this.engaged=true
    this.playing=false
    this.cursor=clamp(Math.round(this.cursor)+ticks,0,this.length)
  }
  cycleSpeed() {
    this.engaged=true
    this.speed=replaySpeeds[(replaySpeeds.indexOf(this.speed)+1)%replaySpeeds.length]
  }
  setAngle(angle:ReplayAngle) {
    this.engaged=true
    this.angle=angle
  }
  cycleAngle() { this.setAngle(replayAngles[(replayAngles.indexOf(this.angle)+1)%replayAngles.length]) }

  private playbackRate(clip:ReplayClip) {
    if (this.speed!=='auto') return this.speed
    const tick=clip.start+this.cursor
    const strike=clip.marks.filter(mark=>mark.kind==='shot'||mark.kind==='bicycle').at(-1)
    // Slow through the strike and again as the ball beats the keeper.
    if (strike && tick>strike.tick-10 && tick<strike.tick+9) return .30
    if (clip.kind==='goal' && tick>clip.end-8 && tick<=clip.end) return .40
    return .80
  }

  /** Advances the clip and returns the picture to draw, or null when nothing is showing. */
  draw(elapsedSeconds:number):Match|null {
    const clip=this.clip
    if (!clip) return null
    const elapsed=Math.max(0,elapsedSeconds)
    if (this.reveal>0) {
      this.reveal-=elapsed
      return null
    }
    this.rate=this.playing && this.cursor<this.length?this.playbackRate(clip):0
    this.cursor=Math.min(this.length,this.cursor+elapsed*this.rate*hz)
    if (this.playing && this.cursor>=this.length) {
      if (!this.engaged) {
        this.skip()
        return null
      }
      this.playing=false
    }
    const tick=clip.start+this.cursor
    const last=clip.frames[clip.frames.length-1]
    if (tick>=last.tick) return clip.kind==='goal'?{...last,pause:1,event:{id:last.tick,kind:'goal',team:clip.team}}:last
    const next=Math.max(1,clip.frames.findIndex(frame=>frame.tick>tick))
    const a=clip.frames[next-1],b=clip.frames[next]
    const t=clamp((tick-a.tick)/(b.tick-a.tick),0,1)
    return {
      ...a,
      players:a.players.map((player,index)=>interpolatePlayer(player,b.players[index],t)),
      ball:{
        ...a.ball,
        x:mix(a.ball.x,b.ball.x,t),
        y:mix(a.ball.y,b.ball.y,t),
        z:mix(a.ball.z,b.ball.z,t),
      },
    }
  }
}
