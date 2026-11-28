/* Poultry Manager offline cache. Change VERSION when you upload a new index.html. */
var VERSION="pm-v1";
var LOCAL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png"];
var EXTERNAL=["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.31/jspdf.plugin.autotable.min.js",
  "https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"];
self.addEventListener("install",function(e){
  e.waitUntil((async function(){
    var c=await caches.open(VERSION);
    await c.addAll(LOCAL);
    await Promise.all(EXTERNAL.map(async function(u){try{await c.put(u,await fetch(new Request(u,{mode:"no-cors"})))}catch(_){}}));
    self.skipWaiting();
  })());
});
self.addEventListener("activate",function(e){
  e.waitUntil((async function(){
    var keys=await caches.keys();
    await Promise.all(keys.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  e.respondWith((async function(){
    var c=await caches.open(VERSION),nav=r.mode==="navigate";
    var hit=await c.match(nav?"index.html":r,{ignoreSearch:nav});
    var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque"))c.put(nav?"index.html":r,res.clone());return res}).catch(function(){return null});
    if(hit){e.waitUntil(net);return hit}
    var res=await net;if(res)return res;
    return Response.error();
  })());
});
