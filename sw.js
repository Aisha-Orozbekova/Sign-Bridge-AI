// Keeps the app shell available offline. The AI model still loads from the internet the first time.
const CACHE="signbridge-v3";
const SHELL=["./","index.html","manifest.webmanifest","icons/icon.svg","assets/brand.css","assets/art.svg","assets/unbounded-latin-wght-normal.woff2","assets/unbounded-cyrillic-wght-normal.woff2","assets/onest-latin-wght-normal.woff2","assets/onest-cyrillic-wght-normal.woff2","icons/icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim().then(()=>caches.keys()).then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin) return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(!r.ok)return r;const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
