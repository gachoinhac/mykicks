const CACHE = 'mykicks-shell-9d638d2256b68625'
const BUILD_ASSETS = ["assets/kit-badges-v1-cseUr5nE.webp","assets/sidelines-v1-CJL0_uiA.webp","assets/main-BMANF8Q0.css","assets/index--7StiVvb.js","assets/main-0vi2zhpu.js","assets/scene-Bi0Z-oMt.js","assets/web-DGxHYJ6V.js","assets/soundWorker-G61SGEjM.js","assets/baker-BwW2DX2s.js","assets/barista-B9P1RAtB.js","assets/bin-DWRg6uDD.js","assets/bo-uUeVy6xA.js","assets/boy-na-bfF05.js","assets/cyclist-B52ohVtt.js","assets/dad-nYdye1vF.js","assets/dat-P7EUh2hG.js","assets/girl-BSfG80yL.js","assets/grandma-YWGWmo0r.js","assets/grandpa-DFWSPaki.js","assets/khoa-BFmojW_f.js","assets/long-Ddrj6x69.js","assets/mum-CDsSpjA5.js","assets/my-C77oRzSr.js","assets/na-BDYa5Zg3.js","assets/su-D5F5r4Z4.js","assets/ti-B8gZwz_D.js","assets/vy-CHY6lw48.js","assets/grandpa-agyH1puV.js","assets/grandma-Dh1bsYhQ.js","assets/dad-DB1HyH0w.js","assets/mum-XQMFlLkp.js","assets/boy-IVsLo-69.js","assets/girl-Ck9b5HFi.js","assets/baker-HuLhZ7Wt.js","assets/barista-FWSJbWOq.js","assets/cyclist-CMFRMQev.js","assets/puppy-DGJ_UlFj.js","assets/modelWorker-Ds-r8yaV.js"]

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    const root = new URL('./', self.registration.scope)
    const index = await fetch(root, {cache:'reload'})
    if (!index.ok) throw new Error('Could not cache myKicks')
    const markup = await index.clone().text()
    const assets = [...markup.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
      .map(match => new URL(match[1],root))
      .filter(url => url.origin === root.origin && /\.(js|css|png|webmanifest)$/.test(url.pathname))
    await cache.put(root,index)
    await cache.addAll([...new Set([
      ...assets.map(url => url.href),
      ...BUILD_ASSETS.map(path => new URL(path,root).href),
      ...['icons/icon-192.png','icons/icon-512.png','icons/maskable.png'].map(path => new URL(path,root).href),
    ])])
  })())
})

async function cleanCaches() {
  const keys = await caches.keys()
  await Promise.all(keys.filter(key => key.startsWith('mykicks-shell-') && key !== CACHE).map(key => caches.delete(key)))
  await self.clients.claim()
}
self.addEventListener('activate', event => event.waitUntil(cleanCaches()))
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING' && event.source?.type === 'window') event.waitUntil(self.skipWaiting())
})

self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope) || /\/(?:ws|health)$/.test(url.pathname)) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(new URL('./',self.registration.scope))))
    return
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const cached = await cache.match(request)
    if (cached) return cached
    const response = await fetch(request)
    if (response.ok && /\.(js|css|png|webmanifest|wav|glb)$/.test(url.pathname)) await cache.put(request,response.clone())
    return response
  })())
})
