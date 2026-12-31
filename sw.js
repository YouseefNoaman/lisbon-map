// answers from the phone's own copy; a new version of this file replaces the copy
const C='lisbon-0eb3fdf48f',FILES=['./','manifest.webmanifest','icon-180.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lisbon-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))})
