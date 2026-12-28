"""GPT 그림 v8: 마을 건물 10채와 큰 석상. 쓰는 법: put_v8.py <푼 폴더> <game 폴더>"""
import sys,json,shutil,os
A,G=sys.argv[1:3];E=G+'/ext/';J=E+'resource-pack.json';t=open(J,encoding='utf8').read();d=json.loads(t)
assert json.dumps(d,ensure_ascii=False,indent=1)==t.rstrip('\n'),'형식이 다르다'
N={'b_inn':('여관',.857),'b_chief':('족장의 집',.853),'b_store':('상점',.857),'b_smith':('대장간',.857),'b_hospital':('병원',.857),'b_skill':('펫 기술 상점',.857),'b_home':('내 움집',.857),'b_pets':('펫 보관소',.857),'b_bank':('은행',.857),'b_arena':('결투장',.85),'symbol':('부족의 수호석',.93)}
R=d['resources'];R[:]=[r for r in R if r['id'][10:] not in N or not r['id'].startswith('buildings/')]
for k,(n,y) in N.items():
    os.makedirs(E+'buildings/'+k,exist_ok=True);shutil.copyfile(f'{A}/buildings/{k}/main.png',E+f'buildings/{k}/main.png')
    R.append({'id':'buildings/'+k,'name':n,'sheets':[{'file':f'buildings/{k}/main.png','rows':1,'cols':1,'action':'idle','directions':['sw'],'cellAnchor':[.5,y]}],'source':'돌바람 부족용 ChatGPT 생성 (2026-12-26, 사용자 제공)','license':'프로젝트 제작자가 ChatGPT로 만든 그림. 제3자 권리 별도 확인 필요'})
open(J,'w',encoding='utf8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if t.endswith('\n') else ''));print(len(R))
