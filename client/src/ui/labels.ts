import type {Action,Match,Venue} from '../../../shared/types'
import type {CameraMode} from '../game/cameraModes'
import type {Difficulty} from '../game/progression'
import type {ReplayClip} from '../game/goalReplay'
import type {FormationMode} from '../game/matchAssets'
import type {WeatherMode} from '../game/weather'
import type {InputMode} from '../input/controller'

/** One name for each thing in the game, used on every screen. Values are keys of the dictionary in i18n.ts. */
export const teamNames:[string,string]=['Xanh','Cam']
export const actionOrder:Action[]=['shot','pass','thru','chip','dash']
export const actionNames:Record<Action,string>={shot:'Sút',pass:'Chuyền',thru:'Chọc khe',chip:'Lốp',dash:'Tăng tốc'}
export const actionHints:Record<Action,string>={
  shot:'Bóng bổng ở gần thì móc bóng',
  pass:'Chuyền cho bạn phía trước mặt',
  thru:'Đưa bóng vào khoảng trống',
  chip:'Giữ Tăng tốc rồi bấm: tự tâng bóng',
  dash:'Giữ để chạy nhanh. Bấm khi sát đối thủ để tranh bóng',
}
export const venueNames:Record<Venue,string>={park:'Công viên',street:'Sân phố',waterfront:'Bờ biển'}
export const difficultyNames:Record<Difficulty,string>={rookie:'Dễ',street:'Vừa',champions:'Khó'}
export const cameraNames:Record<CameraMode,string>={steady:'Êm mắt',wide:'Toàn sân',auto:'Bám bóng',close:'Cận bóng'}
export const weatherNames:Record<WeatherMode,string>={clear:'Nắng',rain:'Mưa',snow:'Tuyết'}
export const boardNames:Record<FormationMode,string>={kickoff:'Lúc giao bóng',always:'Luôn hiện',off:'Tắt'}
export const deviceNames:Record<InputMode,string>={keys:'Bàn phím','2p':'Hai người',gamepad:'Tay cầm',touch:'Cảm ứng'}
export const restartNames:Record<NonNullable<Match['restart']>['kind'],string>={throwIn:'Ném biên',corner:'Phạt góc',goalKick:'Phát bóng',offside:'Việt vị'}
/** What a player shouts when it happens. */
export const callouts={pass:'Chuyền!',thru:'Chọc khe!',chip:'Lốp bóng!',shot:'Sút!',save:'Cản phá!',bicycle:'Móc bóng!'} as const
export const kickNames:Record<string,string>={shot:'Sút',bicycle:'Móc bóng',pass:'Chuyền',thru:'Chọc khe',chip:'Lốp'}
export const clipTitle=(clip:Pick<ReplayClip,'kind'>)=>clip.kind==='goal'?'{team} ghi bàn, {score}':'{team} móc bóng, {score}'

export const badges=[
  {name:'Bàn đầu tiên',task:'Ghi 1 bàn',stat:'goals',need:1},
  {name:'Vua móc bóng',task:'Móc bóng 1 lần',stat:'bicycle',need:1},
  {name:'Năm trận thắng',task:'Thắng 5 trận',stat:'wins',need:5},
  {name:'Máy ghi bàn',task:'Ghi 10 bàn',stat:'goals',need:10},
] as const
export const careerStats=[['wins','Trận thắng'],['goals','Bàn thắng'],['bicycle','Móc bóng'],['passes','Đường chuyền'],['chips','Lốp bóng']] as const
export const cosmetics=[
  {id:'classic-kit',name:'Áo lớp',task:'Có sẵn'},
  {id:'sunset-ball',name:'Bóng hoàng hôn',task:'Có sẵn'},
  {id:'champion-kit',name:'Áo vô địch',task:'Ghi 10 bàn để mở'},
  {id:'neon-boots',name:'Giày dạ quang',task:'Đạt 250 XP để mở'},
  {id:'gold-trail',name:'Vệt bóng vàng',task:'Xong thử thách ngày để mở'},
] as const
