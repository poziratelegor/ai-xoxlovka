const version='kh-30'
self.oninstall=()=>self.skipWaiting()
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
 e.respondWith((async()=>{
 const c=await caches.open(version)
 const file=r.mode==='navigate'?'/index.html':r
 try{const response=await fetch(r);if(response.ok)return response}catch{}
 return await c.match(file)||new Response('Нет файла. Подключитесь к сети и скачайте маршрут заново.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
 })())
}
