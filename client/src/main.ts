import {buttons, formatIds, idle, type Action, type Format, type InputState, type Match, type Venue} from '../../shared/types'
import {formats} from '../../shared/formats'
import {hz, makeMatch, step, virtualMatchTicks, watchingGoal} from '../../shared/physics'
import {botInputs} from '../../server/src/botAI'
import {Stage} from './game/stage'
import {cameraModes,type CameraMode} from './game/cameraModes'
import {screenDocument,shell} from './platform/shell'
import {savedChoice,savedNumber,savedSwitch,saveSetting,saveSwitch} from './platform/settings'
import {GoalReplay} from './game/goalReplay'
import {GoalLog} from './game/goalLog'
import {Controller,type InputMode} from './input/controller'
import {readGamepad,startPressed} from './input/gamepad'
import {actionArt} from './input/touchArt'
import {ClientNet} from './net/clientNet'
import {registerOrientation} from './platform/orientation'
import {pulse} from './platform/haptics'
import {installUpdates} from './platform/swUpdate'
import {career} from './ui/career'
import {choice,toggle} from './ui/choice'
import {clock,halfOf,notebook,playerName,type KeyRow} from './ui/notebook'
import {replayControls} from './ui/replayControls'
import {Drill} from './game/drill'
import {drills,loadProfile,level,xpInLevel,claimDaily,saveProfile,unlockEarned,type Difficulty} from './game/progression'
import {getLanguage,onLanguageChange,setLanguage,t,type Language} from './ui/i18n'
import {setIcon} from './ui/icons'
import {actionHints,actionNames,actionOrder,callouts,cameraNames,cosmetics,teamNames,venueNames} from './ui/labels'
import './ui/fonts.css'
import './ui/ui.css'

const app=document.querySelector<HTMLElement>('#app')!
const ui=notebook(app)
const controls=ui.el<HTMLDialogElement>('controls')
const friends=ui.el<HTMLDialogElement>('friends')
const controller=new Controller(ui.el('touch'))
const online=new ClientNet()
const replay=new GoalReplay()
const goals=new GoalLog()
const refreshReplay=replayControls(ui.el,replay,()=>askSkip())
function closeReplay() {
  replay.skip()
  // The match waited for the replay, so go straight to the restart.
  if (state==='local' && local.event?.kind==='goal' && local.pause>1 && !modeFinished) local.pause=1
}
/** Online, a goal break ends early only when every player in the room wants it to. */
function askSkip() {
  if (state==='online' && online.match && watchingGoal(online.match)) online.voteSkip()
  else closeReplay()
}
ui.el('highlights').onclick=()=>replay.open(-1)
registerOrientation()

const game=new Stage(ui.el('world'),error=>{
  ui.toast(t('Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt.'),60_000)
  console.error(error)
})

const clockRate=6
let format:Format=savedChoice('format',formatIds,'3v3')
let venue:Venue=savedChoice('venue',['park','street','waterfront'],'park')
let state:'lobby'|'local'|'connecting'|'online'='lobby'
let local=makeMatch(format,venue)
let lastEvent=0
let calloutUntil=0
let speaker:number|undefined
let fallback=false
let lastRendered:Match=local
let player=formats[format].count-1
let secondPlayer:number|null=null
const profile=loadProfile()
let training:number|null=null
/** Stars earned in the drill being practised, 0 until it is done. */
let trainingStars=0
let drill:Drill|null=null
let trainingStartedAt=0
let lastProgressEvent=0
let modeFinished=false
let finishedAt=0
let resultRecorded=false
let halftimeAnnounced=false
let onlineRound=0
/** When play goes on after a pause. Zero while nothing is counting down. */
let countdownUntil=0
const beat=650
/** Experience from this match, by where it came from. */
let earned={match:0,win:0,goals:0,goalCount:0,skills:0,drill:0,daily:0}
/** Clips from earlier matches, so the result only offers this one's goals. */
let olderClips=new Set(replay.library)

const club=career(app,profile,action=>controller.keyName(action),id=>{
  profile.equipped=id
  game.set('setStyle',id)
  saveProfile(profile)
})
game.set('setStyle',profile.equipped)
installUpdates(ui.el('updates'),()=>state!=='lobby',()=>game.finished(lastRendered))

