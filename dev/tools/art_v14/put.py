"""GPT 그림 v14(늑돌이 네 빛깔, 여덟 방향과 동작)를 넣는다. 쓰는 법: python3 dev/tools/art_v14/put.py <압축을 푼 폴더> f
빛깔 글자를 여럿 적으면(fewa) 여럿 넣는다. 게임에 아직 없는 빛깔은 dev/art_src/v14 에 원본만 둔다. 넣은 뒤 bake_ext.js 를 돌린다"""
import sys,os,json,shutil
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/';S=sys.argv[1]
p=R+'ext/resource-pack.json';raw=open(p,encoding='utf8').read();J=json.loads(raw);B=next(r for r in J['resources'] if r['id']=='pets/gaegol_f')
for k in sys.argv[2]:
    i='neukdae_'+k;os.makedirs(R+'ext/pets/'+i,exist_ok=True)
    for f in('idle','attack','react'):shutil.copyfile(f'{S}/pets/{i}/{f}.png',R+f'ext/pets/{i}/{f}.png')
    e=json.loads(json.dumps(B).replace('gaegol_f',i));e['source']='돌바람 부족용 ChatGPT 생성 (2026-12-29, 사용자 제공)';n=[q for q,r in enumerate(J['resources']) if r['id']=='pets/'+i]
    if n:J['resources'][n[0]]=e
    else:J['resources'].append(e)
sep=(', ',': ') if '", "' in raw[:400] else (',',':');open(p,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,separators=sep));print(len(J['resources']))
