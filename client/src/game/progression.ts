import type {Match} from '../../../shared/types'
import {matchDurationMinutes,virtualMatchTicks} from '../../../shared/physics'

export type Difficulty='rookie'|'street'|'champions'
export {matchDurationMinutes,virtualMatchTicks}
export const drills=[
  {name:'Khống chế bóng',task:'Nhận và giữ bóng trong chân',how:'Chạy tới quả bóng đang nằm gần bạn. Chạm được bóng là xong.'},
  {name:'Dẫn bóng',task:'Dẫn bóng qua khoảng trống',how:'Vừa chạy vừa giữ Tăng tốc cho tới khi đạt tốc độ cao nhất.'},
  {name:'Chuyền',task:'Chuyền chính xác cho đồng đội',how:'Quay mặt về phía đồng đội rồi bấm Chuyền.'},
  {name:'Chọc khe',task:'Đưa bóng vào khoảng trống',how:'Khi bạn mình chạy lên, bấm Chọc khe để đưa bóng vào khoảng trống phía trước.'},
  {name:'Lốp',task:'Lốp bóng qua đầu đối thủ',how:'Khi đối thủ chắn trước mặt, bấm Lốp để bóng bay qua đầu.'},
  {name:'Tăng tốc',task:'Chạy nhanh rồi dứt điểm',how:'Giữ Tăng tốc để thoát đối thủ, rồi bấm Sút.'},
  {name:'Sút',task:'Đưa bóng về phía khung thành',how:'Dẫn bóng tới gần khung thành, quay mặt về phía đó rồi bấm Sút.'},
  {name:'Phối hợp',task:'Chuyền, chọc khe rồi sút',how:'Làm đủ ba pha theo thứ tự: Chuyền, Chọc khe, Sút.'},
  {name:'Móc bóng',task:'Tự tâng rồi móc bóng',how:'Giữ Tăng tốc và bấm Lốp để tự tâng bóng, rồi bấm Sút khi bóng còn trên không.'},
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
