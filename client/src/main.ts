import {buttons, formatIds, idle, type Action, type Format, type InputState, type Match} from '../../shared/types'
import {formats} from '../../shared/formats'
import {hz, makeMatch, step, virtualMatchTicks, watchingGoal} from '../../shared/physics'
import {botInputs} from '../../server/src/botAI'
import {GameScene} from './game/scene'
import {cameraModes,type CameraMode} from './game/camera'
import {screenDocument,shell} from './platform/shell'
import {readSetting,saveSetting} from './platform/settings'
import {GoalReplay} from './game/goalReplay'
import {setClubCosmetic} from './game/rig'
import {Controller} from './input/controller'
import {readGamepad} from './input/gamepad'
import {ClientNet} from './net/clientNet'
import {registerOrientation} from './platform/orientation'
import {pulse} from './platform/haptics'
import {installUpdates} from './platform/swUpdate'
import {notebook} from './ui/notebook'
import {replayControls} from './ui/replayControls'
import {drills,loadProfile,level,xpInLevel,claimDaily,saveProfile,type Difficulty} from './game/progression'
import {onLanguageChange,t} from './ui/i18n'
import {setIcon} from './ui/icons'
import './ui/style.css'
import './ui/paper.css'
import {classmate} from './assets/characters/roster'

const ui=notebook(document.querySelector('#app')!)
const mode=ui.el<HTMLSelectElement>('mode')
const controls=ui.el<HTMLDialogElement>('controls')
const atmosphere=ui.el<HTMLDialogElement>('atmosphere')
const touchOverlay=ui.el<HTMLInputElement>('touch-overlay')
touchOverlay.checked=true
const stick=ui.el<HTMLSelectElement>('stick')
const size=ui.el<HTMLInputElement>('size')
const join=ui.el<HTMLFormElement>('join')
const inputCode=join.querySelector('input')!
const controller=new Controller(ui.el('touch'))
const online=new ClientNet()
const replay=new GoalReplay()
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
const autoSkips=[ui.el<HTMLInputElement>('auto-skip'),ui.el<HTMLInputElement>('auto-skip-setting')]
let autoSkip=readSetting('autoSkip')==='on'
for (const box of autoSkips) {
  box.checked=autoSkip
  box.onchange=()=>{
    autoSkip=box.checked
    for (const other of autoSkips) other.checked=autoSkip
    saveSetting('autoSkip',autoSkip?'on':'off')
    box.blur()
    if (autoSkip && replay.visible) askSkip()
  }
}
ui.el('highlights').onclick=()=>{
  if (replay.visible) askSkip()
  else replay.open(-1)
}
registerOrientation()

let game:GameScene
try {
  game=new GameScene(ui.el('world'))
} catch (error) {
  ui.status('Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt.')
  throw error
}

type Mode='keys'|'2p'|'gamepad'|'touch'
let format:Format='3v3'
let state: 'lobby'|'local'|'connecting'|'online'='lobby'
let local=makeMatch(format)
let selectedMode:Mode=matchMedia('(pointer: coarse)').matches?'touch':'keys'
let night=false
let muted=false
let lastEvent=0
let calloutUntil=0
let speaker:number|undefined
let fallback=false
let lastRendered:Match=local
let player=formats[format].count-1
let pendingBinding:{slot:number;action:Action;button:HTMLButtonElement}|null=null
const profile=loadProfile()
let difficulty:Difficulty='street'
let training:number|null=null
let trainingDone=false
let trainingComboStep=0
let trainingStartedAt=0
let lastProgressEvent=0
let recordedRound=0
let modeFinished=false
let resultRecorded=false
const virtualClockRate=6
let matchDurationTicks=30*60*hz/virtualClockRate
let halftimeAnnounced=false
let onlineHalfRound=0

