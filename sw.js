/* TissuePaper App service worker — v4.
   Network-first for the app shell (HTML/CSS/JS/manifest) so a new deploy
   never renders new HTML with stale CSS (owner screenshot bug, 2026-12-12);
   cache-first for images/icons; offline fallback to cached shell.
   Bump VERSION + the ?v= asset query together on release. */
const VERSION='v5';
const CACHE='tissuepaper-app-'+VERSION;
const ASSETS=['./','index.html','styles.css?v=3','app.js?v=3','manifest.webmanifest','404.html',
  'assets/icon.svg','assets/favicon.svg','assets/og.svg',
  'assets/cat-toilet.svg','assets/cat-towels.svg','assets/cat-napkins.svg',
  'assets/cat-facial.svg','assets/cat-commercial.svg',
  '/assets/chat-widget.js?v=1',
  'assets/icon-192.png','assets/icon-512.png','assets/maskable-512.png','assets/apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
function isShell(url,req){
  return req.mode==='navigate'||/\.(html|css|js|webmanifest)$/.test(url.pathname);
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return; /* never cache third parties */
  if(url.pathname.startsWith('/buyer-presentation'))return; /* static buyer resource: always network, never SW fallback */
  e.respondWith(caches.open(CACHE).then(async cache=>{
    if(isShell(url,e.request)){
      /* network-first: fresh HTML+CSS+JS together; cache only as offline fallback */
      try{
        const res=await fetch(e.request);
        if(res&&res.ok)cache.put(e.request,res.clone());
        return res;
      }catch(err){
        return (await cache.match(e.request))||cache.match('index.html');
      }
    }
    const hit=await cache.match(e.request);
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res&&res.ok)cache.put(e.request,res.clone());
    return res;
  }));
});
