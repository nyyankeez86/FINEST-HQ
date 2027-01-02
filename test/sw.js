// Offline cache for the home-screen app. The version changes with every build, so updates replace the old copy.
const CACHE = 'patrol-test-c2e6fe475c9d'; // TEST build: own cache, scope /app/test/
const FILES = ["./","./index.html","./config.js","./manifest.webmanifest","./icons/favicon-16.png","./icons/favicon-32.png","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/shield-128.png","./icons/shield-verified.svg","./icons/otj-in-shield.png","./vendor/leaflet/leaflet.js","./vendor/leaflet/leaflet.css","./vendor/data/command-sites.json","./vendor/data/mta-stations.json","./vendor/data/nyc-fleet-ev.json","./vendor/data/nyc-hospitals.json","./vendor/data/nycha-developments.json","./vendor/data/nypd-sectors.json","./vendor/sheetjs/xlsx.full.min.js","./vendor/pdfjs/pdf.min.js","./vendor/pdfjs/pdf.worker.min.js","./vendor/icons/shield.png","./startup.mp4","./startup.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => /pdfjs/.test(f) ? new Request(f, { cache: 'no-cache' }) : f))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.indexOf('patrol-test-') === 0).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// iOS Safari (home-screen PWAs especially) will not play <video> if a service worker
// answers a Range request with a full 200, or caches a 206 partial. Serve .mp4 from
// the full cached file with 206 + Content-Range, and never put a ranged response in the cache.
function mediaType(url) { if (/\.mp4$/i.test(url)) return 'video/mp4'; if (/\.webm$/i.test(url)) return 'video/webm'; return ''; }
function rangeResponse(req, full) {
  var typ = mediaType(req.url) || full.headers.get('Content-Type') || 'application/octet-stream';
  return full.arrayBuffer().then(function (buf) {
    var size = buf.byteLength, range = req.headers.get('Range'), h = { 'Content-Type': typ, 'Accept-Ranges': 'bytes' };
    if (!range) { h['Content-Length'] = String(size); return new Response(buf, { status: 200, headers: h }); }
    var m = /bytes=([0-9]*)-([0-9]*)/.exec(range), start = 0, end = size - 1;
    if (m) { if (m[1]) start = parseInt(m[1], 10); if (m[2]) end = parseInt(m[2], 10); }
    if (!m || isNaN(start) || isNaN(end) || start < 0 || start >= size || end >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Type': typ, 'Content-Range': 'bytes */' + size, 'Accept-Ranges': 'bytes' } });
    }
    h['Content-Length'] = String(end - start + 1);
    h['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
    return new Response(buf.slice(start, end + 1), { status: 206, headers: h });
  });
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase calls go straight to the network
  if (/\.(mp4|webm)$/i.test(u.pathname)) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(new Request(u.href), { ignoreSearch: true }).then(function (hit) {
        if (hit && hit.ok && hit.status === 200) return rangeResponse(e.request, hit);
        // Fetch the whole file (no Range) so we never cache a 206.
        return fetch(new Request(u.href, { method: 'GET', credentials: 'same-origin' })).then(function (r) {
          if (r.ok && r.status === 200) { c.put(new Request(u.href), r.clone()); return rangeResponse(e.request, r); }
          return r;
        }).catch(function () { return hit ? rangeResponse(e.request, hit) : c.match('./index.html'); });
      });
    }));
    return;
  }
  // PDF viewer files: use this release's cache first; a new release replaces the cache.
  const pdfViewerFiles = ['vendor/pdfjs/pdf.min.js', 'vendor/pdfjs/pdf.worker.min.js'].map(function (p) { return new URL(p, self.registration.scope).pathname; });
  if (pdfViewerFiles.indexOf(u.pathname) >= 0) {
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
        if (hit && hit.ok) return hit;
        return fetch(e.request).then(function (r) {
          if (r && r.ok) c.put(e.request, r.clone());
          return r;
        });
      });
    }).catch(function () { return fetch(e.request); }));
    return;
  }
  // app files: network first (fresh when online), cache when offline
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); if (r.ok) caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.open(CACHE).then(x => x.match(e.request, { ignoreSearch: true }).then(r => r || x.match('./index.html')))));
});
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) { data = { body: e.data && e.data.text && e.data.text() }; }
  const title = data.title || 'New suggestion';
  // FHA-267: keep the notification's target (and title/body/tag for the fallback) so a tap can open the right screen.
  const opts = { body: data.body || 'A tester sent a suggestion.', data: { url: data.url || './?inbox=1', target: data.target || '', title: title, body: data.body || '', tag: data.tag || '' }, icon: './icons/icon-192.png', badge: './icons/icon-192.png' };
  if (data.tag) opts.tag = data.tag;
  e.waitUntil(self.registration.showNotification(title, opts));
});
// FHA-267: work out which screen a tapped notification belongs to.
function notifTarget(info) {
  info = info || {};
  const url = String(info.url || '');
  let raw = String(info.target || '').toLowerCase();
  if (!raw) { const m = /[?&#]open=([a-z_]+)/i.exec(url); if (m) raw = m[1].toLowerCase(); }
  if (/^(admin_beta|beta|beta_request|beta_signup|beta_access)$/.test(raw)) return 'admin_beta';
  if (/^(suggestions?|feedback)$/.test(raw)) return 'suggestions';
  if (/^(dir_access|directory|directory_access|verified|verified_access)$/.test(raw)) return 'dir_access';
  if (/^(inbox|messages?)$/.test(raw)) return 'inbox';
  const txt = [info.title, info.body, info.tag].map(x => typeof x === 'string' ? x : '').join(' ');
  if (/beta/i.test(txt) && /(request|access|sign)/i.test(txt)) return 'admin_beta';
  if (/verified access|directory access/i.test(txt)) return 'dir_access';
  if (/suggestion/i.test(txt)) return 'suggestions';
  return 'inbox';
}
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const nd = e.notification.data || {};
  const info = { target: nd.target || '', url: nd.url || './?inbox=1', title: e.notification.title || nd.title || '', body: e.notification.body || nd.body || '', tag: e.notification.tag || nd.tag || '' };
  const target = notifTarget(info);
  // Cold launch: open the app with ?open=<target> (inbox=1 kept so an older cached app still opens something).
  const url = './?open=' + target + (target === 'inbox' ? '&inbox=1' : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (c && c.focus) { c.postMessage({ type: 'OPEN_NOTIF', target: target, url: info.url, title: info.title, body: info.body, tag: info.tag }); return c.focus(); }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  }));
});
