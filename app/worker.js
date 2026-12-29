const cacheName='wondertrail-'+self.registration.scope+'-BUILD_VERSION'
const urls=['./','./index.html','./manifest.webmanifest','./fox-180.png','./fox-192.png','./fox-512.png'].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('wondertrail-'+self.registration.scope+'-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 url.search='';url.hash=''
 if(!urls.includes(url.href))return
 e.respondWith(caches.open(cacheName).then(async c=>await c.match(url.href)||fetch(e.request)))
})
