import { idle, type Action, type InputState } from '../../../shared/types'
import { gamepadLabels, readGamepad } from './gamepad'
import { Keyboard, type Control } from './keyboard'
import { Touch } from './touch'

export type InputMode = 'keys' | '2p' | 'gamepad' | 'touch'

export class Controller {
  private readonly keys = new Keyboard()
  private readonly touch: Touch
  private readonly sequences = [0,0]
  private enabled = true
  private touchOverlay=false
  mode: InputMode

  constructor(touchRoot: HTMLElement) {
    this.touch = new Touch(touchRoot)
    this.mode = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys'
    this.setMode(this.mode)
    this.setEnabled(true)
    for (const name of ['gamepadconnected','gamepaddisconnected']) window.addEventListener(name,this.labelButtons)
  }

  setMode(mode: InputMode) {
    this.mode = mode
    this.keys.use(mode === '2p' ? ['teal','orange'] : mode === 'keys' ? ['keys'] : [])
    this.updateTouch()
    this.labelButtons()
  }

  uses(code:string) { return this.keys.uses(code) }

  /** Shows on each button what to press on the device in use. Plain touch needs no hint. */
  private readonly labelButtons = () => {
    const pad = this.mode === 'gamepad' ? gamepadLabels() : undefined
    this.touch.label(action => this.mode === 'touch' ? '' : pad ? pad[action] : this.keys.label(this.mode === '2p' ? 'teal' : 'keys',action))
  }

  setEnabled(enabled:boolean) {
    this.enabled = enabled
    this.keys.active=enabled
    this.clear()
    this.updateTouch()
  }

  setKeyCapture(enabled:boolean) {
    this.keys.capture=enabled
    this.keys.clear()
  }

  setTouchOverlay(enabled:boolean) {
    this.touchOverlay=enabled
    this.updateTouch()
  }

  private updateTouch() {
    this.touch.setVisible(this.enabled && (this.touchOverlay || this.mode==='touch'))
  }

  setTouchOptions(side:'left'|'right',size:number) {
    this.touch.options(side,size)
  }

  remap(slot:number,control:Control,code:string) {
    this.keys.remap(this.mode === '2p' ? slot ? 'orange' : 'teal' : 'keys',control,code)
    this.setMode(this.mode)
  }

  energy(level:number,tired:boolean) { this.touch.energy(level,tired) }

  clear() { this.keys.clear(); this.touch.clear() }

  sample(slot=0): InputState {
    const index = slot === 1 ? 1 : 0
    const seq = ++this.sequences[index]
    if (!this.enabled) return {...idle,seq}
    const input = this.mode === 'touch' ? index ? idle : this.touch.read() :
      this.mode === 'gamepad' ? readGamepad(index) :
        this.mode === '2p' ? this.keys.read(index ? 'orange' : 'teal') :
          index ? idle : this.keys.read('keys')
    const overlay=this.touchOverlay && this.mode!=='touch' && !index?this.touch.read():idle
    // A deliberate drag owns movement while actions from both devices still mix.
    const dragging=Math.hypot(overlay.x,overlay.z)>.12
    const x=dragging?overlay.x:input.x, z=dragging?overlay.z:input.z
    const length=Math.max(1,Math.hypot(x,z))
    return {x:x/length,z:z/length,buttons:input.buttons|overlay.buttons,seq}
  }

  destroy() {
    for (const name of ['gamepadconnected','gamepaddisconnected']) window.removeEventListener(name,this.labelButtons)
    this.keys.destroy(); this.touch.destroy() }
}
