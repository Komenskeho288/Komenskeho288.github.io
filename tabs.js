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
    { name: "Speaking",   icon: "🎤", path: "/English_Speaking/" }
  ];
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
    "@media print{.kt-bar{display:none}}";
  document.head.appendChild(css);

  var bar = document.createElement("nav");
  bar.className = "kt-bar";
  bar.setAttribute("aria-label", "English practice sites");
  TABS.forEach(function (t) {
    var a = document.createElement("a");
    a.href = BASE + t.path;
    a.textContent = t.icon + " " + t.name;
    if (t === current) { a.className = "kt-on"; a.setAttribute("aria-current", "page"); }
    if (t.soon) {
      a.className += " kt-soon";
      var s = document.createElement("small"); s.textContent = "(soon)"; a.appendChild(s);
    }
    bar.appendChild(a);
  });
  document.body.insertBefore(bar, document.body.firstChild);
})();
