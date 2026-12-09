
const root=self.registration.scope, prefix='month-close:'+root+':', key=prefix+"81a806ef5ef25e";
const base=new URL(root), index=new URL('index.html',base);
const urls=["apple-touch-icon.png","assets/backup-By3dpbWN.js","assets/excel-encryption-CYB8XogO.js","assets/index-6ML4WQBT.js","assets/index-DVykwSS5.css","assets/pdf-runtime-Rj70Kfhh.js","assets/pdf.worker.min-rsCePomN.mjs","assets/workbook-CYgVQLGq.js","fictional-amex.pdf","fictional-rbc.pdf","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest","noah-avatar.png","sample-statement.pdf"].map(x=>new URL(x,base).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(prefix)&&x!==key).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const cachedPage=()=>caches.open(key).then(c=>c.match(index.href)).catch(()=>undefined);
async function navigate(request){
 let network;
 try{network=await fetch(request);}catch(e){const offline=await cachedPage();if(offline)return offline;throw e;}
 if(network.status<500)return network;
 return await cachedPage()||network;
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 if(e.request.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===index.pathname)){
   e.respondWith(navigate(e.request));return;
 }
 if(urls.includes(u.href))e.respondWith(caches.open(key).then(async c=>await c.match(e.request)||fetch(e.request)));
});