function refreshCareer() {
  ui.el('career-level').textContent=`LV ${level(profile)}`
  ui.el('career-xp').style.width=`${xpInLevel(profile)/250*100}%`
  ui.el('career-stats').textContent=`${profile.xp} XP · ${profile.wins} thắng · ${profile.goals} bàn`
  const badges=[profile.goals>=1?'First Goal':null,profile.bicycle>=1?'Bicycle Specialist':null,profile.wins>=5?'Five Wins':null,profile.goals>=10?'Goal Machine':null].filter(Boolean)
  ui.el('achievement-list').textContent=`🏅 ${badges.length?badges.join(' · '):'Chưa có huy hiệu'}\n⚽ ${profile.goals} bàn · 🚲 ${profile.bicycle} Bicycle Kick · 🎯 ${profile.passes} chuyền · 🥇 ${profile.chips} CHIP`
  ui.el('season-rank').textContent=`Season ${profile.season} · ${profile.seasonPoints} điểm · Hạng ${profile.seasonPoints>=500?'Vàng':profile.seasonPoints>=200?'Bạc':'Đồng'}`
  ui.el('collection').textContent=`Bộ sưu tập đã mở: ${profile.unlocked.join(', ')}`
  const cosmetic=ui.el<HTMLSelectElement>('cosmetic')
  const choices=[['classic-kit','Classic Kit'],['sunset-ball','Sunset Ball'],['champion-kit','Champion Kit · 10 bàn'],['neon-boots','Neon Boots · 250 XP'],['gold-trail','Gold Trail · Daily']]
  cosmetic.replaceChildren(...choices.map(([id,label])=>{const option=new Option(label,id);option.disabled=!profile.unlocked.includes(id);return option}))
  cosmetic.value=profile.equipped
  ui.el('daily-task').textContent=`Daily: Ghi 3 bàn (${Math.min(3,profile.dailyProgress)}/3) · Thưởng 100 XP + Gold Trail${profile.lastDaily===new Date().toISOString().slice(0,10)?' · Đã nhận':''}`
  const drillSelect=ui.el<HTMLSelectElement>('drill')
  drills.forEach((drill,index)=>{drillSelect.options[index].text=`${String(index+1).padStart(2,'0')} · ${drill[0]} ${'★'.repeat(profile.drillStars[index])}${'☆'.repeat(3-profile.drillStars[index])}`})
}
refreshCareer()
setClubCosmetic(profile.equipped)
game.setBallStyle(profile.equipped)
game.setTrailStyle(profile.equipped)
ui.el<HTMLSelectElement>('cosmetic').onchange=e=>{
  const selected=(e.currentTarget as HTMLSelectElement).value
  if (!profile.unlocked.includes(selected)) return
  profile.equipped=selected;setClubCosmetic(selected);game.setBallStyle(selected);game.setTrailStyle(selected);saveProfile(profile);refreshCareer()
}
ui.el('training-open').onclick=()=>{ui.el('training-panel').hidden=!ui.el('training-panel').hidden;ui.el('club-panel').hidden=true}
ui.el('club-open').onclick=()=>{ui.el('club-panel').hidden=!ui.el('club-panel').hidden;ui.el('training-panel').hidden=true}
ui.el<HTMLSelectElement>('drill').onchange=e=>{const index=Number((e.currentTarget as HTMLSelectElement).value);ui.el('drill-description').textContent=drills[index][1]}
ui.el('training-start').onclick=()=>{
  training=Number(ui.el<HTMLSelectElement>('drill').value);trainingDone=false;trainingStartedAt=performance.now()
  ui.status(`Training ${String(training+1).padStart(2,'0')}: ${drills[training][0]} · Hoàn thành mục tiêu để nhận 3 sao.`)
  startLocal()
}
ui.el<HTMLSelectElement>('difficulty').onchange=e=>difficulty=(e.currentTarget as HTMLSelectElement).value as Difficulty

installUpdates(ui.el('updates'),()=>state==='local'||state==='online'||state==='connecting')
mode.value=selectedMode
controller.setMode(selectedMode)
controller.setTouchOverlay(touchOverlay.checked)
ui.showMatch(false,false,[])
const hints=():[string,string][]=>selectedMode==='2p'
  ?[['WASD','Teal'],['F G H T','Shot · Pass · Chip · Thru'],['↑ ← ↓ →','Orange'],['J K L I','Shot · Pass · Chip · Thru']]
  :selectedMode==='gamepad'
    ?[['L-STICK',t('Di chuyển')],['A','Pass'],['B','Shot'],['LB','Chip'],['RB','Dash'],['LT','Thru']]
    :[['WASD',t('Di chuyển')],['J','Shot'],['K','Pass'],['L','Chip'],['SHIFT','Dash'],['I','Thru']]
