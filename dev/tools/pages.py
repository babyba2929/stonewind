"""dev/index.html 을 폰에 설치되는 앱(PWA)으로 꾸며 저장소의 index.html 로 옮기고 판 번호(version.txt)와 파일표(files.json)를 적는다. deploy.sh 가 부른다.
파일표: ext, assets, data 의 파일마다 내용표(sha1 앞 10자리). 폰의 서비스 워커(pwa/sw.js)가 이것을 보고 바뀐 파일만 새로 받는다.
저장소 주인이 직접 넣는 것(18종 그림, resource-pack.user.json)은 이 스크립트 없이도 바뀔 수 있으므로 적지 않는다.
쓰는 법: python3 dev/tools/pages.py [내보낼 폴더=저장소]"""
import datetime, hashlib, json, os, shutil, subprocess, sys
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = os.path.dirname(D); O = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else R
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hold import HOLD
for f in ['sw.js', 'pwa.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']: shutil.copy2(os.path.join(D, 'tools', 'pwa', f), os.path.join(O, f))
sha = lambda b: hashlib.sha1(b).hexdigest()[:10]
own = tuple(f'ext/pets/{k}/' for k in HOLD) + ('ext/resource-pack.user.json',)
names = subprocess.run(['git', '-C', R, 'ls-files', '-z', '-co', '--exclude-standard', '--', 'ext', 'assets', 'data'], capture_output=True, check=True).stdout.decode().split('\0')
L = {f: sha(open(os.path.join(O, f), 'rb').read()) for f in sorted(set(names)) if f and not f.startswith(own) and not (f.startswith('ext/baked/') and not f.endswith('.json')) and os.path.exists(os.path.join(O, f))}
js = json.dumps(L, ensure_ascii=False, separators=(',', ':')).encode(); open(os.path.join(O, 'files.json'), 'wb').write(js)
h = open(os.path.join(D, 'index.html'), encoding='utf-8').read()
ver = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d %H:%M KST')
head = ('\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">'
        '\n<meta name="apple-mobile-web-app-capable" content="yes">'
        f"\n<script>window.__BUILD='{ver}';window.__FILES='{sha(js)}'</script>\n<script src=\"pwa.js\" defer></script>")
i = h.index('</title>') + len('</title>'); assert 'rel="manifest"' not in h; assert len(h[:i].encode()) < 15000 # 서비스 워커는 앞 20000자에서 __FILES 를 찾는다
open(os.path.join(O, 'index.html'), 'w', encoding='utf-8').write(h[:i] + head + h[i:])
open(os.path.join(O, 'version.txt'), 'w', encoding='utf-8').write(ver + '\n')
print('판', ver, '· 파일표', len(L), '개', len(js) // 1024, 'KB')
