/* Keeps pages and photos that were opened once, so the site still opens on a weak
   or missing connection. Pages always come fresh from the network when there is
   one, so a change to the website shows straight away. */
const KEEP = 'sangam-1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KEEP).then(c => c.addAll(['index.html', 'shop.html', 'product.html'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(all => Promise.all(all.filter(k => k !== KEEP).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function keep(key, res){
  if(!res.ok) return;
  const c = await caches.open(KEEP), path = new URL(key, location.href).pathname;
  for(const old of await c.keys()) if(new URL(old.url).pathname === path) await c.delete(old);   // an older version
  await c.put(key, res);
}

self.addEventListener('fetch', e => {
  const {request: req} = e, url = new URL(req.url);
  if(req.method !== 'GET') return;

  if(req.mode === 'navigate' && url.origin === location.origin){
    e.respondWith(fetch(req).then(res => {
      e.waitUntil(keep(url.pathname, res.clone()));  // one copy per page, whatever comes after the ?
      return res;
    }).catch(() => caches.match(url.pathname, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
    return;
  }
  /* files in assets/ carry a version in their address, so a kept copy is never out of date */
  if(url.origin === location.origin && /\/(assets|photos)\//.test(url.pathname)){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      e.waitUntil(keep(req.url, res.clone()));
      return res;
    })));
  }
});
