// Saves the whole game on the phone. The saved copy always wins, so airport Wi-Fi login pages can't get in the way.
const V='flop-43478d6453',FILES=['./','three.min.js','song.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('flop-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const nav=e.request.mode==='navigate',key=nav?'./':e.request;
 // if another app on this address cleared our copy, save it again as it loads
 e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true}).then(m=>m||fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(key,r.clone());return r}))))});
