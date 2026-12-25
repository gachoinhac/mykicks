import {formatIds, venues, type Venue, type Format, type InputState, type Match} from './types'
export const version = 5
export const maxPlayers = 22
/** Who wants to skip the running goal replay: votes so far, and how many are needed. */
export type SkipVote=[votes:number,need:number]
export type ClientMessage = {v:number;type:'create';format:Format;venue?:Venue} | {v:number;type:'join';code:string;token?:string} | {v:number;type:'input';input:InputState} | {v:number;type:'skip'}
export type ServerMessage = {type:'welcome';v:number;code:string;token:string;player:number;match:Match} | {type:'state';match:Match;skip?:SkipVote} | {type:'error';message:string}
export function decode(raw:string): ClientMessage | null {
  try {
    const m = JSON.parse(raw)
    if (!m || m.v!==version) return null
    if (m.type==='create' && formatIds.includes(m.format) && (m.venue===undefined || venues.includes(m.venue))) return m
    if (m.type==='join' && typeof m.code==='string' && /^[A-Z2-9]{6}$/.test(m.code) && (m.token===undefined || typeof m.token==='string' && m.token.length<=64)) return m
    if (m.type==='skip') return m
    const i=m.input
    if (m.type==='input' && i && Number.isFinite(i.x) && Number.isFinite(i.z) && Math.abs(i.x)<=1 && Math.abs(i.z)<=1 && Number.isInteger(i.buttons) && i.buttons>=0 && i.buttons<=31 && Number.isSafeInteger(i.seq) && i.seq>0) return m
  } catch {}
  return null
}
