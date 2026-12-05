/* Sổ tay AI — tương tác trang: chủ đề, mục lục, tìm kiếm, sao chép */
(function () {
  var root = document.documentElement;

  /* theme */
  var saved = null;
  try { saved = localStorage.getItem("stai-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  var tbtn = document.getElementById("toggle-theme");
  if (tbtn) tbtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("stai-theme", next); } catch (e) {}
  });

  /* mobile nav */
  var mbtn = document.getElementById("toggle-nav"), nav = document.getElementById("mainnav");
  if (mbtn && nav) mbtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    mbtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* collapsible toc on narrow screens */
  var toc = document.getElementById("toc");
  if (toc && window.innerWidth <= 1080) {
    var b = document.createElement("button");
    b.className = "toc-toggle"; b.type = "button";
    b.textContent = toc.querySelector(".toc-title").textContent;
    toc.classList.add("collapsed");
    b.addEventListener("click", function () { toc.classList.toggle("collapsed"); });
    toc.insertBefore(b, toc.firstChild);
    toc.querySelector(".toc-title").remove();
  }

  /* active heading in toc */
  var links = [].slice.call(document.querySelectorAll(".toc a"));
  if (links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          a.classList.add("active");
          var li = a.closest("li");
          var parent = li && li.parentElement.closest("li");
          if (parent) {
            var pl = parent.querySelector("a");
            if (pl) pl.classList.add("active");
          }
        }
      });
    }, { rootMargin: "-132px 0px -70% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  /* header state + reading progress */
  var prog = document.createElement("div");
  prog.className = "readbar";
  document.body.appendChild(prog);
  var onScroll = function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + "%";
    var tb = document.querySelector(".topbar");
    if (tb) tb.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* copy buttons */
  function flash(btn, label) {
    var old = btn.textContent; btn.textContent = label; btn.classList.add("done");
    setTimeout(function () { btn.textContent = old; btn.classList.remove("done"); }, 1600);
  }
  function write(text, btn) {
    var done = function () { flash(btn, "Đã sao chép"); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done);
    else done();
  }
  [].slice.call(document.querySelectorAll(".copy")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".lib-card");
      var txt = card ? card.querySelector(".ptext").innerText.trim() : "";
      write(txt, btn);
    });
  });
  [].slice.call(document.querySelectorAll(".cal-copy")).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = btn.closest(".cal");
      var txt = box ? box.querySelector(".cal-body").innerText.trim() : "";
      write(txt, btn);
    });
  });

  /* search */
  var modal = document.getElementById("search-modal");
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  var opener = document.getElementById("open-search");
  var INDEX = null, sel = 0;

  function fold(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase().trim();
  }
  function load() {
    if (INDEX) return Promise.resolve(INDEX);
    return fetch("assets/search.json").then(function (r) { return r.json(); })
      .then(function (j) { INDEX = j; return j; });
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function mark(text, q) {
    var i = fold(text).indexOf(fold(q));
    if (i < 0 || !q) return text;
    return text.slice(0, i) + "<mark>" + text.slice(i, i + q.length) + "</mark>" + text.slice(i + q.length);
  }
  function draw() {
    if (!INDEX) return;
    var q = input.value.trim();
    if (q.length < 2) { results.innerHTML = ""; return; }
    var terms = fold(q).split(/\s+/).filter(Boolean);
    var hits = [];
    INDEX.forEach(function (e) {
      var hay = fold(e.title + " " + e.text);
      var score = 0, ok = true;
      terms.forEach(function (t) {
        var c = hay.split(t).length - 1;
        if (!c) { ok = false; }
        score += c;
        if (fold(e.title).indexOf(t) >= 0) score += 6;
      });
      if (ok && score) hits.push({ e: e, s: score });
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    hits = hits.slice(0, 40);
    sel = 0;
    if (!hits.length) {
      results.innerHTML = '<p class="search-hint">Không tìm thấy mục phù hợp.</p>';
      return;
    }
    results.innerHTML = hits.map(function (h, i) {
      var re = new RegExp("(" + escRe(q.split(/\s+/)[0]) + ")", "i");
      var body = h.e.text.length > 190 ? h.e.text.slice(0, 190) + "…" : h.e.text;
      return '<a href="' + h.e.url + '" data-i="' + i + '"' + (i === 0 ? ' class="sel"' : '') + '>' +
        "<b>" + mark(h.e.title, q).replace(re, "<mark>$1</mark>") + "</b>" +
        "<small>" + h.e.crumb + " — " + body.replace(re, "<mark>$1</mark>") + "</small></a>";
    }).join("");
  }
  function open() {
    modal.hidden = false;
    load().then(draw);
    setTimeout(function () { input.focus(); }, 30);
  }
  function close() { modal.hidden = true; }
  if (opener) opener.addEventListener("click", open);
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  if (input) input.addEventListener("input", draw);
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); return; }
    if (e.key === "Escape" && modal && !modal.hidden) close();
    if (!modal || modal.hidden) return;
    var items = [].slice.call(results.querySelectorAll("a"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
      items.forEach(function (a, i) { a.classList.toggle("sel", i === sel); });
      items[sel].scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter" && items[sel]) { e.preventDefault(); items[sel].click(); }
  });
})();

/* ---------- prompt library filter ---------- */
(function () {
  var lib = document.getElementById("plib");
  if (!lib) return;
  var q = document.getElementById("q");
  var ch = document.getElementById("chsel");
  var count = document.getElementById("pcount");
  var empty = document.getElementById("pempty");
  var cards = [].slice.call(lib.querySelectorAll(".lib-card"));
  var total = cards.length;

  function fold(s) {
    return s.toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  function apply() {
    var term = fold((q && q.value || "").trim());
    var want = ch && ch.value ? ch.value.replace("ch-", "") : "";
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (!want || c.getAttribute("data-ch") === want) &&
        (!term || fold(c.getAttribute("data-search") || "").indexOf(term) >= 0);
      c.hidden = !ok;
      if (ok) shown++;
    });
    [].slice.call(lib.querySelectorAll(".lib-grid")).forEach(function (g) {
      var vis = [].slice.call(g.querySelectorAll(".lib-card")).some(function (c) { return !c.hidden; });
      g.hidden = !vis;
      var h = g.previousElementSibling;
      if (h && h.classList.contains("lib-ch")) h.hidden = !vis;
    });
    if (count) count.textContent = shown === total ? total + " câu lệnh" : shown + " / " + total + " câu lệnh";
    if (empty) empty.hidden = shown !== 0;
  }
  if (q) q.addEventListener("input", apply);
  if (ch) ch.addEventListener("change", function () {
    apply();
    var t = document.querySelector(".lib-ch:not([hidden])");
    if (t && ch.value) t.scrollIntoView({ block: "start" });
  });
})();