function syncTurn() {
  const button=ui.el('turn'),phone=shell()
  button.hidden=!phone?.upright || state==='lobby' || state==='connecting'
  button.setAttribute('aria-pressed',String(Boolean(phone?.turned)))
}
if (shell()) shell()!.onchange=syncTurn
ui.el('turn').onclick=()=>shell()?.toggle()
const refresh=()=>{
  const active=state==='local'||state==='online'
  const canPlay=active&&!controls.open&&!atmosphere.open
  shell()?.setPlaying(active)
  ui.el('view').hidden=!active
  syncTurn()
  controller.setEnabled(canPlay)
  ui.showMatch(active,canPlay&&(selectedMode==='touch'||touchOverlay.checked),hints())
}
touchOverlay.onchange=()=>{
  controller.setTouchOverlay(touchOverlay.checked)
  refresh()
}
const keyCapture=ui.el<HTMLInputElement>('key-capture')
keyCapture.onchange=()=>controller.setKeyCapture(keyCapture.checked)
const info=ui.el('match-note')
info.tabIndex=0
info.role='button'
info.title=t('Sao chép mã phòng khi chơi online')
const copyRoom=async()=>{
  if (state!=='online'||!online.code) return
  try { await navigator.clipboard.writeText(online.code) }
  catch {
    if (!controls.open) controls.showModal()
    refresh()
    const code=ui.el('room-code')
    code.hidden=false
    code.textContent=t('Mã phòng {code}',{code:online.code})
  }
}
info.addEventListener('click',()=>void copyRoom())
info.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ') void copyRoom()})

