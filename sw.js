
const CACHE='edital-pro-'+encodeURIComponent(self.registration.scope)+'-v1.4.1';
const BASE=new URL('./',self.registration.scope);const STATIC=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC.map(p=>new URL(p,BASE).href))));self.skipWaiting()});
self.addEventListener('activate',e=>{const prefix='edital-pro-'+encodeURIComponent(self.registration.scope)+'-';e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;const path=u.pathname.slice(BASE.pathname.length);
if(e.request.mode==='navigate'&&(path===''||path==='index.html')){e.respondWith(fetch(e.request).then(async result=>{if(result.ok&&result.headers.get('Content-Type')?.includes('text/html')){const c=await caches.open(CACHE);await c.put(new URL('index.html',BASE).href,result.clone())}return result}).catch(()=>caches.match(new URL('index.html',BASE).href)));return;}
if(STATIC.includes(path)){e.respondWith(caches.match(new URL(path,BASE).href).then(r=>r||fetch(e.request)))}
});
