// 돌바람 부족 서비스 워커: 온라인이면 늘 서버의 새 파일을 받아 저장해 두고, 오프라인이면 저장해 둔 파일로 연다.
// 그래서 저장소에 새 판을 올리면 다음에 앱을 열 때 저절로 새 판이 된다 (따로 판 번호를 올릴 필요가 없다).
// - 주소에 ?h=내용표 가 붙은 그림(ext/baked/)은 내용이 바뀌면 주소도 바뀌므로, 저장해 둔 것이 있으면 서버에 묻지 않고 그대로 쓴다
// - 나머지는 받은 것이 저장해 둔 것과 같으면(ETag) 다시 저장하지 않는다. 켤 때마다 모두 다시 쓰면 폰이 한동안 느려진다
const CACHE = 'stonewind-v1';
self.addEventListener('install', () => self.skipWaiting());
// 새 판이 켜질 때 옛 그림을 치운다: 같은 파일(주소에서 ? 앞이 같은 것. ?h= 그림, ?v= 로 다시 연 첫 화면, version.txt?시각)이 여러 벌이면 마지막에 받은 것만 남긴다
async function tidy() {
  const k = await caches.open(CACHE), last = new Map(), old = [];
  for (const r of await k.keys()) {
    const u = new URL(r.url), p = u.pathname;
    if (!u.search) continue;
    if (last.has(p)) old.push(last.get(p));
    last.set(p, r);
  }
  for (const r of old) await k.delete(r);
}
self.addEventListener('activate', e => e.waitUntil(Promise.all([self.clients.claim(), tidy().catch(() => {})])));
const tag = r => r && (r.headers.get('etag') || (r.headers.get('last-modified') || '') + '|' + (r.headers.get('content-length') || ''));
async function keep(r, res) {
  const k = await caches.open(CACHE), old = await k.match(r);
  if (old && tag(old) && tag(old) === tag(res)) return;
  await k.put(r, res);
  if (new URL(r.url).searchParams.has('v')) for (const q of await k.keys(r, {ignoreSearch: true})) if (q.url !== r.url && new URL(q.url).searchParams.has('v')) await k.delete(q);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('/version.txt')) return; // 3분마다 묻는 판 번호는 저장하지 않는다 (물을 때마다 하나씩 쌓였다)
  if (u.searchParams.has('h')) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(async k => { const o = await k.keys(r, {ignoreSearch: true}); await k.put(r, c); for (const q of o) if (q.url !== r.url) await k.delete(q); }).catch(() => {}); }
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
