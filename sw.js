// يحذف نسخة التطبيق القديمة من الجوال ويحوّل للعنوان الجديد
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    var ks = await caches.keys(); await Promise.all(ks.map(function(k){ return caches.delete(k); }));
    await self.registration.unregister();
    var cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(function(c){ var u = new URL(c.url); c.navigate('https://taqam-hr.github.io/hr-portal/' + u.pathname.replace(/^\/hr-portal\/?/, '') + u.search + u.hash); });
  })());
});
