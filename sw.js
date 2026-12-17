const CACHE_NAME='beauty-desk-v2';
const APP_FILES=['./','./index.html','./styles.css','./app.js','./supabase.js','./manifest.json','./icon.svg'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_FILES)))});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('beauty-desk-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 const url=new URL(request.url);
 const isAppFile=APP_FILES.some(file=>url.pathname.endsWith(file.replace('./','')));
 if(isAppFile){event.respondWith((async()=>{try{const fresh=await fetch(request,{cache:'no-store'});if(fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,fresh.clone())}return fresh}catch(error){return (await caches.match(request))||Response.error()}})())}
});