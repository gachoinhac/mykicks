/** Hand-drawn icon set. Every icon sits on a 32 grid, uses round ink strokes and takes its colour from the text. */
const shapes={
  shot:'<path d="M3 10h7M2 16h6M4 22h6"/><circle cx="20" cy="16" r="9"/><path class="solid" d="m20 11.5 4.2 3-1.6 5h-5.2l-1.6-5z"/><path d="M20 7.2v4M28.4 13.4l-4 1.2M25.4 23l-2.6-3.4M14.6 23l2.6-3.4M11.6 13.4l4 1.2"/>',
  pass:'<circle class="solid" cx="6" cy="22" r="3.6"/><path d="M11 21c5-1 9-4 13-10"/><path d="m16.500 10.500 8.500-1.500.5 8.500"/>',
  chip:'<circle class="solid" cx="6" cy="25" r="3.4"/><path d="M7 19C9 5 23 3 25 21"/><path d="m19.500 17 5.700 5.500 4-6.700"/>',
  thru:'<path d="M10 5v7M10 20v7M20 5v4M20 23v4"/><path d="M3 16h24"/><path d="m21 10 6.500 6-6.500 6"/>',
  dash:'<path class="solid" d="M18.500 2 7 18h7.500L12 30 25 12.500h-7.800z"/>',
  sound:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="M21.500 11.500c2.600 2.500 2.600 6.500 0 9M25.500 8c4.600 4.500 4.600 11.500 0 16"/>',
  mute:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="m22 12 7 8M29 12l-7 8"/>',
  sun:'<circle class="solid" cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.800 6.800l2.800 2.800M22.400 22.400l2.800 2.800M25.200 6.800l-2.800 2.800M9.600 22.400l-2.800 2.800"/>',
  moon:'<path class="solid" d="M25.500 19.500A11 11 0 0 1 12 6a11 11 0 1 0 13.500 13.500z"/>',
  rain:'<path class="solid" d="M9 18a5 5 0 0 1 .6-9.900A7 7 0 0 1 23 9.500a4.400 4.400 0 0 1 .4 8.500z"/><path d="m10 22-2 5M17 22l-2 5M24 22l-2 5"/>',
  snow:'<path d="M16 3v26M4.700 9.500l22.600 13M27.300 9.500 4.700 22.500M12 5l4 3.500L20 5M12 27l4-3.500 4 3.500"/>',
  expand:'<path d="M4 12V4h8M20 4h8v8M28 20v8h-8M12 28H4v-8"/>',
  close:'<path d="m7 7 18 18M25 7 7 25"/>',
  settings:'<path d="M4 9h13M25 9h3M4 23h3M15 23h13"/><circle class="solid" cx="21" cy="9" r="3.600"/><circle class="solid" cx="11" cy="23" r="3.600"/>',
  replay:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/><path class="solid" d="m13.500 11.500 8 4.700-8 4.700z"/>',
  restart:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/>',
  play:'<path class="solid" d="m9 5 18 11L9 27z"/>',
  pause:'<path class="solid" d="M8 5h5v22H8zM19 5h5v22h-5z"/>',
  back:'<path class="solid" d="M20 6 7 16l13 10z"/><path d="M26 6v20"/>',
  forward:'<path class="solid" d="m12 6 13 10-13 10z"/><path d="M6 6v20"/>',
  camera:'<rect x="3" y="9" width="18" height="15" rx="3"/><path class="solid" d="m21 14 8-4v13l-8-4z"/>',
  turn:'<rect x="3" y="13" width="17" height="11" rx="2.500"/><path d="M14 5c7-1 13 4 13 12"/><path d="m22.500 13.500 4.500 4 3-5"/>',
  view:'<path d="M3 16c4-7 8.500-9.500 13-9.500S25 9 29 16c-4 7-8.500 9.500-13 9.500S7 23 3 16z"/><circle class="solid" cx="16" cy="16" r="4"/>',
  previous:'<path d="M20 5 9 16l11 11"/>',
  arrowBack:'<path d="M28 17c-7-2.500-14-2.500-22-.5"/><path d="M14 7.500 5 16.500l10 8"/>',
  arrowOn:'<path d="M4 17c7-2.500 14-2.500 22-.5"/><path d="m18 7.500 9 9-10 8"/>',
  next:'<path d="m12 5 11 11-11 11"/>',
} as const
export type IconName=keyof typeof shapes

export const icon=(name:IconName)=>`<svg class="icon" viewBox="0 0 32 32" aria-hidden="true">${shapes[name]}</svg>`
/** Swaps the icon only when it changes, so it is safe to call every frame. */
export function setIcon(element:HTMLElement,name:IconName,label='') {
  const key=name+'|'+label
  if (element.dataset.icon===key) return
  element.dataset.icon=key
  element.innerHTML=icon(name)
  if (label) element.append(label)
}
