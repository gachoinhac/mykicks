import './swUpdate.css'
import {onLanguageChange,t} from '../ui/i18n'
import {shell} from './shell'

export function installUpdates(host:HTMLElement,isPlaying:()=>boolean,settled:()=>boolean) {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return
  const banner = document.createElement('aside')
  banner.className = 'update-banner'
  banner.hidden = true
  const message = document.createElement('span')
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'button'
  banner.append(message,button)
  host.append(banner)
  let waiting: ServiceWorker | null = null
  let reload = false
  const refresh = () => {
    banner.setAttribute('aria-label',t('Cập nhật game'))
    button.textContent=t('Cập nhật')
    if (!waiting) return
    const playing = isPlaying()
    // Nothing can be done about it during a match, so it waits for the lobby.
    banner.hidden = playing
    button.disabled = playing || reload
    message.textContent = t('Bản mới đã sẵn sàng.')
  }
  onLanguageChange(refresh)
  button.addEventListener('click',() => {
    if (!waiting || isPlaying() || reload) return
    reload = true
    refresh()
    waiting.postMessage({type:'SKIP_WAITING'})
  })
  navigator.serviceWorker.addEventListener('controllerchange',() => {
    if (reload) (shell()?window.parent:window).location.reload()
  })
  const watch = (registration:ServiceWorkerRegistration) => {
    const inspect = () => {
      if (registration.waiting && navigator.serviceWorker.controller) {
        waiting = registration.waiting
        refresh()
      }
    }
    registration.addEventListener('updatefound',() => {
      registration.installing?.addEventListener('statechange',inspect)
    })
    inspect()
  }
  // Its first act is to store the whole game, which would take the line away from the pitch the player is waiting for.
  let patience=120
  const start = window.setInterval(() => {
    if (!settled() && --patience>0) return
    window.clearInterval(start)
    navigator.serviceWorker.register(new URL('sw.js',document.baseURI),{updateViaCache:'none'}).then(watch).catch(() => banner.remove())
  },500)
  window.setInterval(refresh,500)
}
