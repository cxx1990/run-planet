const prefix='run-planet:'+self.registration.scope+':';
const cacheName=prefix+'45587dda79c39fa5';
const assets=["./art/badminton.svg","./art/football.svg","./art/frost.webp","./art/horizontal-bar.svg","./art/jump-rope.svg","./art/mail.webp","./art/quest-0.webp","./art/quest-1.webp","./art/quest-2.webp","./art/rock.webp","./art/sprout.webp","./art/storm.webp","./art/village.webp","./art/world.webp","./assets/AdventureView-DBnpYISd.js","./assets/BagView-DprRHqzA.js","./assets/BagView-ESoch2Qg.css","./assets/HomeView-BOf0U6lw.css","./assets/HomeView-DDyWx2xd.js","./assets/ParentView-CDxtNvaw.js","./assets/ParentView-CidvEtku.css","./assets/PetView-B04AUfRF.css","./assets/PetView-D59j98Kn.js","./assets/ResourceBar-DSkwroc5.css","./assets/ResourceBar-DeGpn5NJ.js","./assets/adventure-BglGW4W3.css","./assets/collection-Btp3Xcmw.css","./assets/collection-x2rCNUea.js","./assets/index-BQMjCIam.css","./assets/index-d4gSrHPJ.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg"];
// Open sessions keep their matching JavaScript and art until the next launch.
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(cacheName).then(async c=>(await c.match(req))||(req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||fetch(req)));
});