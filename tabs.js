/* Shared tab bar for all Komenskeho288 English sites.
   Each site loads it with one line:
   <script src="https://komenskeho288.github.io/tabs.js" defer></script>
   To add or rename a tab, edit the TABS list below. Nothing else needs changing. */
(function () {
  var TABS = [
    { name: "Home",       icon: "🏠", path: "/" },
    { name: "Listening",  icon: "🎧", path: "/English_Listening/" },
    { name: "Reading",    icon: "📖", path: "/English_Reading/" },
    { name: "Vocabulary", icon: "🔤", path: "/English_Vocabulary/" },
    { name: "Grammar",    icon: "✏️", path: "/English_Grammar/" },
    { name: "Speaking",   icon: "🎤", path: "/English_Speaking/" },
    { name: "Playtime",   icon: "🧩", path: "/Playtime/" }
  ];

  /* The app (install + works without the Internet). LIVE = false: only devices that opened
     komenskeho288.github.io/app/ use it (test). Change to true to switch it on for everyone. */
  var LIVE = false;
  var APP = LIVE;
  try { APP = LIVE || localStorage.getItem("kt-app") === "1"; } catch (e) {}
  if (APP) TABS.push({ name: "App", icon: "📲", path: "/app/", end: true });
  var BASE = "https://komenskeho288.github.io";
  var here = location.pathname.toLowerCase();
  var current = null;
  TABS.forEach(function (t) {
    if (t.path !== "/" && here.indexOf(t.path.toLowerCase()) === 0) current = t;
  });
  if (!current && (here === "/" || here === "/index.html")) current = TABS[0];

  var css = document.createElement("style");
  css.textContent =
    ".kt-bar{position:relative;z-index:1000;display:flex;gap:4px;overflow-x:auto;" +
    "padding:6px 8px 0;background:#1f3a5f;font:600 15px/1.2 system-ui,sans-serif}" +
    ".kt-bar a{flex:0 0 auto;padding:9px 14px;border-radius:10px 10px 0 0;color:#e8eef7;" +
    "text-decoration:none;white-space:nowrap}" +
    ".kt-bar a:hover{background:#2c4d78}" +
    ".kt-bar a.kt-on{background:#fff;color:#1f3a5f}" +
    ".kt-bar a.kt-soon{opacity:.55}" +
    ".kt-bar small{font-weight:400;font-size:12px;margin-left:4px}" +
    ".kt-bar a.kt-end{margin-left:auto}" +
    ".kt-off{flex:0 0 auto;align-self:center;margin:0 6px 4px auto;padding:3px 10px;border-radius:99px;background:#ffd23f;color:#1f3a5f;font-size:13px}" +
    ".kt-off+a.kt-end{margin-left:0}" +
    ".kt-out{position:relative;z-index:999;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 14px;" +
    "background:#fff4d6;border-bottom:2px solid #ffd23f;color:#1c2733;font:500 15px/1.35 system-ui,sans-serif}" +
    ".kt-out button{font:600 14px system-ui,sans-serif;padding:7px 14px;border-radius:10px;border:2px solid #1f3a5f;background:#1f3a5f;color:#fff;cursor:pointer}" +
    ".kt-out button.kt-2{background:#fff;color:#1f3a5f}" +
    ".kt-toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2000;max-width:min(520px,92vw);padding:12px 16px;border-radius:12px;" +
    "background:#1f3a5f;color:#fff;font:500 15px/1.4 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}" +
    "@media print{.kt-out,.kt-toast{display:none}}" +
    "@media print{.kt-bar{display:none}}";
  document.head.appendChild(css);

  /* Page colour: each section gets the colour of its puzzle piece on the home page.
     The home page shuffles the pieces on every visit and saves the new colours in "kt-col",
     so the colours here follow it. Playtime is not in the puzzle, so it keeps its own colour. */
  var COLOURS = { Listening: "#1E88FF", Reading: "#FF8C1A", Vocabulary: "#16B85A",
                  Speaking: "#FF3D68", Grammar: "#9B4DFF", Playtime: "#FFB300" };
  try { var saved = JSON.parse(localStorage.getItem("kt-col") || "{}");
        for (var k in saved) if (COLOURS[k] && /^#[0-9a-f]{6}$/i.test(saved[k])) COLOURS[k] = saved[k]; } catch (e) {}
  var col = current && COLOURS[current.name];
  if (col) document.documentElement.style.setProperty("--kt-col", col);
  /* Text on the band: white where it is easy to read, otherwise dark. */
  var lum = function (h) { return [1, 3, 5].reduce(function (t, i, n) {
    var c = parseInt(h.substr(i, 2), 16) / 255; c = c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    return t + c * [0.2126, 0.7152, 0.0722][n]; }, 0); };
  var bandInk = col && 1.05 / (lum(col) + 0.05) >= 3 ? "#fff" : "#14213d";

  var bar = document.createElement("nav");
  bar.className = "kt-bar";
  bar.setAttribute("aria-label", "English practice sites");
  TABS.forEach(function (t) {
    var a = document.createElement("a");
    a.href = BASE + t.path;
    a.textContent = t.icon + " " + t.name;
    if (t === current) { a.className = "kt-on"; a.setAttribute("aria-current", "page"); }
    if (t.end) { a.className += " kt-end"; a.title = "Install the app and save lessons for use without the Internet"; }
    if (t.soon) {
      a.className += " kt-soon";
      var s = document.createElement("small"); s.textContent = "(soon)"; a.appendChild(s);
    }
    bar.appendChild(a);
  });
  document.body.insertBefore(bar, document.body.firstChild);

  /* Coloured band at the top of the page, behind the title and the line under it.
     Speaking has its own band (it uses --kt-col), so it needs nothing here. */
  if (col) {
    var bc = document.createElement("style");
    bc.textContent = ".kt-bar a.kt-on{background:" + col + ";color:" + bandInk + "}" +
      ".kt-inband{color:" + bandInk + "!important}";
    document.head.appendChild(bc);
  }
  /* Coloured band at the top of every tab: only the title and the line under it sit on it.
     BAND_H is the band's height from the top of the page, the same on every tab, so the tabs
     look alike. If a title and its line need more room (on phones), the band grows to fit. */
  var BAND_H = 250, BAND_H_PHONE = 0;
  if (col) {
    var band = function () {
      var h1 = document.querySelector("h1");
      if (!h1) return;
      var nx = h1.nextElementSibling, last = nx && nx.tagName === "P" ? nx : h1;
      h1.classList.add("kt-inband"); last.classList.add("kt-inband");
      /* An inline line (text on the same row as the title) can't take padding: use its box. */
      var pad = /^inline/.test(getComputedStyle(last).display) ? last.parentNode : last;
      last.style.paddingBottom = ""; pad.style.paddingBottom = "";
      var toc = document.querySelector(".toc-side");
      if (toc) toc.style.marginTop = "";
      var y = window.scrollY;
      var need = last.getBoundingClientRect().bottom - parseFloat(getComputedStyle(last).paddingBottom) + y + 22;
      var bottom = Math.round(Math.max(need, window.innerWidth >= 700 ? BAND_H : BAND_H_PHONE));
      /* Push what comes next below the band. */
      var after = last.nextElementSibling || (last.parentNode && last.parentNode.nextElementSibling);
      if (after) {
        var gap = bottom + 24 - (after.getBoundingClientRect().top + y);
        if (gap > 0) pad.style.paddingBottom = (parseFloat(getComputedStyle(pad).paddingBottom) + gap) + "px";
      }
      if (toc && toc.getBoundingClientRect().left < h1.getBoundingClientRect().left) {
        var tg = bottom + 4 - (toc.getBoundingClientRect().top + y);
        if (tg > 0) toc.style.marginTop = (tg - 20) + "px";
      }
      var st = document.body.style;
      st.setProperty("background-image", "linear-gradient(" + col + "," + col + ")", "important");
      st.setProperty("background-size", "100% " + bottom + "px", "important");
      st.setProperty("background-repeat", "no-repeat", "important");
    };
    band();
    window.addEventListener("resize", band);
    window.addEventListener("load", band);
    var queued = false, later = function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; band(); }); } };
    if (window.ResizeObserver) new ResizeObserver(later).observe(document.body);
  }

  /* ================= The app: install, offline, unsent work ================= */
  function app(bar) {
    var head = document.head;
    function addHead(tag, attrs) {
      if (attrs.rel && head.querySelector(tag + '[rel="' + attrs.rel + '"]')) return;
      if (attrs.name && head.querySelector(tag + '[name="' + attrs.name + '"]')) return;
      var el = document.createElement(tag); for (var k in attrs) el.setAttribute(k, attrs[k]); head.appendChild(el);
    }
    addHead("link", { rel: "manifest", href: "/manifest.webmanifest" });
    addHead("link", { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" });
    addHead("meta", { name: "theme-color", content: "#1f3a5f" });
    addHead("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () {});

    /* "Offline" sign in the tab bar */
    var pill = document.createElement("span"); pill.className = "kt-off"; pill.textContent = "Offline";
    var endTab = bar.querySelector(".kt-end");
    function net() { if (navigator.onLine) { if (pill.parentNode) pill.remove(); } else if (!pill.parentNode) bar.insertBefore(pill, endTab); showOut(); }
    window.addEventListener("online", net); window.addEventListener("offline", net); net();

    /* Send to my teacher while offline: keep the work on this device and send it later. */
    document.addEventListener("submit", function (e) {
      var f = e.target;
      if (e.defaultPrevented || navigator.onLine || !/^https:\/\/script\.google\.com\//.test(f.action || "")) return;
      e.preventDefault();
      var fd; try { fd = new FormData(f, e.submitter); } catch (x) { fd = new FormData(f); }
      var fields = []; fd.forEach(function (v, k) { if (typeof v === "string") fields.push([k, v]); });
      var get = function (k) { var x = fields.filter(function (p) { return p[0] === k; })[0]; return x ? x[1] : ""; };
      var what = get("title") ? get("title") + (get("level") ? " (" + get("level") + ")" : "") : ((document.querySelector("h1, h2") || {}).textContent || document.title);
      if (get("kind") === "writing") what += ": writing"; else if (get("kind") === "scores") what += ": results";
      outbox.add({ action: f.action, fields: fields, title: String(what).trim().slice(0, 80), site: siteName(), when: Date.now() }).then(function () {
        var msg = f.querySelector("#s-msg") || document.getElementById("s-msg");
        var t = "You are offline. Your work is saved on this computer. It will be ready to send when you are online again.";
        if (msg) msg.textContent = t;
        toast(t); showOut();
      }, function () { toast("You are offline and your work could not be saved. Connect to the Internet and press Send again."); });
    });

    var box = null, sentId = null;
    function showOut() {
      outbox.list().then(function (items) {
        if (!items.length || !navigator.onLine) { if (box) { box.remove(); box = null; } return; }
        if (!box) { box = document.createElement("div"); box.className = "kt-out"; box.setAttribute("role", "status"); bar.parentNode.insertBefore(box, bar.nextSibling); }
        var it = items[0], n = items.length;
        if (sentId === it.id) {
          box.innerHTML = "<span>Did the new tab say that <b></b> arrived?</span>";
          box.querySelector("b").textContent = it.title;
          btn("Yes, it arrived", "", function () { outbox.remove(it.id).then(function () { sentId = null; showOut(); }); });
          btn("No, send it again", "kt-2", function () { send(it); });
        } else {
          box.innerHTML = "<span>📤 You have " + (n === 1 ? "1 piece" : n + " pieces") + " of work to send to your teacher: <b></b>" + (n > 1 ? " and more" : "") + ".</span>";
          box.querySelector("b").textContent = it.site + " · " + it.title;
          btn("Send now", "", function () { send(it); });
        }
      }).catch(function () {});
    }
    function btn(label, cls, fn) { var b = document.createElement("button"); b.type = "button"; b.textContent = label; b.className = cls; b.onclick = fn; box.appendChild(b); }
    function send(it) {
      var f = document.createElement("form"); f.method = "post"; f.action = it.action; f.target = "_blank"; f.style.display = "none";
      it.fields.forEach(function (p) { var t = document.createElement("textarea"); t.name = p[0]; t.value = p[1]; f.appendChild(t); });
      document.body.appendChild(f); f.submit(); f.remove();
      sentId = it.id; showOut();
    }
    function toast(t) {
      var d = document.createElement("div"); d.className = "kt-toast"; d.setAttribute("role", "alert"); d.textContent = t;
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 7000);
    }
    function siteName() { return current ? current.name : "English"; }
    window.KTAPP = { outbox: outbox, refresh: showOut, live: LIVE };
  }

  /* Unsent work is kept in this browser's storage (IndexedDB), so recordings fit too. */
  var outbox = {
    db: function () {
      return new Promise(function (ok, no) {
        var r = indexedDB.open("kt-app", 1);
        r.onupgradeneeded = function () { r.result.createObjectStore("outbox", { keyPath: "id", autoIncrement: true }); };
        r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); };
      });
    },
    run: function (mode, fn) {
      return outbox.db().then(function (db) { return new Promise(function (ok, no) {
        var tx = db.transaction("outbox", mode), st = tx.objectStore("outbox"), res = fn(st);
        tx.oncomplete = function () { ok(res && "result" in res ? res.result : undefined); }; tx.onerror = function () { no(tx.error); };
      }); });
    },
    add: function (item) { return outbox.run("readwrite", function (st) { return st.add(item); }); },
    list: function () { return outbox.run("readonly", function (st) { return st.getAll(); }).then(function (a) { return a || []; }); },
    remove: function (id) { return outbox.run("readwrite", function (st) { return st.delete(id); }); }
  };
  if (APP) app(bar);
})();
