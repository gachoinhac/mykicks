/**
 * Phones held upright still get a wide pitch: the game runs in a frame that this page turns by a quarter.
 * The frame keeps its own viewport, so layout, dialogs and touches inside need no knowledge of the turn.
 */
export interface Shell {
  /** True when the phone is upright, so turning makes sense. */
  readonly upright:boolean
  readonly turned:boolean
  setPlaying(playing:boolean):void
  toggle():void
  onchange?:()=>void
}
const setting='mykicks.turn'

export const wantsShell=()=>window.parent===window && matchMedia('(pointer: coarse)').matches && !('Capacitor' in window)
/** The page around the game, when there is one. */
export const shell=():Shell|undefined=>window.parent===window?undefined:(window.parent as Window & {mykicksShell?:Shell}).mykicksShell
/** The document that owns the whole screen. */
export const screenDocument=()=>shell()?window.parent.document:document

export function openShell() {
  let playing=false,wanted=true
  try { wanted=localStorage.getItem(setting)!=='off' } catch {}
  document.body.style.cssText='margin:0;position:fixed;inset:0;overflow:hidden;background:#172b25'
  const probe=document.createElement('div')
  probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'
  const frame=document.createElement('iframe')
  frame.title='myKicks'
  frame.allow='fullscreen; autoplay; gamepad; clipboard-write; screen-wake-lock'
  frame.src='./?game'
  const upright=()=>innerHeight>innerWidth
  const turned=()=>playing && wanted && upright()
  const api:Shell={
    get upright() {return upright()},
    get turned() {return turned()},
    setPlaying(value) { if (playing!==value) {playing=value;layout()} },
    toggle() {
      wanted=!wanted
      try { localStorage.setItem(setting,wanted?'on':'off') } catch {}
      layout()
    },
  }
  function layout() {
    const turn=turned(),width=innerWidth,height=innerHeight
    frame.style.cssText=`position:absolute;top:0;left:0;border:0;display:block;transform-origin:0 0;width:${turn?height:width}px;height:${turn?width:height}px;`+
      (turn?`transform:translateX(${width}px) rotate(90deg)`:'')
    const inset=getComputedStyle(probe)
    const [top,right,bottom,left]=[inset.paddingTop,inset.paddingRight,inset.paddingBottom,inset.paddingLeft]
    // A quarter turn puts the frame's top on the right edge of the phone.
    const sides=turn?{top:right,right:bottom,bottom:left,left:top}:{top,right,bottom,left}
    const root=frame.contentDocument?.documentElement
    if (root) for (const [side,size] of Object.entries(sides)) root.style.setProperty('--safe-'+side,size)
    api.onchange?.()
  }
  ;(window as Window & {mykicksShell?:Shell}).mykicksShell=api
  addEventListener('resize',layout)
  frame.addEventListener('load',()=>{layout();frame.contentWindow?.focus()})
  document.body.append(probe,frame)
  layout()
}
