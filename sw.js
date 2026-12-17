const C='patio-v2568';
self.addEventListener('install',e=>e.waitUntil((async()=>{let cache=await caches.open(C);await cache.addAll(['./index.html','./manifest.json','./icon.svg','./car-photos.js','./car-colors.js','./patio_fotos_31_a_35.json','./patio_fotos_36_a_40.json','./patio_fotos_41_a_45.json','./patio_fotos_46_a_50.json','./patio_fotos_51_a_55.json','./patio_fotos_56_a_60.json','./patio_fotos_61_a_65.json','./patio_fotos_66_a_70.json','./patio_fotos_71_a_75.json','./patio_fotos_76_a_80.json','./patio_fotos_recuperadas_01_a_10.json','./patio_fotos_recuperadas_11_a_20.json','./patio_fotos_recuperadas_25_a_30.json','./patio_fotos_81_a_87.json','./patio_fotos_golf_e_vw_extras.json','./patio_fotos_geracoes_01_a_04.json','./patio_fotos_geracoes_05_a_09.json','./catalog.js','./catalog.css'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('patio-')&&k!==C).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.searchParams.has('update-check')){e.respondWith(fetch(req,{cache:'no-store'}));return}
 if(req.mode==='navigate'){e.respondWith((async()=>{const cache=await caches.open(C),key=new URL('./index.html',self.registration.scope).href;try{let res=await fetch(req,{cache:'no-store'});if(res.ok&&(res.headers.get('content-type')||'').includes('text/html'))await cache.put(key,res.clone());return res}catch{return await cache.match(key)||Response.error()}})());return}
 e.respondWith((async()=>{let cache=await caches.open(C);try{let res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res}catch{return await cache.match(req)||Response.error()}})());
});
