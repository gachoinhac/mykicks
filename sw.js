const CACHE = 'mykicks-shell-3800845164afbd92'
const BUILD_ASSETS = ["assets/kit-badges-v1-cseUr5nE.webp","assets/sidelines-v1-CJL0_uiA.webp","assets/main-CHavZ37b.css","assets/index-BC13INgT.js","assets/main-CEy2JPgB.js","assets/web-Bhx5w26S.js","assets/soundWorker-BHQXmeux.js"]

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