// ---- Choices, all kept for the next visit
const difficulty=choice<Difficulty>(app,'difficulty',savedChoice('difficulty',['rookie','street','champions'],'street'),value=>saveSetting('difficulty',value))
choice<Format>(app,'format',format,value=>{
  format=value
  saveSetting('format',value)
  local=makeMatch(format,venue)
  player=formats[format].count-1
})
const venueChoice=choice<Venue>(app,'venue',venue,value=>{
  venue=value
  saveSetting('venue',value)
  game.set('setVenue',value)
})
game.set('setVenue',venue)
const daylight=choice<'day'|'night'>(app,'daylight',savedChoice('daylight',['day','night'],'day'),value=>{
  saveSetting('daylight',value)
  game.set('setNight',value==='night')
})
game.set('setNight',daylight.value==='night')
const weather=choice<'clear'|'rain'|'snow'>(app,'weather',savedChoice('weather',['clear','rain','snow'],'clear'),value=>{
  saveSetting('weather',value)
  game.set('setWeather',value)
})
game.set('setWeather',weather.value)
const board=choice<'kickoff'|'always'|'off'>(app,'board',savedChoice('board',['kickoff','always','off'],'kickoff'),value=>{
  saveSetting('board',value)
  game.set('setFormationBoard',value)
})
game.set('setFormationBoard',board.value)
const camera=choice<CameraMode>(app,'camera',savedChoice('camera',cameraModes,'steady'),setCamera)
function setCamera(mode:CameraMode) {
  saveSetting('camera',mode)
  game.set('setCamera',mode)
}
setCamera(camera.value)
function nextCamera() {
  camera.set(cameraModes[(cameraModes.indexOf(camera.value)+1)%cameraModes.length])
  setCamera(camera.value)
  ui.say(t(cameraNames[camera.value]))
  calloutUntil=performance.now()+1100
}
ui.el('view').onclick=nextCamera
choice<Language>(app,'language',getLanguage(),setLanguage)

const autoSkip=toggle(app,'autoSkip',savedSwitch('autoSkip',false),on=>{
  saveSwitch('autoSkip',on)
  ;(document.activeElement as HTMLElement|null)?.blur()
  if (on && replay.visible) askSkip()
})
const sound=toggle(app,'sound',savedSwitch('sound',true),on=>{
  saveSwitch('sound',on)
  syncSound()
})
function syncSound() {
  const button=ui.el('mute'),name=t(sound.on?'Tắt âm thanh':'Bật âm thanh')
  game.setMuted(!sound.on)
  setIcon(button,sound.on?'sound':'mute')
  button.setAttribute('aria-pressed',String(!sound.on))
  button.setAttribute('aria-label',name)
  button.title=name
}
ui.el('mute').onclick=()=>{
  sound.set(!sound.on)
  saveSwitch('sound',sound.on)
  syncSound()
}
syncSound()
const music=toggle(app,'music',savedSwitch('music',true),on=>{
  saveSwitch('music',on)
  game.setMusic(on)
})
game.setMusic(music.on)
const capture=toggle(app,'capture',savedSwitch('capture',true),on=>{
  saveSwitch('capture',on)
  controller.setKeyCapture(on)
})
controller.setKeyCapture(capture.on)
const overlay=toggle(app,'overlay',savedSwitch('overlay',false),on=>{
  saveSwitch('overlay',on)
  controller.setTouchOverlay(on)
  refresh()
})
controller.setTouchOverlay(overlay.on)
const size=ui.el<HTMLInputElement>('size')
size.value=String(savedNumber('size',44,76,54))
const stick=choice<'left'|'right'>(app,'stick',savedChoice('stick',['left','right'],'left'),value=>{
  saveSetting('stick',value)
  syncTouch()
})
size.oninput=()=>{
  saveSetting('size',size.value)
  syncTouch()
}
function syncTouch() { controller.setTouchOptions(stick.value,Number(size.value)) }
syncTouch()

