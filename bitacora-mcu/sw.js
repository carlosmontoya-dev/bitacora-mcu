self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).hostname==='api.themoviedb.org')return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('bitacora').then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
