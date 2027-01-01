const CACHE="ts-playlist-manager-web-v214";
const ASSETS=["./","./index.html","./firebase-config.js","./vc-sync.js?v=214","./manifest.webmanifest","./manifest-tablet.webmanifest","./icon.svg","./tequila-viewer.svg","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
const SCOPE=new URL(self.registration.scope);
const SHELL=new URL("./",SCOPE).href;
const INDEX=new URL("./index.html",SCOPE).href;
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE)
  .then(c=>c.addAll(ASSETS.map(path=>new Request(new URL(path,SCOPE),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith("ts-playlist-manager-web-")&&k!==CACHE)
    .map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function cachedShell(request){
  const c=await caches.open(CACHE);
  return await c.match(SHELL)||await c.match(request)||await c.match(INDEX)||new Response("Manager indisponible hors connexion.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
}
async function freshShell(request){
  try{
    // Bypass the browser's HTTP cache on every online opening.
    const response=await fetch(request,{cache:"no-store"});
    if(!response.ok)return await cachedShell(request);
    try{
      const c=await caches.open(CACHE);
      // One canonical offline copy works even after a versioned refresh URL.
      const copy=response.clone();
      await c.put(SHELL,copy);
    }catch(_){}
    return response;
  }catch(_){return cachedShell(request);}
}
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE.pathname))return;
  if(u.pathname===SCOPE.pathname||u.pathname===new URL(INDEX).pathname){
    e.respondWith(freshShell(e.request));return;
  }
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(c=>c||fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  })));
});
