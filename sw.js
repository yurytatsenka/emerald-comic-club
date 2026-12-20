const CACHE = 'emerald-comic-v13';
// Cache exactly the URLs the pages request, including their ?v= query.
// When a page bumps a ?v= version, update it here and bump CACHE.
const FILES = [
  // Shared
  './', './style.css', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './comic-vocab.js?v=4',
  // Children's series
  './index.html', './chapters.js', './app.js', './chapter-1.png', './chapter-2.png',
  // The Tbilisi Paradox
  './tbilisi.html', './tbilisi-content.js?v=4', './tbilisi.js?v=4',
  './tbilisi-1.png', './tbilisi-2.png', './tbilisi-3.png',
  // Super Ordinary and Daily Comics (shared reader: super-ordinary.js)
  './super-ordinary.js?v=3',
  './super-ordinary.html', './super-episodes.js?v=1', './super-01.webp', './super-02.webp',
  './daily-comics.html', './daily-episodes.js?v=2',
  './daily-01.webp', './daily-02.webp', './daily-03.webp'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('emerald-comic-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(event.request);
      if(response.ok){await cache.put(event.request,response.clone());return response}
      return (await cache.match(event.request,{ignoreSearch:true})) || response;
    }catch(error){
      const saved=await cache.match(event.request,{ignoreSearch:true});
      if(saved)return saved;
      if(event.request.mode==='navigate'){const index=await cache.match('./index.html');if(index)return index}
      throw error;
    }
  })());
});


