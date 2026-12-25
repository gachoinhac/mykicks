import { buttons, type Action, type InputState } from '../../../shared/types'

export type Control = Action | 'left' | 'right' | 'up' | 'down'
export type Layout = Record<Control, string[]>

export const keyboardLayouts = {
  keys: {left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],up:['KeyW','ArrowUp'],down:['KeyS','ArrowDown'],shot:['KeyJ','Space'],pass:['KeyK'],chip:['KeyL'],dash:['ShiftLeft','ShiftRight'],thru:['KeyI']},
  teal: {left:['KeyA'],right:['KeyD'],up:['KeyW'],down:['KeyS'],shot:['KeyF'],pass:['KeyG'],chip:['KeyH'],dash:['ShiftLeft'],thru:['KeyT']},
  orange: {left:['ArrowLeft'],right:['ArrowRight'],up:['ArrowUp'],down:['ArrowDown'],shot:['KeyJ'],pass:['KeyK'],chip:['KeyL'],dash:['ShiftRight'],thru:['KeyI']},
} satisfies Record<string, Layout>

export class Keyboard {
  private readonly down = new Set<string>()
  private readonly latched = {keys:new Set<string>(),teal:new Set<string>(),orange:new Set<string>()}
  private readonly abort = new AbortController()
  private readonly maps: Record<keyof typeof keyboardLayouts, Layout> = structuredClone(keyboardLayouts)
  private enabled = new Set<string>()
  capture=true
  active=false

  constructor() {
    const options = {signal:this.abort.signal}
    this.use(['keys'])
    window.addEventListener('keydown', event => {
      if (!this.active || event.ctrlKey || event.metaKey || event.altKey || !this.enabled.has(event.code)) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input,textarea,select,dialog,[role="dialog"]') || event.code === 'Space' && target.closest('button'))) return
      if (this.capture) event.preventDefault()
      if (!event.repeat && !this.down.has(event.code)) {
        for (const pending of Object.values(this.latched)) pending.add(event.code)
      }
      this.down.add(event.code)
    }, options)
    window.addEventListener('keyup', event => this.down.delete(event.code), options)
    window.addEventListener('blur', () => this.clear(), options)
    window.addEventListener('pagehide', () => this.clear(), options)
    screen.orientation?.addEventListener('change', () => this.clear(), options)
    matchMedia('(orientation: portrait)').addEventListener('change', () => this.clear(), options)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clear()
    }, options)
  }

  use(layouts: (keyof typeof keyboardLayouts)[]) {
    this.enabled = new Set(layouts.flatMap(key => Object.values(this.maps[key]).flat()))
    this.clear()
  }

  remap(layout: keyof typeof keyboardLayouts, control: Control, code: string) {
    this.maps[layout][control] = [code]
  }

  uses(code:string) { return this.enabled.has(code) }

  /** Short name of the key that triggers an action, for the caps on the buttons. */
  label(layout: keyof typeof keyboardLayouts, action: Action) {
    const code = this.maps[layout][action][0]
    const names: Record<string,string> = {ShiftLeft:'⇧',ShiftRight:'⇧',Space:'␣',Enter:'↵',Tab:'⇥',Backspace:'⌫',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',
      ControlLeft:'Ctrl',ControlRight:'Ctrl',AltLeft:'Alt',AltRight:'Alt',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backslash:'\\',Minus:'-',Equal:'=',Backquote:'`'}
    return names[code] ?? code.replace(/^(Key|Digit|Numpad)/,'')
  }

  clear() {
    this.down.clear()
    for (const pending of Object.values(this.latched)) pending.clear()
  }

  read(layout: keyof typeof keyboardLayouts): Omit<InputState,'seq'> {
    const held = (control:Control) => this.maps[layout][control].some(code => this.down.has(code))
    const pending = this.latched[layout]
    const mask = (Object.keys(buttons) as Action[]).reduce((result,action) => {
      const active = held(action) || this.maps[layout][action].some(code=>pending.has(code))
      return result | (active ? buttons[action] : 0)
    },0)
    pending.clear()
    return {
      x:Number(held('right'))-Number(held('left')),
      z:Number(held('down'))-Number(held('up')),
      buttons:mask,
    }
  }

  destroy() { this.abort.abort() }
}