const device=choice<InputMode>(app,'device',savedChoice('device',['keys','2p','gamepad','touch'],matchMedia('(pointer: coarse)').matches?'touch':'keys'),value=>{
  saveSetting('device',value)
  useDevice(value)
})
function useDevice(mode:InputMode) {
  device.set(mode)
  controller.setMode(mode)
  showBindings()
  refresh()
}
// A laptop with a touch screen shows the pad when it is touched and the keys when one is pressed.
window.addEventListener('pointerdown',event=>{
  if (event.pointerType==='touch' && device.value==='keys' && inMatch() && !controls.open) useDevice('touch')
},true)
window.addEventListener('keydown',event=>{
  if (device.value==='touch' && inMatch() && !controls.open && !event.ctrlKey && !event.metaKey && !event.altKey && controller.knowsKey(event.code)) useDevice('keys')
},true)

const fullscreenHost=screenDocument()
const fullscreenRoot=fullscreenHost.documentElement as HTMLElement & {webkitRequestFullscreen?:()=>void}
const fullscreenDocument=fullscreenHost as Document & {webkitFullscreenElement?:Element;webkitExitFullscreen?:()=>void}
function fullElement() { return fullscreenHost.fullscreenElement??fullscreenDocument.webkitFullscreenElement }
const fullscreen=toggle(app,'fullscreen',false,async()=>{
  const expanded=document.documentElement.classList
  try {
    if (fullElement()) {
      if (fullscreenHost.exitFullscreen) await fullscreenHost.exitFullscreen()
      else fullscreenDocument.webkitExitFullscreen?.()
    } else if (expanded.contains('expanded-game')) expanded.remove('expanded-game')
    else if (fullscreenRoot.requestFullscreen && fullscreenHost.fullscreenEnabled) await fullscreenRoot.requestFullscreen()
    else if (fullscreenRoot.webkitRequestFullscreen) fullscreenRoot.webkitRequestFullscreen()
    else expanded.add('expanded-game')
  } catch {
    if (!fullElement()) expanded.toggle('expanded-game')
  }
  syncFullscreen()
})
function syncFullscreen() { fullscreen.set(Boolean(fullElement())||document.documentElement.classList.contains('expanded-game')) }
fullscreenHost.addEventListener('fullscreenchange',syncFullscreen)
fullscreenHost.addEventListener('webkitfullscreenchange',syncFullscreen)

// ---- What is on screen
function inMatch() { return state==='local'||state==='online' }
function keyRows():KeyRow[] {
  const key=(slot:number)=>(action:Action)=>controller.keyName(action,slot)
  if (device.value==='2p') return [{team:0,move:'WASD',key:key(0)},{team:1,move:'↑ ← ↓ →',key:key(1)}]
  return [{move:device.value==='gamepad'?t('Cần trái'):'WASD',key:key(0)}]
}
function syncTurn() {
  const button=ui.el('turn'),phone=shell()
  button.hidden=!phone?.upright
  button.setAttribute('aria-pressed',String(Boolean(phone?.turned)))
}
if (shell()) shell()!.onchange=syncTurn
ui.el('turn').onclick=()=>shell()?.toggle()
function refresh() {
  const active=inMatch()
  shell()?.setPlaying(active)
  syncTurn()
  controller.setEnabled(active && !controls.open && !modeFinished)
  ui.el('lobby').hidden=active
  ui.el('hints').hidden=controller.showsTouch
  ui.el('touch').hidden=!active || !controller.showsTouch
  ui.keyStrip(keyRows())
  setIcon(ui.el('pause'),state==='online'?'settings':'pause')
  const name=t(state==='online'?'Cài đặt':'Tạm dừng')
  ui.el('pause').title=name
  ui.el('pause').setAttribute('aria-label',name)
  app.classList.toggle('playing',active)
}
const framed=()=>game.set('setPhotoFrame',ui.photoFrame())
const resized=new ResizeObserver(framed)
for (const part of [app,...app.querySelectorAll('.dock,.headline,.result-card,.tools')]) resized.observe(part)

