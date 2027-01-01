"""올리기 전 확인. 직접 넣은 그림 18종이 그대로인지, 땅 조각을 다시 구워야 하는지 본다. 문제가 있으면 1로 끝난다."""
import hashlib, json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); bad = []
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hold import HOLD, NEWART
OUT = [k for k in HOLD if k not in NEWART]
git = lambda *a: subprocess.run(['git', '-C', R, '-c', 'core.quotepath=off', *a], capture_output=True, text=True, check=True).stdout.strip()
P = [f'ext/pets/{k}' for k in HOLD] + ['ext/resource-pack.user.json']
t = git('status', '--porcelain', '--', *P)
if t: bad.append('직접 넣은 18종의 그림(또는 resource-pack.user.json)이 바뀌었다. 되돌린다: git checkout HEAD -- <파일>\n' + t)
if any(k in f for f in os.listdir(R + '/ext/baked') for k in OUT): bad.append('ext/baked 에 18종이 들어갔다')
if any(r['id'] in ['pets/' + k for k in OUT] for r in json.load(open(R + '/ext/resource-pack.json', encoding='utf8'))['resources']): bad.append('ext/resource-pack.json 에 18종이 들어갔다')
if any('pets/' + k + '/' in json.dumps(r) for r in json.load(open(R + '/ext/resource-pack.json', encoding='utf8'))['resources'] for k in HOLD): bad.append('ext/resource-pack.json 이 직접 넣은 그림 파일을 가리킨다')
m = [k for k, h in json.load(open(R + '/assets/land/files.json')).items() if not os.path.exists(f'{R}/ext/{k}') or hashlib.md5(open(f'{R}/ext/{k}', 'rb').read()).hexdigest()[:8] != h]
if m: bad.append('바닥 무늬가 바뀌었다. node dev/tools/bake_land.js http://localhost:8790/ . .8 를 다시 돌린다: ' + ', '.join(m))
# 인터페이스 그림: 게임은 켤 때 검사하지 않고 주소를 그대로 쓰므로 여기서 본다
import struct
for pk in ['resource-pack.json', 'resource-pack.user.json']:
    seen = set()
    for r in json.load(open(f'{R}/ext/{pk}', encoding='utf8')).get('ui', {}).get('items', []):
        i = r['id']; q = f'{pk} ui/{i}: '
        if i in seen: bad.append(q + '같은 id 가 두 번 있다')
        seen.add(i)
        for k in ['file', 'pressed', 'disabled', 'alert']:
            if k not in r: continue
            p = f'{R}/ext/{r[k]}'; b = open(p, 'rb').read(24) if os.path.exists(p) else b''
            if b[:4] != b'\x89PNG': bad.append(q + f'{r[k]} 이 없거나 PNG 가 아니다'); continue
            w, h = struct.unpack('>II', b[16:24]); s = r.get('slice')
            if max(w, h) > 1024: bad.append(q + f'{r[k]} 이 너무 크다 ({w}x{h}, 1024까지)')
            if s and (s[0] + s[2] > h or s[1] + s[3] > w): bad.append(q + 'slice 여백의 합이 그림보다 크다')
if '\n  test:1,' in open(R + '/data/v38_crowd.js', encoding='utf8').read(): print('** 시험용 켜짐: 파티원이 안 나가고 초대를 무조건 수락한다. 시험이 끝났으면 data/v38_crowd.js 의 test 를 0 으로 되돌린다 **')
print('\n'.join(bad) if bad else '18종 그대로'); sys.exit(1 if bad else 0)
