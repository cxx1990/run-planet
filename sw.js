const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'3654e3e8a7e93ed5';
const assets=["./art/frost.webp","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView--bqaD9aO.js","./assets/BagView-CFkNoxXO.css","./assets/BagView-ICHaagvM.js","./assets/HomeView-BktZXVHb.js","./assets/HomeView-CwZ8KCLJ.css","./assets/Meadow-2PSBhLa-.js","./assets/Meadow-CyAlxKTC.css","./assets/ParentView-BcAFyVI8.css","./assets/ParentView-Dbvx4yt3.js","./assets/PetView-Ct07-SWq.js","./assets/PetView-CvtRMzgK.css","./assets/ResourceBar-B9fe2nj5.js","./assets/ResourceBar-BT0rfC8t.css","./assets/adventure-BglGW4W3.css","./assets/collection-C9fUJQ49.css","./assets/collection-CmHjXt7K.js","./assets/index-DmRZZj5C.js","./assets/index-VEbq74Qe.css","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});