function resetMatch() {
  replay.reset()
  goals.reset()
  game.reset()
  olderClips=new Set(replay.library)
  earned={match:0,win:0,goals:0,goalCount:0,skills:0,drill:0,daily:0}
  fallback=false
  lastEvent=0
  lastProgressEvent=0
  calloutUntil=0
  countdownUntil=0
  modeFinished=false
  resultRecorded=false
  halftimeAnnounced=false
  drill=null
  trainingStars=0
  secondPlayer=null
}
function openLobby() {
  const page=training===null?'play':'training'
  online.disconnect()
  state='lobby'
  resetMatch()
  training=null
  local=makeMatch(format,venue)
  lastRendered=local
  player=formats[format].count-1
  ui.status('')
  club.open(page)
  club.refresh()
  refresh()
}
function startLocal() {
  online.disconnect()
  game.unlockAudio()
  resetMatch()
  ;(document.activeElement as HTMLElement|null)?.blur()
  local=makeMatch(format,venue)
  player=formats[format].count-1
  if (training===0) {
    const trainee=local.players[player]
    local.ball.owner=null;local.ball.x=trainee.x+1.35;local.ball.z=trainee.z+.35;local.ball.lock=10
  }
  if (training!==null) drill=new Drill(training)
  trainingStartedAt=performance.now()
  state='local'
  refresh()
}
ui.el('solo').onclick=()=>{
  training=null
  startLocal()
}
ui.el('training-start').onclick=()=>{
  training=club.drill
  startLocal()
}
ui.el('round-back').onclick=openLobby
ui.el('round-next').onclick=startLocal
const ownClips=()=>replay.library.filter(clip=>clip.kind==='goal' && !olderClips.has(clip))
ui.el('round-review').onclick=()=>replay.open(replay.library.indexOf(ownClips()[0]))

// ---- Rooms
ui.el('friends-open').onclick=()=>{
  ui.status('')
  friends.showModal()
}
function connect(code?:string) {
  game.unlockAudio()
  resetMatch()
  training=null
  state='connecting'
  onlineRound=0
  ui.status('Đang kết nối…')
  if (code) online.join(code)
  else online.create(format,venue)
  refresh()
}
ui.el('create').onclick=()=>connect()
ui.el<HTMLFormElement>('join').onsubmit=event=>{
  event.preventDefault()
  const code=ui.el<HTMLInputElement>('join-code').value.trim().toUpperCase()
  if (!/^[A-Z2-9]{6}$/.test(code)) return ui.status('Mã phòng cần đủ 6 ký tự.')
  connect(code)
}
friends.addEventListener('close',()=>{ if (state==='connecting') openLobby() })
const copyRoom=async()=>{
  if (state!=='online'||!online.code) return
  try {
    await navigator.clipboard.writeText(online.code)
    ui.toast(t('Đã chép mã phòng.'))
  } catch { ui.toast(t('Mã phòng {code}',{code:online.code}),9000) }
}
ui.el('room-code').onclick=()=>void copyRoom()

// ---- Pause and settings
const stopped=()=>state==='local' && (controls.open || countdownUntil>0)
function openSettings() {
  if (controls.open) return
  game.unlockAudio()
  countdownUntil=0
  controls.dataset.from=state
  ui.el('pause-title').textContent=t(state==='local'?'Tạm dừng':'Cài đặt')
  const live=lastRendered
  ui.el('pause-score').textContent=state==='online'
    ?t('Trận online vẫn đang chạy.')
    :t('{home} {score} {away}, còn {time}',{home:t(teamNames[0]),away:t(teamNames[1]),score:live.score.join('–'),time:clock(live.remainingTicks,clockRate)})
  ui.el('restart').hidden=state==='online'
  ui.el('room-code').hidden=state!=='online'
  ui.el('room-code').textContent=t('Chép mã {code}',{code:online.code})
  controls.showModal()
  showBindings()
  refresh()
}
ui.el('pause').onclick=openSettings
ui.el('settings').onclick=openSettings
for (const id of ['resume','settings-close']) ui.el(id).onclick=()=>controls.close()
controls.addEventListener('pointerdown',event=>{ if (event.target===controls && state==='lobby') controls.close() })
ui.el('restart').onclick=()=>{
  controls.close()
  startLocal()
}
ui.el('leave').onclick=()=>{
  controls.close()
  openLobby()
}
controls.addEventListener('close',()=>{
  waiting=undefined
  // Three beats to find the ball again. Not needed when nothing is moving anyway.
  if (state==='local' && controls.dataset.from==='local' && local.tick && !modeFinished && !local.pause && !replay.active) countdownUntil=performance.now()+3*beat
  controls.dataset.from=''
  refresh()
})
function openTab(name:string) {
  for (const tab of controls.querySelectorAll<HTMLElement>('[data-tab]')) {
    const on=tab.dataset.tab===name
    tab.setAttribute('aria-selected',String(on))
    tab.tabIndex=on?0:-1
    ui.el('panel-'+tab.dataset.tab).hidden=!on
  }
}
const tabs=[...controls.querySelectorAll<HTMLElement>('[data-tab]')]
tabs.forEach((tab,index)=>{
  tab.onclick=()=>openTab(tab.dataset.tab!)
  tab.onkeydown=event=>{
    const move=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0
    if (!move) return
    const next=tabs[(index+move+tabs.length)%tabs.length]
    openTab(next.dataset.tab!)
    next.focus()
  }
})
openTab('input')

