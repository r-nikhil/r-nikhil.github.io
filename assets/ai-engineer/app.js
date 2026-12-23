/* Company list, tooltips and the company panel for the AI Engineer post. The charts and the list are plain HTML
   built by build_blog.py; each company's file (assets/ai-engineer/c/<id>.json) loads when it is opened. */
(function () {
  var d = document, $ = function (i) { return d.getElementById(i) }, rows = [].slice.call(d.querySelectorAll("#al tbody tr"));
  var by = {}, body = $("al").tBodies[0], tip = $("atip"), dlg = $("adlg"), all = false, extra = null, LIMIT = 40, last;
  rows.forEach(function (r) { by[r.id] = r; r.s = r.textContent.toLowerCase(); r.nm = r.cells[0].textContent });
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";" }) };
  var link = function (u, t) { return /^https?:\/\//.test(u || "") ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + "</a>" : esc(t) };
  var MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  var dt = function (s) { if (!s) return ""; var p = String(s).split("-"); return (p[1] ? MON[p[1] - 1] + " " : "") + (p[2] ? +p[2] + ", " : "") + p[0] };
  var money = function (v) {
    var f = function (x, n) { return n ? x.toFixed(n).replace(/\.?0+$/, "") : x.toFixed(0) };
    return v >= 1e12 ? "$" + f(v / 1e12, 2) + "T" : v >= 1e9 ? "$" + f(v / 1e9 + 1e-9, v >= 1e11 ? 0 : v >= 1e10 ? 1 : 2) + "B" : v >= 1e6 ? "$" + f(v / 1e6 + 1e-9, v >= 1e8 ? 0 : 1) + "M" : "$" + Math.round(v / 1e3) + "K";
  };

  /* ---- the list ---- */
  function draw() {
    var q = $("aq").value.toLowerCase().split(/\s+/).filter(Boolean), t = $("at").value, o = $("ao").value, g = $("ag").value, e = $("ae").value, k = $("as").value;
    $("al").dataset.k = k; /* phones show only the number the list is sorted by */
    var hit = rows.filter(function (r) {
      var s = r.s + " " + (extra ? extra[r.id.slice(2)] || "" : ""), x = r.dataset;
      return q.every(function (w) { return s.indexOf(w) > -1 }) && (!t || x.t == t) && (!o || x.o == o) && (!g || x.g == g) && (!e || (" " + x.e + " ").indexOf(" " + e + " ") > -1);
    });
    hit.sort(function (a, b) { return (k == "n" ? 0 : b.dataset[k] - a.dataset[k]) || a.nm.localeCompare(b.nm, "en", { sensitivity: "base" }) });
    rows.forEach(function (r) { r.hidden = true });
    var f = d.createDocumentFragment();
    hit.forEach(function (r, i) { r.hidden = !all && i >= LIMIT; f.appendChild(r) });
    body.appendChild(f);
    $("ac").textContent = hit.length ? hit.length + " of " + rows.length + " companies" : "Nothing matches. Try fewer filters or set the type to “All types”.";
    $("am").hidden = all || hit.length <= LIMIT;
    $("am").textContent = "Show all " + hit.length;
  }
  function more() { if (extra) return; extra = {}; fetch("/assets/ai-engineer/search.json").then(function (r) { return r.json() }).then(function (j) { extra = j; if ($("aq").value) draw() }).catch(function () { extra = null }) }
  $("aq").addEventListener("focus", more);
  /* typing looks through every type of company, so a search never comes back empty because of the Startups default */
  $("aq").addEventListener("input", function () { more(); if (this.value && $("ao").value == "startup" && !$("ao").touched) $("ao").value = ""; else if (!this.value && !$("ao").touched) $("ao").value = "startup"; all = false; draw() });
  $("ao").addEventListener("change", function () { this.touched = true });
  ["at", "ao", "ag", "ae", "as"].forEach(function (i) { $(i).addEventListener("change", function () { all = false; draw() }) });
  $("am").addEventListener("click", function () { all = true; draw() });

  /* ---- tooltip on the squares ---- */
  function show(a) {
    var r = by[a.hash.slice(1)]; if (!r) return;
    tip.innerHTML = "<b>" + esc(r.nm) + "</b>" + esc(r.cells[2].textContent); tip.hidden = false;
    var b = a.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(d.documentElement.clientWidth - w - 8, b.left)) + "px";
    tip.style.top = (b.bottom + h + 12 > innerHeight ? b.top - h - 8 : b.bottom + 8) + "px";
  }
  function hide() { tip.hidden = true }
  if (matchMedia("(hover: hover)").matches) {
    d.addEventListener("pointerover", function (e) { var a = e.target.closest && e.target.closest(".tl a"); a ? show(a) : hide() });
    d.addEventListener("focusin", function (e) { var a = e.target.closest && e.target.closest(".tl a"); a && a.matches(":focus-visible") ? show(a) : hide() });
    addEventListener("scroll", hide, { passive: true });
  }

  /* ---- one company ---- */
  function srcs(l) { return l && l.length ? '<p class="src">' + l.map(function (s) { return link(s[1], s[0]) }).join(" · ") + "</p>" : "" }
  var CONF = { wf24: ["World’s Fair", "2024-06"], su25: ["Summit", "2025-02"], wf25: ["World’s Fair", "2025-06"] };
  function page(c) {
    var t = c.then || {}, n = c.now || {}, v = function (x, f) { return x == null ? "–" : esc(f ? f(x) : x) };
    var line = function (l, k, f) { return t[k] == null && n[k] == null ? "" : "<tr><td>" + l + "</td><td>" + v(t[k], f) + "</td><td>" + v(n[k], f) + "</td></tr>" };
    var gone = c.status == "acquired" || c.status == "acquihired" || c.status == "shut_down";
    var num = (gone && n.valuation_usd == null && t.valuation_usd == null ? "" : line("Valuation", "valuation_usd", money)) + line("Total raised", "total_raised_usd", money) + line("Last round", "last_round") + line(c.revenue_is_estimate ? "Revenue (estimate)" : "Revenue", "arr_usd", money) + line("Headcount", "headcount");
    var ev = (c.timeline || []).map(function (e) { return { d: e.date, h: '<div class="ev"><time>' + dt(e.date) + "</time><div><p>" + esc(e.title) + '</p><p>' + esc(e.detail) + "</p>" + srcs(e.sources) + "</div></div>" } });
    (c.events || []).forEach(function (k) { ev.push({ d: CONF[k][1] + "-~", h: '<div class="ev"><time>' + dt(CONF[k][1]) + "</time><div><p>Spoke at the AI Engineer " + CONF[k][0] + "</p></div></div>" }) });
    ev.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0 });
    return "<h2>" + esc(c.name) + '</h2><p class="g">' + (c.now_called ? "Now " + esc(c.now_called) + ". " : "") + esc(c.about) + "</p><p>" + esc(c.headline.replace(/\.$/, "")) + ".</p><p>" + esc(c.summary) + "</p>" + (c.exit_price_note && !/^undisclosed\.?$/i.test(c.exit_price_note) ? '<p class="g">Price: ' + esc(c.exit_price_note) + "</p>" : "") + (c.note ? '<p class="g">' + esc(c.note) + "</p>" : "") +
      (num ? "<h3>Then and now</h3><table><thead><tr><th></th><th>" + (dt(t.as_of) || "At the talk") + "</th><th>" + (dt(n.as_of) || "Now") + "</th></tr></thead><tbody>" + num + "</tbody></table>" + srcs(c.number_sources) : "") +
      "<h3>Timeline</h3>" + ev.map(function (e) { return e.h }).join("") +
      (c.talks ? "<h3>Talks</h3>" + c.talks.map(function (x) { return '<div class="ev"><time>' + dt(CONF[x.event][1]) + "</time><div><p>" + esc(x.title) + '</p><p>' + esc((x.speakers || []).join(", ")) + "</p>" + (x.youtube ? srcs([["Video", x.youtube], ["Transcript", x.page]]) : '<p class="src g">No recording found</p>') + "</div></div>" }).join("") : "") +
      (c.speakers ? "<h3>Speakers</h3>" + c.speakers.map(function (s) { return '<div class="ev sp" style="grid-template-columns:minmax(0,1fr)"><div>' + esc(s.name) + (s.role ? '<span class="g">, ' + esc(s.role) + "</span>" : "") + (s.now ? "<p>Now: " + (s.source ? link(s.source, s.now) : esc(s.now)) + "</p>" : "") + "</div></div>" }).join("") : "") +
      (c.website ? '<h3>Website</h3><p>' + link(c.website, c.website.replace(/^https?:\/\/(www\.)?|\/$/g, "")) + "</p>" : "");
  }
  function open(id) {
    var r = by["c-" + id]; if (!r) return;
    hide(); last = id;
    var frame = function (h) { return '<div class="hd"><span>' + esc(r.cells[1].textContent) + '</span><button class="cl" type="button">Close</button></div><div class="post">' + h + "</div>" };
    dlg.innerHTML = frame("<h2>" + esc(r.nm) + "</h2>"); dlg.setAttribute("aria-label", r.nm);
    if (!dlg.open) { d.documentElement.style.overflow = "hidden"; dlg.showModal() }
    dlg.scrollTop = 0;
    history.replaceState(history.state, "", "#c-" + id);
    fetch("/assets/ai-engineer/c/" + id + ".json").then(function (x) { if (!x.ok) throw 0; return x.json() }).then(function (c) { if (last == id && dlg.open) dlg.innerHTML = frame(page(c)) })
      .catch(function () { if (last == id) dlg.innerHTML = frame("<h2>" + esc(r.nm) + "</h2><p>" + esc(r.cells[2].textContent) + ".</p><p>The details didn’t load. Close this and try again.</p>") });
  }
  d.addEventListener("click", function (e) {
    if (e.target == dlg || (e.target.closest && e.target.closest("#adlg .cl"))) return dlg.close();
    var a = e.target.closest && e.target.closest('a[href^="#c-"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); open(a.hash.slice(3));
  });
  dlg.addEventListener("close", function () { d.documentElement.style.overflow = ""; last = null; history.replaceState(history.state, "", location.pathname + location.search) });
  function fromHash() { if (/^#c-/.test(location.hash)) open(location.hash.slice(3)) }
  addEventListener("hashchange", fromHash);
  /* a page being prepared in the background waits until it is shown */
  if (d.prerendering) d.addEventListener("prerenderingchange", fromHash, { once: true }); else fromHash();
})();
