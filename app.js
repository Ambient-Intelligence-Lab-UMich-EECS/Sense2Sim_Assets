/* Sense2Sim · 3D Assets: the asset pack's models, by type or in the Sensing World's spaces and rooms.
   One <model-viewer> is made only when its card comes near the screen, and it is taken away again when the card is far,
   so the page stays light with 230 models. */
"use strict";
(() => {
  const ICONS = {home:'<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',office:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/><path d="M3 13h18"/>',classroom:'<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20l2-4M16 20l-2-4"/><path d="M7 8h6M7 11h4"/>',lab:'<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.4 15h9.2"/>',hospital:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',store:'<path d="M3 4h2.2l2.3 11h11l2-8H6.3"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',venue:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10h12"/><path d="M9 13.5h.01M15 13.5h.01"/><path d="M8.5 21l2-4M15.5 21l-2-4"/>',gallery:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>',gym:'<path d="M6.5 7.5v9M3.5 10v4M17.5 7.5v9M20.5 10v4M6.5 12h11"/>',factory:'<path d="M3 21V12l5 3v-3l5 3v-3l5 3V5h3v16z"/><path d="M7 18h2M12 18h2"/>',warehouse:'<rect x="3" y="12" width="8" height="8"/><rect x="13" y="12" width="8" height="8"/><rect x="8" y="4" width="8" height="8"/>',car:'<path d="M3 16.5v-3.5l2.2-5h13.6l2.2 5v3.5z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M4.5 13h15"/>',roadside:'<path d="M8.5 3L4 21M15.5 3L20 21"/><path d="M12 5v2M12 10v3M12 16.5v4"/>',farm:'<path d="M3 21V10l9-6 9 6v11z"/><path d="M9 21v-6h6v6"/><path d="M9 15l6 6M15 15l-6 6"/>',outdoor:'<path d="M12 3a5 5 0 0 1 5 5 3.8 3.8 0 0 1-1.6 7H8.6A3.8 3.8 0 0 1 7 8a5 5 0 0 1 5-5z"/><path d="M12 15v4"/><path d="M3 21c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0"/>',body:'<circle cx="12" cy="4.5" r="2.2"/><path d="M12 7.5v7.5"/><path d="M6.5 10.5L12 9l5.5 1.5"/><path d="M9 21.5l3-6.5 3 6.5"/>',
    all: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    other: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    sensor: '<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
    device: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    subject: '<circle cx="12" cy="6" r="3"/><path d="M5.5 21v-2.5a6.5 6.5 0 0 1 13 0V21"/>',
    object: '<path d="M7 8h10l-1.2 12.5H8.2z"/><path d="M9.5 8V6a2.5 2.5 0 0 1 5 0v2"/>',
    environment: '<path d="M3 20h18"/><path d="M5 20v-8h6v8"/><path d="M5 12V8.5L8 6l3 2.5V12"/><path d="M14 20v-5h5v5M14 15v-2.5h5V15"/>'};
  const CUBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const kb = (b) => (b >= 1e6 ? (b / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1e3)) + " KB");
  const num = (v) => (v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(2) : v.toPrecision(2));
  const dims = (s) => (s ? `${num(s[0])} × ${num(s[2])} × ${num(s[1])} m` : "");
  const tri = (n) => (n ? (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + "k" : n) + " triangles" : "");
  const short = (l) => ({ "CC0-1.0": "CC0", "CC-BY-4.0": "CC BY 4.0" }[l] || l);

  /* theme: the same switch and the same stored choice as the Sensing World */
  const themeBtn = $("#theme");
  const nowTheme = () => document.documentElement.dataset.theme || "dark";
  const showTheme = () => { themeBtn.dataset.now = nowTheme(); themeBtn.setAttribute("aria-label", nowTheme() === "dark" ? "Day" : "Night"); };
  const flip = () => { const t = nowTheme() === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; try { localStorage.setItem("senseweaver-theme", t); } catch (e) {} showTheme(); };
  themeBtn.addEventListener("click", flip);
  showTheme();

  // two ways to sort the same 230 models: by type (the default; sensor, device, subject, object, environment) or by the
  // Sensing World's spaces and rooms (Brian, 2026-11-30). The hash keeps both: #type/<id> or #scene/<id>.
  let DATA = null, view = "type", current = "all", query = "", visible = [];
  const kindOf = (id) => DATA.meta.kinds.find((k) => k.id === id);

  /* the viewers: made near the screen, removed far from it */
  const LIVE = new Set();
  const viewerHTML = (a, big) => `<model-viewer src="${esc(a.file)}" alt="${esc(a.name)}, 3D model" camera-controls auto-rotate auto-rotate-delay="${big ? 1500 : 0}" rotation-per-second="${big ? "18deg" : "24deg"}" interaction-prompt="none" touch-action="pan-y" loading="eager" ${big ? "" : "disable-zoom"} shadow-intensity="${big ? 0.8 : 0.5}" exposure="1" environment-image="neutral" camera-orbit="35deg 72deg auto" ${big ? 'min-camera-orbit="auto auto 1%"' : ""} interpolation-decay="120"></model-viewer>`;
  // Mounting a viewer parses its model and uploads it to the GPU on the page's thread, so viewers are made from a
  // queue: nearest the screen first, a few at a time, and none while the page is being scrolled (Brian, 2026-11-23:
  // scrolling stuttered). Thumbnails don't zoom with the wheel (it scrolls the page); the large viewer does.
  const QUEUE = new Set();
  let busy = 0, scrolling = false, scrollT = 0;
  const maxBusy = () => (window.S2S_ENTRANCE && window.S2S_ENTRANCE.open ? 4 : 2);
  function mount(mv) {
    QUEUE.delete(mv);
    if (mv.querySelector("model-viewer")) return;
    const a = DATA.byId[mv.dataset.id];
    mv.insertAdjacentHTML("beforeend", viewerHTML(a, false));
    const el = mv.querySelector("model-viewer");
    busy += 1;
    let done = false;
    const finish = () => { if (done) return; done = true; busy -= 1; setTimeout(pump, 30); };
    el.addEventListener("load", () => { mv.classList.add("ready"); mv.classList.remove("failed"); finish(); }, { once: true });
    el.addEventListener("error", () => { mv.classList.add("failed"); mv.querySelector(".ph span").textContent = "Could not load"; finish(); }, { once: true });
    el._finish = finish;
    setTimeout(finish, 12000); // a slow model never holds the queue
    LIVE.add(mv);
  }
  function unmount(mv) {
    QUEUE.delete(mv);
    const el = mv.querySelector("model-viewer");
    if (el) { if (el._finish) el._finish(); el.remove(); }
    mv.classList.remove("ready");
    LIVE.delete(mv);
  }
  function pump() {
    if (scrolling) return;
    while (busy < maxBusy() && QUEUE.size) {
      const mid = innerHeight / 2;
      let best = null, bd = Infinity;
      for (const mv of QUEUE) { const r = mv.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = mv; } }
      mount(best);
    }
  }
  // while the page scrolls, the thumbnails stop turning (each turning one is drawn again at every frame) and no
  // new viewer is made; both come back 140 ms after the scrolling stops
  const spin = (on) => { for (const mv of LIVE) { const el = mv.querySelector("model-viewer"); if (el) el.autoRotate = on; } };
  addEventListener("scroll", () => { if (!scrolling) spin(false); scrolling = true; clearTimeout(scrollT); scrollT = setTimeout(() => { scrolling = false; spin(true); pump(); }, 140); }, { passive: true });
  const near = new IntersectionObserver((es) => { for (const e of es) { if (e.isIntersecting) { if (!e.target.querySelector("model-viewer")) QUEUE.add(e.target); } else QUEUE.delete(e.target); } pump(); }, { rootMargin: "500px 0px" });
  const far = new IntersectionObserver((es) => { for (const e of es) if (!e.isIntersecting) unmount(e.target); }, { rootMargin: "1800px 0px" });

  function card(a, i) {
    const where = view === "type" ? `${a.space_name} › ${a.room}` : current === "all" || query ? `${a.space_name} › ${a.room}` : a.room;
    return `<article class="card" data-i="${i}">
      <div class="mv" data-id="${esc(a.id)}"><img class="pv" src="previews/${encodeURIComponent(a.id)}.webp" alt="" loading="lazy" decoding="async" onload="this.parentNode.classList.add('has-pv')" onerror="this.remove()"><div class="ph">${CUBE}<span>3D · ${kb(a.bytes)}</span></div>
        <button type="button" class="open" aria-label="Open ${esc(a.name)} large" title="Open large"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button></div>
      <div class="info" role="button" tabindex="0" aria-label="Open ${esc(a.name)} large">
        <b>${esc(a.name)}</b>
        <span class="where">${esc(where)} · ${dims(a.size_m)}</span>
        <div class="tags"><span class="tag">${esc(a.source)}</span><span class="tag lic">${esc(short(a.license))}</span><span class="tag">${kb(a.bytes)}</span></div>
        ${a.license === "CC-BY-4.0" && a.credit ? `<p class="credit">${esc(a.credit)}</p>` : a.author ? `<p class="credit">by ${esc(a.author)}</p>` : ""}
      </div></article>`;
  }

  function renderTabs() {
    const sp = Object.fromEntries(DATA.meta.spaces.map((s) => [s.id, s]));
    const tile = (id, name, n, about) => `<button type="button" role="tab" data-id="${id}" aria-selected="${id === current}" title="${esc(about || name)}"${n ? "" : " disabled"}><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[id] || ICONS.other}</svg><span class="t">${esc(name)}</span><span class="n">${n}</span></button>`;
    const all = ["All", [["all", "All", DATA.assets.length]]];
    const groups = view === "type"
      ? [all, ["By type", DATA.meta.kinds.map((k) => [k.id, k.name, k.count, k.about])]]
      : [all, ...DATA.meta.groups.map(([g, ids]) => [g, ids.filter((id) => sp[id]).map((id) => [id, sp[id].name, sp[id].count])])];
    for (const b of document.querySelectorAll("#view button")) b.setAttribute("aria-pressed", String(b.dataset.view === view));
    $("#tabs").dataset.view = view; // the type view's six tiles are larger (style.css)
    $("#tabs").innerHTML = groups.map(([g, ts]) => `<div class="tab-group" role="presentation"><span class="tg-label">${esc(g)}</span><div class="tg-row" role="tablist">${ts.map((t) => tile(...t)).join("")}</div></div>`).join("");
  }

  function render() {
    for (const mv of [...LIVE]) unmount(mv);
    QUEUE.clear();
    near.disconnect(); far.disconnect();
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const hay = (a) => `${a.name} ${a.id} ${a.space_name} ${a.room} ${a.source} ${a.license} ${a.author || ""} ${a.credit || ""} ${a.kind} ${a.group}`.toLowerCase();
    const byType = view === "type";
    const hit = (a) => current === "all" || (byType ? a.kind === current : a.space === current);
    // by type, the models go in the order of the types and their groups; by space, in the World's order
    const rank = byType ? Object.fromEntries(DATA.meta.kinds.flatMap((k, i) => k.groups.map((g, j) => [`${k.id}|${g.label}`, i * 100 + j]))) : null;
    const base = byType ? DATA.assets.map((a, n) => [a, n]).sort((x, y) => rank[`${x[0].kind}|${x[0].group}`] - rank[`${y[0].kind}|${y[0].group}`] || x[1] - y[1]).map((x) => x[0]) : DATA.assets;
    visible = base.filter((a) => (terms.length ? terms.every((t) => hay(a).includes(t)) : hit(a)));
    const sp = byType ? null : DATA.meta.spaces.find((s) => s.id === current);
    const kd = byType ? kindOf(current) : null;
    $("#space-title").textContent = terms.length ? `Search: “${query.trim()}”` : sp ? sp.name : kd ? kd.name : byType ? "All types" : "All spaces";
    const bytes = visible.reduce((s, a) => s + a.bytes, 0);
    const extra = terms.length ? "" : sp ? ` · ${sp.rooms.filter((r) => r.count).length} rooms` : kd ? ` · ${kd.groups.length} groups · ${esc(kd.about)}` : byType ? ` · ${DATA.meta.kinds.length} types` : ` · ${DATA.meta.spaces.length} spaces`;
    $("#space-stat").innerHTML = `<b>${visible.length}</b> models · <b>${kb(bytes)}</b>${extra}`;
    // the sections: by type, one per type and group; by space, one per space and room
    const sec = new Map();
    visible.forEach((a, i) => { const k = byType ? `${a.kind}|${a.group}` : `${a.space}|${a.room}`; if (!sec.has(k)) sec.set(k, []); sec.get(k).push([a, i]); });
    const many = current === "all" || terms.length;
    const head = (s) => (byType ? kindOf(s).name : DATA.spaceName[s]);
    $("#grid").innerHTML = visible.length ? [...sec.entries()].map(([k, l]) => { const [s, r] = k.split("|"); return `<section class="room" id="r-${esc(slug(k))}"><div class="room-h">${many ? `<span class="sp">${esc(head(s))}</span>` : ""}<h3>${esc(r)}</h3><span class="stat"><b>${l.length}</b> ${l.length === 1 ? "model" : "models"}</span></div><div class="cards">${l.map(([a, i]) => card(a, i)).join("")}</div></section>`; }).join("") : `<p class="empty">No model matches. Try another word.</p>`;
    for (const mv of document.querySelectorAll("#grid .mv")) { near.observe(mv); far.observe(mv); }
    for (const b of document.querySelectorAll("#tabs button")) b.setAttribute("aria-selected", String(!terms.length && b.dataset.id === current));
  }

  /* the large viewer */
  const dlg = $("#big");
  let bigI = -1;
  function openBig(i) {
    if (!visible.length) return;
    bigI = (i + visible.length) % visible.length;
    const a = visible[bigI];
    $("#big-view").innerHTML = viewerHTML(a, true);
    const row = (k, v) => (v ? `<div><span class="k">${k}</span><span>${v}</span></div>` : "");
    $("#big-side").innerHTML = `<h2>${esc(a.name)}</h2>
      <div class="rows">${row("Type", `${esc(kindOf(a.kind).name)} › ${esc(a.group)}`)}${row("Space", esc(a.space_name))}${row("Room", esc(a.room))}${row("Also in", esc(a.also_in.slice(0, 8).join(", ")) + (a.also_in.length > 8 ? ` and ${a.also_in.length - 8} more` : ""))}${row("Size", dims(a.size_m))}${row("File", `${kb(a.bytes)} · ${tri(a.triangles)}`)}${row("Source", esc(a.source))}${row("License", esc(short(a.license)))}${row("Author", esc(a.author))}${row("Original", a.page ? `<a href="${esc(a.page)}" target="_blank" rel="noopener">${esc(a.page.replace(/^https?:\/\//, "").slice(0, 60))}</a>` : "")}${row("Download", `<a href="${esc(a.file)}" download>${esc(a.id)}.glb</a>`)}</div>
      ${a.credit ? `<p class="cr">${esc(a.credit)}</p>` : ""}
      <p class="hint">${bigI + 1} / ${visible.length} · drag to turn · scroll or pinch to zoom · ← → next · Esc closes</p>`;
    if (!dlg.open) dlg.showModal();
  }
  const closeBig = () => { dlg.close(); };
  dlg.addEventListener("close", () => { $("#big-view").innerHTML = ""; bigI = -1; });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeBig(); });
  $("#big-close").addEventListener("click", closeBig);
  $("#big-prev").addEventListener("click", () => openBig(bigI - 1));
  $("#big-next").addEventListener("click", () => openBig(bigI + 1));

  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input")) return;
    if (dlg.open && e.key === "ArrowLeft") openBig(bigI - 1);
    else if (dlg.open && e.key === "ArrowRight") openBig(bigI + 1);
    else if (!dlg.open && (e.key === "t" || e.key === "T") && !e.metaKey && !e.ctrlKey) flip();
    else if (!dlg.open && e.key === "/") { e.preventDefault(); $("#q").focus(); }
  });
  $("#grid").addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (c && (e.target.closest(".open") || e.target.closest(".info"))) openBig(+c.dataset.i);
  });
  $("#grid").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("info")) { e.preventDefault(); openBig(+e.target.closest(".card").dataset.i); }
  });
  const go = (v, id) => { query = ""; $("#q").value = ""; const h = `${v}/${id}`; if (location.hash.slice(1) === h) route(); else location.hash = h; };
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !b.disabled) go(view, b.dataset.id); });
  $("#view").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && b.dataset.view !== view) go(b.dataset.view, "all"); });
  let qt = 0;
  $("#q").addEventListener("input", (e) => { clearTimeout(qt); qt = setTimeout(() => { query = e.target.value; render(); }, 160); });

  function route() {
    // #type/<id> or #scene/<id>; an old link to a space (#home) opens the scene view, and #all or no hash the type view
    let [v, id] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (id === undefined) { id = v; v = DATA.meta.spaces.some((s) => s.id === id) ? "scene" : "type"; }
    view = v === "scene" ? "scene" : "type";
    const ok = view === "type" ? DATA.meta.kinds.some((k) => k.id === id) : DATA.meta.spaces.some((s) => s.id === id);
    current = ok ? id : "all";
    renderTabs();
    render();
  }
  window.addEventListener("hashchange", route);

  /* a hook for checks: load every model once, one at a time, in a hidden viewer */
  window.__assets = {
    data: () => DATA,
    loadAll: async (onEach) => {
      const box = document.createElement("div");
      box.style.cssText = "position:fixed;left:0;top:0;width:256px;height:256px;opacity:0.01;pointer-events:none;z-index:-1";
      document.body.appendChild(box);
      const out = [];
      for (const a of DATA.assets) {
        box.innerHTML = viewerHTML(a, false);
        const el = box.firstElementChild;
        const t0 = performance.now();
        const r = await new Promise((res) => {
          const to = setTimeout(() => res("timeout"), 60000);
          el.addEventListener("load", () => { clearTimeout(to); res("ok"); }, { once: true });
          el.addEventListener("error", (ev) => { clearTimeout(to); res("error: " + (ev.detail && ev.detail.sourceError ? ev.detail.sourceError.message : ev.detail && ev.detail.type)); }, { once: true });
        });
        out.push({ id: a.id, file: a.file, result: r, ms: Math.round(performance.now() - t0) });
        if (onEach) onEach(out[out.length - 1]);
      }
      box.remove();
      return out;
    },
  };

  // the entrance (entrance.js): how far the page is, and ready once the first models on the screen have loaded
  const ENT = window.S2S_ENTRANCE || { progress() {}, ready() {} };
  // ready once every model of the first screen and the next one (all queued near the screen) has loaded
  function enterWhenShown() {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0); // the page always opens at its top
    const t0 = performance.now();
    let total = 0;
    const check = () => {
      const mounted = [...LIVE].map((mv) => mv.querySelector("model-viewer")).filter(Boolean);
      total = Math.max(total, mounted.length + QUEUE.size);
      const done = mounted.filter((m) => m.loaded || m.closest(".failed")).length;
      if (total) ENT.progress(0.45 + 0.5 * (done / total), `Loading the models · ${done} of ${total}`);
      if ((performance.now() - t0 > 300 && !QUEUE.size && busy === 0) || performance.now() - t0 > 25000) { ENT.ready(); return; }
      setTimeout(check, 120);
    };
    requestAnimationFrame(() => requestAnimationFrame(check));
  }
  ENT.progress(0.1, "Loading the list of models");
  fetch("assets.json").then((r) => r.json()).then((d) => {
    ENT.progress(0.4, `${d.assets.length} models · placing them in their rooms`);
    DATA = d;
    DATA.byId = Object.fromEntries(d.assets.map((a) => [a.id, a]));
    DATA.spaceName = Object.fromEntries(d.meta.spaces.map((s) => [s.id, s.name]));
    $("#lede").textContent = `All ${d.assets.length} 3D models of the asset pack that the Sensing World uses (${kb(d.meta.bytes)}), sorted by type (sensors, devices, subjects, objects, environment) or by the World's spaces and rooms. Drag a model to turn it; click a card to open it large, where scroll or pinch zooms.`;
    route();
    if (customElements.get("model-viewer")) enterWhenShown(); else customElements.whenDefined("model-viewer").then(enterWhenShown);
  }).catch((e) => { ENT.ready(); $("#grid").innerHTML = `<p class="empty">Could not load assets.json (${esc(e.message)}).</p>`; });
})();
