/* 주문 라이트 서비스워커 — order-lite 폴더 파일만 캐시하고 늘 네트워크를 먼저 봅니다.
   다른 주소(주문 API·좌표 검색)는 손대지 않고 그대로 지나가게 합니다. */
var CACHE = "order-lite-v11";
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil(self.clients.claim().then(function(){
    return caches.keys().then(function(ks){
      return Promise.all(ks.filter(function(k){ return k.indexOf("order-lite-") === 0 && k !== CACHE; })
        .map(function(k){ return caches.delete(k); }));
    });
  }));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;
  var u;
  try { u = new URL(req.url); } catch (err){ return; }
  if (u.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, {cache: "no-cache"}).then(function(res){
      if (res && res.ok){
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); });
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){ return hit || caches.match("./"); });
    })
  );
});
