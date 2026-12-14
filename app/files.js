/* Which files make the English Practice app work offline.
   Used by the app page (/app/) and by the offline helper (/sw.js).
   If a site gets a new data file, add it to "core" below. Recordings and pictures are found
   automatically from each site's lessons/prompts file, so new lessons need no change here. */
(function (root) {
  var SITES = [
    { key: "L", name: "Listening",  path: "/English_Listening/",  data: "lessons.js", avg: 0.62,
      core: ["", "lessons.js", "teachers.js"] },
    { key: "R", name: "Reading",    path: "/English_Reading/",    data: "lessons.js", avg: 0.99,
      core: ["", "lessons.js", "readalong.js", "teachers.js", "sources.html"] },
    { key: "V", name: "Vocabulary", path: "/English_Vocabulary/",
      core: ["", "words.js", "verbs.js", "thesaurus.js", "definitions.js", "groups.js", "lang/sk.js", "lang/hr.js", "lang/lt.js", "lang/pl.js", "lang/uk.js"] },
    { key: "G", name: "Grammar",    path: "/English_Grammar/",
      core: ["", "app.js", "engine.js", "words.txt", "sets/a1.txt", "sets/a2.txt", "sets/b1.txt", "sets/b2.txt"] },
    { key: "S", name: "Speaking",   path: "/English_Speaking/",   data: "prompts.js", avg: 0.02,
      core: ["", "prompts.js", "teachers.js", "audio/manifest.json"] },
    { key: "W", name: "Playtime",   path: "/Playtime/",
      core: [""] }
  ];
  var HUB = ["/", "/tabs.js", "/manifest.webmanifest", "/app/", "/app/files.js",
             "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png", "/icons/apple-touch-icon.png"];
  var LEVELS = ["A1", "A2", "B1", "B2"];

  function coreFiles() {
    var out = HUB.slice();
    SITES.forEach(function (s) { s.core.forEach(function (f) { out.push(s.path + f); }); });
    return out;
  }

  /* Run a site's data file (lessons.js / prompts.js) and return what it defines. */
  function evalData(text) {
    var win = {};
    /* jshint evil:true */
    var f = new Function("window", text + "\n;return { LESSONS: (typeof LESSONS !== 'undefined' ? LESSONS : null), win: window };");
    return f(win);
  }
  var cache = {};
  function loadData(site) {
    if (!site.data) return Promise.resolve(null);
    if (!cache[site.key]) {
      cache[site.key] = Promise.all([
        fetch(site.path + site.data).then(function (r) { if (!r.ok) throw new Error(site.data); return r.text(); }),
        site.key === "S" ? fetch(site.path + "audio/manifest.json").then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }) : null
      ]).then(function (a) { var d = evalData(a[0]); d.manifest = a[1]; return d; })
        .catch(function (e) { delete cache[site.key]; throw e; });
    }
    return cache[site.key];
  }
  function abs(site, p) { return /^https?:|^\//.test(p) ? p : site.path + p; }

  /* Recordings of one site and level. accents: ["uk"], ["us"] or ["uk","us"]. */
  function recordings(siteKey, level, accents) {
    var site = SITES.filter(function (s) { return s.key === siteKey; })[0];
    return loadData(site).then(function (d) {
      var out = [];
      if (siteKey === "S") {
        Object.keys(d.manifest || {}).forEach(function (k) {
          if (k.slice(0, 2).toUpperCase() !== level) return;
          accents.forEach(function (a) { out.push(site.path + "audio/" + a + "/" + k + ".mp3"); });
        });
      } else {
        (d.LESSONS || []).forEach(function (L) {
          if (String(L.level).toUpperCase() !== level) return;
          if (L.audio && accents.indexOf("uk") >= 0) out.push(abs(site, L.audio));
          if (L.audioUS && accents.indexOf("us") >= 0) out.push(abs(site, L.audioUS));
        });
      }
      return out.filter(function (u, i) { return out.indexOf(u) === i; });
    });
  }

  /* Pictures and other small files the pages need (all levels). */
  function extras() {
    var L = SITES[0], S = SITES[4];
    return Promise.all([
      loadData(L).then(function (d) { return (d.LESSONS || []).filter(function (x) { return x.image; }).map(function (x) { return abs(L, x.image); }); }).catch(function () { return []; }),
      loadData(S).then(function (d) {
        var sp = (d.win && d.win.SPEAKING) || {}, out = [];
        Object.keys(sp.describe || {}).forEach(function (lv) {
          (sp.describe[lv] || []).forEach(function (t) { (t.pics || [t.pic]).forEach(function (p) { if (p) out.push(S.path + "pictures/" + p + ".svg"); }); });
        });
        return out;
      }).catch(function () { return []; })
    ]).then(function (a) { var all = a[0].concat(a[1]); return all.filter(function (u, i) { return all.indexOf(u) === i; }); });
  }

  /* One cache key per file: no ?query, and ".../index.html" is the same as ".../". */
  function key(url) {
    var u = new URL(url, root.location ? root.location.href : "https://komenskeho288.github.io/");
    var p = u.pathname.replace(/\/index\.html$/i, "/");
    return u.origin + p;
  }

  root.KTFILES = { SITES: SITES, LEVELS: LEVELS, coreFiles: coreFiles, recordings: recordings, extras: extras, key: key,
                   CORE: "kt-pages", MEDIA: "kt-media", FONTS: "kt-fonts" };
})(typeof self !== "undefined" ? self : this);
