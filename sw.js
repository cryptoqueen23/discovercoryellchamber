const cacheName='discover-coryell-v2026-12-03-bluebonnet-v1';
const shell=['./','./index.html','./styles.css','./app.js','./data.json','./hero.webp','./manifest.webmanifest','./icon-192.png','./icon-512.png','./brand-small.webp','./brand.webp','./brand-favicon.svg','./destinations.js','./photography.html','./photography.js','./cove-sunrise.webp','./bluebonnets.svg','./cove-stage.webp','./cove-skyline.webp','./cove-hero.webp','./cove-hero-mobile.webp','./cove-downtown-2005.webp','./cove-downtown-2009.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('discover-coryell-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).catch(async()=>{const c=await caches.open(cacheName);return (await c.match(e.request))||(e.request.mode==='navigate'?(await c.match(url.pathname.endsWith('/photography.html')?'./photography.html':'./index.html')):Response.error())}));
});
