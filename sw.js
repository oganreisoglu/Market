const C='market-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),same=u.origin===location.origin;
  if(!same&&u.hostname!=='cdn.jsdelivr.net')return;
  const put=res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res};
  e.respondWith(same?fetch(e.request).then(put).catch(()=>caches.match(e.request)):caches.match(e.request).then(r=>r||fetch(e.request).then(put)));
});
