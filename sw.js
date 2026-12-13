/* TissuePaper App service worker — versioned cache, offline-first shell,
   stale-while-revalidate for same-origin GETs. Bump VERSION on release;
   the page shows an "update ready" toast instead of forcing a reload. */
const VERSION='v2';
const CACHE='tissuepaper-app-'+VERSION;
const ASSETS=['./','index.html','styles.css','app.js','manifest.webmanifest','404.html',
  'assets/icon.svg','assets/favicon.svg','assets/og.svg',
  'assets/cat-toilet.svg','assets/cat-towels.svg','assets/cat-napkins.svg',
  'assets/cat-facial.svg','assets/cat-commercial.svg',
  'assets/icon-192.png','assets/icon-512.png','assets/maskable-512.png','assets/apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
  /* no skipWaiting here: updates wait for the user's tap on the toast */
});
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return; /* never cache third parties */
  e.respondWith(caches.open(CACHE).then(async cache=>{
    const hit=await cache.match(e.request,{ignoreSearch:true});
    const network=fetch(e.request).then(res=>{
      if(res&&res.ok)cache.put(e.request,res.clone());
      return res;
    }).catch(()=>hit||cache.match('index.html'));
    return hit||network; /* stale-while-revalidate */
  }));
});
