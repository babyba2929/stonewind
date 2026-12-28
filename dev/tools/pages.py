"""dev/index.html 을 폰에 설치되는 앱(PWA)으로 꾸며 저장소의 index.html 로 옮기고 판 번호(version.txt)를 적는다. deploy.sh 가 부른다."""
import datetime, os, shutil, sys
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = os.path.dirname(D)
for f in ['sw.js', 'pwa.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']: shutil.copy2(os.path.join(D, 'tools', 'pwa', f), os.path.join(R, f))
h = open(os.path.join(D, 'index.html'), encoding='utf-8').read()
ver = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d %H:%M KST')
head = ('\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">'
        '\n<meta name="apple-mobile-web-app-capable" content="yes">'
        f"\n<script>window.__BUILD='{ver}'</script>\n<script src=\"pwa.js\" defer></script>")
i = h.index('</title>') + len('</title>'); assert 'rel="manifest"' not in h
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(h[:i] + head + h[i:])
open(os.path.join(R, 'version.txt'), 'w', encoding='utf-8').write(ver + '\n')
print('판', ver)
