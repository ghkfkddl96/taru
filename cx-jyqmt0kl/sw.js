/* 치이카와 크리스마스 탈출기 — 오프라인 서비스워커 (build.mjs 가 생성. 오디세이 sw.js 와 같은 구조) */
const CACHE = "chiikawa-CXE-20261222-1529";
const PRECACHE = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./icon.png",
 "./vendor/jsqr.js",
 "./img/blind_fabric.webp",
 "./img/blind_top.webp",
 "./img/blind_window.jpg",
 "./img/c_basket_empty.webp",
 "./img/c_basket_paper.webp",
 "./img/c_books.webp",
 "./img/c_box_closed.webp",
 "./img/c_box_empty.webp",
 "./img/c_box_open.webp",
 "./img/c_cab.webp",
 "./img/c_cab_open1.webp",
 "./img/c_cab_open2.webp",
 "./img/c_cab_open3.webp",
 "./img/c_cab_open4.webp",
 "./img/c_cab_sock.webp",
 "./img/c_dolls.webp",
 "./img/c_door_closed.webp",
 "./img/c_door_open.webp",
 "./img/c_door_open_dark.webp",
 "./img/c_drawer1.webp",
 "./img/c_drawer2.webp",
 "./img/c_drawer3.webp",
 "./img/c_drawer_open.webp",
 "./img/c_laundry1.webp",
 "./img/c_laundry2.webp",
 "./img/c_laundry3.webp",
 "./img/c_paint_closed.webp",
 "./img/c_paint_empty.webp",
 "./img/c_paint_open.webp",
 "./img/c_pur_blue.webp",
 "./img/c_pur_green.webp",
 "./img/c_pur_off.webp",
 "./img/c_pur_orange.webp",
 "./img/c_pur_red.webp",
 "./img/c_rwin.webp",
 "./img/c_rwin_flash.webp",
 "./img/c_shelf6.webp",
 "./img/c_telescope.webp",
 "./img/c_wardrobe.webp",
 "./img/c_wood_closed.webp",
 "./img/c_wood_empty.webp",
 "./img/c_wood_open.webp",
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
 "./img/e_escape.webp",
 "./img/e_escape_a.webp",
 "./img/g_airfryer_closed.webp",
 "./img/g_airfryer_cookies.webp",
 "./img/g_chest_closed.webp",
 "./img/g_chest_empty.webp",
 "./img/g_chest_open.webp",
 "./img/g_door_wreath.webp",
 "./img/g_freezer_empty.webp",
 "./img/g_freezer_ice.webp",
 "./img/g_freezer_melt.webp",
 "./img/g_fridge_door.webp",
 "./img/g_giftbox_closed.webp",
 "./img/g_giftbox_empty.webp",
 "./img/g_giftbox_open.webp",
 "./img/g_microwave_closed.webp",
 "./img/g_microwave_empty.webp",
 "./img/g_microwave_open.webp",
 "./img/g_mirror_table.webp",
 "./img/g_shelftop.webp",
 "./img/g_shelftop_lit.webp",
 "./img/g_stool_dolls_cold.webp",
 "./img/g_stool_dolls_warm.webp",
 "./img/g_tvstand_dolls.webp",
 "./img/g_vanity_closed.webp",
 "./img/g_vanity_empty.webp",
 "./img/g_vanity_open.webp",
 "./img/g_window_fogmask.webp",
 "./img/g_window_snow.webp",
 "./img/i_candycane.webp",
 "./img/i_ornament.webp",
 "./img/i_santahat.webp",
 "./img/i_strawberry.webp",
 "./img/it_battery.webp",
 "./img/it_bell.webp",
 "./img/it_blanket.webp",
 "./img/it_bulb.webp",
 "./img/it_cardA.webp",
 "./img/it_cookie.webp",
 "./img/it_dough.webp",
 "./img/it_ear_long.webp",
 "./img/it_ear_pointy.webp",
 "./img/it_ear_round.webp",
 "./img/it_ear_squirrel.webp",
 "./img/it_film.webp",
 "./img/it_flashlight.webp",
 "./img/it_goldkey.webp",
 "./img/it_handwarmer.webp",
 "./img/it_hat_engrave.webp",
 "./img/it_key.webp",
 "./img/it_paper.webp",
 "./img/it_photos.webp",
 "./img/it_recipe.webp",
 "./img/it_remote.webp",
 "./img/it_remoteon.webp",
 "./img/it_ribbon.webp",
 "./img/it_silverkey.webp",
 "./img/it_sock.webp",
 "./img/it_star.webp",
 "./img/it_starmap.webp",
 "./img/it_starpiece.webp",
 "./img/it_stick.webp",
 "./img/it_telescope.webp",
 "./img/it_wire1.webp",
 "./img/it_wire2.webp",
 "./img/iz_battery.webp",
 "./img/iz_bell.webp",
 "./img/iz_blanket.webp",
 "./img/iz_bulb.webp",
 "./img/iz_carda.webp",
 "./img/iz_cookie.webp",
 "./img/iz_dough.webp",
 "./img/iz_film.webp",
 "./img/iz_flashlight.webp",
 "./img/iz_goldkey.webp",
 "./img/iz_handwarmer.webp",
 "./img/iz_key.webp",
 "./img/iz_paper.webp",
 "./img/iz_remote.webp",
 "./img/iz_remoteon.webp",
 "./img/iz_ribbon.webp",
 "./img/iz_silverkey.webp",
 "./img/iz_star.webp",
 "./img/iz_starpiece.webp",
 "./img/iz_stick.webp",
 "./img/iz_telescope.webp",
 "./img/iz_wire1.webp",
 "./img/iz_wire2.webp",
 "./img/m_deka.webp",
 "./img/m_deka_down.webp",
 "./img/m_handwarmer.webp",
 "./img/map_bed.svg",
 "./img/map_dress.svg",
 "./img/map_entry.svg",
 "./img/map_living.svg",
 "./img/p_a1_blanket.png",
 "./img/p_a1_paper.png",
 "./img/p_a1_sock.png",
 "./img/p_a2_blanket.png",
 "./img/p_a2_paper.png",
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
 "./img/pz_safe.svg",
 "./img/v_anbang1.webp",
 "./img/v_anbang2.webp",
 "./img/v_geosil1.webp",
 "./img/v_geosil1_dark.webp",
 "./img/v_geosil2.webp",
 "./img/v_geosil2_dark.webp",
 "./img/v_geosil3.webp",
 "./img/v_geosil3_dark.webp",
 "./img/v_geosil4.webp",
 "./img/v_geosil4_dark.webp",
 "./img/v_otbang1.webp",
 "./img/v_otbang2.webp",
 "./img/v_otbang3.webp"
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