function openLobby() {
  replay.reset()
  online.disconnect()
  state='lobby'
  game.reset()
  fallback=false
  lastEvent=0
  calloutUntil=0
  ui.status('')
  modeFinished=false
  training=null
  local=makeMatch(format,venue.value as Match['venue'])
  lastRendered=local
  player=formats[format].count-1
  secondPlayer=null
  refresh()
  ui.el('goal').hidden=true
}
function startLocal() {
  replay.reset()
  online.disconnect()
  game.unlockAudio()
  game.reset()
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  fallback=false
  local=makeMatch(format,venue.value as Match['venue'])
  matchDurationTicks=virtualMatchTicks(format,virtualClockRate)
  player=formats[format].count-1
  if (training===0) {
    const trainee=local.players[player]
    local.ball.owner=null;local.ball.x=trainee.x+1.35;local.ball.z=trainee.z+.35;local.ball.lock=10
  }
  secondPlayer=null
  state='local'
  lastEvent=0
  lastProgressEvent=0
  recordedRound=local.round
  modeFinished=false
  resultRecorded=false
  halftimeAnnounced=false
  trainingComboStep=0
  calloutUntil=0
  refresh()
}
function connect(code?:string) {
  replay.reset()
  game.unlockAudio()
  state='connecting'
  modeFinished=false
  onlineHalfRound=0
  fallback=false
  ui.status('Đang kết nối…')
  if (code) online.join(code)
  else online.create(format,venue.value as Match['venue'])
}
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-format]')) button.onclick=()=>{
  const choice=button.dataset.format
  if (!formatIds.includes(choice as Format)) return
  format=choice as Format
  local=makeMatch(format,venue.value as Match['venue'])
  player=formats[format].count-1
  ui.select(format)
}
ui.el('solo').onclick=startLocal
ui.el('home').onclick=openLobby
function playOn() {
  if (training!==null) {trainingDone=false;trainingStartedAt=performance.now()}
  startLocal()
}
ui.el('round-back').onclick=openLobby
ui.el('round-next').onclick=playOn
// Buttons still held from the last kick must be let go before the pad can choose.
let padReady=false
function padChoice() {
  const pressed=readGamepad(0).buttons
  if (!pressed) padReady=true
  else if (padReady && pressed&buttons.pass) playOn()
  else if (padReady && pressed&buttons.shot) openLobby()
}
ui.el('create').onclick=()=>connect()
join.onsubmit=e=>{
  e.preventDefault()
  const code=inputCode.value.trim().toUpperCase()
  if (!/^[A-Z2-9]{6}$/.test(code)) return ui.status('Mã phòng cần đủ 6 ký tự.')
  connect(code)
}
ui.el('night').onclick=()=>{
  atmosphere.showModal()
  refresh()
}
atmosphere.addEventListener('close',refresh)
const daylight=ui.el<HTMLSelectElement>('daylight')
daylight.onchange=()=>{
  night=daylight.value==='night'
  game.setNight(night)
  updateAtmosphere()
}
function updateAtmosphere() {
  const weather=ui.el<HTMLSelectElement>('weather').value
  setIcon(ui.el('night'),weather==='rain'?'rain':weather==='snow'?'snow':night?'moon':'sun')
}
const fullscreen=ui.el<HTMLButtonElement>('fullscreen')
const fullscreenHost=screenDocument()
const fullscreenRoot=fullscreenHost.documentElement as HTMLElement & {webkitRequestFullscreen?:()=>void}
const fullscreenDocument=fullscreenHost as Document & {webkitFullscreenElement?:Element;webkitExitFullscreen?:()=>void}
function fullElement() { return fullscreenHost.fullscreenElement??fullscreenDocument.webkitFullscreenElement }
function syncFullscreen() {
  const active=Boolean(fullElement())||document.documentElement.classList.contains('expanded-game')
  fullscreen.setAttribute('aria-pressed',String(active))
  const name=t(active?'Thoát toàn màn hình':'Toàn màn hình')
  fullscreen.title=name
  fullscreen.setAttribute('aria-label',name)
  setIcon(fullscreen,active?'close':'expand')
}
fullscreen.onclick=async()=>{
  try {
    if (fullElement()) {
      if (fullscreenHost.exitFullscreen) await fullscreenHost.exitFullscreen()
      else fullscreenDocument.webkitExitFullscreen?.()
    } else if (document.documentElement.classList.contains('expanded-game')) {
      document.documentElement.classList.remove('expanded-game')
    } else if (fullscreenRoot.requestFullscreen && fullscreenHost.fullscreenEnabled) {
      await fullscreenRoot.requestFullscreen()
    } else if (fullscreenRoot.webkitRequestFullscreen) {
      fullscreenRoot.webkitRequestFullscreen()
    } else document.documentElement.classList.add('expanded-game')
  } catch {
    if (!fullElement()) document.documentElement.classList.toggle('expanded-game')
  }
  syncFullscreen()
}
fullscreenHost.addEventListener('fullscreenchange',syncFullscreen)
fullscreenHost.addEventListener('webkitfullscreenchange',syncFullscreen)
ui.el('mute').onclick=()=>{
  muted=!muted
  game.setMuted(muted)
  setIcon(ui.el('mute'),muted?'mute':'sound')
  ui.el('mute').setAttribute('aria-pressed',String(muted))
  ui.el('mute').setAttribute('aria-label',t(muted?'Bật âm thanh':'Tắt âm thanh'))
}
ui.el('settings').onclick=()=>{
  game.unlockAudio()
  ui.el('room-code').hidden=state!=='online'
  ui.el('room-code').textContent=t('Mã phòng {code}',{code:online.code})
  controls.showModal()
  refresh()
}
const camera=ui.el<HTMLSelectElement>('camera')
function setCamera(mode:CameraMode) {
  camera.value=mode
  game.setCamera(mode)
  saveSetting('camera',mode)
}
camera.onchange=()=>setCamera(camera.value as CameraMode)
setCamera(cameraModes.find(mode=>mode===readSetting('camera'))??'steady')
function nextCamera() {
  setCamera(cameraModes[(cameraModes.indexOf(camera.value as CameraMode)+1)%cameraModes.length])
  ui.say(t(camera.selectedOptions[0].text))
  calloutUntil=performance.now()+1100
}
ui.el('view').onclick=nextCamera
window.addEventListener('keydown',e=>{
  if (e.code!=='KeyC' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || state!=='local'&&state!=='online' || controls.open || atmosphere.open || controller.uses('KeyC')) return
  nextCamera()
})
const music=ui.el<HTMLInputElement>('music')
music.onchange=()=>game.setMusic(music.checked)
const formationBoard=ui.el<HTMLSelectElement>('formation-board')
formationBoard.onchange=()=>game.setFormationBoard(formationBoard.value as 'kickoff'|'always'|'off')
const weather=ui.el<HTMLSelectElement>('weather')
weather.onchange=()=>{
  game.setWeather(weather.value as 'clear'|'rain'|'snow')
  updateAtmosphere()
}
mode.onchange=()=>{
  selectedMode=mode.value as Mode
  controller.setMode(selectedMode)
  showRemaps()
  refresh()
}
function setTouch(){controller.setTouchOptions(stick.value==='right'?'right':'left',Number(size.value))}
stick.onchange=setTouch
size.oninput=setTouch
const remaps=ui.el('remaps')
function showRemaps() {
  pendingBinding=null
  remaps.replaceChildren()
  if (selectedMode!=='keys' && selectedMode!=='2p') return
  const actions:Action[]=['shot','pass','chip','dash','thru']
  for (let slot=0;slot<(selectedMode==='2p'?2:1);slot++) for (const action of actions) {
    const button=document.createElement('button')
    const label=(selectedMode==='2p'?(slot?'Orange ':'Teal '):'')+action.toUpperCase()
    button.textContent=label
    button.onclick=()=>{
      if (pendingBinding) showRemaps()
      const current=[...remaps.querySelectorAll('button')].find(b=>b.textContent===label)??button
      pendingBinding={slot,action,button:current}
      current.textContent=t('Nhấn phím…')
    }
    remaps.append(button)
  }
}
window.addEventListener('keydown',e=>{
  if (!controls.open || !pendingBinding || e.code==='Escape') return
  e.preventDefault()
  e.stopImmediatePropagation()
  const {slot,action}=pendingBinding
  controller.remap(slot,action,e.code)
  showRemaps()
},true)
controls.addEventListener('close',()=>{showRemaps();refresh()})
showRemaps()
refresh()
onLanguageChange(()=>{
  syncFullscreen()
  info.title=t('Sao chép mã phòng khi chơi online')
  ui.el('mute').setAttribute('aria-label',t(muted?'Bật âm thanh':'Tắt âm thanh'))
  ui.el('room-code').textContent=t('Mã phòng {code}',{code:online.code})
  if (pendingBinding) pendingBinding.button.textContent=t('Nhấn phím…')
})

