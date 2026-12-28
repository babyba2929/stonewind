"""올리기 전 확인. 직접 넣은 그림 18종이 그대로인지, 땅 조각을 다시 구워야 하는지 본다. 문제가 있으면 1로 끝난다."""
import hashlib, json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); bad = []
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hold import HOLD
git = lambda *a: subprocess.run(['git', '-C', R, '-c', 'core.quotepath=off', *a], capture_output=True, text=True, check=True).stdout.strip()
P = [f'ext/pets/{k}' for k in HOLD] + ['ext/resource-pack.user.json']
t = git('status', '--porcelain', '--', *P)
if t: bad.append('직접 넣은 18종의 그림(또는 resource-pack.user.json)이 바뀌었다. 되돌린다: git checkout HEAD -- <파일>\n' + t)
if any(k in f for f in os.listdir(R + '/ext/baked') for k in HOLD): bad.append('ext/baked 에 18종이 들어갔다')
if any(r['id'] in ['pets/' + k for k in HOLD] for r in json.load(open(R + '/ext/resource-pack.json', encoding='utf8'))['resources']): bad.append('ext/resource-pack.json 에 18종이 들어갔다')
m = [k for k, h in json.load(open(R + '/assets/land/files.json')).items() if not os.path.exists(f'{R}/ext/{k}') or hashlib.md5(open(f'{R}/ext/{k}', 'rb').read()).hexdigest()[:8] != h]
if m: bad.append('바닥 무늬가 바뀌었다. node dev/tools/bake_land.js http://localhost:8790/ . .8 를 다시 돌린다: ' + ', '.join(m))
if '\n  test:1,' in open(R + '/data/v38_crowd.js', encoding='utf8').read(): print('** 시험용 켜짐: 파티원이 안 나가고 초대를 무조건 수락한다. 시험이 끝났으면 data/v38_crowd.js 의 test 를 0 으로 되돌린다 **')
print('\n'.join(bad) if bad else '18종 그대로'); sys.exit(1 if bad else 0)
