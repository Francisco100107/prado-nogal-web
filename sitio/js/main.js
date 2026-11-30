/* ==========================================================================
   Prado Nogal Carpintería · Comportamiento del sitio (sin dependencias)
   ========================================================================== */
(function () {
  "use strict";
  var D = window.PN;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function imgSrc(base, size) { return "img/" + base + "-" + size + ".webp"; }
  function lgW(w) { return Math.min(w, 1600); }

  /* ---------------------------------------------------------- WhatsApp */
  function waUrl(text) { return "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(text); }
  $$(".wa-link").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa-text") || D.messages.greeting);
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ------------------------------------------------------- Navegación */
  var header = $(".site-header");
  var toggle = $(".nav-toggle");
  var nav = $("#main-nav");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setNav(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  // cerrar el menú al tocar fuera de él (celulares)
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
  });

  $("#year").textContent = new Date().getFullYear();

  /* --------------------------------------------------- Aparición suave */
  document.documentElement.classList.add("js");
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
  }
  function observe(el) { if (io) io.observe(el); else el.classList.add("is-visible"); }
  $$(".reveal").forEach(observe);

  /* ---------------------------------------------- Formulario: opciones */
  var tipoSel = $("#f-tipo");
  D.quoteTypes.forEach(function (t) { var o = document.createElement("option"); o.textContent = t; tipoSel.appendChild(o); });

  function goToQuote(tipo, ref) {
    if (tipo) { tipoSel.value = tipo; }
    var desc = $("#f-descripcion");
    if (ref && desc && desc.value.indexOf(ref) === -1) {
      desc.value = (desc.value ? desc.value + "\n" : "") + "Me interesa algo parecido a: " + ref + ".";
    }
    $("#presupuesto").scrollIntoView({ behavior: "smooth" });
    setTimeout(function () { var n = $("#f-nombre"); if (n) n.focus({ preventScroll: true }); }, 700);
  }
  var projectQuote = { "Cocina": 2, "Aéreos": 2, "Placard": 1, "Estantes": 4, "Baño": 3, "Mueble bajo": 6, "Mueble alto": 6 };
  function quoteForProject(cat) { var i = projectQuote[cat]; return i === undefined ? "" : D.quoteTypes[i]; }

  /* ================================================================ BÚSQUEDA */
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function stem(w) {
    if (w.length > 5 && /es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w)) return w.slice(0, -1);
    return w;
  }
  var groups = (D.synonyms || []).map(function (g) { return g.map(function (w) { return stem(norm(w)); }); });

  // cada palabra buscada → lista de alternativas (ella misma + sinónimos)
  function expand(query) {
    return norm(query).split(" ").filter(Boolean).map(function (tok) {
      var t = stem(tok), alts = [t];
      groups.forEach(function (g) {
        var hit = g.some(function (m) { return m === t || (t.length >= 3 && m.indexOf(t) === 0); });
        if (hit) g.forEach(function (m) { if (alts.indexOf(m) < 0) alts.push(m); });
      });
      return alts;
    });
  }
  // devuelve puntaje (0 = no coincide)
  function score(tokens, hayName, hayAll) {
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var s = 0;
      for (var j = 0; j < tokens[i].length; j++) {
        if (hayName.indexOf(tokens[i][j]) >= 0) { s = Math.max(s, 3); }
        else if (hayAll.indexOf(tokens[i][j]) >= 0) { s = Math.max(s, 1); }
      }
      if (!s) return 0;
      total += s;
    }
    return total;
  }

  var catName = {};
  D.categories.forEach(function (c) { catName[c.id] = c.name; });

  // índices de búsqueda
  var catIndex = D.catalog.map(function (p, i) {
    return { i: i, name: norm(p.name), all: norm(p.name + " " + p.desc + " " + (catName[p.cat] || "") + " " + p.quote) };
  });
  var projIndex = D.projects.map(function (p, i) {
    return { i: i, name: norm(p.title), all: norm(p.title + " " + p.desc + " " + p.cat) };
  });
  var faqItems = $$("#preguntas details").map(function (d, i) {
    var q = $("summary", d).textContent, a = $("p", d).textContent;
    return { el: d, q: q, a: a, name: norm(q), all: norm(q + " " + a) };
  });

  function searchIn(index, query, limit) {
    var tokens = expand(query);
    if (!tokens.length) return [];
    var out = [];
    index.forEach(function (it) {
      var s = score(tokens, it.name, it.all);
      if (s) out.push({ it: it, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s || a.it.i - b.it.i; });
    return out.map(function (x) { return x.it; });
  }

  /* --------------------------------------------------------- Catálogo */
  var gridEl = $("#catalog-grid");
  var filtersEl = $("#catalog-filters");
  var emptyEl = $("#catalog-empty");
  var countEl = $("#catalog-count");
  var cInput = $("#catalog-search");
  var cClear = $("#catalog-search-clear");
  var activeCat = "all";
  var cQuery = "";

  function catalogMatches() {
    if (!cQuery.trim()) return D.catalog.map(function (p, i) { return i; });
    return searchIn(catIndex, cQuery).map(function (x) { return x.i; });
  }

  function renderFilters(matches) {
    var counts = { all: matches.length };
    D.categories.forEach(function (c) { counts[c.id] = 0; });
    matches.forEach(function (i) { counts[D.catalog[i].cat]++; });
    var items = [{ id: "all", name: "Todo" }].concat(D.categories);
    filtersEl.innerHTML = "";
    items.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-cat", c.id);
      b.innerHTML = esc(c.name) + ' <span class="chip-n">' + counts[c.id] + "</span>";
      b.setAttribute("aria-pressed", String(c.id === activeCat));
      if (!counts[c.id] && c.id !== "all") b.classList.add("is-empty");
      b.addEventListener("click", function () { activeCat = c.id; renderCatalog(); });
      filtersEl.appendChild(b);
    });
  }

  function renderCatalog() {
    var matches = catalogMatches();
    renderFilters(matches);
    var list = matches.filter(function (i) { return activeCat === "all" || D.catalog[i].cat === activeCat; });

    gridEl.innerHTML = "";
    emptyEl.hidden = list.length > 0;
    cClear.hidden = !cQuery;
    var q = cQuery.trim();
    countEl.textContent = list.length
      ? (q ? list.length + (list.length === 1 ? " resultado" : " resultados") + " para «" + q + "»" : list.length + " productos")
      : "";

    var viewerItems = list.map(function (i) {
      var x = D.catalog[i];
      return { img: x.img, w: x.w, h: x.h, alt: x.alt, title: x.name, desc: x.desc, kicker: catName[x.cat], quote: x.quote };
    });

    list.forEach(function (idx, n) {
      var p = D.catalog[idx];
      var art = document.createElement("article");
      art.className = "card" + (p.wide ? " card-wide" : "");
      art.style.animationDelay = Math.min(n, 8) * 40 + "ms";
      var lg = lgW(p.w);
      var srcset = imgSrc(p.img, "sm") + " 640w" + (lg > 700 ? ", " + imgSrc(p.img, "lg") + " " + lg + "w" : "");
      var sizes = p.wide ? "(min-width: 1000px) 56vw, 100vw" : "(min-width: 1000px) 28vw, (min-width: 600px) 45vw, 50vw";
      art.innerHTML =
        '<button type="button" class="card-media" aria-label="Ver foto de ' + esc(p.name) + '">' +
          '<img src="' + imgSrc(p.img, "sm") + '" srcset="' + srcset + '" sizes="' + sizes + '" width="640" height="' + Math.round(640 * p.h / p.w) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async">' +
          '<span class="card-chip">' + esc(catName[p.cat] || "") + '</span>' +
        '</button>' +
        '<div class="card-body">' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>' + esc(p.desc) + '</p>' +
          '<a class="card-link" href="#presupuesto"><span class="cl-full">Pedir presupuesto</span><span class="cl-short">Presupuesto</span></a>' +
        '</div>';
      $(".card-media", art).addEventListener("click", function () { openViewer(viewerItems, n); });
      $(".card-link", art).addEventListener("click", function (e) { e.preventDefault(); goToQuote(p.quote, p.name); });
      gridEl.appendChild(art);
    });
  }

  function setCatalogQuery(q, scroll) {
    cQuery = q; cInput.value = q; activeCat = "all"; renderCatalog();
    if (scroll) $("#catalogo").scrollIntoView({ behavior: "smooth" });
  }

  var cTimer = null;
  cInput.addEventListener("input", function () {
    clearTimeout(cTimer);
    cTimer = setTimeout(function () { cQuery = cInput.value; activeCat = "all"; renderCatalog(); }, 120);
  });
  $("#catalog-search-form").addEventListener("submit", function (e) { e.preventDefault(); cInput.blur(); });
  cClear.addEventListener("click", function () { setCatalogQuery("", false); cInput.focus(); });
  $("#catalog-reset").addEventListener("click", function () { setCatalogQuery("", false); });
  renderCatalog();

  /* --------------------------------------------------------- Proyectos */
  var featureEl = $("#feature");
  var galleryEl = $("#gallery");
  var projectItems = D.projects.map(function (p) {
    return { img: p.img, w: p.w, h: p.h, alt: p.alt, title: p.title, desc: p.desc, kicker: p.cat, quote: quoteForProject(p.cat) };
  });
  function num(i) { return String(i + 1).padStart(2, "0"); }

  // destacado
  (function () {
    var p = D.projects[0], lg = lgW(p.w);
    featureEl.classList.add("reveal");
    featureEl.innerHTML =
      '<button type="button" class="feature-media" aria-label="Ampliar: ' + esc(p.title) + '">' +
        '<img src="' + imgSrc(p.img, "lg") + '" srcset="' + imgSrc(p.img, "sm") + ' 640w, ' + imgSrc(p.img, "lg") + ' ' + lg + 'w" sizes="(min-width: 900px) 42vw, 100vw" width="' + lg + '" height="' + Math.round(lg * p.h / p.w) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async">' +
        '<span class="stamp">Destacado</span>' +
      '</button>' +
      '<div class="feature-copy">' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="feature-desc">' + esc(p.desc) + '</p>' +
        '<ul class="tags"><li>' + esc(p.cat) + '</li><li>Fabricado a medida</li></ul>' +
        '<div class="feature-actions">' +
          '<button type="button" class="btn btn-primary" data-act="quote">Quiero algo así</button>' +
          '<button type="button" class="btn btn-ghost" data-act="view">Ver foto grande</button>' +
        '</div>' +
      '</div>';
    $(".feature-media", featureEl).addEventListener("click", function () { openViewer(projectItems, 0); });
    $('[data-act="view"]', featureEl).addEventListener("click", function () { openViewer(projectItems, 0); });
    $('[data-act="quote"]', featureEl).addEventListener("click", function () { goToQuote(quoteForProject(p.cat), p.title); });
    observe(featureEl);
  })();

  // galería
  var run = 0; // cuenta fotos verticales seguidas, para escalonar la del medio
  D.projects.forEach(function (p, i) {
    if (i === 0) return;
    var land = p.w > p.h;
    run = land ? 0 : run + 1;
    var fig = document.createElement("figure");
    fig.className = "g-item reveal " + (land ? "g-l" : "g-p" + (run % 3 === 2 ? " g-mid" : ""));
    fig.innerHTML =
      '<button type="button" class="g-btn" aria-label="Ampliar: ' + esc(p.title) + '">' +
        '<img src="' + imgSrc(p.img, "sm") + '" width="640" height="' + Math.round(640 * p.h / p.w) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async">' +
        '<span class="g-more" aria-hidden="true">Ver foto</span>' +
      '</button>' +
      '<figcaption class="g-cap"><h3>' + esc(p.title) + '</h3><small>' + esc(p.cat) + '</small></figcaption>';
    $(".g-btn", fig).addEventListener("click", function () { openViewer(projectItems, i); });
    galleryEl.appendChild(fig);
    observe(fig);
  });

  /* ------------------------------------------------------------- Visor */
  var viewer = $("#viewer");
  var vImg = $("#viewer-img");
  var vList = [], vIdx = 0, lastFocus = null;

  function showViewer() {
    var it = vList[vIdx], lw = lgW(it.w);
    vImg.src = imgSrc(it.img, "lg");
    vImg.alt = it.alt;
    // evita agrandar fotos más allá de su tamaño real (se verían borrosas)
    vImg.style.maxWidth = lw + "px";
    vImg.style.maxHeight = Math.round(lw * it.h / it.w) + "px";
    $("#viewer-title").textContent = it.title;
    $("#viewer-desc").textContent = it.desc;
    $("#viewer-count").textContent = (it.kicker ? it.kicker + " · " : "") + (vIdx + 1) + " / " + vList.length;
    $$(".viewer-nav", viewer).forEach(function (b) { b.hidden = vList.length < 2; });
    var nx = vList[(vIdx + 1) % vList.length]; if (nx) { var pre = new Image(); pre.src = imgSrc(nx.img, "lg"); }
  }
  function openViewer(list, idx) {
    vList = list; vIdx = idx; lastFocus = document.activeElement;
    showViewer();
    if (typeof viewer.showModal === "function") viewer.showModal(); else viewer.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeViewer() { if (viewer.open) { if (viewer.close) viewer.close(); else viewer.removeAttribute("open"); } }
  function step(d) { vIdx = (vIdx + d + vList.length) % vList.length; showViewer(); }

  viewer.addEventListener("close", function () {
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  });
  viewer.addEventListener("click", function (e) {
    var act = e.target.getAttribute && e.target.getAttribute("data-viewer");
    if (act === "close" || e.target === viewer) closeViewer();
    else if (act === "next") step(1);
    else if (act === "prev") step(-1);
  });
  document.addEventListener("keydown", function (e) {
    if (!viewer.open) return;
    if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
  });
  var sx = null;
  vImg.addEventListener("pointerdown", function (e) { sx = e.clientX; });
  vImg.addEventListener("pointerup", function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });
  $("#viewer-cta").addEventListener("click", function (e) {
    e.preventDefault();
    var it = vList[vIdx];
    closeViewer();
    goToQuote(it.quote, it.title);
  });

  /* ================================================== Buscador del sitio */
  var sDialog = $("#search-dialog");
  var sInput = $("#global-search");
  var sBody = $("#global-results");
  var sLastFocus = null;

  function openSearch() {
    sLastFocus = document.activeElement;
    setNav(false);
    if (typeof sDialog.showModal === "function") sDialog.showModal(); else sDialog.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    renderSearch();
    setTimeout(function () { sInput.focus(); sInput.select(); }, 30);
  }
  function closeSearch() { if (sDialog.open) { if (sDialog.close) sDialog.close(); else sDialog.removeAttribute("open"); } }
  sDialog.addEventListener("close", function () {
    document.body.style.overflow = viewer.open ? "hidden" : "";
    if (sLastFocus && sLastFocus.focus && document.contains(sLastFocus)) sLastFocus.focus({ preventScroll: true });
  });
  sDialog.addEventListener("click", function (e) { if (e.target === sDialog) closeSearch(); });
  $$("[data-search-open]").forEach(function (b) { b.addEventListener("click", openSearch); });
  $$("[data-search-close]").forEach(function (b) { b.addEventListener("click", closeSearch); });
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "");
    if ((e.key === "/" && !typing && !sDialog.open && !viewer.open) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); openSearch();
    }
  });

  var MAX_CAT = 6, MAX_PROJ = 4, MAX_FAQ = 3;

  function row(kind, i, thumb, title, kicker, snippet) {
    return '<li><button type="button" class="s-row" data-kind="' + kind + '" data-i="' + i + '">' +
      (thumb ? '<img src="' + thumb + '" alt="" width="64" height="64" loading="lazy" decoding="async">' : '<span class="s-ico" aria-hidden="true">?</span>') +
      '<span class="s-txt"><strong>' + esc(title) + '</strong><small>' + esc(kicker) + '</small>' +
      (snippet ? '<span class="s-snip">' + esc(snippet) + '</span>' : '') + '</span></button></li>';
  }

  function renderSearch() {
    var q = sInput.value.trim();
    if (!q) {
      sBody.innerHTML =
        '<p class="s-label">Búsquedas sugeridas</p>' +
        '<div class="s-suggest">' + D.searchSuggestions.map(function (s) { return '<button type="button" class="s-chip">' + esc(s) + '</button>'; }).join("") + '</div>' +
        '<p class="s-label">Explorar por categoría</p>' +
        '<div class="s-suggest">' + D.categories.map(function (c) { return '<button type="button" class="s-chip s-chip-cat" data-cat="' + c.id + '">' + esc(c.name) + '</button>'; }).join("") + '</div>';
      return;
    }
    var rc = searchIn(catIndex, q), rp = searchIn(projIndex, q), rf = searchIn(faqItems.map(function (f, i) { return { i: i, name: f.name, all: f.all }; }), q);
    var html = "";
    if (rc.length) {
      html += '<p class="s-label">Catálogo <span>' + rc.length + '</span></p><ul class="s-list">' +
        rc.slice(0, MAX_CAT).map(function (r) { var p = D.catalog[r.i]; return row("cat", r.i, imgSrc(p.img, "sm"), p.name, catName[p.cat], p.desc); }).join("") + '</ul>';
      if (rc.length > MAX_CAT) html += '<button type="button" class="s-all" data-kind="all">Ver los ' + rc.length + ' resultados en el catálogo →</button>';
    }
    if (rp.length) {
      html += '<p class="s-label">Trabajos terminados <span>' + rp.length + '</span></p><ul class="s-list">' +
        rp.slice(0, MAX_PROJ).map(function (r) { var p = D.projects[r.i]; return row("proj", r.i, imgSrc(p.img, "sm"), p.title, p.cat, p.desc); }).join("") + '</ul>';
    }
    if (rf.length) {
      html += '<p class="s-label">Preguntas frecuentes <span>' + rf.length + '</span></p><ul class="s-list">' +
        rf.slice(0, MAX_FAQ).map(function (r) { return row("faq", r.i, "", faqItems[r.i].q, "Pregunta frecuente", ""); }).join("") + '</ul>';
    }
    if (!html) {
      html = '<div class="s-empty"><p><strong>No encontramos resultados para «' + esc(q) + '».</strong></p>' +
        '<p>Probá con otra palabra (por ejemplo «placard» o «cocina»). Si no lo ves, fabricamos a medida: consultanos.</p>' +
        '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + waUrl("Hola, estoy buscando: " + q) + '">Consultar por WhatsApp</a></div>';
    }
    sBody.innerHTML = html;
  }

  var sTimer = null;
  sInput.addEventListener("input", function () { clearTimeout(sTimer); sTimer = setTimeout(renderSearch, 90); });
  $("#global-search-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = sInput.value.trim();
    if (!q) return;
    if (searchIn(catIndex, q).length) { closeSearch(); setCatalogQuery(q, true); }
    else { var first = $(".s-row", sBody); if (first) first.click(); }
  });
  // flechas arriba/abajo para recorrer resultados
  sDialog.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var rows = $$(".s-row, .s-all, .s-chip", sBody).concat([]);
    if (!rows.length) return;
    var idx = rows.indexOf(document.activeElement);
    e.preventDefault();
    if (e.key === "ArrowDown") (rows[idx + 1] || rows[0]).focus();
    else if (idx <= 0) sInput.focus(); else rows[idx - 1].focus();
  });

  sBody.addEventListener("click", function (e) {
    var chip = e.target.closest(".s-chip");
    if (chip) {
      if (chip.getAttribute("data-cat")) { closeSearch(); cQuery = ""; cInput.value = ""; activeCat = chip.getAttribute("data-cat"); renderCatalog(); $("#catalogo").scrollIntoView({ behavior: "smooth" }); return; }
      sInput.value = chip.textContent; renderSearch(); sInput.focus(); return;
    }
    var b = e.target.closest("[data-kind]");
    if (!b) return;
    var kind = b.getAttribute("data-kind"), i = +b.getAttribute("data-i");
    if (kind === "all") { closeSearch(); setCatalogQuery(sInput.value.trim(), true); return; }
    if (kind === "cat") {
      var res = searchIn(catIndex, sInput.value.trim()).map(function (r) {
        var x = D.catalog[r.i];
        return { img: x.img, w: x.w, h: x.h, alt: x.alt, title: x.name, desc: x.desc, kicker: catName[x.cat], quote: x.quote };
      });
      var pos = searchIn(catIndex, sInput.value.trim()).map(function (r) { return r.i; }).indexOf(i);
      closeSearch(); openViewer(res, Math.max(pos, 0));
    } else if (kind === "proj") {
      closeSearch(); openViewer(projectItems, i);
    } else if (kind === "faq") {
      closeSearch();
      var d = faqItems[i].el; d.open = true;
      d.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  /* ------------------------------------------------ Formulario → WhatsApp */
  var form = $("#quote-form");

  function setError(input, msg) {
    var box = $('[data-error-for="' + input.id + '"]');
    var field = input.closest(".field");
    if (box) box.textContent = msg;
    if (field) field.classList.toggle("invalid", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function val(name) { return (form.elements[name].value || "").trim(); }

  function buildMessage() {
    var lines = [];
    lines.push("*Solicitud de presupuesto · Prado Nogal Carpintería*");
    lines.push("");
    lines.push("*Nombre:* " + val("nombre"));
    lines.push("*Tipo de mueble o trabajo:* " + val("tipo"));
    var m = [];
    if (val("alto")) m.push("Alto " + val("alto") + " cm");
    if (val("ancho")) m.push("Ancho " + val("ancho") + " cm");
    if (val("profundidad")) m.push("Profundidad " + val("profundidad") + " cm");
    lines.push("*Medidas aproximadas:* " + (m.length ? m.join(" · ") : "no indicadas"));
    lines.push("*Material o acabado:* " + (val("material") || "no lo sé todavía"));
    if (val("localidad")) lines.push("*Localidad:* " + val("localidad"));
    lines.push("");
    lines.push("*Descripción:*");
    lines.push(val("descripcion"));
    return lines.join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, first = null;
    [["f-nombre", "Escribí tu nombre."], ["f-tipo", "Elegí el tipo de mueble o trabajo."], ["f-descripcion", "Contanos brevemente qué necesitás."]]
      .forEach(function (r) {
        var inp = $("#" + r[0]);
        var empty = !inp.value.trim();
        setError(inp, empty ? r[1] : "");
        if (empty) { ok = false; if (!first) first = inp; }
      });
    if (!ok) { first.focus(); return; }

    var msg = buildMessage();
    var url = waUrl(msg);

    var res = $("#form-result");
    $("#result-msg").textContent = msg;
    $("#result-link").href = url;
    res.hidden = false;

    window.open(url, "_blank", "noopener"); // si el navegador lo bloquea, queda el botón "Abrir WhatsApp"
    res.focus();
    res.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  $("#result-copy").addEventListener("click", function () {
    var btn = this, text = $("#result-msg").textContent;
    var done = function () { btn.textContent = "¡Copiado!"; setTimeout(function () { btn.textContent = "Copiar mensaje"; }, 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, done); }
    else {
      var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (err) {} document.body.removeChild(ta); done();
    }
  });
  ["f-nombre", "f-tipo", "f-descripcion"].forEach(function (id) {
    var el = $("#" + id);
    el.addEventListener("input", function () { if (el.value.trim()) setError(el, ""); });
  });
})();
