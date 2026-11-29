// Tribal Call service worker: installable offline shell + notification taps.
const CACHE = 'tribal-call-v10';
const SHELL = ['./', './index.html', './manifest.json', './conch.webp', './pose-1.webp', './pose-2.webp', './pose-3.webp', './pose-4.webp', './crest.webp', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first for our own files so updates arrive; everything else (Supabase) passes straight through.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});

// Background alerts: Supabase "send-push" function wakes the phone even when the app is closed.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  const safe = d.kind === 'safe';
  const title = safe ? `Tribal Call: ${d.from || 'Family'} is safe` : `Tribal Call: ${d.from || 'Family'} needs help`;
  const body = safe ? `Marked safe${d.by ? ' by ' + d.by : ''}.` : 'Tap to see their location and respond.';
  e.waitUntil(self.registration.showNotification(title, {
    body, tag: d.id, renotify: true, requireInteraction: !safe,
    vibrate: safe ? [200] : [600, 300, 600, 300, 600], icon: 'icon-192.png', badge: 'icon-192.png',
    data: { id: d.id }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list[0];
    if (c) { c.postMessage({ type: 'open', id }); return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
