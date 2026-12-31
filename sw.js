const C='m12-app-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('m12-app')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// الشبكة أولًا، والنسخة المحفوظة عند انقطاع الإنترنت
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),own=u.origin===location.origin;
const key=own?u.origin+u.pathname:q.url;
e.respondWith(fetch(q,own?{cache:'no-store'}:{}).then(r=>{if((r.ok||r.type==='opaque')&&!u.searchParams.has('c')){const x=r.clone();caches.open(C).then(c=>c.put(key,x))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
