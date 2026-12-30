/* 돌바람 부족 v3.8 자료: 새 펫 16가지, 저마다 네 빛깔 (2026-12-28)
   같은 모양을 지·수·화·풍 빛깔로 돌려쓴다. 모양이 너무 많으면 외우기 어려워서다. 앞으로 펫을 늘릴 때도 새 모양보다 빛깔을 먼저 생각한다
   종 ID 는 <이름>_e 지, _w 수, _f 화, _a 풍. 이름은 빛깔을 그대로 부른다: 지 리프(초록)·브라운(갈색), 수 아쿠아, 화 파이어, 풍 골드(노랑)·실버(흰색·회색)
   속성은 하나만 10. 빛깔마다 조금 다르다: 지 방어력, 수 체력, 화 공격력, 풍 순발력 (EL)
   한 줄: 이름, 희귀도(1 초급 약하고 귀여운 것, 2 중급), 크기, [체력, 공격력, 방어력, 순발력], [성장 배수], 포획, 경험치, 스톤, 공격 이름, 재료, 울음, 지와 풍의 이름
   나오는 곳은 W: 지역의 빛깔에 맞춰 같은 펫이 다른 빛깔로 나온다. 앞의 수(k)는 있던 펫의 비율을 얼마로 줄이는가 */
(()=>{const A=window.V34,Z=window.V36,V=window.V38;if(!window.SPECIES||!A||!V||!V.wild)return;
 const EL={e:['땅','지',[1,0,2,-1],[0,0,.04,0],[10,0,0,0]],w:['물','수',[4,0,0,0],[.04,0,0,0],[0,10,0,0]],f:['불','화',[-2,2,0,0],[0,.04,0,0],[0,0,10,0]],a:['바람','풍',[-2,0,0,2],[0,0,0,.04],[0,0,0,10]]};
 const F=V.fam={
  dotoram:['도토람',1,.56,[17,8,4,9],[.97,1,.96,1.1],.65,10,7,'꼬리 치기',['hide',.35],'hop','브라운'],
  dungji:['둥지삐',1,.54,[18,8,4,7],[1,1,.98,1.05],.65,10,7,'콕콕 쪼기',['down',.4],'bird'],
  dolpaeng:['돌팽이',1,.58,[22,7,8,2],[1.05,.96,1.1,.9],.6,11,8,'껍데기 부딪기',['bone',.3],'shell'],
  gaegol:['개골이',1,.54,[22,8,5,6],[1.04,1,1,1],.6,11,8,'폴짝 몸통 박치기',['hide',.35],'croc'],
  bamtol:['밤톨이',1,.56,[18,9,6,5],[.98,1.03,1.04,.96],.58,11,8,'가시 구르기',['tusk',.2],'hop','브라운'],
  dodomong:['도도몽',1,.62,[22,9,4,7],[1.03,1.02,.95,1.02],.58,11,8,'어리둥절 쪼기',['down',.4],'bird','리프','실버'],
  ttangkko:['땅꼬마',1,.54,[20,9,6,5],[1.02,1.02,1.03,.95],.58,11,8,'흙 퍼내기',['flint',.3],'boar','브라운'],
  sorakong:['소라콩',1,.59,[21,8,8,4],[1.02,1,1.08,.92],.55,12,8,'집게 꼬집기',['scale',.35],'pond'],
  jogaesudal:['수달',2,.83,[24,11,6,10],[1,1.03,.98,1.07],.46,18,13,'조개 두드리기',['scale',.35],'hop','브라운'],
  ppulpung:['뿔풍이',2,.83,[26,12,9,5],[1.02,1.05,1.07,.94],.42,18,13,'큰 뿔 들기',['horn',.35],'bull'],
  neurit:['느릿이',2,.88,[33,11,8,2],[1.1,1.02,1.04,.88],.42,18,13,'느린 할퀴기',['frond',.4],'croc'],
  sutneogul:['너굴이',2,.81,[24,12,6,9],[.99,1.06,.98,1.05],.42,19,14,'꼬리 휘두르기',['cinder',.35],'boar'],
  kongbat:['콩박쥐',2,.74,[21,12,5,12],[.95,1.05,.94,1.13],.42,19,14,'날개 스치기',['down',.4],'wing'],
  dolmari:['돌말이',2,.83,[28,10,11,4],[1.03,.98,1.12,.93],.4,19,14,'둥글게 굴러 박기',['bone',.4],'shell'],
  mungsil:['염소',2,.88,[29,11,8,7],[1.05,1.01,1.04,.98],.42,19,14,'뿔 들이받기',['hide',.45],'sheep','리프','실버'],
  neukdae:['늑돌이',2,.8,[24,11,6,9],[1.02,1.05,1,1.06],.4,18,13,'덥석 물기',['hide',.4],'hop'], // 네 부족이 처음 주는 벗 (12-29). 야생에는 나오지 않는다. 땅의 부족(12-30)으로 셋이 되었다. 바람의 부족을 만들면 아래의 neukdae 조건에 a 를 더한다
  bamnun:['밤눈이',2,.79,[23,12,5,11],[.97,1.06,.95,1.1],.42,19,14,'소리 없는 발톱',['down',.4],'wing','브라운']};
 V.famOf={};V.famCry={};
 for(const k in F){const[n,r,z,s,g,cap,xp,sh,sk,dr,cry,ne,na]=F[k];for(const e in EL){if(k=='neukdae'&&!'fwe'.includes(e))continue;const[el,ek,ds,dg,ea]=EL[e],id=k+'_'+e,pre={e:ne||'리프',w:'아쿠아',f:'파이어',a:na||'골드'}[e],R=x=>Math.round(x*100)/100;
  SPECIES.species.push({id,name:pre+n,element:el,elements:{[ek]:10},size:z,stats:{hp:s[0]+ds[0],atk:s[1]+ds[1],def:s[2]+ds[2],spd:Math.max(1,s[3]+ds[3])},growth:{hp:R(g[0]+dg[0]),atk:R(g[1]+dg[1]),def:R(g[2]+dg[2]),spd:R(g[3]+dg[3])},capture:cap,reward:{xp,shells:sh},skills:[{name:sk,kind:'one'}],ride:false,drops:[{item:dr[0],rate:dr[1]}],wild:[]});
  V.elems[id]=ea;A.rarity[id]=r;V.famOf[id]=k;V.famCry[id]=cry}}
 const W={
  grass:[.66,{dotoram_e:12,dotoram_a:7,dungji_a:12,dungji_e:7}],
  lake:[.62,{dolpaeng_e:10,dolpaeng_w:8,gaegol_e:9,gaegol_w:8,dungji_w:4,dotoram_w:4}],
  jungle:[.68,{bamtol_e:11,bamtol_f:5,gaegol_a:4,neurit_e:6,ppulpung_e:6}],
  south:[.64,{dodomong_a:11,dodomong_e:7,ttangkko_e:11,ttangkko_a:6,dotoram_f:3}],
  coast:[.64,{sorakong_f:9,sorakong_w:8,jogaesudal_e:7,jogaesudal_w:6,dodomong_w:4,sorakong_a:3}],
  volcano:[.68,{sutneogul_f:10,ttangkko_f:7,dolpaeng_f:6,dungji_f:5,gaegol_f:4}],
  cave:[.74,{kongbat_f:11,kongbat_e:8,sorakong_e:4}],
  dry:[.7,{dolmari_a:11,dolmari_f:6,sutneogul_a:6,bamtol_a:5,dodomong_f:4}],
  sandcave:[.74,{dolmari_e:10,kongbat_a:10,dolpaeng_a:4}],
  highland:[.68,{mungsil_a:9,mungsil_e:6,bamnun_e:7,sutneogul_e:5,ppulpung_a:5}],
  windcave:[.8,{kongbat_w:9,bamnun_a:8}],
  snow:[.7,{mungsil_w:12,bamtol_w:9,ttangkko_w:9}],
  pine:[.7,{bamnun_w:11,sutneogul_w:10,ppulpung_w:8}],
  icelake:[.8,{jogaesudal_a:12,neurit_a:8}],
  steam:[.7,{neurit_f:7,ppulpung_f:6,mungsil_f:6,bamnun_f:6,jogaesudal_f:6}],
  glacier:[.8,{dolmari_w:10,neurit_w:9}]};
 for(const z in W){const[k,N]=W[z];let t=V.wild[z];if(!t&&Z&&Z.zones&&Z.zones[z]&&Z.zones[z].enc)t=Object.fromEntries(Z.zones[z].enc.t);if(!t)continue;const s=Object.values(t).reduce((a,b)=>a+b,0),o={};
  for(const q in t){const w=t[q]*100/s;o[q]=w<3?w:Math.round(w*k*10)/10}V.wild[z]=Object.assign(o,N)} // 드문 펫(3% 아래)은 줄이지 않는다
})();
