/* 치이카와 크리스마스 탈출기 — 오프라인 서비스워커 (build.mjs 가 생성. 오디세이 sw.js 와 같은 구조) */
const CACHE = "chiikawa-CXE-20261225-0218";
const PRECACHE = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./icon.png",
 "./vendor/jsqr.js",
 "./audio/usagi_ura_yaha.mp3",
 "./audio/star_yaho.mp3",
 "./audio/star_wow.mp3",
 "./audio/star_yay.mp3",
 "./audio/star_bye.mp3",
 "./audio/tone_kurimanju.mp3",
 "./audio/tone_shisa.mp3",
 "./audio/tone_momonga.mp3",
 "./audio/tone_crab.mp3",
 "./audio/tone_melody.mp3",
 "./audio/tone_airpods.mp3",
 "./audio/tv_spark.mp3",
 "./audio/tv_boot.mp3",
 "./audio/dial_tick.mp3",
 "./audio/fryer_ding.mp3",
 "./img/black_star.webp",
 "./img/black_star_hit.webp",
 "./img/black_star_sly.webp",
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
 "./img/dk_cookie.webp",
 "./img/dk_snowman.webp",
 "./img/dk_woodheart.webp",
 "./img/dk_woodsnow.webp",
 "./img/dolls/01_chiikawa_256.webp",
 "./img/dolls/02_hachiware_256.webp",
 "./img/dolls/03_usagi_256.webp",
 "./img/e_escape.webp",
 "./img/g_abcbox.webp",
 "./img/g_abcbox_man.webp",
 "./img/g_abcbox_open.webp",
 "./img/g_airfryer_closed.webp",
 "./img/g_airfryer_cookies.webp",
 "./img/g_airfryer_dough.webp",
 "./img/g_chest2_closed.webp",
 "./img/g_chest2_open.webp",
 "./img/g_chest_closed.webp",
 "./img/g_chest_empty.webp",
 "./img/g_chest_open.webp",
 "./img/g_desk.webp",
 "./img/g_dialbox_closed.webp",
 "./img/g_dialbox_open.webp",
 "./img/g_dock_closed.webp",
 "./img/g_dock_open.webp",
 "./img/g_door_wreath.webp",
 "./img/g_doorlock.webp",
 "./img/g_doorlock_key.webp",
 "./img/g_freezer_empty.webp",
 "./img/g_freezer_ice.webp",
 "./img/g_freezer_melt.webp",
 "./img/g_fridge_door.webp",
 "./img/g_fridge_memo.webp",
 "./img/g_fullmirror.webp",
 "./img/g_hatrack.webp",
 "./img/g_kanabox_closed.webp",
 "./img/g_kanabox_open.webp",
 "./img/g_kanabox_paper.webp",
 "./img/g_listen.webp",
 "./img/g_microwave_closed.webp",
 "./img/g_microwave_empty.webp",
 "./img/g_microwave_open.webp",
 "./img/g_mirror_front.webp",
 "./img/g_muchbox_closed.webp",
 "./img/g_muchbox_heart.webp",
 "./img/g_muchbox_open.webp",
 "./img/g_otdoor_open.webp",
 "./img/g_rack.webp",
 "./img/g_shelftop.webp",
 "./img/g_shelftop_lit.webp",
 "./img/g_stocking.webp",
 "./img/g_stool_dolls_cold.webp",
 "./img/g_stool_dolls_hog.webp",
 "./img/g_stool_dolls_warm.webp",
 "./img/g_tvcab_all.webp",
 "./img/g_tvcab_both.webp",
 "./img/g_tvcab_closed.webp",
 "./img/g_tvcab_mid.webp",
 "./img/g_tvcab_right.webp",
 "./img/g_tvstand_dolls.webp",
 "./img/g_uppercab_bell.webp",
 "./img/g_uppercab_closed.webp",
 "./img/g_uppercab_open.webp",
 "./img/g_usagi.webp",
 "./img/g_usagi_santa.webp",
 "./img/g_vanity_closed.webp",
 "./img/g_vanity_empty.webp",
 "./img/g_vanity_mirror.webp",
 "./img/g_vanity_open.webp",
 "./img/g_washer_done.webp",
 "./img/g_washer_idle.webp",
 "./img/g_washer_run1.webp",
 "./img/g_washer_run2.webp",
 "./img/g_washer_run3.webp",
 "./img/g_window_fogmask.webp",
 "./img/g_window_snow.webp",
 "./img/g_xmasgift_closed.webp",
 "./img/g_xmasgift_open.webp",
 "./img/g_xmasgift_snow.webp",
 "./img/hw_muff.webp",
 "./img/hw_pack.webp",
 "./img/i_candycane.webp",
 "./img/i_cl_brown.webp",
 "./img/i_cl_char.webp",
 "./img/i_cl_fleece.webp",
 "./img/i_cl_grey.webp",
 "./img/i_cl_olive.webp",
 "./img/i_cl_stripe.webp",
 "./img/i_ornament.webp",
 "./img/i_santahat.webp",
 "./img/i_strawberry.webp",
 "./img/ic_pc.svg",
 "./img/ic_torch.svg",
 "./img/intro_santa.webp",
 "./img/it_airpodcase.webp",
 "./img/it_airpodcasel.webp",
 "./img/it_airpodcaser.webp",
 "./img/it_airpodl.webp",
 "./img/it_airpodr.webp",
 "./img/it_airpods.webp",
 "./img/it_battery.webp",
 "./img/it_bell.webp",
 "./img/it_blanket.webp",
 "./img/it_bleach.webp",
 "./img/it_bulb.webp",
 "./img/it_cabkey.webp",
 "./img/it_candycane_item.webp",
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
 "./img/it_heatpack.webp",
 "./img/it_key.webp",
 "./img/it_laundry.webp",
 "./img/it_paper1.webp",
 "./img/it_paper2.webp",
 "./img/it_paper3.webp",
 "./img/it_paper4.webp",
 "./img/it_photos.webp",
 "./img/it_remote.webp",
 "./img/it_remoteon.webp",
 "./img/it_ribbon.webp",
 "./img/it_santasuit.webp",
 "./img/it_silverkey.webp",
 "./img/it_snowman.webp",
 "./img/it_star.webp",
 "./img/it_starmap.webp",
 "./img/it_stick.webp",
 "./img/it_telescope.webp",
 "./img/it_wire1.webp",
 "./img/it_wire2.webp",
 "./img/it_woodheart.webp",
 "./img/it_woodsnow.webp",
 "./img/iz_airpodcase.webp",
 "./img/iz_airpodcasel.webp",
 "./img/iz_airpodcaser.webp",
 "./img/iz_airpodl.webp",
 "./img/iz_airpodr.webp",
 "./img/iz_airpods.webp",
 "./img/iz_battery.webp",
 "./img/iz_bell.webp",
 "./img/iz_blanket.webp",
 "./img/iz_bleach.webp",
 "./img/iz_bulb.webp",
 "./img/iz_cabkey.webp",
 "./img/iz_candy.webp",
 "./img/iz_carda.webp",
 "./img/iz_cookie.webp",
 "./img/iz_dough.webp",
 "./img/iz_film.webp",
 "./img/iz_flashlight.webp",
 "./img/iz_goldkey.webp",
 "./img/iz_handwarmer.webp",
 "./img/iz_heatpack.webp",
 "./img/iz_key.webp",
 "./img/iz_laundry.webp",
 "./img/iz_paper1.webp",
 "./img/iz_paper2.webp",
 "./img/iz_paper3.webp",
 "./img/iz_paper4.webp",
 "./img/iz_remote.webp",
 "./img/iz_remoteon.webp",
 "./img/iz_ribbon.webp",
 "./img/iz_santasuit.webp",
 "./img/iz_silverkey.webp",
 "./img/iz_snowman.webp",
 "./img/iz_star.webp",
 "./img/iz_starmap.webp",
 "./img/iz_stick.webp",
 "./img/iz_telescope.webp",
 "./img/iz_wire1.webp",
 "./img/iz_wire2.webp",
 "./img/iz_woodheart.webp",
 "./img/iz_woodsnow.webp",
 "./img/letter_paper.webp",
 "./img/m_deka.webp",
 "./img/m_deka_down.webp",
 "./img/m_handwarmer.webp",
 "./img/orn_bell.webp",
 "./img/orn_candy.webp",
 "./img/orn_hook0.webp",
 "./img/orn_hook1.webp",
 "./img/orn_hook2.webp",
 "./img/orn_hook3.webp",
 "./img/orn_ribbon.webp",
 "./img/orn_star.webp",
 "./img/p_a1_blanket.webp",
 "./img/p_a1_paper.webp",
 "./img/p_a1_sock.webp",
 "./img/p_a2_blanket.webp",
 "./img/p_a2_paper.webp",
 "./img/p_bleach.webp",
 "./img/p_cabkey.webp",
 "./img/p_g1_fridge.webp",
 "./img/p_g1_letter.webp",
 "./img/p_g2_cablock.webp",
 "./img/p_g2_otdoor.webp",
 "./img/p_g3_usagi.webp",
 "./img/p_g4_cableft.webp",
 "./img/p_g4_cabmid.webp",
 "./img/p_g4_cabright.webp",
 "./img/p_g4_dolls.webp",
 "./img/p_g4_keyhole.webp",
 "./img/p_ot1_hog.webp",
 "./img/p_ot3_hog.webp",
 "./img/pc_congrats.webp",
 "./img/pc_icon.webp",
 "./img/pc_title.webp",
 "./img/ph_1.webp",
 "./img/ph_2.webp",
 "./img/ph_3.webp",
 "./img/ph_4.webp",
 "./img/sock_telescope.webp",
 "./img/tv_room.webp",
 "./img/uv_text.webp",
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
 "./img/v_otbang3.webp",
 "./audio/main_bgm.mp3"
];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    /* 12/23: 한꺼번에 200개를 부르면 지금 보려는 그림이 밀린다 → 4개씩, 실패하면 3번까지. no-cache = 이미 받은 것은 바뀌었는지만 확인 */
    const list = PRECACHE.slice();
    const one = async () => {
      for (let u; (u = list.shift());) for (let k = 0; k < 3; k++) {
        try {
          const res = await fetch(new Request(u, { cache: "no-cache" }));
          if (res && res.ok) { await c.put(u, res); break; }
        } catch (_) {}
        await new Promise((r) => setTimeout(r, 800));
      }
    };
    await Promise.all([one(), one(), one(), one()]);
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
