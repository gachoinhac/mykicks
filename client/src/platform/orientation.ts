export function registerOrientation(target:HTMLElement=document.documentElement) {
  const portrait = matchMedia('(orientation: portrait)')
  const sync = () => { target.dataset.orientation = portrait.matches ? 'portrait' : 'landscape' }
  sync()
  portrait.addEventListener('change',sync)
  return () => portrait.removeEventListener('change',sync)
}
