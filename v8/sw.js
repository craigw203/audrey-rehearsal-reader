"use strict";
const CACHE="private-rehearsal-shell-v8-2";
const HOME=new URL("./index.html",self.registration.scope).href;
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(HOME,{cache:"reload"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 if(e.request.mode!=="navigate")return;
 e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error("Unavailable");return r;}).catch(()=>caches.open(CACHE).then(c=>c.match(HOME))));
});
