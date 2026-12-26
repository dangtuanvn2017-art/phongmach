// Phòng mạch KCB – bộ nhớ đệm để mở app khi mất mạng. Đổi số phiên bản khi cập nhật app.
const C = 'pmkcb-v11';
const SHELL = ['./', './index.html', './icd10.json', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const CDN = ['www.gstatic.com', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
const keep = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const cl = res.clone(); caches.open(C).then(c => c.put(req, cl)); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (/\.(json|png|webmanifest)$/.test(u.pathname) && !u.pathname.endsWith('manifest.webmanifest')) {
      e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res)))); return;
    }
    // Trang chính: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(r).then(res => keep(r, res)).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
    return;
  }
  if (CDN.includes(u.hostname)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res))));
});
