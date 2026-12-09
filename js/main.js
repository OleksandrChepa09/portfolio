(() => {
  const D = window.PORTFOLIO;
  const PROJECTS = window.PROJECTS || [];
  const TOP = "Top Results";
  const CATS = [TOP, ...(window.CATEGORIES || [...new Set(PROJECTS.map((p) => p.category))])];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

  /* ---------------- Content ---------------- */
  $("#navName").textContent = D.name;
  $("#heroName").textContent = D.name;
  $("#heroLocation").textContent = D.location;
  $("#heroRoles").textContent = D.roles;
  if ($("#introName")) { $("#introName").textContent = D.name; $("#introRoles").textContent = D.roles; $("#introLoc").textContent = D.location + " · Remote / Prague"; }
  $("#heroHeadline").textContent = D.headline;
  $("#footName").textContent = D.name;
  $("#year").textContent = new Date().getFullYear();
  $("#aboutRole").textContent = D.available ? "Open to work" : D.role;
  $("#mailText").textContent = D.email;
  if (!D.available) $("#navStatus").hidden = true;

  $("#avatar").innerHTML = D.avatar
    ? `<img src="${esc(D.avatar)}" alt="${esc(D.name)}">`
    : `<span class="avatar__initials">${esc(D.name.split(/\s+/).map((w) => w[0]).join(""))}</span>`;
  $("#bio").innerHTML = D.bio.map((p) => `<p class="reveal-up">${esc(p)}</p>`).join("");
  $("#stats").innerHTML = D.stats
    .map((s) => {
      const v = s.auto === "projects" ? PROJECTS.length : s.value;
      return `<div class="stat reveal-up"><b data-count="${v}" data-suffix="${esc(s.suffix)}">0</b><span>${esc(s.label)}</span></div>`;
    })
    .join("");
  $("#skills").innerHTML = D.skills
    .map((g) => `<div class="skill reveal-up"><span>${esc(g.group)}</span><p>${g.items.map(esc).join(" · ")}</p></div>`)
    .join("");
  $("#soft").innerHTML = D.software
    .map((s) => `<li class="reveal-up"><b class="badge" style="color:${esc(s.color)};background:${esc(s.bg)};border-color:${esc(s.color)}55">${esc(s.abbr)}</b><div><span>${esc(s.name)}</span><small>${esc(s.note)}</small></div></li>`)
    .join("");
  $("#plugins").innerHTML = `<span>Plugins:</span> ${D.plugins.map(esc).join(" · ")}`;
  $("#aitools").innerHTML = D.ai
    .map((a) => `<li class="reveal-up"><i>✦</i><div><span>${esc(a.name)}</span><small>${esc(a.note)}</small></div></li>`)
    .join("");
  $("#models").innerHTML = (D.models || []).map((m) => `<li class="reveal-up">${esc(m)}</li>`).join("");
  $("#exp").innerHTML = D.experience
    .map((e) => `<li class="reveal-up"><span class="y">${esc(e.years)}</span><div><span class="t">${esc(e.title)}</span><span class="p">${esc(e.place)}</span>${e.text ? `<p class="d">${esc(e.text)}</p>` : ""}${e.points ? `<ul class="pts">${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div></li>`)
    .join("");
  $("#edu").innerHTML = `<b>${esc(D.education.place)}</b><br>${esc(D.education.title)} · ${esc(D.education.years)}`;
  $("#langs").innerHTML = D.languages.map(esc).join("<br>");
  if ($("#socials")) $("#socials").innerHTML = D.socials
    .map((s) => `<li class="reveal-up"><a href="${esc(s.url)}" ${/^https?:/.test(s.url) ? 'target="_blank" rel="noopener"' : ""} ${/\.pdf$/.test(s.url) ? "download" : ""} data-magnetic>${esc(s.label)} ↗</a></li>`)
    .join("");
  if (D.cv) ["#cvBtn", "#cvBtn2"].forEach((id) => { const b = $(id); if (b) { b.href = D.cv; b.hidden = false; } });

  const run = [...CATS, "After Effects", "Premiere Pro", "AI Visuals", "Sound Design"].map((w) => `<span>${esc(w)}</span>`).join("");
  $("#marquee").innerHTML = run + run;

  /* ---------------- Split text ---------------- */
  $$(".split").forEach((el) => {
    el.innerHTML = [...el.textContent].map((c, i) => `<span class="ch" style="transition-delay:${0.25 + i * 0.04}s">${c}</span>`).join("");
  });
  $$(".split-words").forEach((el) => {
    el.innerHTML = el.textContent.split(" ")
      .map((w, i) => `<span class="w"><span style="transition-delay:${i * 0.08}s">${esc(w)}</span></span>`)
      .join(" ");
  });

  /* ---------------- Work: category folders ---------------- */
  const CAT_INFO = {
    "Motion Design": "2D & 3D motion, shapes, logos, kinetic type",
    "Advertising": "Ad creatives, app promos, brand teasers",
    "VFX": "Compositing, invisibility, teleport, glitch",
    "Video Editing": "Cinematic edits, anime & series edits, podcasts",
    "AI Video": "AI explainers, AI shorts, image-to-video",
    "UGC": "UGC-style ads with AI actors",
    "YouTube & Shorts": "Vertical Shorts, series, 2D comics",
    "Cartoons": "3D, toon & hand-drawn animated stories",
    "Top Results": "The best of everything — start here"
  };
  // format order inside every folder: 9:16 first, then 16:9, then other formats
  const fmtRank = (p) => { const r = p.w / p.h; return Math.abs(r - 9 / 16) < 0.04 ? 0 : Math.abs(r - 16 / 9) < 0.06 ? 1 : 2; };
  const byCat = (c) => c === TOP
    ? PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.top).sort((a, b) => fmtRank(a[0]) - fmtRank(b[0]) || a[0].top - b[0].top)
    : PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.category === c && !p.top).sort((a, b) => fmtRank(a[0]) - fmtRank(b[0]) || b[0].featured - a[0].featured || a[1] - b[1]);
  let folderCat = null, folderList = [];

  function renderStacks() {
    $("#stacks").innerHTML = CATS.filter((c) => byCat(c).length).map((c, k) => {
      const list = byCat(c);
      // featured first, then mix orientations for a nicer fan
      const pick = list.slice(0, 4);
      const thumbs = pick.map(([p], j) => `<img class="stack__th stack__th--${p.orient}" style="--j:${j}" src="${esc(p.thumb)}" alt="" decoding="async">`).join("");
      return `<button class="stack reveal-up${c === TOP ? " stack--top" : ""}" data-cat="${esc(c)}" data-cursor="Open" aria-label="Open ${esc(c)} — ${list.length} videos">
          <div class="stack__fan">${thumbs}</div>
          <div class="stack__folder">
            <span class="stack__tab"></span>
            <div class="stack__face">
              <span class="stack__num">${String(k + 1).padStart(2, "0")}</span>
              <h3 class="stack__title">${esc(c)}</h3>
              <p class="stack__info">${esc(CAT_INFO[c] || "")}</p>
              <span class="stack__count">${list.length} videos <em>→</em></span>
            </div>
          </div>
        </button>`;
    }).join("");
    $$(".stack").forEach((s) => io.observe(s));
  }

  const folder = $("#folder");
  function galleryCard(p, i) {
    const r = p.w / p.h;
    return `<article class="gcard gcard--${p.orient}" data-i="${i}" data-cursor="Play" tabindex="0" style="--r:${r.toFixed(3)};aspect-ratio:${p.w}/${p.h}">
        <img class="gcard__img" src="${esc(p.thumb)}" alt="${esc(p.title)}" loading="lazy">
        <div class="gcard__meta"><h3>${esc(p.title)}</h3><span>${p.orient === "v" ? "9:16 · " : ""}${mmss(p.duration)}</span></div>
      </article>`;
  }
  function openFolder(c) {
    folderCat = c;
    folderList = byCat(c);
    $("#folderTitle").textContent = c;
    $("#folderNum").textContent = `${folderList.length} videos`;
    $("#folderTabs").innerHTML = CATS.filter((x) => byCat(x).length)
      .map((x) => `<button class="ftab${x === c ? " is-active" : ""}" data-cat="${esc(x)}">${esc(x)}</button>`).join("");
    const g = $("#gallery");
    const FMT = ["Vertical · 9:16", "Horizontal · 16:9", "Other formats"];
    let lastF = -1;
    g.innerHTML = folderList.map(([p, i]) => {
      const f = fmtRank(p), head = f !== lastF ? `${lastF >= 0 ? `<i class="gfill"></i>` : ""}<div class="gfmt">${FMT[f]}</div>` : "";
      lastF = f; return head + galleryCard(p, i);
    }).join("");
    $$(".gcard", g).forEach((el, k) => { el.style.transitionDelay = `${Math.min(k, 12) * 0.035}s`; });
    $("#folderBody").scrollTop = 0;
    if (!folder.classList.contains("is-open")) {
      lastFocusFolder = document.activeElement;
      folder.classList.add("is-open");
      folder.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    requestAnimationFrame(() => requestAnimationFrame(() => $$(".gcard", g).forEach((el) => el.classList.add("in"))));
    bindPreviews();
  }
  let lastFocusFolder = null;
  function closeFolder() {
    folder.classList.remove("is-open");
    folder.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    folderCat = null;
    lastFocusFolder?.focus({ preventScroll: true });
  }
  $("#stacks").addEventListener("click", (e) => { const s = e.target.closest(".stack"); if (s) openFolder(s.dataset.cat); });
  $("#folderTabs").addEventListener("click", (e) => { const t = e.target.closest(".ftab"); if (t && t.dataset.cat !== folderCat) openFolder(t.dataset.cat); });
  $("#folderBack").addEventListener("click", closeFolder);
  $("#gallery").addEventListener("click", (e) => { const c = e.target.closest(".gcard"); if (c) openProject(+c.dataset.i); });
  $("#gallery").addEventListener("keydown", (e) => { if (e.key === "Enter") { const c = e.target.closest(".gcard"); if (c) openProject(+c.dataset.i); } });

  // hover preview loops (created on first hover)
  function bindPreviews() {
    if (!finePointer) return;
    $$(".gcard").forEach((card) => {
      const p = PROJECTS[+card.dataset.i];
      let v = null;
      card.addEventListener("mouseenter", () => {
        if (!p.preview) return;
        if (!v) {
          v = document.createElement("video");
          Object.assign(v, { src: p.preview, muted: true, loop: true, playsInline: true, preload: "auto" });
          v.className = "gcard__prev";
          card.insertBefore(v, $(".gcard__meta", card));
        }
        v.play().then(() => card.classList.add("is-playing")).catch(() => {});
      });
      card.addEventListener("mouseleave", () => { card.classList.remove("is-playing"); v && v.pause(); });
    });
  }

  /* ---------------- Modal / player ---------------- */
  const modal = $("#modal"), player = $("#player");
  let current = -1, lastFocus = null;

  function fitPlayer(w, h) {
    const stage = $(".modal__stage");
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const k = Math.min(sw / w, sh / h);
    player.style.width = Math.floor(w * k) + "px";
    player.style.height = Math.floor(h * k) + "px";
  }
  let fitDims = [16, 9];
  addEventListener("resize", () => modal.classList.contains("is-open") && fitPlayer(...fitDims));

  function mountVideo(src, poster, w, h) {
    player.innerHTML = `<video src="${esc(src)}" ${poster ? `poster="${esc(poster)}"` : ""} controls autoplay playsinline preload="auto"></video>`;
    fitDims = [w, h];
    requestAnimationFrame(() => fitPlayer(w, h));
  }

  const visibleIdx = () => (folderCat ? folderList : PROJECTS.map((p, i) => [p, i])).map(([, i]) => i);

  function openProject(i) {
    current = i;
    const p = PROJECTS[i];
    $("#modalInfo").innerHTML = `
      <span class="cat">${esc(p.category)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <dl>
        <dt>Client</dt><dd>${esc(p.client)}</dd>
        <dt>Role</dt><dd>${esc(p.role)}</dd>
        <dt>Tools</dt><dd>${esc((p.tools || []).join(", "))}</dd>
        <dt>Length</dt><dd>${mmss(p.duration)}${p.orient === "v" ? " · vertical" : ""}</dd>
      </dl>`;
    $(".modal__nav").hidden = false;
    show();
    mountVideo(p.src, p.thumb, p.w, p.h);
  }
  function openReel() {
    current = -1;
    $("#modalInfo").innerHTML = `<span class="cat">Showreel</span><h3>${esc(D.name)}</h3><p>${esc(D.headline)}</p>`;
    $(".modal__nav").hidden = true;
    show();
    mountVideo(D.reel.src, "", D.reel.w, D.reel.h);
  }
  function show() {
    if (!modal.classList.contains("is-open")) lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    heroVideo.pause();
    $(".modal__close").focus({ preventScroll: true });
  }
  function close() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!folderCat) document.body.style.overflow = "";
    const v = $("video", player);
    if (v) v.pause();
    setTimeout(() => { if (!modal.classList.contains("is-open")) player.innerHTML = ""; }, 500);
    if (heroVisible) heroVideo.play().catch(() => {});
    lastFocus?.focus({ preventScroll: true });
  }
  function step(d) {
    const list = visibleIdx();
    const pos = list.indexOf(current);
    openProject(list[(pos + d + list.length) % list.length]);
  }

  $("#reelBtn").addEventListener("click", openReel);
  $$("[data-close]", modal).forEach((b) => b.addEventListener("click", close));
  $("#prevBtn").addEventListener("click", () => step(-1));
  $("#nextBtn").addEventListener("click", () => step(1));
  addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) { if (e.key === "Escape" && folderCat) closeFolder(); return; }
    if (e.key === "Escape") close();
    if (current >= 0 && e.key === "ArrowRight") step(1);
    if (current >= 0 && e.key === "ArrowLeft") step(-1);
  });

  /* ---------------- Copy email ---------------- */
  $("#mailBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); toast("Email copied"); }
    catch { location.href = `mailto:${D.email}`; }
  });
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove("is-on"), 1800);
  }

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    const batch = entries.filter((en) => en.isIntersecting);
    batch.forEach((en, k) => {
      const el = en.target;
      el.style.transitionDelay = `${Math.min(k, 6) * 0.07}s`;
      el.classList.add("in");
      const n = el.querySelector("[data-count]");
      if (n) countUp(n);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  function countUp(el) {
    const to = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = to + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))) + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Nav + progress ---------------- */
  const nav = $(".nav"), bar = $(".progress");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("is-hidden", y > lastY && y > 300);
    nav.classList.toggle("is-solid", y > 80);
    lastY = y;
    bar.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  }, { passive: true });

  /* ---------------- Clock ---------------- */
  const tickClock = () => {
    $("#clock").textContent = "Prague " + new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: D.timezone });
  };
  tickClock(); setInterval(tickClock, 30000);

  /* ---------------- Cursor + magnetic ---------------- */
  if (finePointer && !reduce) {
    const cur = $(".cursor"), label = $(".cursor__label");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    const loop = () => {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseover", (e) => {
      const big = e.target.closest("[data-cursor]");
      const hov = e.target.closest("a, button, video");
      const inModal = e.target.closest(".modal");
      cur.classList.toggle("is-big", !!big && !inModal);
      cur.classList.toggle("is-hover", !big && !!hov);
      label.textContent = big && !inModal ? big.dataset.cursor : "";
    });
    document.addEventListener("mouseleave", () => { cur.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { cur.style.opacity = 1; });

    document.addEventListener("mousemove", (e) => {
      const el = e.target.closest("[data-magnetic]");
      $$("[data-magnetic].is-mag").forEach((m) => { if (m !== el) { m.classList.remove("is-mag"); m.style.transform = ""; } });
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.classList.add("is-mag");
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
  }

  /* ---------------- Hero: reel video + moonlight blobs ---------------- */
  const heroVideo = $("#heroVideo");
  const saveData = navigator.connection && navigator.connection.saveData;
  if (D.reel && D.heroVideo !== false && !reduce && !saveData) {
    heroVideo.src = D.reel.src;
    heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-on"), { once: true });
  }

  const cv = $("#heroCanvas"), ctx = cv.getContext("2d");
  const blobs = [
    { c: "92,122,190", r: 0.46, sx: 0.00013, sy: 0.00021, ox: 0.25, oy: 0.35, a: 0.42 },   // twilight sky
    { c: "243,222,152", r: 0.22, sx: 0.00021, sy: 0.00015, ox: 0.18, oy: 0.28, a: 0.30 },  // moon glow
    { c: "34,64,112", r: 0.50, sx: 0.00017, sy: 0.00011, ox: 0.75, oy: 0.75, a: 0.50 },    // deep sea
    { c: "150,104,70", r: 0.20, sx: 0.00025, sy: 0.00019, ox: 0.8, oy: 0.3, a: 0.14 }      // warm hair tone
  ];
  let W = 0, H = 0, pmx = 0.5, pmy = 0.5, heroVisible = true;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr * 0.5; cv.height = H * dpr * 0.5;
    ctx.setTransform(dpr * 0.5, 0, 0, dpr * 0.5, 0, 0);
  };
  resize(); addEventListener("resize", resize);
  addEventListener("mousemove", (e) => { pmx = e.clientX / innerWidth; pmy = e.clientY / innerHeight; });
  new IntersectionObserver(([en]) => {
    heroVisible = en.isIntersecting;
    if (heroVideo.src) heroVisible && !modal.classList.contains("is-open") ? heroVideo.play().catch(() => {}) : heroVideo.pause();
  }).observe(cv);
  const sm = { x: 0.5, y: 0.5 };
  const draw = (t) => {
    if (heroVisible) {
      sm.x += (pmx - sm.x) * 0.03; sm.y += (pmy - sm.y) * 0.03;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      blobs.forEach((b, i) => {
        const x = (b.ox + Math.sin(t * b.sx + i) * 0.16 + (sm.x - 0.5) * 0.07 * (i + 1)) * W;
        const y = (b.oy + Math.cos(t * b.sy + i * 2) * 0.14 + (sm.y - 0.5) * 0.07 * (i + 1)) * H;
        const r = b.r * Math.max(W, H);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${b.c},${b.a})`);
        g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      });
      ctx.globalCompositeOperation = "source-over";
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);

  /* ---------------- Loader ---------------- */
  const num = $("#loaderNum"), lbar = $(".loader__bar i");
  const start = performance.now(), LD = reduce ? 1 : 1400;
  let loaded = false;
  const loadTick = (t) => {
    if (loaded) return;
    const k = Math.min((t - start) / LD, 1);
    const v = Math.round(100 * (1 - Math.pow(1 - k, 3)));
    num.textContent = v; lbar.style.width = v + "%";
    if (k < 1) return requestAnimationFrame(loadTick);
    finishLoad();
  };
  // fallback: background tabs don't run requestAnimationFrame, the page must still open
  setTimeout(() => { num.textContent = 100; lbar.style.width = "100%"; finishLoad(); }, LD + 600);
  function finishLoad() {
    if (loaded) return;
    loaded = true;
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-loaded");
    $$(".hero .reveal-up").forEach((el, i) => setTimeout(() => el.classList.add("in"), 500 + i * 150));
    $$(".reveal-up:not(.hero .reveal-up):not(.card), .split-words").forEach((el) => io.observe(el));
    renderStacks();
    window.renderSideDeco && (renderSideDeco($("#about"), "a"), renderSideDeco($("#experience"), "b"));
  }

  /* ---------------- Intro: floating work cards on both sides of the photo ---------------- */
  function renderIntroDeco() {
    const box = $("#introDeco");
    if (!box || box.childElementCount) return;
    const fmt = (p) => p.w / p.h;
    const pool = PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.top).sort((a, b) => a[0].top - b[0].top);
    const vert = pool.filter(([p]) => fmt(p) < 0.7), wide = pool.filter(([p]) => fmt(p) > 1.5);
    const pick = [vert[0], wide[0], vert[1], wide[1], vert[2], vert[3]].filter(Boolean);
    box.innerHTML = pick.map(([p, i], k) => {
      const v = fmt(p) < 0.7;
      return `<button class="ideco ideco--${k} ideco--${v ? "v" : "h"}" data-i="${i}" aria-label="Play ${esc(p.title)}" style="--d:${(k * 0.9).toFixed(1)}s">
        <video src="${esc(p.preview || p.src)}" poster="${esc(p.thumb)}" muted loop playsinline autoplay preload="metadata"></video>
        <span class="ideco__t">${esc(p.title.split(" — ")[0])}</span></button>`;
    }).join("") + `<i class="kf kf--a"></i><i class="kf kf--b"></i><i class="kf kf--c"></i><i class="kf kf--d"></i>
      <svg class="mpath mpath--l" viewBox="0 0 300 600" aria-hidden="true"><path d="M280 20 C 40 120, 260 300, 60 380 S 120 560, 20 590"/></svg>
      <svg class="mpath mpath--r" viewBox="0 0 300 600" aria-hidden="true"><path d="M20 30 C 260 140, 40 280, 240 380 S 180 560, 280 590"/></svg>`;
    box.addEventListener("click", (e) => { const c = e.target.closest(".ideco"); if (c) openProject(+c.dataset.i); });
    if (reduce) $$("video", box).forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
  }
  requestAnimationFrame(loadTick);
})();
