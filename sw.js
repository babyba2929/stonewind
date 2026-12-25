// 돌바람 부족 서비스 워커: 온라인이면 늘 서버의 새 파일을 받아 저장해 두고, 오프라인이면 저장해 둔 파일로 연다.
// 그래서 저장소에 새 판을 올리면 다음에 앱을 열 때 저절로 새 판이 된다 (따로 판 번호를 올릴 필요가 없다).
// - 주소에 ?h=내용표 가 붙은 그림(ext/baked/)은 내용이 바뀌면 주소도 바뀌므로, 저장해 둔 것이 있으면 서버에 묻지 않고 그대로 쓴다
// - 나머지는 받은 것이 저장해 둔 것과 같으면(ETag) 다시 저장하지 않는다. 켤 때마다 모두 다시 쓰면 폰이 한동안 느려진다
const CACHE = 'stonewind-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const tag = r => r && (r.headers.get('etag') || (r.headers.get('last-modified') || '') + '|' + (r.headers.get('content-length') || ''));
async function keep(r, res) {
  const k = await caches.open(CACHE), old = await k.match(r);
  if (old && tag(old) && tag(old) === tag(res)) return;
  await k.put(r, res);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.searchParams.has('h')) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); }
      return res;
    })).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || Response.error())));
    return;
  }
  e.respondWith(
    fetch(r, {cache: 'no-cache'}).then(res => {
      if (res && res.ok) { const c = res.clone(); e.waitUntil(keep(r, c).catch(() => {})); }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
