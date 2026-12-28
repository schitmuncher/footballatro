// Network first, so updates arrive straight away; falls back to the saved copy when offline.
const C='up-the-pyramid-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','art/back.webp','art/ball.webp','art/goal.webp','art/ground0.webp','art/ground1.webp','art/ground2.webp','art/ground3.webp','art/hut.webp','art/light.webp','art/runner.webp','art/squad.webp','art/suits.webp','art/title.webp'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('up-the-pyramid')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
