// Открывается и без сети, уведомления
const C='vk-v3',ROOT=new URL('./',self.registration.scope).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vk-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  const img=/\.(webp|woff2|png|svg)$/.test(new URL(r.url).pathname);
  e.respondWith((async()=>{const c=await caches.open(C);if(/version\.txt$/.test(r.url))return fetch(r);
    const net=()=>fetch(r.url,{cache:'no-cache',credentials:'same-origin'});
    if(img){const h=await c.match(r);if(h){e.waitUntil(net().then(x=>x.ok&&c.put(r,x)).catch(()=>{}));return h}}
    try{const x=await net();if(x.ok)c.put(r,x.clone());return x}catch(err){const h=await c.match(r,{ignoreSearch:true});if(h)return h;throw err}})())});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}const i=new URL(/\/moi\/$/.test(ROOT)?'../img/icon-192.png':'img/icon-192.png',ROOT).href;e.waitUntil(self.registration.showNotification(d.title||'Корзинка',{body:d.body||'',tag:d.tag,renotify:!!d.tag,icon:i,badge:i}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>{const w=c.find(x=>x.url.startsWith(ROOT));return w?w.focus():self.clients.openWindow(ROOT)}))});
