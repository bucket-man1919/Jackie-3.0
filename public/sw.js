// Cache only the public app shell; never cache Supabase requests or private data.
const CACHE='jackie-shell-1.0-icon2';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);const root=new URL('./',self.location.href);
 const response=await fetch(root,{cache:'reload'});if(!response.ok)throw Error('Shell fetch failed');
 const html=await response.clone().text();await cache.put(root,response);
 const assets=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>new URL(m[1],root)).filter(u=>u.origin===root.origin&&u.pathname.startsWith(root.pathname)&&!u.pathname.endsWith('/'));
 await cache.addAll(assets);await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('jackie-shell-')&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url),root=new URL('./',self.location.href);if(event.request.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
 if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).catch(async()=>{const response=await caches.match(root);return response||Response.error()}));return}
 event.respondWith((async()=>{const cached=await caches.match(event.request);if(cached)return cached;return fetch(event.request)})());
});