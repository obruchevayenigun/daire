// Keeps the program files on the device so that it opens without a connection. Records and drawings are kept by the program itself.
const C='daire-0cda98cc49',F=['./','app.js']
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daire-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(a=>a.put(e.request,c)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))})
