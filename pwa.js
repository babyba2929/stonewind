// 돌바람 부족 설치형(PWA) 도우미: 서비스 워커 등록, 새 판 확인, 다시 시작 단추.
// 폰에 설치한 앱은 닫아도 뒤에서 살아 있다가 그대로 다시 뜨는 일이 많아서, 새 판이 올라와도 화면이 바뀌지 않는다.
// 그래서 (1) 앱을 열 때와 다시 앞으로 꺼낼 때, 그리고 3분마다 version.txt 를 받아 지금 판(window.__BUILD)과 견주고
// (2) 다르면 막 열었을 때는 곧바로 새 판으로 다시 열고, 하던 중이면 위쪽에 「새 판이 나왔습니다 · 지금 다시 시작」 띠를 띄운다.
// (3) 메뉴 맨 아래의 「다시 시작 (새 판 받기)」 로 언제든 직접 다시 열 수 있다.
(function () {
  if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  var BUILD = String(window.__BUILD || '').trim(), t0 = Date.now(), bar = null, tried = false;
  try { tried = sessionStorage.getItem('sw-upd') === BUILD; } catch (e) {}
  function restart() { try { sessionStorage.setItem('sw-upd', BUILD); } catch (e) {} location.replace(location.pathname + '?v=' + Date.now()); }
  function show(ver) {
    if (bar) return;
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99999;display:flex;gap:10px;align-items:center;padding:6px 10px 6px 14px;border-radius:12px;background:rgba(42,24,12,.94);border:2px solid #e9c77a;color:#ffe9a8;font:15px/1.2 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.5)';
    var s = document.createElement('span'); s.textContent = '새 판이 나왔습니다 (' + ver.slice(5, 16) + ')';
    var b = document.createElement('button'); b.textContent = '지금 다시 시작'; b.style.cssText = 'min-height:36px;padding:4px 12px'; b.onclick = restart;
    var x = document.createElement('button'); x.textContent = '나중에'; x.style.cssText = 'min-height:36px;padding:4px 10px'; x.onclick = function () { bar.remove(); bar = null; };
    bar.append(s, b, x); document.body.appendChild(bar);
  }
  function check() {
    if (!BUILD || location.protocol === 'file:') return;
    fetch('version.txt?' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      t = String(t).trim(); if (!t || t === BUILD) return;
      // 막 열었고(8초 안) 이 판에서 아직 다시 열어 보지 않았으면 물어보지 않고 새 판으로 연다. 그 밖에는 띠를 띄운다
      if (Date.now() - t0 < 8000 && !tried) restart(); else show(t);
    }).catch(function () {});
  }
  addEventListener('load', function () {
    check();
    // 메뉴 맨 아래에 다시 시작 단추
    try {
      var box = document.getElementById('menu'); box = box && box.firstElementChild;
      if (box) { var m = document.createElement('button'); m.setAttribute('role', 'menuitem'); m.textContent = '다시 시작 (새 판 받기)'; m.title = '지금 판: ' + BUILD; m.onclick = restart; box.appendChild(m);
        var v = document.createElement('div'); v.textContent = '판 ' + BUILD.slice(5, 16); v.style.cssText = 'font-size:11px;opacity:.7;text-align:center;padding:2px 0 4px'; box.appendChild(v); }
    } catch (e) {}
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  addEventListener('pageshow', function (e) { if (e.persisted) check(); });
  setInterval(function () { if (!document.hidden) check(); }, 180000);
})();