let previous=performance.now()
let secondPlayer:number|null=null
const venue=ui.el<HTMLSelectElement>('venue')
venue.onchange=()=>game.setVenue(venue.value as 'park'|'street'|'waterfront')
let remainder=0
const once=()=>{
  if (modeFinished) {
    if (selectedMode==='gamepad' && !replay.active && !controls.open && !atmosphere.open) padChoice()
    return
  }
  padReady=false
  if (state==='local' && replay.active) {
    controller.sample()
    return
  }
  const sampled=controls.open?undefined:controller.sample()
  const input=(replay.active||lastRendered.pause>0)&&sampled?{...idle,seq:sampled.seq}:sampled
  if (state==='connecting'||state==='online') {
    online.update(input??{x:0,z:0,buttons:0,seq:0})
    if (state==='online' && online.match && online.match.remainingTicks>0 && online.match.remainingTicks<=virtualMatchTicks(online.match.format)/2 && onlineHalfRound!==online.match.round) {
      onlineHalfRound=online.match.round
      ui.say('HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2')
      ui.el('action-callout').hidden=false
      calloutUntil=performance.now()+2600
    }
    if (online.status==='connected' && state==='connecting' && online.player!==null) {
      game.reset()
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
      state='online'
      if (online.match) {
        venue.value=online.match.venue
        game.setVenue(online.match.venue)
      }
      player=online.player
      lastEvent=online.match?.event?.id??0
      refresh()
    } else if (online.status==='offline') {
      const wasPlaying=state==='online'
      const previousMatch=online.match
      const reason=online.error
      if (wasPlaying && previousMatch) {
        local=structuredClone(previousMatch)
        state='local'
        fallback=true
        refresh()
      } else {
        state='lobby'
        refresh()
        ui.status(reason||'Không thể kết nối. Có thể chơi với máy.')
      }
    }
  }
  // Nobody can see the pitch yet, so the match has not begun.
  if (state!=='local' || !game.ready(local)) return
  const humans=new Map<number,InputState>()
  const primaryInput=input??idle
  humans.set(player,primaryInput)
  let secondaryInput=idle
  if (selectedMode==='2p' || selectedMode==='gamepad' && [...(navigator.getGamepads?.()??[])].filter(p=>p?.connected).length>1) {
    const count=formats[local.format].count
    secondPlayer??=local.players[player].team===0?count*2-1:count-1
    secondaryInput=controller.sample(1)
    humans.set(secondPlayer,secondaryInput)
  } else secondPlayer=null
  const previousRemaining=local.remainingTicks
  step(local,botInputs(local,humans,difficulty))
  if (previousRemaining>0 && local.remainingTicks===0) {
    recordResult()
    modeFinished=true
    controller.setEnabled(false)
    ui.say(local.finishReason==='firstToFive'?'FIRST TO 5 · KẾT THÚC ROUND!':'HẾT GIỜ · FULL TIME')
    ui.el('action-callout').hidden=false
    calloutUntil=performance.now()+3000
  }
  if (!halftimeAnnounced && previousRemaining>matchDurationTicks/2 && local.remainingTicks<=matchDurationTicks/2 && local.remainingTicks>0) {
    halftimeAnnounced=true
    ui.say('HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2')
    ui.el('action-callout').hidden=false
    calloutUntil=performance.now()+2600
  }
  if (local.event && local.event.id>lastProgressEvent) {
    lastProgressEvent=local.event.id
    const event=local.event
    const mine=event.team===local.players[player].team
    if (mine && event.kind==='goal') {profile.goals++;profile.xp+=15;profile.dailyProgress++}
    if (mine && event.kind==='bicycle') {profile.bicycle++;profile.xp+=35}
    if (mine && event.kind==='pass') {profile.passes++;profile.xp+=2}
    if (mine && event.kind==='chip') {profile.chips++;profile.xp+=3}
    if (mine && training===7 && !trainingDone) {
      const combo=['pass','thru','shot']
      if (event.kind===combo[trainingComboStep]) {
        trainingComboStep++
        if (trainingComboStep===combo.length) finishTraining()
        else ui.status(`Combo ${trainingComboStep}/3 · tiếp tục ${combo[trainingComboStep].toUpperCase()}`)
      }
    } else if (mine && training!==null && !trainingDone && training>=2) {
      const expected=['pass','thru','chip','shot','shot','bicycle'][training-2]
      if (event.kind===expected) finishTraining()
    }
    if (claimDaily(profile)) ui.status('Daily Challenge hoàn thành! Đã nhận 100 XP và Gold Trail.')
    saveProfile(profile);refreshCareer()
    if (Math.max(...local.score)>=5) {
      modeFinished=true;controller.setEnabled(false)
      recordResult()
      ui.say('FIRST TO 5 · KẾT THÚC ROUND!')
      ui.el('action-callout').hidden=false
      calloutUntil=performance.now()+3000
    }
  }
  if (training===0 && !trainingDone && local.ball.owner===player) finishTraining()
  if (training===1 && !trainingDone && (primaryInput.buttons&8)!==0 && Math.hypot(local.players[player].vx,local.players[player].vz)>5) finishTraining()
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
function finishTraining() {
  if (training===null||trainingDone) return
  trainingDone=true
  const elapsed=(performance.now()-trainingStartedAt)/1000
  const stars:1|2|3=elapsed<=15?3:elapsed<=35?2:1
  profile.drillStars[training]=Math.max(profile.drillStars[training],stars)
  const reward=stars*25
  profile.xp+=reward;profile.seasonPoints+=stars*10
  if (training===8 && !profile.unlocked.includes('bicycle-legend')) profile.unlocked.push('bicycle-legend')
  saveProfile(profile);refreshCareer()
  ui.status(`Hoàn thành Training ${training+1}: ${drills[training][0]} · ${stars} sao · +${reward} XP`)
}
function recordResult() {
  if (resultRecorded) return
  resultRecorded=true
  const won=local.score[0]>local.score[1]
  profile.wins+=Number(won);profile.xp+=40+Number(won)*40
  profile.seasonPoints+=local.score[0]*10+Number(won)*30
  saveProfile(profile);refreshCareer()
}
function frame(now:number) {
  // The first frame can carry a time from before this module loaded, and springs blow up on negative steps.
  const elapsed=Math.min(.1,Math.max(0,(now-previous)/1000))
  previous=now
  remainder+=elapsed
  while (remainder>=1/hz) {once();remainder-=1/hz}
  if (state==='local'||state==='lobby'||state==='connecting') lastRendered=local
  if (state==='online') lastRendered=online.draw()??lastRendered
  const secondary=state==='local'?secondPlayer:null
  const playing=state==='local'||state==='online'
  const live=state==='online'?online.match??lastRendered:lastRendered
  // Online play cannot wait, so a replay gives way as soon as the ball is live again.
  if (state==='online' && replay.active && !live.pause && live.remainingTicks>0) replay.skip()
  if (playing) replay.record(live,state==='online')
  if (autoSkip && state==='online' && replay.active && !replay.engaged) {
    online.voteSkip()
    replay.skip()
  }
  const wasReplaying=replay.active
  let highlight=replay.draw(elapsed)
  // Offline the goal gets its short celebration, then play restarts without the clip.
  if (autoSkip && replay.visible && !replay.engaged) {
    closeReplay()
    highlight=null
  }
  if (wasReplaying && !replay.active) closeReplay()
  // With nothing left to watch, or nothing recorded, this player is ready to play on.
  if (state==='online' && !replay.active) online.voteSkip()
  const votes=state==='online'?online.skip:null,voting=Boolean(votes && votes[1]>1 && votes[0]>0)
  ui.skipVotes(voting?votes:null,online.voted,replay.visible || votes?.[0]===votes?.[1])
  refreshReplay()
  const canReview=replay.library.length>0 && (state!=='online' || live.pause>0 || live.remainingTicks===0)
  ui.el('highlights').hidden=!canReview
  document.documentElement.classList.toggle('reviewing',Boolean(highlight))
  game.setSecondPlayer(secondary)
  game.render(highlight??lastRendered,player,elapsed,!playing&&!highlight,highlight?replay.cameraShot:undefined)
  document.documentElement.classList.toggle('building',!game.ready(lastRendered))
  const runner=lastRendered.players[player]
  if (runner) controller.energy(runner.stamina,runner.tired)
  ui.score(lastRendered,state==='local'||state==='online'?virtualClockRate:1)
  const callout=ui.el('action-callout')
  callout.hidden=Boolean(highlight)||now>calloutUntil || state==='lobby' || state==='connecting'
  if (state==='local'||state==='online') {
    ui.note(lastRendered,player,state==='online'?(online.status==='reconnecting'?t('Đang kết nối lại…'):t('Phòng {code}',{code:online.code})):fallback?t('Mất kết nối · Chơi với máy'):'',secondary)
    if (state==='local' && training!==null) ui.el('match-note').textContent=`TRAINING ${String(training+1).padStart(2,'0')} · ${drills[training][0]} · ${trainingDone?'3 ★':'Hoàn thành mục tiêu'}`
    else if (state==='local') ui.el('match-note').textContent+=` · HIỆP ${halftimeAnnounced?'2':'1'}/2 · ĐỒNG HỒ ẢO ×${virtualClockRate}`
    else if (state==='online') ui.el('match-note').textContent+=` · HIỆP ${lastRendered.remainingTicks<=virtualMatchTicks(lastRendered.format)/2?'2':'1'}/2 · ĐỒNG HỒ ẢO ×${virtualClockRate}`
    if (highlight) ui.el('goal').hidden=true
    else ui.celebration(lastRendered)
    if (modeFinished) {ui.el('goal').hidden=false;ui.el('goal').textContent=local.finishReason==='firstToFive'?'FIRST TO 5 · KẾT THÚC ROUND!':'HẾT GIỜ · FULL TIME'}
    const event=lastRendered.event
    if (event && event.id>lastEvent) {
      lastEvent=event.id
      const labels={pass:'CHUYỀN!',thru:'CHỌC KHE!',chip:'LỐP BÓNG!',shot:'SÚT!',save:'CẢN PHÁ!',bicycle:'MÓC BÓNG!'} as const
      if (event.kind!=='goal'&&(event.kind==='bicycle'||event.kind==='save'||event.actor===player)) {
        const index=event.actor===undefined?0:event.actor%(lastRendered.players.length/2)
        ui.say(t(labels[event.kind]),event.kind,event.actor===undefined?undefined:`${classmate(event.team===1?1:0,index).name} #${index+1}`)
        speaker=event.actor
        calloutUntil=now+(event.kind==='bicycle'?1800:event.kind==='shot'?950:1100)
      }
      if (event.kind==='goal'||event.kind==='bicycle'||event.kind==='shot') void pulse(event.kind)
      if (event.kind==='bicycle') ui.status('BICYCLE KICK! Highlight đã được ghi lại.')
    }
  }
  ui.roundEnd(state==='local'&&modeFinished)
  if (!callout.hidden && callout.dataset.kind) ui.pointBubble(speaker===undefined?undefined:game.screenPoint(speaker))
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
if (import.meta.env.DEV) Object.assign(window,{__kicks:{game,replay,online,match:()=>local}})
