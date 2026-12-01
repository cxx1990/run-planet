const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'012173f22314d8ab';
const assets=["./art/badminton.svg","./art/football.svg","./art/frost.webp","./art/horizontal-bar.svg","./art/jump-rope.svg","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView-JhtrueJV.js","./assets/BagView-CFkNoxXO.css","./assets/BagView-DRJOFMuN.js","./assets/HomeView-CjnX_dg7.js","./assets/HomeView-CwZ8KCLJ.css","./assets/Meadow-CyAlxKTC.css","./assets/Meadow-D98uKt-X.js","./assets/ParentView-CidvEtku.css","./assets/ParentView-YtM0yl30.js","./assets/PetView-BmOiC8-C.js","./assets/PetView-CvtRMzgK.css","./assets/ResourceBar-BD-APY_x.js","./assets/ResourceBar-BT0rfC8t.css","./assets/adventure-BglGW4W3.css","./assets/collection-C9fUJQ49.css","./assets/collection-JkPXdvyI.js","./assets/index-BQMjCIam.css","./assets/index-BwcMskcw.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});