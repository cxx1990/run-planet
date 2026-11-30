const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'24f63f7751b46305';
const assets=["./art/frost.webp","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView-Bz_Gph69.js","./assets/BagView-CFkNoxXO.css","./assets/BagView-yxCfMur0.js","./assets/HomeView-CHbR2VjG.js","./assets/HomeView-Cl8FRpap.css","./assets/Meadow-CYbNuXpU.js","./assets/Meadow-CyAlxKTC.css","./assets/ParentView-BcAFyVI8.css","./assets/ParentView-UxBDT5jD.js","./assets/PetView-7myFpuKQ.js","./assets/PetView-BwseKTzz.css","./assets/ResourceBar-BT0rfC8t.css","./assets/ResourceBar-KdgPqMYC.js","./assets/adventure-BglGW4W3.css","./assets/adventure-DMh3q9rg.js","./assets/collection-B2drce7H.css","./assets/collection-C-QPzs-I.js","./assets/index-D3knqysj.js","./assets/index-r9ROP5e3.css","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});