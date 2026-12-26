const C='o-17d2afa67d5e',D='o-d',H={'Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp','Cross-Origin-Resource-Policy':'same-origin'};
const wrap=r=>{if(!r||r.status===0)return r;const h=new Headers(r.headers);for(const k in H)h.set(k,H[k]);return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('o-')&&k!==C&&k!==D)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const teil=u.pathname.includes('/d/'),fest=teil||u.pathname.endsWith('/app.bin');
  e.respondWith((async()=>{const c=await caches.open(teil?D:C);
    if(fest){const h=await c.match(q);if(h)return wrap(h);const r=await fetch(q);if(r.ok){const k=r.clone();e.waitUntil(c.put(q,k).catch(()=>{}))}return wrap(r)}
    try{const r=await fetch(q.url,{cache:'no-cache',credentials:'same-origin'});if(r.ok)e.waitUntil(c.put(q,r.clone()).catch(()=>{}));return wrap(r)}catch(x){const h=await c.match(q,{ignoreSearch:true});if(h)return wrap(h);throw x}})())});
