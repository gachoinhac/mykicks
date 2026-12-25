import { buttons, type Action, type InputState } from '../../../shared/types'
import { clamp } from '../../../shared/physics'
import {icon} from '../ui/icons'
import './touch.css'

const football='<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#17273d" d="m20 13 7 5-2.700 8h-8.600L13 18zM20-1l7 4-7 5-7-5zM41 15l-2 9-6-5 2-8zM-1 15l2 9 6-5-2-8zM31 38l-8 2 1-7 7-3zM9 38l8 2-1-7-7-3z"/><path stroke="#17273d" stroke-width="1.800" d="M20 8v5M27 18l6-1M24.300 26l1 6M15.700 26l-1 6M13 18l-6-1"/></svg>'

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
    this.stick.setAttribute('aria-label','Cần điều hướng')
    this.knob.className = 'touch-knob'
    this.knob.innerHTML = football
    this.stick.innerHTML = icon('previous').repeat(4)
    this.stick.append(this.knob)
    const row = document.createElement('div')
    row.className = 'touch-actions'
    for (const action of actions) {
      const element = document.createElement('button')
      element.type = 'button'
      element.className = 'touch-button touch-' + action
      element.innerHTML = icon(action)
      const name = document.createElement('span')
      name.textContent = action.toUpperCase()
      element.append(name)
      element.setAttribute('aria-label',action.toUpperCase())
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