/** The key button waiting for its new key. */
let waiting:{slot:number;action:Action}|undefined
function showBindings(message='') {
  const mode=device.value,slots=mode==='2p'?[0,1]:mode==='keys'?[0]:[]
  const move={keys:'WASD hoặc phím mũi tên','2p':'Xanh dùng WASD, Cam dùng phím mũi tên',gamepad:'Cần trái hoặc phím chữ thập',touch:'Kéo cần tròn trên màn hình'}[mode]
  const row=(art:string,name:string,hint:string)=>{
    const line=document.createElement('div')
    line.className='binding'
    line.innerHTML=art+'<b></b><span></span>'
    line.querySelector('b')!.textContent=t(name)
    line.lastElementChild!.textContent=t(hint)
    return line
  }
  ui.el('bindings').replaceChildren(row('','Di chuyển',move),...actionOrder.map(action=>{
    const line=row(actionArt(action),actionNames[action],actionHints[action])
    for (const slot of slots) {
      const button=document.createElement('button'),key=controller.keyName(action,slot),asking=waiting?.slot===slot && waiting.action===action
      button.type='button'
      button.className='button key-button'
      button.textContent=asking?t('Nhấn phím…'):key
      button.setAttribute('aria-pressed',String(asking))
      button.setAttribute('aria-label',t('Đổi phím {action}, đang là {key}',{action:t(actionNames[action]),key}))
      if (mode==='2p') button.dataset.team=String(slot)
      button.onclick=()=>{
        waiting=asking?undefined:{slot,action}
        showBindings()
        ui.el('bindings').querySelector<HTMLElement>('.key-button[aria-pressed="true"]')?.focus()
      }
      line.append(button)
    }
    if (mode==='gamepad') {
      const cap=document.createElement('kbd')
      cap.textContent=controller.keyName(action)
      line.append(cap)
    }
    return line
  }))
  ui.el('binding-foot').hidden=!slots.length
  ui.el('binding-note').textContent=message?t(message):t('Bấm vào một phím để đổi.')
  ui.el('touch-options').hidden=mode!=='touch' && !overlay.on
  ui.el('overlay-option').hidden=mode==='touch'
  ui.el('capture-option').hidden=!slots.length
  club.choose(club.drill)
}
ui.el('binding-reset').onclick=()=>{
  controller.resetKeys()
  waiting=undefined
  showBindings('Đã về phím mặc định.')
  refresh()
}
window.addEventListener('keydown',event=>{
  if (!controls.open || !waiting) return
  event.preventDefault()
  event.stopImmediatePropagation()
  const {slot,action}=waiting
  waiting=undefined
  const done=event.code==='Escape' || controller.remap(slot,action,event.code)
  showBindings(done?'':'Phím này đang dùng để di chuyển. Chọn phím khác.')
  const buttonsShown=[...ui.el('bindings').querySelectorAll<HTMLElement>('.key-button')]
  buttonsShown[actionOrder.indexOf(action)*(device.value==='2p'?2:1)+slot]?.focus()
},true)
window.addEventListener('keydown',event=>{
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !inMatch() || controls.open || replay.visible || modeFinished) return
  if (event.code==='KeyC' && !controller.uses('KeyC')) nextCamera()
  if (event.code==='Escape' || event.code==='KeyP' && !controller.uses('KeyP')) {
    event.preventDefault()
    openSettings()
  }
})
showBindings()
club.open('play')
refresh()
onLanguageChange(()=>{
  syncSound()
  showBindings()
  refresh()
  resultShown=''
})

