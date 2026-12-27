// Skylona: يحفظ اللعبة على الجهاز. بياخد أحدث نسخة إذا في إنترنت، وإلا النسخة المحفوظة
const CACHE='skylona-v1',PHASER='https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png']);
await c.put(PHASER,await fetch(PHASER,{mode:'no-cors'}))}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
const save=res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res};
if(r.url==PHASER)e.respondWith(caches.match(r.url).then(m=>m||fetch(r).then(save)));
else if(new URL(r.url).origin==location.origin)e.respondWith(fetch(r,{cache:'no-cache'}).then(save).catch(()=>caches.match(r,{ignoreSearch:true})))});
