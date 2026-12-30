const prefix = 'duel-score:'+self.registration.scope+':';
const version = prefix+'1';
const files = [
  './','./index.html','./style.css','./app.js','./picture.js','./icons.js','./scoring.js',
  './manifest.webmanifest','./assets/temple.webp','./assets/DMSans_400Regular.ttf',
  './assets/DMSans_700Bold.ttf','./assets/Lora_400Regular.ttf','./assets/icon-180.png',
  './assets/icon-192.png','./assets/icon-512.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    const cached=await cache.match(req,{ignoreSearch:true});
    return cached||fetch(req);
  })());
});
