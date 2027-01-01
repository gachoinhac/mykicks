import { buttons, type Action, type InputState } from '../../../shared/types'
import { clamp } from '../../../shared/physics'
import {buttonArt,knobArt,stickArt} from './touchArt'
import { actionNames } from '../ui/labels'
import { onLanguageChange, t } from '../ui/i18n'
import './touch.css'

const actions: Action[] = ['dash','thru','chip','pass','shot']

export class Touch {
  private readonly panel = document.createElement('div')
  private readonly stick = document.createElement('div')
  private readonly knob = document.createElement('span')
  private readonly abort = new AbortController()
  private readonly active = new Map<number,Action>()
  private readonly keys = new Map<Action,HTMLButtonElement>()
  private latched = 0
  private stickPointer: number | null = null
  private x = 0
  private z = 0

  constructor(root: HTMLElement) {
    const options = {signal:this.abort.signal}
    this.panel.className = 'touch-controls'
    this.panel.hidden = true
    this.stick.className = 'touch-stick'
    this.stick.setAttribute('role','img')
    this.knob.className = 'touch-knob'
    this.knob.innerHTML = knobArt
    this.stick.innerHTML = stickArt
    this.stick.append(this.knob)
    const row = document.createElement('div')
    row.className = 'touch-actions'
    for (const action of actions) {
      const element = document.createElement('button')
      element.type = 'button'
      element.className = 'touch-button touch-' + action
      element.innerHTML = buttonArt(action)
      const name = document.createElement('span')
      const cap = document.createElement('kbd')
      cap.hidden = true
      element.append(name,cap)
      element.addEventListener('click',event => {
        if (event.detail===0) this.latched |= buttons[action]
      },options)
      element.addEventListener('pointerdown', event => {
        if (event.button !== 0) return
        event.preventDefault()
        if (!capture(element,event.pointerId)) return
        this.active.set(event.pointerId,action)
        this.latched |= buttons[action]
        this.refreshButtons()
      },options)
      element.addEventListener('lostpointercapture',event => this.release(event.pointerId),options)
      element.addEventListener('contextmenu',event => event.preventDefault(),options)
      this.keys.set(action,element)
      row.append(element)
    }
    this.stick.addEventListener('pointerdown',event => {
      if (event.button !== 0 || this.stickPointer !== null) return
      event.preventDefault()
      if (!capture(this.stick,event.pointerId)) return
      this.stickPointer = event.pointerId
      this.move(event)
    },options)
    this.stick.addEventListener('pointermove',event => this.move(event),options)
    this.stick.addEventListener('lostpointercapture',event => this.release(event.pointerId),options)
    window.addEventListener('pointerup',event => this.release(event.pointerId),options)
    window.addEventListener('pointercancel',event => this.release(event.pointerId),options)
    this.stick.addEventListener('contextmenu',event => event.preventDefault(),options)
    for (const event of ['blur','resize','orientationchange','pagehide']) {
      window.addEventListener(event,() => this.clear(),options)
    }
    screen.orientation?.addEventListener('change',() => this.clear(),options)
    document.addEventListener('visibilitychange',() => {
      if (document.hidden) this.clear()
    },options)
    matchMedia('(orientation: portrait)').addEventListener('change',() => this.clear(),options)
    this.panel.append(this.stick,row)
    root.append(this.panel)
    this.options('left',56)
    onLanguageChange(() => this.translate())
    this.translate()
  }

  private translate() {
    this.stick.setAttribute('aria-label',t('Cần điều khiển'))
    for (const [action,key] of this.keys) {
      key.querySelector('span')!.textContent = t(actionNames[action])
      key.setAttribute('aria-label',t(actionNames[action]))
    }
  }

  private release(pointer:number) {
    if (pointer === this.stickPointer) this.clearStick()
    if (this.active.delete(pointer)) this.refreshButtons()
  }

  private move(event: PointerEvent) {
    if (event.pointerId !== this.stickPointer) return
    const box = this.stick.getBoundingClientRect()
    if (!box.width) return
    const radius = box.width*.36
    const dx = event.clientX-box.left-box.width/2
    const dy = event.clientY-box.top-box.height/2
    const factor = Math.max(Math.hypot(dx,dy),radius)
    this.x = dx/factor
    this.z = dy/factor
    this.knob.style.translate = this.x*radius + 'px ' + this.z*radius + 'px'
  }

  private clearStick() {
    const pointer = this.stickPointer
    this.stickPointer = null
    this.x = this.z = 0
    this.knob.style.translate = ''
    if (pointer !== null && this.stick.hasPointerCapture(pointer)) this.stick.releasePointerCapture(pointer)
  }

  private refreshButtons() {
    const pressed = new Set(this.active.values())
    for (const [action,key] of this.keys) key.classList.toggle('pressed',pressed.has(action))
  }

  setVisible(visible: boolean) {
    this.panel.hidden = !visible
    if (!visible) this.clear()
  }

  options(side:'left'|'right',size:number) {
    this.clear()
    this.panel.dataset.side = side
    this.panel.style.setProperty('--touch-size',clamp(Number.isFinite(size) ? size : 56,42,76)+'px')
  }

  label(key:(action:Action)=>string) {
    for (const [action,element] of this.keys) {
      const cap = element.querySelector('kbd')!
      cap.textContent = key(action)
      cap.hidden = !cap.textContent
    }
  }

  /** Shows how much dash energy is left around the dash button. */
  energy(level:number,tired:boolean) {
    const key = this.keys.get('dash')!
    key.style.setProperty('--energy',level.toFixed(2))
    key.classList.toggle('tired',tired)
  }

  read(): Omit<InputState,'seq'> {
    let mask = this.latched
    this.latched = 0
    for (const action of this.active.values()) mask |= buttons[action]
    return {x:this.x,z:this.z,buttons:mask}
  }

  clear() {
    this.clearStick()
    for (const [pointer,action] of this.active) {
      const key = this.keys.get(action)
      if (key?.hasPointerCapture(pointer)) key.releasePointerCapture(pointer)
    }
    this.active.clear()
    this.latched = 0
    this.refreshButtons()
  }

  destroy() {
    this.clear()
    this.abort.abort()
    this.panel.remove()
  }
}

function capture(element:HTMLElement,pointer:number) {
  try {
    element.setPointerCapture(pointer)
    return true
  } catch {
    return false
  }
}
