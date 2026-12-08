/* Offline support for Frasa Dialog only. Keep beside frasa_dialog_interaktif.html */
const CACHE='fd-v1';
const APP=new URL('frasa_dialog_interaktif.html',self.location).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.add(APP)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fd-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=r.url.split(/[?#]/)[0];
  const isApp=u===APP, isFont=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url);
  if(r.method!=='GET'||!(isApp||isFont))return; /* Supabase and other pages are never touched */
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(isApp?APP:r,copy));}return res;})
    .catch(()=>caches.match(isApp?APP:r)));
});
