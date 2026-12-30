const C='magistral',F=["./", "index.html", "manifest.webmanifest", "06.js", "07.js", "config.js", "e39.js", "e60.js", "elantra.js", "icon-180.png", "icon-192.png", "icon-512.png", "kamaz.js", "lib/CopyShader.js", "lib/EffectComposer.js", "lib/GLTFLoader.js", "lib/LuminosityHighPassShader.js", "lib/Reflector.js", "lib/RenderPass.js", "lib/ShaderPass.js", "lib/UnrealBloomPass.js", "lib/supabase.js", "lib/three.min.js", "m4.js", "niva.js", "npc.js", "people.js", "police.js", "rims.js", "sonata.js", "station.js", "taxi.js", "v2110.js", "w211.js", "w212.js", "yeni.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// internet varsa təzə fayl, yoxdursa yaddaşdakı
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.status===200){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