// ---- Play
let previous=performance.now()
let remainder=0
// Buttons still held from the last kick must be let go before the pad can choose.
let padReady=false
let startHeld=false
function padChoice() {
  const pressed=readGamepad(0).buttons
  if (!pressed) padReady=true
  else if (padReady && pressed&buttons.pass) startLocal()
  else if (padReady && pressed&buttons.shot) openLobby()
}
function padPause() {
  const held=device.value==='gamepad' && startPressed()
  if (held && !startHeld) {
    if (controls.open) controls.close()
    else if (inMatch() && !replay.visible && !modeFinished) openSettings()
  }
  startHeld=held
}
function announce(text:string,now=performance.now()) {
  ui.say(text)
  calloutUntil=now+2200
}
const once=()=>{
  if (modeFinished) {
    if (device.value==='gamepad' && !replay.active && !controls.open && !ui.el('result').hidden) padChoice()
    return
  }
  padReady=false
  if (stopped() || state==='local' && replay.active) {
    controller.sample()
    return
  }
  const sampled=controls.open?undefined:controller.sample()
  const input=(replay.active||lastRendered.pause>0)&&sampled?{...idle,seq:sampled.seq}:sampled
  if (state==='connecting'||state==='online') {
    online.update(input??{x:0,z:0,buttons:0,seq:0})
    const match=online.match
    if (state==='online' && match && match.round!==onlineRound) {
      onlineRound=match.round
      halftimeAnnounced=halfOf(match)===2
      olderClips=new Set(replay.library)
    }
    if (state==='online' && match && match.remainingTicks>0 && !halftimeAnnounced && halfOf(match)===2) {
      halftimeAnnounced=true
      announce(t('Hết hiệp 1'))
    }
    if (online.status==='connected' && state==='connecting' && online.player!==null) {
      game.reset()
      state='online'
      friends.close()
      ;(document.activeElement as HTMLElement|null)?.blur()
      if (match) {
        venueChoice.set(match.venue)
        game.set('setVenue',match.venue)
      }
      player=online.player
      lastEvent=match?.event?.id??0
      refresh()
    } else if (online.status==='offline') {
      const reason=online.error
      if (state==='online' && match) {
        local=structuredClone(match)
        state='local'
        fallback=true
        resultRecorded=false
        lastProgressEvent=local.event?.id??0
        refresh()
      } else {
        state='lobby'
        refresh()
        ui.status(reason||'Không thể kết nối. Có thể chơi với máy.')
      }
    }
  }
  // The players are not on the pitch yet, so the match has not begun.
  if (state!=='local' || !game.ready(local)) return
  const humans=new Map<number,InputState>()
  const primaryInput=input??idle
  humans.set(player,primaryInput)
  let secondaryInput=idle
  if (device.value==='2p' || device.value==='gamepad' && [...(navigator.getGamepads?.()??[])].filter(p=>p?.connected).length>1) {
    const count=formats[local.format].count
    secondPlayer??=local.players[player].team===0?count*2-1:count-1
    secondaryInput=controller.sample(1)
    humans.set(secondPlayer,secondaryInput)
  } else secondPlayer=null
  const previousRemaining=local.remainingTicks
  // Teammates keep their own level; two people against each other both get the chosen one. Drills are played against the easiest.
  const rivals=training===null?difficulty.value:'rookie'
  const both=secondPlayer!==null && local.players[secondPlayer].team!==local.players[player].team
  step(local,botInputs(local,humans,both?rivals:local.players[player].team===0?['mate',rivals]:[rivals,'mate']))
  goals.record(local)
  if (!halftimeAnnounced && local.remainingTicks>0 && halfOf(local)===2) {
    halftimeAnnounced=true
    announce(t('Hết hiệp 1'))
  }
  if (local.event && local.event.id>lastProgressEvent) {
    lastProgressEvent=local.event.id
    const event=local.event
    const mine=event.team===local.players[player].team
    const earn=(part:'goals'|'skills',xp:number)=>{
      profile.xp+=xp
      earned[part]+=xp
    }
    if (mine && event.kind==='goal') {profile.goals++;profile.dailyProgress++;earned.goalCount++;earn('goals',15)}
    const own=event.actor===player
    if (own && event.kind==='bicycle') {profile.bicycle++;earn('skills',35)}
    if (own && event.kind==='pass') {profile.passes++;earn('skills',2)}
    if (own && event.kind==='chip') {profile.chips++;earn('skills',3)}
    if (claimDaily(profile)) {
      earned.daily+=100
      ui.toast(t('Xong thử thách ngày! Nhận 100 XP và Vệt bóng vàng.'),4500)
    }
    saveCareer()
  }
  if (previousRemaining>0 && local.remainingTicks===0) {
    recordResult()
    modeFinished=true
    finishedAt=performance.now()
    controller.setEnabled(false)
  }
  if (drill && !trainingStars && drill.observe(local,player)) finishTraining()
  const receiver=local.ball.owner===null?undefined:local.players[local.ball.owner]
  if (receiver && !receiver.keeper && !local.pause) {
    if (receiver.team===local.players[player].team && receiver.id!==player) {
      receiver.held=primaryInput.buttons
      player=receiver.id
    } else if (secondPlayer!==null && receiver.team===local.players[secondPlayer].team && receiver.id!==secondPlayer) {
      receiver.held=secondaryInput.buttons
      secondPlayer=receiver.id
    }
  }
}
/** Saves the career and shows any outfit it has just opened. */
function saveCareer() {
  for (const id of unlockEarned(profile)) ui.toast(t('Mở khóa {name}! Xem trong Câu lạc bộ.',{name:t(cosmetics.find(item=>item.id===id)!.name)}),4500)
  saveProfile(profile)
}
function finishTraining() {
  if (training===null||trainingStars) return
  const elapsed=(performance.now()-trainingStartedAt)/1000
  trainingStars=elapsed<=15?3:elapsed<=35?2:1
  profile.drillStars[training]=Math.max(profile.drillStars[training],trainingStars)
  const reward=trainingStars*25
  earned.drill+=reward
  profile.xp+=reward;profile.seasonPoints+=trainingStars*10
  if (training===8 && !profile.unlocked.includes('bicycle-legend')) profile.unlocked.push('bicycle-legend')
  saveCareer()
}
function recordResult() {
  if (resultRecorded) return
  resultRecorded=true
  const mine=local.players[player].team
  const won=local.score[mine]>local.score[mine===0?1:0]
  earned.match=40
  earned.win=Number(won)*40
  profile.wins+=Number(won);profile.xp+=earned.match+earned.win
  profile.seasonPoints+=local.score[mine]*10+Number(won)*30
  saveCareer()
}

