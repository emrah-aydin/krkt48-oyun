/* Kilitli sayfanın yardımcısı: şifreli dosyaları cihazda saklar, oyun ikinci açılışta indirmeden gelir. Açık metin saklanmaz. */
const D='k-dosya',S='k-sayfa',dos=u=>u.origin===location.origin&&/\/d\/[0-9a-f]{20}$/.test(u.pathname),dis=u=>u.origin==='https://cdnjs.cloudflare.com'||u.origin==='https://fonts.gstatic.com'||u.origin==='https://cdn.jsdelivr.net'&&/\/three@/.test(u.pathname);
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(dos(u)||dis(u)&&q.mode!=='no-cors')e.respondWith((async()=>{const c=await caches.open(D),v=await c.match(q.url);if(v)return v;const r=await fetch(q);if(r.ok)c.put(q.url,r.clone()).catch(()=>{});return r})());
  // sayfanın kendisi hep önce internetten: güncelleme hemen gelir, internet yoksa son hali açılır
  else if(q.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(S),a=registration.scope;try{const r=await fetch(q);if(r.ok)c.put(a,r.clone()).catch(()=>{});return r}catch(h){const v=await c.match(a);if(v)return v;throw h}})())});
// sayfa güncel dosya listesini yollar: eskiler silinir, eksikler tamamlanır
addEventListener('message',e=>{const L=e.data&&e.data.d;if(!Array.isArray(L))return;e.waitUntil((async()=>{const c=await caches.open(D),t=new Set(L.map(x=>new URL(x,registration.scope).href)),h=new Set([...t,...(Array.isArray(e.data.s)?e.data.s:[]).map(x=>new URL(x,registration.scope).href)]);for(const q of await c.keys())if(dos(new URL(q.url))&&!h.has(q.url))await c.delete(q);for(const u of t)if(!await c.match(u))await c.add(u).catch(()=>{})})())});
