import { buttons, type Action, type InputState } from '../../../shared/types'
import { readSetting, saveSetting } from '../platform/settings'

export type Control = Action | 'left' | 'right' | 'up' | 'down'
export type Layout = Record<Control, string[]>

export const keyboardLayouts = {
  keys: {left:['KeyA','ArrowLeft'],right:['KeyD','ArrowRight'],up:['KeyW','ArrowUp'],down:['KeyS','ArrowDown'],shot:['KeyJ','Space'],pass:['KeyK'],chip:['KeyL'],dash:['ShiftLeft','ShiftRight'],thru:['KeyI']},
  teal: {left:['KeyA'],right:['KeyD'],up:['KeyW'],down:['KeyS'],shot:['KeyF'],pass:['KeyG'],chip:['KeyH'],dash:['ShiftLeft'],thru:['KeyT']},
  orange: {left:['ArrowLeft'],right:['ArrowRight'],up:['ArrowUp'],down:['ArrowDown'],shot:['KeyJ'],pass:['KeyK'],chip:['KeyL'],dash:['ShiftRight'],thru:['KeyI']},
} satisfies Record<string, Layout>
export type LayoutName = keyof typeof keyboardLayouts
export type Maps = Record<LayoutName, Layout>
const actionList = Object.keys(buttons) as Action[]
const steering = ['left','right','up','down'] as const

/** Layouts that are in use at the same time, so a key may appear only once among them. */
const partners = (layout:LayoutName):LayoutName[] => layout === 'keys' ? ['keys'] : ['teal','orange']

/** Gives an action a new key. A key another action had goes the other way; a steering key is refused. */
export function remapKey(maps:Maps,layout:LayoutName,action:Action,code:string) {
  const active = partners(layout)
  if (!code || code === 'Escape' || active.some(name => steering.some(way => maps[name][way].includes(code)))) return false
  const old = maps[layout][action][0]
  if (old === code) return true
  for (const name of active) for (const other of actionList) {
    if ((name !== layout || other !== action) && maps[name][other].includes(code)) maps[name][other] = [old]
  }
  maps[layout][action] = [code]
  return true
}
export const packKeys = (maps:Maps) => JSON.stringify(Object.fromEntries(Object.entries(maps).map(([name,layout]) =>
  [name,Object.fromEntries(actionList.map(action => [action,layout[action]]))])))
/** Reads stored keys over the standard ones and ignores anything that is not a key list. */
export function unpackKeys(raw:string|null):Maps {
  const maps:Maps = structuredClone(keyboardLayouts)
  try {
    const saved = JSON.parse(raw ?? '{}') as Record<string,Record<string,unknown>>
    for (const name of Object.keys(maps) as LayoutName[]) for (const action of actionList) {
      const codes = saved?.[name]?.[action]
      if (Array.isArray(codes) && codes.length && codes.every(code => typeof code === 'string' && /^\w{2,20}$/.test(code))) maps[name][action] = codes
    }
  } catch {}
  return maps
}

export class Keyboard {
  private readonly down = new Set<string>()
  private readonly latched = {keys:new Set<string>(),teal:new Set<string>(),orange:new Set<string>()}
  private readonly abort = new AbortController()
  private maps = unpackKeys(readSetting('keys'))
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

  use(layouts: (LayoutName)[]) {
    this.enabled = new Set(layouts.flatMap(key => Object.values(this.maps[key]).flat()))
    this.clear()
  }

  remap(layout: LayoutName, action: Action, code: string) {
    const taken = remapKey(this.maps,layout,action,code)
    if (taken) saveSetting('keys',packKeys(this.maps))
    return taken
  }
  reset() {
    this.maps = structuredClone(keyboardLayouts)
    saveSetting('keys',packKeys(this.maps))
  }

  uses(code:string) { return this.enabled.has(code) }
  /** True for the keys one player uses, whether or not they are switched on. */
  knows(code:string) { return Object.values(this.maps.keys).some(codes => codes.includes(code)) }

  /** Short name of the key that triggers an action, for the caps on the buttons. */
  label(layout: LayoutName, action: Action) {
    const code = this.maps[layout][action][0]
    const names: Record<string,string> = {ShiftLeft:'Shift',ShiftRight:'Shift',Space:'Space',Enter:'Enter',Tab:'Tab',Backspace:'Back',CapsLock:'Caps',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',
      ControlLeft:'Ctrl',ControlRight:'Ctrl',AltLeft:'Alt',AltRight:'Alt',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backslash:'\\',Minus:'-',Equal:'=',Backquote:'`'}
    return names[code] ?? code.replace(/^(Key|Digit|Numpad)/,'')
  }

  clear() {
    this.down.clear()
    for (const pending of Object.values(this.latched)) pending.clear()
  }

  read(layout: LayoutName): Omit<InputState,'seq'> {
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