let resultShown=''
/** The result card, once the whistle has been heard and any replay is over. */
function showResult(match:Match,now:number,watching:boolean) {
  const over=state==='local'?modeFinished && now-finishedAt>1400:state==='online' && match.restartTicks>0
  const key=over && !watching?`${match.round} ${match.tick>0} ${ownClips().length}`:''
  const wait=ui.el('next-round')
  if (key && state==='online') wait.textContent=t('Trận mới sau {seconds} giây',{seconds:Math.ceil(match.restartTicks/hz)})
  if (key===resultShown) return Boolean(key)
  resultShown=key
  wait.hidden=state!=='online'
  ui.el('round-next').hidden=state==='online'
  ui.showResult(key?{
    match,goals:goals.goals,rate:clockRate,venue:venueNames[match.venue],clips:ownClips().length,
    xp:state==='online'?undefined:{level:level(profile),inLevel:xpInLevel(profile),parts:[
      ['Trận',earned.match],['thắng',earned.win],['{count} bàn',earned.goals,earned.goalCount],['kỹ thuật',earned.skills],['bài tập',earned.drill],['thử thách ngày',earned.daily]]},
  }:undefined)
  framed()
  if (key && state==='local' && !matchMedia('(pointer: coarse)').matches) ui.el('round-next').focus({preventScroll:true})
  return Boolean(key)
}
function showNote() {
  if (state==='online') {
    if (online.status==='reconnecting') ui.note(t('Đang kết nối lại…'))
    else ui.note(t('Phòng {code}',{code:online.code}),t('Chép mã'),()=>void copyRoom())
  } else if (fallback) ui.note(t('Mất kết nối. Đang chơi với máy.'))
  else if (training===null) ui.note('')
  else {
    const {name,task}=drills[training]
    if (trainingStars) ui.note(t('Xong bài {name}: {stars} sao, +{xp} XP',{name:t(name),stars:trainingStars,xp:trainingStars*25}),t('Chọn bài khác'),openLobby)
    else if (drill?.next) ui.note(t('{name}: giờ tới {action}',{name:t(name),action:t(actionNames[drill.next as Action])}))
    else ui.note(`${t(name)}: ${t(task)}`)
  }
}
function frame(now:number) {
  // The first frame can carry a time from before this module loaded, and springs blow up on negative steps.
  const elapsed=Math.min(.1,Math.max(0,(now-previous)/1000))
  previous=now
  padPause()
  if (countdownUntil && performance.now()>=countdownUntil) countdownUntil=0
  const count=ui.el('countdown'),left=Math.ceil((countdownUntil-performance.now())/beat)
  count.hidden=!countdownUntil
  if (countdownUntil && count.textContent!==String(left)) count.textContent=String(left)
  remainder+=elapsed
  while (remainder>=1/hz) {once();remainder-=1/hz}
  if (state!=='online') lastRendered=local
  else lastRendered=online.draw()??lastRendered
  const secondary=state==='local'?secondPlayer:null
  const playing=inMatch()
  const live=state==='online'?online.match??lastRendered:lastRendered
  // Online play cannot wait, so a replay gives way as soon as the ball is live again.
  if (state==='online' && replay.active && !live.pause && live.remainingTicks>0) replay.skip()
  if (playing) replay.record(live,state==='online')
  if (state==='online') goals.record(live)
  if (autoSkip.on && state==='online' && replay.active && !replay.engaged) {
    online.voteSkip()
    replay.skip()
  }
  const wasReplaying=replay.active
  let highlight=replay.draw(stopped()?0:elapsed)
  // Offline the goal gets its short celebration, then play restarts without the clip.
  if (autoSkip.on && replay.visible && !replay.engaged) {
    closeReplay()
    highlight=null
  }
  if (wasReplaying && !replay.active) closeReplay()
  // With nothing left to watch, or nothing recorded, this player is ready to play on.
  if (state==='online' && !replay.active) online.voteSkip()
  const votes=state==='online'?online.skip:null,voting=Boolean(votes && votes[1]>1 && votes[0]>0)
  ui.skipVotes(voting?votes:null,online.voted,replay.visible || votes?.[0]===votes?.[1])
  refreshReplay()
  const result=playing && showResult(live,now,replay.active)
  if (!playing && resultShown) {
    resultShown=''
    ui.showResult(undefined)
    framed()
  }
  ui.el('hud').hidden=!playing || Boolean(highlight) || result
  ui.el('highlights').hidden=!replay.library.length || state==='online' && !live.pause && live.remainingTicks>0
  document.documentElement.classList.toggle('reviewing',Boolean(highlight)||result)
  game.set('setSecondPlayer',secondary)
  game.render(highlight??lastRendered,player,elapsed,(!playing||result)&&!highlight,highlight?replay.cameraShot:undefined,stopped())
  document.documentElement.classList.toggle('building',playing && !game.ready(lastRendered))
  const runner=lastRendered.players[player]
  if (runner) controller.energy(runner.stamina,runner.tired)
  ui.updateToast(now)
  const callout=ui.el('action-callout')
  callout.hidden=Boolean(highlight)||result||now>calloutUntil||!playing
  ui.el('goal').hidden=true
  if (playing) {
    ui.score(lastRendered,clockRate)
    ui.playerCards(lastRendered,player,secondary)
    showNote()
    if (!highlight && !result) ui.celebration(lastRendered,lastRendered.remainingTicks===0)
    const event=lastRendered.event
    if (event && event.id>lastEvent) {
      lastEvent=event.id
      if (event.kind!=='goal'&&(event.kind==='bicycle'||event.kind==='save'||event.actor===player)) {
        ui.say(t(callouts[event.kind]),event.kind,event.actor===undefined?undefined:playerName(lastRendered,event.actor))
        speaker=event.actor
        calloutUntil=now+(event.kind==='bicycle'?1800:event.kind==='shot'?950:1100)
      }
      if (event.kind==='goal'||event.kind==='bicycle'||event.kind==='shot') void pulse(event.kind)
    }
  }
  if (!callout.hidden && callout.dataset.kind) ui.pointBubble(speaker===undefined?undefined:game.screenPoint(speaker))
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
if (import.meta.env.DEV) Object.assign(window,{__kicks:{get game() {return game.scene},replay,online,match:()=>local}})
