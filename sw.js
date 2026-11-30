const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'02d7731e0bfb5f8f';
const assets=["./art/frost.webp","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView-CL9y3u79.js","./assets/BagView-BCzbm3g3.js","./assets/BagView-CFkNoxXO.css","./assets/HomeView-BiHSDIDX.js","./assets/HomeView-Cl8FRpap.css","./assets/Meadow-CkUzvdrw.js","./assets/Meadow-CyAlxKTC.css","./assets/ParentView-BGyk4jx-.js","./assets/ParentView-BcAFyVI8.css","./assets/PetView-BDm84kM1.js","./assets/PetView-BwseKTzz.css","./assets/ResourceBar-BT0rfC8t.css","./assets/ResourceBar-HPXmGvxJ.js","./assets/adventure-BglGW4W3.css","./assets/adventure-Jt41sJpE.js","./assets/collection--JGVxGm2.js","./assets/collection-B2drce7H.css","./assets/index-Dd5HQdM3.js","./assets/index-r9ROP5e3.css","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});