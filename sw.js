/* Service worker : cache de l'interface uniquement.
   Il ne touche jamais à IndexedDB / localStorage (profils, images, sons, partie en cours).
   Incrémentez V à chaque nouvelle version d'index.html. */
const V='loup-garou-v22',SHELL=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/dos.webp','media/transition.mp4',...['vil','loup','voy','sor','cha','cup','fil','gar','anc','bouc','idi','flu','cor','inf','blanc','fm','chl','juge','col','sc','dep'].map(k=>'icons/roles/'+k+'.webp')];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('loup-garou-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
/* Cache d'abord (démarrage instantané, hors ligne), mise à jour en arrière-plan pour le lancement suivant. */
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||r.headers.has('range'))return;
if(u.origin!==location.origin&&u.hostname!=='fonts.googleapis.com'&&u.hostname!=='fonts.gstatic.com'&&u.hostname!=='cdn.jsdelivr.net')return;
e.respondWith(caches.open(V).then(async c=>{const nav=r.mode==='navigate',
hit=await c.match(r,{ignoreSearch:nav})||(nav&&await c.match('index.html')),
net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}
return await net||Response.error()}))});
