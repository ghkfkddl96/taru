/* 치이카와 크리스마스 탈출기 — 오프라인 서비스워커 (build.mjs 가 생성. 오디세이 sw.js 와 같은 구조) */
const CACHE = "chiikawa-CXE-20261214-1951";
const PRECACHE = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./icon.png",
 "./vendor/jsqr.js",
 "./img/blind_fabric.webp",
 "./img/blind_top.webp",
 "./img/blind_window.jpg",
 "./img/dolls/01_chiikawa.png",
 "./img/dolls/01_chiikawa_256.png",
 "./img/dolls/02_hachiware.png",
 "./img/dolls/02_hachiware_256.png",
 "./img/dolls/03_usagi.png",
 "./img/dolls/03_usagi_256.png",
 "./img/dolls/04_momonga_1.png",
 "./img/dolls/04_momonga_1_256.png",
 "./img/dolls/05_momonga_2.png",
 "./img/dolls/05_momonga_2_256.png",
 "./img/dolls/06_rakko.png",
 "./img/dolls/06_rakko_256.png",
 "./img/dolls/07_kani.png",
 "./img/dolls/07_kani_256.png",
 "./img/dolls/08_shisa.png",
 "./img/dolls/08_shisa_256.png",
 "./img/dolls/09_kurimanju_1.png",
 "./img/dolls/09_kurimanju_1_256.png",
 "./img/dolls/10_kurimanju_2.png",
 "./img/dolls/10_kurimanju_2_256.png",
 "./img/map_bed.svg",
 "./img/map_dress.svg",
 "./img/map_entry.svg",
 "./img/map_living.svg",
 "./img/pz_p01.svg",
 "./img/pz_p02.svg",
 "./img/pz_p03.svg",
 "./img/pz_p04.svg",
 "./img/pz_p05.svg",
 "./img/pz_p06.svg",
 "./img/pz_p07.svg",
 "./img/pz_p08.svg",
 "./img/pz_p09.svg",
 "./img/pz_p10.svg",
 "./img/pz_p11.svg",
 "./img/pz_p12.svg",
 "./img/pz_p13.svg",
 "./img/pz_p14.svg",
 "./img/pz_p15.svg",
 "./img/pz_p16.svg",
 "./img/pz_p17.svg",
 "./img/pz_p18.svg",
 "./img/pz_p19.svg",
 "./img/pz_p20.svg",
 "./img/pz_p21.svg",
 "./img/pz_p22.svg",
 "./img/pz_p23.svg",
 "./img/pz_p24.svg",
 "./img/pz_p25.svg",
 "./img/pz_p26.svg",
 "./img/pz_p27.svg",
 "./img/pz_p28.svg",
 "./img/pz_p29.svg",
 "./img/pz_p30.svg",
 "./img/pz_p31.svg",
 "./img/pz_p32.svg",
 "./img/pz_p33.svg",
 "./img/pz_p34.svg",
 "./img/pz_p35.svg",
 "./img/pz_p36.svg",
 "./img/pz_p37.svg",
 "./img/pz_p38.svg",
 "./img/pz_p39.svg",
 "./img/pz_p40.svg",
 "./img/pz_p41.svg",
 "./img/pz_p42.svg",
 "./img/pz_p43.svg",
 "./img/pz_p44.svg",
 "./img/pz_p45.svg",
 "./img/pz_p46.svg",
 "./img/pz_p47.svg",
 "./img/pz_p48.svg",
 "./img/pz_p49.svg",
 "./img/pz_p50.svg",
 "./img/pz_safe.svg"
];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(PRECACHE.map(async (u) => {
      try {
        const res = await fetch(new Request(u, { cache: "reload" }));
        if (res && (res.ok || res.type === "opaque")) await c.put(u, res.clone());
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => (k === CACHE ? null : caches.delete(k))));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const range = req.headers.get("range");
    if (hit && range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      if (m) {
        const buf = await hit.arrayBuffer();
        const total = buf.byteLength;
        let start = m[1] === "" ? null : parseInt(m[1], 10);
        let end = m[2] === "" ? null : parseInt(m[2], 10);
        if (start === null) { start = Math.max(0, total - (end || 0)); end = total - 1; }
        if (end === null || end >= total) end = total - 1;
        if (start > end || start >= total) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + total } });
        const body = buf.slice(start, end + 1);
        return new Response(body, { status: 206, statusText: "Partial Content", headers: {
          "Content-Type": hit.headers.get("content-type") || "application/octet-stream",
          "Content-Length": String(body.byteLength), "Content-Range": "bytes " + start + "-" + end + "/" + total, "Accept-Ranges": "bytes" } });
      }
    }
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === "basic") cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      if (req.mode === "navigate") {
        const idx = (await cache.match("./index.html")) || (await cache.match("./"));
        if (idx) return idx;
      }
      throw err;
    }
  })());
});

self.addEventListener("message", (e) => { if (e.data === "skipWaiting") self.skipWaiting(); });
