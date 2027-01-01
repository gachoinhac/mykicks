import { buttons, idle, type Action, type InputState } from '../../../shared/types'

/** What the face and shoulder buttons are called on the connected pad. */
export function gamepadLabels(slot = 0): Record<Action,string> {
  const pad = [...(navigator.getGamepads?.() ?? [])].filter(p => p?.connected)[slot]
  return /054c|playstation|dualshock|dualsense/i.test(pad?.id ?? '')
    ? {pass:'✕',shot:'○',chip:'L1',dash:'R1',thru:'L2'}
    : {pass:'A',shot:'B',chip:'LB',dash:'RB',thru:'LT'}
}

function deadzone(x:number,z:number) {
  const magnitude = Math.hypot(x,z)
  if (magnitude < .2) return {x:0,z:0}
  const scale = Math.min(1,(magnitude-.2)/.8)/magnitude
  return {x:x*scale,z:z*scale}
}

export function readGamepad(slot:number): Omit<InputState,'seq'> {
  const pad = [...(navigator.getGamepads?.() ?? [])].filter(p => p?.connected)[slot]
  if (!pad) return idle
  const pressed = (index:number) => Boolean(pad.buttons[index]?.pressed || (pad.buttons[index]?.value ?? 0) > .4)
  const x = Number(pressed(15))-Number(pressed(14))
  const z = Number(pressed(13))-Number(pressed(12))
  return {
    ...deadzone(x || pad.axes[0] || 0,z || pad.axes[1] || 0),
    buttons:(pressed(1) ? buttons.shot : 0) |
      (pressed(0) ? buttons.pass : 0) |
      (pressed(4) ? buttons.chip : 0) |
      (pressed(5) ? buttons.dash : 0) |
      (pressed(6) ? buttons.thru : 0),
  }
}

/** The start button, which opens and closes the pause screen. */
export const startPressed = () => [...(navigator.getGamepads?.() ?? [])].some(pad => pad?.connected && pad.buttons[9]?.pressed)
