const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'cbc2aa0ac7baddd6';
const assets=["./art/badminton.svg","./art/football.svg","./art/frost.webp","./art/horizontal-bar.svg","./art/jump-rope.svg","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView-WRPKNTt1.js","./assets/BagView-DNjm_PWK.js","./assets/BagView-ESoch2Qg.css","./assets/HomeView-BSCxgUQ9.js","./assets/HomeView-kCwsowLF.css","./assets/ParentView-B9j65SqU.js","./assets/ParentView-CidvEtku.css","./assets/PetView-B04AUfRF.css","./assets/PetView-BA9htx5-.js","./assets/ResourceBar-BoltooIu.js","./assets/ResourceBar-DSkwroc5.css","./assets/adventure-BglGW4W3.css","./assets/collection-C9fUJQ49.css","./assets/collection-Cmq5gdcE.js","./assets/index-BQMjCIam.css","./assets/index-DBn2SDzZ.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});