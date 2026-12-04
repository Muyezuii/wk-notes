const CACHE='workout-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('workout-')&&n!==CACHE).map(n=>caches.delete(n))))));
// ใช้ไฟล์ล่าสุดจากเน็ตก่อน ถ้าไม่มีเน็ตค่อยใช้ไฟล์ที่เก็บไว้
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.url.startsWith(self.registration.scope)){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
