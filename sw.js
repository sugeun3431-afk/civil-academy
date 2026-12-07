const ROOT=new URL('./',self.location.href);
const CACHE='hwa-shell:'+ROOT.href+':8.0.1';
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'}))))));
const PREFIX='hwa-shell:'+ROOT.href+':';
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith(PREFIX)&&/^\d+\.\d+\.\d+$/.test(k.slice(PREFIX.length))&&k!==CACHE)await caches.delete(k);}await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==ROOT.origin)return;
 if(r.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname)){
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(ASSETS[0]))||fetch(r)));return;
 }
 if(ASSETS.includes(u.href))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
