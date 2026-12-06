/* Offline helper for the English Practice app (all five sites).
   - Pages, scripts and word lists: taken from the Internet when it works (so changes show up at once),
     otherwise from the copy saved on this device.
   - Recordings and pictures: played from the saved copy when there is one; a recording is saved
     the first time it is played. The app page (/app/) can save whole levels in advance.
   Change VERSION after editing this file, so devices pick up the new helper. */
var VERSION = "2026-12-06a";
importScripts("/app/files.js");
var F = self.KTFILES;
var SITE_PATHS = F.SITES.map(function (s) { return s.path.toLowerCase(); });
var WAIT_MS = 4000;   // slow Internet: after 4 s use the saved copy (the fresh one is still saved for next time)

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(F.CORE).then(function (c) {
    /* one file at a time, so a missing file never stops the rest */
    return Promise.all(F.coreFiles().map(function (u) {
      return fetch(u, { cache: "reload" }).then(function (r) { if (r.ok) return c.put(F.key(u), r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  var keep = [F.CORE, F.MEDIA, F.FONTS];
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return /^kt-/.test(k) && keep.indexOf(k) < 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function ours(url) {
  if (url.origin !== self.location.origin) return false;
  var p = url.pathname.toLowerCase();
  if (p === "/sw.js") return false;
  if (p === "/" || p === "/index.html" || p === "/tabs.js" || p === "/manifest.webmanifest" || p.indexOf("/app/") === 0 || p.indexOf("/icons/") === 0) return true;
  return SITE_PATHS.some(function (s) { return p.indexOf(s) === 0; });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") return e.respondWith(fonts(req));
  if (!ours(url)) return;
  if (/\.mp3$/i.test(url.pathname)) return e.respondWith(audio(e, req));
  if (/\.(svg|png|jpe?g|webp|gif)$/i.test(url.pathname)) return e.respondWith(picture(e, req));
  e.respondWith(page(e, req));
});

/* ---------- pages, scripts, data: Internet first, saved copy when offline or slow ---------- */
function page(e, req) {
  var k = F.key(req.url);
  var net = fetch(req).then(function (r) {
    if (r && r.ok && r.type === "basic" && !r.redirected) {
      var copy = r.clone();
      e.waitUntil(caches.open(F.CORE).then(function (c) { return c.put(k, copy); }));
    }
    return r;
  });
  return new Promise(function (resolve) {
    var done = false;
    function useSaved(orNet) {
      caches.match(k, { ignoreSearch: true }).then(function (hit) {
        if (done) return;
        if (hit) { done = true; resolve(hit); }
        else if (orNet) { done = true; resolve(orNet()); }
      });
    }
    var t = setTimeout(function () { useSaved(null); }, WAIT_MS);
    net.then(function (r) {
      clearTimeout(t);
      if (done) return;
      if (r.ok || r.status === 0 || r.status < 400) { done = true; resolve(r); }
      else useSaved(function () { return r; });
    }, function () {
      clearTimeout(t);
      useSaved(function () { return offlinePage(req, k); });
    });
    e.waitUntil(net.catch(function () {}));
  });
}
function offlinePage(req, k) {
  if (req.mode !== "navigate") return Response.error();
  /* an unsaved page of a site: show that site's start page, or the home page */
  var p = new URL(k).pathname, site = SITE_PATHS.filter(function (s) { return p.toLowerCase().indexOf(s) === 0; })[0];
  var tries = [site ? F.key(F.SITES[SITE_PATHS.indexOf(site)].path) : null, F.key("/")].filter(Boolean);
  return tries.reduce(function (pr, u) { return pr.then(function (r) { return r || caches.match(u); }); }, Promise.resolve(null))
    .then(function (r) { return r || new Response("<h1>You are offline</h1><p>This page is not saved on this device yet.</p>", { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }); });
}

/* ---------- pictures: saved copy first, refreshed in the background ---------- */
function picture(e, req) {
  var k = F.key(req.url);
  return caches.open(F.MEDIA).then(function (c) {
    return c.match(k).then(function (hit) {
      var net = fetch(req).then(function (r) { if (r.ok && r.type === "basic") return c.put(k, r.clone()).then(function () { return r; }); return r; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net.catch(function () { return Response.error(); });
    });
  });
}

/* ---------- recordings: saved copy first; saved the first time they are played ---------- */
var checked = {};
function audio(e, req) {
  var k = F.key(req.url);
  return caches.open(F.MEDIA).then(function (c) {
    return c.match(k).then(function (hit) {
      if (hit) {
        if (!checked[k]) { checked[k] = 1; e.waitUntil(refresh(c, k, hit)); }
        return slice(req, hit);
      }
      /* not saved yet: download the whole file once, save it, then play it */
      return fetch(k).then(function (r) {
        if (!r.ok || r.status !== 200) return fetch(req);
        return c.put(k, r.clone()).then(function () { checked[k] = 1; return slice(req, r); }, function () { return slice(req, r); });
      }).catch(function () { return fetch(req); });
    });
  });
}
/* A recording that was re-made on the website replaces the saved copy (checked once per session). */
function refresh(c, k, hit) {
  var tag = hit.headers.get("ETag"), h = {};
  if (tag) h["If-None-Match"] = tag; else return Promise.resolve();
  return fetch(k, { headers: h, cache: "no-cache" }).then(function (r) {
    if (r.status === 200) return c.put(k, r);
  }).catch(function () {});
}
/* The audio player asks for parts of a file (Range); answer from the whole saved file. */
function slice(req, resp) {
  var range = req.headers.get("Range");
  if (!range) return resp;
  return resp.arrayBuffer().then(function (buf) {
    var len = buf.byteLength, m = /bytes=(\d*)-(\d*)/.exec(range) || [], start, end;
    if (m[1] === "" || m[1] === undefined) { start = Math.max(0, len - (+m[2] || len)); end = len - 1; }
    else { start = +m[1]; end = m[2] ? Math.min(+m[2], len - 1) : len - 1; }
    if (start >= len || start > end) return new Response("", { status: 416, headers: { "Content-Range": "bytes */" + len } });
    return new Response(buf.slice(start, end + 1), { status: 206, statusText: "Partial Content", headers: {
      "Content-Type": resp.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": "bytes " + start + "-" + end + "/" + len,
      "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
  });
}

/* ---------- Google fonts: saved copy first ---------- */
function fonts(req) {
  return caches.open(F.FONTS).then(function (c) {
    return c.match(req).then(function (hit) {
      return hit || fetch(req).then(function (r) { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; });
    });
  }).catch(function () { return Response.error(); });
}

self.addEventListener("message", function (e) {
  if (e.data === "skipWaiting") self.skipWaiting();
});
