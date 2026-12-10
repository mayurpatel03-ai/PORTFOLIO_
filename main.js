(function () {
  "use strict";
  var P = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = matchMedia("(pointer: coarse)").matches;

  /* ---------- text content ---------- */
  var full = P.fullName || P.name;
  var initials = full.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  document.title = full + " | " + P.role;
  var desc = $('meta[name="description"]');
  if (desc) desc.setAttribute("content", full + ": " + P.role + ". " + P.tagline);
  var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute("content", full + " | " + P.role);
  $("#brand").innerHTML = '<span class="brand-mark" aria-hidden="true">' + esc(initials) + "</span><span>" + esc(full) + "</span>";
  $("#status").textContent = P.status || "";
  $("#role").textContent = P.role;
  $("#tagline").textContent = P.tagline;
  ["#resume-btn", "#resume-dl", "#resume-view"].forEach(function (id) { $(id).setAttribute("href", P.resume); });
  $("#about-text").innerHTML = P.about.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  $("#edu").innerHTML = P.education.map(function (e) {
    return '<li><span class="ver">' + esc(e.version) + '</span><span class="years">' + esc(e.years || "") + "</span><h4>" + esc(e.title) + "</h4><p>" + esc(e.place) + (e.note ? " &middot; " + esc(e.note) : "") + "</p></li>";
  }).join("");
  $("#skills-list").innerHTML = P.skills.map(function (g) {
    return '<div class="skill-group"><h3>' + esc(g.group) + '</h3><div class="chips">' + g.items.map(function (i) { return '<span class="chip">' + esc(i) + "</span>"; }).join("") + "</div></div>";
  }).join("");
  $("#lead").innerHTML = (P.leadership || []).map(function (e) {
    return '<li><span class="ver">' + esc(e.badge || "Role") + '</span><span class="years">' + esc(e.years || "") + "</span><h4>" + esc(e.title) + "</h4><p>" + esc(e.place) + (e.note ? " &middot; " + esc(e.note) : "") + "</p></li>";
  }).join("");
  $("#certs-list").innerHTML = (P.certificates || []).map(function (c) {
    return '<li class="cert"><a class="cert-img" href="' + esc(c.image) + '" target="_blank" rel="noopener" aria-label="Open the ' + esc(c.title) + ' certificate in a new tab"><img src="' + esc(c.image) + '" alt="Certificate: ' + esc(c.title) + ', ' + esc(c.issuer) + '" loading="lazy"></a>' +
      '<div class="cert-body"><h3>' + esc(c.title) + '</h3><p class="cert-meta">' + esc(c.issuer) + " &middot; " + esc(c.date) + "</p>" + (c.detail ? "<p>" + esc(c.detail) + "</p>" : "") +
      (c.verify ? '<a class="btn" href="' + esc(c.verify) + '" target="_blank" rel="noopener">Verify</a>' : "") + "</div></li>";
  }).join("");
  $("#projects-list").innerHTML = P.projects.map(function (p) {
    var acts = "";
    if (p.github) acts += '<a class="btn" href="' + esc(p.github) + '" target="_blank" rel="noopener">View code</a>';
    if (p.live) acts += '<a class="btn" href="' + esc(p.live) + '" target="_blank" rel="noopener">' + esc(p.liveLabel || "Live demo") + '</a>';
    return '<article class="proj"><div class="wrap"><div><h3>' + esc(p.name) + '</h3>' + (p.year ? '<span class="yr">' + esc(p.year) + "</span>" : "") + "</div>" +
      '<div>' + (p.image ? '<img class="proj-img" src="' + esc(p.image) + '" alt="Screenshot of ' + esc(p.name) + '" loading="lazy">' : "") + '<p>' + esc(p.summary) + '</p><div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + '</div></div><div class="acts">' + acts + "</div></div></article>";
  }).join("");
  $("#mail").textContent = P.email;
  $("#mail").setAttribute("href", "mailto:" + P.email);
  if (P.phone) { $("#tel").setAttribute("href", "tel:" + P.phone.replace(/[^+\d]/g, "")); $("#tel").textContent = "Call " + P.phone; } else { $("#tel").style.display = "none"; }
  $("#gh").setAttribute("href", P.github);
  $("#li").setAttribute("href", P.linkedin);
  $("#where").textContent = P.location ? "Based in " + P.location + "." : "";
  $("#copyright").textContent = "\u00A9 " + new Date().getFullYear() + " " + full;

  /* ---------- header: menu and theme ---------- */
  var header = $("#header"), menu = $("#menu");
  menu.addEventListener("click", function () {
    var open = header.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $("#nav").addEventListener("click", function (e) {
    if (e.target.tagName === "A") { header.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  });
  $("#theme").addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", next === "dark" ? "#0E0D2E" : "#F5F6FF");
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- copy email ---------- */
  var toast = $("#toast"), tt;
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("show"); }, 2200); }
  $("#copy").addEventListener("click", function () {
    function done() { say("Email copied"); }
    function fail() { say("Copy failed. Select the email above and copy it."); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(P.email).then(done, fail); return; }
    try {
      var ta = document.createElement("textarea"); ta.value = P.email; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta); ok ? done() : fail();
    } catch (e) { fail(); }
  });

  /* ---------- hero: the name is a variable font that reacts to the cursor ---------- */
  var nameEl = $("#name");
  nameEl.setAttribute("aria-label", P.name);
  P.name.trim().split(/\s+/).forEach(function (word) {
    var w = document.createElement("span"); w.className = "word"; w.setAttribute("aria-hidden", "true");
    word.split("").forEach(function (ch) { var s = document.createElement("span"); s.className = "ch"; s.textContent = ch; w.appendChild(s); });
    nameEl.appendChild(w);
  });
  var chars = Array.prototype.slice.call(nameEl.querySelectorAll(".ch"));
  var words = Array.prototype.slice.call(nameEl.querySelectorAll(".word"));
  var cur = chars.map(function () { return 1; });   // start heavy, then settle
  var tgt = chars.map(function () { return 0; });
  var size = 100, pointer = { x: 0, y: 0, on: false }, start = performance.now(), raf = 0, visible = true;

  function apply(el, t) {
    var wght = Math.round(200 + 600 * t), wdth = Math.round(75 + 25 * t);
    el.style.fontVariationSettings = '"wght" ' + wght + ', "wdth" ' + wdth;
    el.style.fontWeight = wght;
  }
  function fit() {
    chars.forEach(function (c) { apply(c, 1); });
    nameEl.style.fontSize = "100px";
    var widest = Math.max.apply(null, words.map(function (w) { return w.getBoundingClientRect().width; }));
    var avail = nameEl.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(nameEl.parentElement).paddingLeft || 0);
    var maxByHeight = Math.max(80, window.innerHeight * 0.32);
    size = Math.min(100 * avail / widest * 0.99, maxByHeight, 340);
    nameEl.style.fontSize = size + "px";
    chars.forEach(function (c, i) { apply(c, reduce ? 0.6 : cur[i]); });
  }
  function tick(now) {
    var rects = chars.map(function (c) { return c.getBoundingClientRect(); });
    var elapsed = now - start;
    chars.forEach(function (c, i) {
      var t = 0;
      if (elapsed < 700 + i * 90) t = 1;
      else if (pointer.on) {
        var r = rects[i], dx = pointer.x - (r.left + r.width / 2), dy = pointer.y - (r.top + r.height / 2);
        t = Math.pow(Math.max(0, 1 - Math.hypot(dx, dy) / (size * 1.5)), 1.4);
      } else if (coarse) {
        t = 0.65 * (0.5 + 0.5 * Math.sin(now / 900 - i * 0.7));
      }
      tgt[i] = t;
      cur[i] += (t - cur[i]) * 0.14;
      apply(c, cur[i]);
    });
    raf = visible ? requestAnimationFrame(tick) : 0;
  }
  function run() { if (!raf && !reduce) raf = requestAnimationFrame(tick); }

  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); });
  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(fit, 120); });
  if (!reduce) {
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.on = true;
    });
    document.addEventListener("pointerleave", function () { pointer.on = false; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) run(); }, { threshold: 0 }).observe(nameEl);
    }
    run();
  }
})();
