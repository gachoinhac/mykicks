import type {GoalReplay,ReplayAngle} from '../game/goalReplay'
import {replayAngles} from '../game/goalReplay'
import {icon,setIcon,type IconName} from './icons'
import {t} from './i18n'

export const angleNames:Record<ReplayAngle,string>={cinema:'Điện ảnh',tv:'Truyền hình',goal:'Sau khung thành',ball:'Theo bóng',free:'Tự do'}
const markIcons:Record<string,IconName>={shot:'dash',pass:'pass',chip:'chip',thru:'thru',bicycle:'restart',save:'close',goal:'shot'}

export const replayMarkup=`
  <aside id="replay" class="replay" role="group" aria-label="Phát lại" hidden>
    <div class="replay-head">
      <button id="replay-previous" aria-label="Pha trước" title="Pha trước">${icon('previous')}</button>
      <strong id="replay-title"></strong>
      <button id="replay-next" aria-label="Pha sau" title="Pha sau">${icon('next')}</button>
    </div>
    <div class="replay-line">
      <div id="replay-marks" aria-hidden="true"></div>
      <input id="replay-seek" type="range" min="0" max="1000" value="0" aria-label="Tua đoạn phát lại">
    </div>
    <div class="replay-row">
      <button id="replay-restart" aria-label="Xem lại từ đầu" title="Xem lại từ đầu">${icon('restart')}</button>
      <button id="replay-back" aria-label="Lùi một khung hình" title="Lùi một khung hình">${icon('back')}</button>
      <button id="replay-play" class="replay-main" aria-label="Phát hoặc dừng" title="Phát hoặc dừng">${icon('pause')}</button>
      <button id="replay-forward" aria-label="Tiến một khung hình" title="Tiến một khung hình">${icon('forward')}</button>
      <button id="replay-speed" aria-label="Tốc độ phát" title="Tốc độ phát"></button>
      <button id="replay-angle" aria-label="Góc máy" title="Góc máy"></button>
      <button id="skip-replay" class="replay-skip"><span>Bỏ qua</span><b id="skip-votes"></b></button>
      <label class="replay-auto"><input id="auto-skip" type="checkbox"><span>Tự bỏ qua</span></label>
    </div>
  </aside>`

/** Connects buttons, keys and dragging to the replay. `close` ends it and hands control back to the match. */
export function replayControls(el:<E extends HTMLElement=HTMLElement>(id:string)=>E,replay:GoalReplay,close:()=>void) {
  const seek=el<HTMLInputElement>('replay-seek'),world=el('world')
  const on=(id:string,run:()=>void)=>{ el(id).onclick=run }
  on('replay-restart',()=>replay.restart())
  on('replay-back',()=>replay.step(-1))
  on('replay-forward',()=>replay.step(1))
  on('replay-play',()=>replay.toggle())
  on('replay-speed',()=>replay.cycleSpeed())
  on('replay-angle',()=>replay.cycleAngle())
  on('replay-previous',()=>replay.open(Math.max(0,replay.index-1)))
  on('replay-next',()=>replay.open(Math.min(replay.library.length-1,replay.index+1)))
  on('skip-replay',close)
  seek.oninput=()=>replay.seek(Number(seek.value)/1000)

  const keys:Record<string,()=>void>={
    Space:()=>replay.toggle(),KeyR:()=>replay.restart(),KeyC:()=>replay.cycleAngle(),KeyV:()=>replay.cycleSpeed(),
    ArrowLeft:()=>replay.step(-2),ArrowRight:()=>replay.step(2),Escape:close,Enter:close,
  }
  replayAngles.forEach((angle,i)=>{ keys['Digit'+(i+1)]=()=>replay.setAngle(angle) })
  window.addEventListener('keydown',event=>{
    if (!replay.visible || event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]')) return
    // A focused button keeps its own Enter and Space.
    if (event.target instanceof HTMLButtonElement && (event.code==='Enter'||event.code==='Space')) return
    const run=keys[event.code]
    if (!run) return
    event.preventDefault()
    event.stopImmediatePropagation()
    if (!event.repeat || event.code.startsWith('Arrow')) run()
  },true)

  const pointers=new Map<number,{x:number;y:number}>()
  const spread=()=>{
    const [a,b]=[...pointers.values()]
    return Math.hypot(a.x-b.x,a.y-b.y)
  }
  const zoom=(factor:number)=>{ replay.orbit.zoom=Math.min(20,Math.max(3.5,replay.orbit.zoom*factor)) }
  world.addEventListener('pointerdown',event=>{
    if (!replay.visible) return
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY})
    world.setPointerCapture(event.pointerId)
  })
  world.addEventListener('pointermove',event=>{
    const from=pointers.get(event.pointerId)
    if (!from || !replay.visible) return
    const dx=event.clientX-from.x,dy=event.clientY-from.y
    if (replay.angle!=='free') {
      if (Math.hypot(dx,dy)<6) return
      replay.setAngle('free')
    }
    const before=pointers.size===2?spread():0
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY})
    if (pointers.size===2) return zoom(before/Math.max(1,spread()))
    replay.orbit.yaw-=dx*.0075
    replay.orbit.pitch=Math.min(1.35,Math.max(.05,replay.orbit.pitch+dy*.005))
  })
  for (const name of ['pointerup','pointercancel'] as const) world.addEventListener(name,event=>pointers.delete(event.pointerId))
  world.addEventListener('wheel',event=>{
    if (!replay.visible) return
    event.preventDefault()
    if (replay.angle!=='free') replay.setAngle('free')
    zoom(Math.exp(event.deltaY*.001))
  },{passive:false})

  let shown:unknown
  const write=(id:string,text:string)=>{ if (el(id).textContent!==text) el(id).textContent=text }
  return ()=>{
    const clip=replay.current,visible=replay.visible
    el('replay').hidden=!visible
    el('replay-frame').hidden=!visible
    world.classList.toggle('replay-view',visible)
    if (!clip || !visible) { shown=undefined; pointers.clear(); return }
    if (shown!==clip) {
      shown=clip
      el('replay-marks').replaceChildren(...clip.marks.map(mark=>{
        const pin=document.createElement('i')
        pin.innerHTML=icon(markIcons[mark.kind])
        pin.dataset.team=String(mark.team)
        pin.style.left=replay.place(mark)*100+'%'
        return pin
      }))
    }
    const count=clip.frames[0].players.length/2
    const shirt=clip.scorer===undefined?'':` #${clip.scorer%count+1}`
    write('replay-title',`${t(clip.kind==='goal'?'BÀN THẮNG':'MÓC BÓNG!')} · ${clip.team?'ORANGE':'TEAL'}${shirt} · ${clip.score.join('–')}`)
    el<HTMLButtonElement>('replay-previous').disabled=replay.index<=0
    el<HTMLButtonElement>('replay-next').disabled=replay.index>=replay.library.length-1
    if (document.activeElement!==seek || replay.playing) seek.value=String(Math.round(replay.progress*1000))
    setIcon(el('replay-play'),replay.playing?'pause':'play')
    write('replay-speed',replay.speed==='auto'?t('Tự động'):replay.speed+'×')
    setIcon(el('replay-angle'),'camera',t(angleNames[replay.angle]))
  }
}
