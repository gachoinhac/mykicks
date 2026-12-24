import type {Match} from '../../../shared/types'
import {matchDurationMinutes,virtualMatchTicks} from '../../../shared/physics'

export type Difficulty='rookie'|'street'|'champions'
export {matchDurationMinutes,virtualMatchTicks}
export const drills=[
  ['First Touch','Khống chế bóng và giữ quyền kiểm soát.'],
  ['Dribbling','Dẫn bóng qua khoảng trống.'],
  ['PASS','Chuyền chính xác cho đồng đội.'],
  ['THRU','Chọc khe vào khoảng trống phía trước.'],
  ['CHIP','Tạo đường bóng bổng vượt đối thủ.'],
  ['DASH','Tăng tốc và tranh chấp bóng.'],
  ['SHOT','Đưa bóng vào khung thành.'],
  ['Combo','Kết hợp chuyền, chọc khe và dứt điểm.'],
  ['Bicycle Kick','Tự tâng bóng và thực hiện cú móc ngược.'],
] as const
export interface Profile {
  xp:number
  wins:number
  goals:number
  bicycle:number
  passes:number
  chips:number
  unlocked:string[]
  equipped:string
  drillStars:number[]
  claimed:string[]
  seasonPoints:number
  season:string
  lastDaily:string
  dailyProgress:number
}
const key='mykicks.profile.v1'
const dateKey=()=>new Date().toISOString().slice(0,10)
const fresh=():Profile=>({xp:0,wins:0,goals:0,bicycle:0,passes:0,chips:0,unlocked:['classic-kit','sunset-ball'],equipped:'classic-kit',drillStars:Array(9).fill(0),claimed:[],seasonPoints:0,season:dateKey().slice(0,7),lastDaily:'',dailyProgress:0})
export function loadProfile():Profile {
  try {
    const raw=localStorage.getItem(key)
    if (!raw) return fresh()
    const saved=JSON.parse(raw) as Partial<Profile>
    const profile={...fresh(),...saved}
    profile.drillStars=Array.from({length:9},(_,index)=>Math.max(0,Math.min(3,saved.drillStars?.[index]??0)))
    if (profile.season!==dateKey().slice(0,7)) {profile.season=dateKey().slice(0,7);profile.seasonPoints=0}
    return profile
  } catch {return fresh()}
}
export function saveProfile(profile:Profile) {try {localStorage.setItem(key,JSON.stringify(profile))} catch {}}
export function recordMatch(profile:Profile,match:Match,won:boolean) {
  const goals=match.score[0]
  profile.goals+=goals
  profile.wins+=Number(won)
  profile.xp+=25+goals*15+Number(won)*40
  profile.seasonPoints+=goals*10+Number(won)*30
  if (match.event?.kind==='bicycle') profile.bicycle++
  if (match.event?.kind==='pass') profile.passes++
  if (match.event?.kind==='chip') profile.chips++
  profile.dailyProgress+=goals
  if (profile.xp>=250&&!profile.unlocked.includes('neon-boots')) profile.unlocked.push('neon-boots')
  if (profile.goals>=10&&!profile.unlocked.includes('champion-kit')) profile.unlocked.push('champion-kit')
  saveProfile(profile)
}
export function claimDaily(profile:Profile) {
  const today=dateKey()
  if (profile.lastDaily===today||profile.dailyProgress<3) return false
  profile.lastDaily=today;profile.dailyProgress=0;profile.xp+=100;profile.seasonPoints+=50
  if (!profile.unlocked.includes('gold-trail')) profile.unlocked.push('gold-trail')
  saveProfile(profile);return true
}
export function level(profile:Profile) {return Math.floor(profile.xp/250)+1}
export function xpInLevel(profile:Profile) {return profile.xp%250}
