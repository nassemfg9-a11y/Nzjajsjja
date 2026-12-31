const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('n1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||e.request.destination=='audio'||e.request.url.includes('firestore.googleapis'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('n1').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
