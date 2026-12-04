const scope=new URL(self.registration.scope);
const prefix='discover-coryell-scope:'+encodeURIComponent(scope.pathname)+':';
const cacheName=prefix+'compact-atlas-v3-cache-repair';
const shell=['index.html','styles.css','app.js','owner-business.js','directory.html','directory-page.js','theme.css','theme.js','data/public-records.json','data/approved-businesses.json','data.json','hero-logo.mp4','hero.webp','manifest.webmanifest','icon-192.png','icon-512.png','brand-small.webp','brand.webp','brand-mobile.webp','brand-favicon.png','destinations.js','photography.html','photography.js','photo-library-es.html','photo-registry.csv','cove-sunrise.webp','bluebonnets.svg','cove-stage.webp','cove-skyline.webp','cove-hero.webp','cove-hero-mobile.webp','cove-downtown-2005.webp','cove-downtown-2009.webp','album/cove-army-community-52437.webp','album/cove-army-community-52438.webp','album/cove-army-community-52439.webp','album/cove-highschool-2009.webp','album/cove-stage-alternate.webp','album/cove-stage-marker.webp','album/cove-sunrise-alternate.webp'];
const cachedPaths=new Set(shell);
const urlFor=path=>new URL(path,scope).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell.map(path=>new Request(urlFor(path),{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function offlinePage(){
 const href=urlFor('index.html').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page unavailable offline | Discover Coryell</title></head><body><main style="max-width:40rem;margin:2rem auto;padding:1rem;font:1rem/1.5 system-ui"><h1>This page is not available offline</h1><p>Reconnect to try this address again, or <a href="'+href+'?lang=en">open the saved Discover Coryell guide</a>.</p><section lang="es"><h2>Esta página no está disponible sin conexión</h2><p>Vuelve a conectarte e inténtalo de nuevo o <a href="'+href+'?lang=es">abre la guía guardada de Discover Coryell</a>.</p></section></main></body></html>',{status:503,headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-store'}});
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 e.respondWith(fetch(e.request).catch(async()=>{
  const relative=url.pathname.slice(scope.pathname.length)||'index.html';
  if(cachedPaths.has(relative)){
   const cache=await caches.open(cacheName);
   const hit=await cache.match(urlFor(relative));
   if(hit)return hit;
  }
  return e.request.mode==='navigate'?offlinePage():Response.error();
 }));
});
