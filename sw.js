// 돌바람 부족 서비스 워커: 온라인이면 새 판을, 오프라인이면 저장해 둔 파일로 연다. 저장소에 새 판을 올리면 다음에 앱을 열 때 저절로 새 판이 된다.
// - 첫 화면(index.html)은 늘 서버에 묻는다. 그 안의 window.__FILES 가 이번 판의 파일표(files.json: 파일마다 내용표)를 가리킨다
// - 파일표에 있는 파일은 저장해 둔 것의 내용표(x-h)가 같으면 서버에 묻지 않고 그대로 쓰고, 바뀐 파일만 새로 받는다.
//   전에는 켤 때마다 600개를 하나하나 물었고, 새 판을 올리면 안 바뀐 그림까지 모두 다시 받았다 (12-30)
// - 파일표에 없는 파일(직접 넣은 18종 그림, resource-pack.user.json)은 예전처럼 늘 서버에 묻는다
// - 주소에 ?h=내용표 가 붙은 그림(ext/baked/)은 저장해 둔 것이 있으면 그대로 쓴다
// 파일표는 dev/tools/pages.py 가 올릴 때 만든다. 파일표를 못 받으면 예전처럼 하나하나 묻는다
const CACHE = 'stonewind-v1', ROOT = new URL('./', self.location).pathname;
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

/* ----- 파일표 ----- */
let cur = null; // 지금 판의 파일표를 기다리는 약속. 워커가 잠들었다 깨면 비어 있으므로 저장해 둔 것을 읽는다
const sha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-1', b))].slice(0, 5).map(v => v.toString(16).padStart(2, '0')).join('');
const saved = async () => { const k = await caches.open(CACHE), m = await k.match(ROOT + 'files.json', {ignoreSearch: true}); return m ? m.json() : null; };
async function list(h) {
  const k = await caches.open(CACHE), u = ROOT + 'files.json?h=' + h, m = await k.match(u);
  if (m) return m.json();
  const res = await fetch(u, {cache: 'no-cache'}); if (!res.ok) return null;
  const b = await res.arrayBuffer(); if (await sha(b) !== h) return null; // 아직 옛 표가 나오는 곳: 이번에는 하나하나 묻는다
  const now = JSON.parse(new TextDecoder().decode(b)), old = await saved().catch(() => null);
  for (const q of await k.keys(u, {ignoreSearch: true})) await k.delete(q);
  await k.put(u, new Response(b, {headers: {'content-type': 'application/json'}}));
  if (old) for (const f in old) if (!now[f]) await k.delete(ROOT + f); // 없어진 파일
  return now;
}
// 첫 화면의 앞부분만 읽어 파일표의 이름을 찾는다
async function mark(res) {
  const r = res.body.getReader(), d = new TextDecoder(); let t = '';
  while (t.length < 20000) { const {done, value} = await r.read(); if (done) break; t += d.decode(value, {stream: true}); const m = /__FILES='([0-9a-f]{10})'/.exec(t); if (m) { r.cancel().catch(() => {}); return m[1]; } }
  r.cancel().catch(() => {}); return null;
}
const page = res => { try { const c = res.clone(); cur = mark(c).then(h => h ? list(h) : null).catch(() => null); } catch (e) { cur = null; } };

const tag = r => r && (r.headers.get('etag') || (r.headers.get('last-modified') || '') + '|' + (r.headers.get('content-length') || ''));
async function keep(r, res) {
  const k = await caches.open(CACHE), old = await k.match(r);
  if (old && tag(old) && tag(old) === tag(res)) return;
  await k.put(r, res);
  if (new URL(r.url).searchParams.has('v')) for (const q of await k.keys(r, {ignoreSearch: true})) if (q.url !== r.url && new URL(q.url).searchParams.has('v')) await k.delete(q);
}
// 파일표에 있는 파일: 받은 내용으로 내용표를 셈해 함께 적어 둔다
async function keepH(r, res) {
  const h = new Headers({'cache-control': 'no-cache'}); for (const n of ['content-type', 'etag', 'last-modified']) { const v = res.headers.get(n); if (v) h.set(n, v); }
  const b = await res.arrayBuffer(); h.set('x-h', await sha(b)); h.set('content-length', String(b.byteLength));
  await (await caches.open(CACHE)).put(r.url, new Response(b, {headers: h}));
}
const back = r => caches.match(r, {ignoreSearch: true}).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error()));
async function file(e, r, f) {
  let want = null;
  try { const L = await Promise.race([cur || (cur = saved().catch(() => null)), new Promise(ok => setTimeout(ok, 5000))]); want = L && L[f] || null; } catch (x) {}
  if (want && r.cache !== 'reload') try {
    const m = await (await caches.open(CACHE)).match(r.url); let h = m && m.headers.get('x-h');
    if (m && !h && (h = await sha(await m.clone().arrayBuffer())) === want) e.waitUntil(keepH(r, m.clone()).catch(() => {})); // 예전 워커가 저장해 둔 것은 내용표를 셈해 이어 쓴다
    if (m && h === want) return m;
  } catch (x) {}
  try {
    const res = await fetch(r, {cache: r.cache === 'reload' ? 'reload' : 'no-cache'});
    if (!res || res.status !== 200) return res;
    const c = res.clone(); e.waitUntil((want ? keepH(r, c) : keep(r, c)).catch(() => {}));
    // 깃 페이지는 10분 동안 그냥 다시 써도 된다고 답한다(max-age=600). 그대로 넘기면 새 판으로 다시 열어도 화면이 옛 글과 그림을 그냥 쓰는 일이 있어, 새로 열 때마다 여기에 묻게 한다
    const h = new Headers(res.headers); h.set('cache-control', 'no-cache'); return new Response(res.body, {status: 200, headers: h});
  } catch (x) { return back(r); }
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(ROOT)) return;
  const f = u.pathname.slice(ROOT.length);
  if (f === 'version.txt') return; // 3분마다 묻는 판 번호는 저장하지 않는다 (물을 때마다 하나씩 쌓였다)
  if (u.searchParams.has('h')) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res && res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then(async k => { const o = await k.keys(r, {ignoreSearch: true}); await k.put(r, c); for (const q of o) if (q.url !== r.url) await k.delete(q); }).catch(() => {})); }
      return res;
    })).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || Response.error())));
    return;
  }
  if (r.mode === 'navigate' || u.search || r.headers.has('range')) {
    const home = r.mode === 'navigate' && (f === '' || f === 'index.html');
    // 첫 화면은 주소로 새로 묻는다. 받은 요청(r)을 그대로 넘기면 크롬이 워커를 깨우는 동안 미리 받아 둔(10분 안이면 기기에 남은 옛) 화면을 준다
    const q = home ? fetch(r.url, {cache: 'no-cache', credentials: 'same-origin', redirect: 'manual'}) : fetch(r, {cache: 'no-cache'});
    e.respondWith(
      q.then(res => {
        if (res && res.ok) { if (home) page(res); const c = res.clone(); e.waitUntil(keep(r, c).catch(() => {})); }
        return res;
      }).catch(() => back(r).then(m => { if (home && m && m.ok) page(m); return m; }))
    );
    return;
  }
  e.respondWith(file(e, r, f));
});
