export const formatIds = ['3v3','4v4','5v5','7v7','11v11'] as const
export type Format = typeof formatIds[number]
export type Team = 0 | 1
export type Difficulty='rookie'|'street'|'champions'
export type Action = 'shot' | 'pass' | 'chip' | 'dash' | 'thru'
export interface InputState {
  x: number
  z: number
  buttons: number
  seq: number
}
export const buttons: Record<Action, number> = {shot:1, pass:2, chip:4, dash:8, thru:16}
export const idle: InputState = {x:0,z:0,buttons:0,seq:0}
export interface PlayerSnapshot {
  id: number
  team: Team
  keeper: boolean
  x: number
  z: number
  vx: number
  vz: number
  facing: number
  ack: number
  held: number
  cooldown: number
  /** Energy for dashing, 0 to 1. */
  stamina: number
  /** Ran dry: no dash until some energy is back. */
  tired: boolean
  dashing: boolean
  /** Ticks left in which a pressed tackle can still win the ball. */
  tackle: number
  /** Ticks of slow running left after a tackle that missed. */
  stumble: number
  move: 'run' | 'kick' | 'throw' | 'bicycle' | 'celebrate'
  animation: number
}
export interface Ball {x:number;y:number;z:number;vx:number;vy:number;vz:number;owner:number|null;lock:number;/** Ticks the owner has had it. */held:number}
export const venues=['park','street','waterfront'] as const
export type Venue=typeof venues[number]
export type RestartKind='throwIn'|'corner'|'goalKick'|'offside'
export interface Match {
  venue: Venue
  format: Format
  tick: number
  round: number
  remainingTicks: number
  restartTicks: number
  finishReason?: 'time'|'firstToFive'
  score: [number,number]
  players: PlayerSnapshot[]
  ball: Ball
  pause: number
  restart?:{kind:RestartKind;team:Team;x:number;z:number}
  lastTouch?:Team
  offside?:number[]
  event: {id:number;kind:'shot'|'pass'|'chip'|'thru'|'bicycle'|'save'|'goal';team:Team;actor?:number;receiver?:number;point?:Pick<Ball,'x'|'y'|'z'>} | null
}
