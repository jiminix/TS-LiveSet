const CACHE="ts-playlist-viewer-ios-v201";
const ASSETS=["./","./index.html","./firebase-config.js","./manifest.webmanifest","./icon.svg","./tequila-viewer.svg","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE)
  .then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith("ts-playlist-viewer-ios-")&&k!==CACHE)
    .map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  // The separately installed Manager owns /manager/; never proxy or cache it here.
  const managerPath=new URL("./manager/",self.registration.scope).pathname;
  if(u.pathname===managerPath.slice(0,-1)||u.pathname.startsWith(managerPath))return;
  // Always check the network for the HTML shell so installed web apps update.
  if(e.request.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith("/")){
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{
      if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
      return r;
    }).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  })));
});
