/* Which files make the English Practice app work offline.
   Used by the app page (/app/) and by the offline helper (/sw.js).
   If a site gets a new data file, add it to "core" below. Recordings and pictures are found
   automatically from each site's lessons/prompts file, so new lessons need no change here. */
(function (root) {
  /* Pictures used on the Playtime Peekaboo Cards and Riddles (Twemoji files in /Playtime/img/). Add a name here when you add a picture. */
  var PLAYIMG = ["1f30d", "1f315", "1f319", "1f331", "1f332", "1f333", "1f337", "1f338", "1f339", "1f33c", "1f33f", "1f349", "1f34a", "1f34c", "1f34e", "1f34f", "1f355", "1f366", "1f36a", "1f36b", "1f36c", "1f36d", "1f372", "1f373", "1f374", "1f37d", "1f382", "1f383", "1f388", "1f389", "1f3a2", "1f3a3", "1f3a4", "1f3ad", "1f3ae", "1f3b6", "1f3b8", "1f3bb", "1f3c3", "1f3d4", "1f3de", "1f3e0", "1f3e1", "1f3f0", "1f400", "1f401", "1f404", "1f405", "1f407", "1f408", "1f409", "1f40a", "1f40b", "1f40c", "1f40d", "1f410", "1f411", "1f412", "1f413", "1f414", "1f415", "1f417", "1f418", "1f419", "1f41b", "1f41c", "1f41d", "1f41e", "1f41f", "1f422", "1f423", "1f426", "1f427", "1f428", "1f42a", "1f42b", "1f42c", "1f42d", "1f431", "1f432", "1f433", "1f434", "1f436", "1f437", "1f438", "1f439", "1f43a", "1f43b", "1f43b-200d-2744-fe0f", "1f43c", "1f43f", "1f440", "1f443", "1f451", "1f453", "1f454", "1f456", "1f457", "1f460", "1f466", "1f467", "1f468-200d-1f33e", "1f468-200d-1f3eb", "1f469", "1f469-200d-1f9b2", "1f46e", "1f471-200d-2640-fe0f", "1f474", "1f475", "1f476", "1f477", "1f478", "1f483", "1f487", "1f487-200d-2640-fe0f", "1f48b", "1f48e", "1f498", "1f4a1", "1f4a4", "1f4a6", "1f4a8", "1f4aa", "1f4bb", "1f4c5", "1f4cf", "1f4d2", "1f4d6", "1f4da", "1f4ec", "1f4f0", "1f4f7", "1f4fa", "1f4fb", "1f50a", "1f511", "1f526", "1f527", "1f55b", "1f56f", "1f570", "1f575", "1f576", "1f577", "1f578", "1f5bc", "1f5fa", "1f5fd", "1f602", "1f60b", "1f631", "1f634", "1f635", "1f63e", "1f649", "1f68c", "1f695", "1f697", "1f69a", "1f69c", "1f6aa", "1f6b0", "1f6b2", "1f6bd", "1f6bf", "1f6c1", "1f6cb", "1f6cc", "1f6cf", "1f6d2", "1f6df", "1f922", "1f925", "1f92a", "1f934", "1f937-200d-2642-fe0f", "1f941", "1f955", "1f956", "1f95a", "1f963", "1f964", "1f969", "1f973", "1f97e", "1f980", "1f981", "1f982", "1f983", "1f984", "1f985", "1f986", "1f987", "1f988", "1f989", "1f98a", "1f98b", "1f98c", "1f98d", "1f98e", "1f98f", "1f991", "1f992", "1f993", "1f994", "1f998", "1f999", "1f99a", "1f99b", "1f99c", "1f99d", "1f99f", "1f9a1", "1f9a2", "1f9a5", "1f9a6", "1f9a7", "1f9a8", "1f9a9", "1f9ab", "1f9ad", "1f9b7", "1f9c0", "1f9c1", "1f9c3", "1f9ca", "1f9cd", "1f9d1-200d-1f33e", "1f9d1-200d-1f373", "1f9d1-200d-1f3a4", "1f9d1-200d-1f3a8", "1f9d1-200d-1f3eb", "1f9d1-200d-1f4bb", "1f9d1-200d-1f527", "1f9d1-200d-1f52c", "1f9d1-200d-1f680", "1f9d1-200d-1f692", "1f9d1-200d-2695-fe0f", "1f9d1-200d-2696-fe0f", "1f9d1-200d-2708-fe0f", "1f9d4", "1f9da", "1f9f1", "1f9f9", "1f9fa", "1f9fc", "1fa72", "1fa79", "1fa80", "1fa81", "1fa84", "1fa91", "1fa96", "1fa9e", "1fa9f", "1faa5", "1fab0", "1fab1", "1fabc", "1fabf", "1facf", "231a", "23f0", "23f1", "2600", "2601", "2602", "2615", "26bd", "26c4", "26cf", "2702", "2709", "270d", "2728", "2744", "2753", "2764", "2b50", "my-armchair", "my-carpet", "my-cooker", "my-cupboard", "my-curtain", "my-dishwasher", "my-fridge", "my-iron", "my-kettle", "my-microwave", "my-pillow", "my-shelf", "my-staircase", "my-towel", "my-vacuum-cleaner", "my-washing-machine"];
  /* Spelling Bee recordings (Playtime/audio/uk and /us): letters a-z, numbers 0-100, example words. */
  var PLAYAUDIO = [];
  "abcdefghijklmnopqrstuvwxyz0123456789".split("").forEach(function (c) { PLAYAUDIO.push(c, "ex-" + c); });
  for (var n = 10; n <= 100; n++) PLAYAUDIO.push(String(n));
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
      core: ["", "fliptiles.js", "riddles.js"].concat(PLAYIMG.map(function (f) { return "img/" + f + ".svg"; }),
        PLAYAUDIO.map(function (f) { return "audio/uk/" + f + ".mp3"; }), PLAYAUDIO.map(function (f) { return "audio/us/" + f + ".mp3"; })) }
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
