// アプリ（ホーム画面に追加）として入れるための Service Worker。
// ページは毎回サーバーから読む。ただ、tonzura に届かない所（会社の LAN など）でも開けるよう、最後に読めたページを覚えておき、
// 3 秒で返事が無ければ覚えたものを出す（ページが届かないのを見て「会社のモード」にする）
const CACHE = "remote-v1";
const KEEP = (u) => u.pathname === "/" || u.pathname.startsWith("/vendor/") || /^\/icon-\d+\.png$/.test(u.pathname);
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !KEEP(u)) return;
  const key = u.origin + u.pathname;  // 合言葉（?t=）などは除いて覚える
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await Promise.race([fetch(e.request), new Promise((_, ng) => setTimeout(() => ng(new Error("timeout")), 3000))]);
      if (r.ok) c.put(key, r.clone()).catch(() => {});
      return r;
    } catch (err) {
      const old = await c.match(key);
      if (old) return old;
      throw err;
    }
  })());
});
