// 돌바람 부족 서비스 워커: 온라인이면 늘 서버의 새 파일을 받아 저장해 두고, 오프라인이면 저장해 둔 파일로 연다.
// 그래서 저장소에 새 판을 올리면 다음에 앱을 열 때 저절로 새 판이 된다 (따로 판 번호를 올릴 필요가 없다).
const CACHE = 'stonewind-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, {cache: 'no-cache'}).then(res => {
      if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
