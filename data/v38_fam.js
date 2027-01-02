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
  neukdae:['늑돌이',2,.65,[24,11,6,9],[1.02,1.05,1,1.06],.4,18,13,'덥석 물기',['hide',.4],'hop'], // 네 부족이 처음 주는 벗 (12-29). 야생에는 나오지 않는다. 12-30 바람의 부족까지 네 빛깔이 모두 있다
  bamnun:['밤눈이',2,.79,[23,12,5,11],[.97,1.06,.95,1.1],.42,19,14,'소리 없는 발톱',['down',.4],'wing','브라운']};
 V.famOf={};V.famCry={};
 for(const k in F){const[n,r,z,s,g,cap,xp,sh,sk,dr,cry,ne,na]=F[k];for(const e in EL){const[el,ek,ds,dg,ea]=EL[e],id=k+'_'+e,pre={e:ne||'리프',w:'아쿠아',f:'파이어',a:na||'골드'}[e],R=x=>Math.round(x*100)/100;
  SPECIES.species.push({id,name:pre+n,element:el,elements:{[ek]:10},size:z,stats:{hp:s[0]+ds[0],atk:s[1]+ds[1],def:s[2]+ds[2],spd:Math.max(1,s[3]+ds[3])},growth:{hp:R(g[0]+dg[0]),atk:R(g[1]+dg[1]),def:R(g[2]+dg[2]),spd:R(g[3]+dg[3])},capture:cap,reward:{xp,shells:sh},skills:[{name:sk,kind:'one'}],ride:false,drops:[{item:dr[0],rate:dr[1]}],wild:[]});
  V.elems[id]=ea;A.rarity[id]=r;V.famOf[id]=k;V.famCry[id]=cry}}
 /* 있던 펫의 새 빛깔 (01-03, 할 일 0-113): 맘모스와 와이번은 바탕(아이스맘모스, 레드와이번)에 위의 빛깔 차이(EL)만 더한다. 경험치, 포획, 희귀도, 성장률, 기술의 종류는 바탕과 같다. 레드피그는 다른 피그와 합이 같다
    아직 들판에 나오지 않는다(wild 에 적지 않았다). 도감의 「받기 (시험)」으로만 받는다. 그림은 ext/pets/mammoth_green … (dev/tools/art_v52/put.py) */
 const SS=SPECIES.species,BL=window.BALANCE&&BALANCE.species||{},T=V.tier,N2={
  mammoth_green:['mammoth','e','그린맘모스','바위 발 구르기'],mammoth_red:['mammoth','f','레드맘모스','불꽃 발 구르기'],mammoth_gold:['mammoth','a','골드맘모스','회오리 발 구르기'],
  wyvern_green:['wyvern','e','그린와이번','솔잎 비'],wyvern_blue:['wyvern','w','블루와이번','물보라 비'],wyvern_gold:['wyvern','a','골드와이번','돌풍 비'],
  red_pig:['apricot_pig','f','레드피그','',{stats:[20,10,6,9],growth:[.98,1.07,1,1.01],capture:.46,reward:[12,8]}]};
 for(const id in N2){const[b,e,n,s4,own]=N2[id],o=SS.find(s=>s.id==b);if(!o||SS.some(s=>s.id==id))continue;const q=BL[b]||{},[el,ek,ds,dg,ea]=EL[e],c=JSON.parse(JSON.stringify(o)),R=x=>Math.round(x*100)/100;
  SS.push({...c,id,name:n,element:el,elements:{[ek]:10},skills:c.skills.map(k=>({...k,name:k.name.replace(c.name,n)})),wild:[]});
  BL[id]=own||{...q,stats:q.stats.map((v,i)=>v+ds[i]),growth:q.growth.map((v,i)=>R(v+dg[i]))};V.elems[id]=ea;if(A.rarity[b])A.rarity[id]=A.rarity[b];if(s4&&A.skill4[b])A.skill4[id]=[s4,A.skill4[b][1]];
  if(T.cap[b])T.cap[id]=T.cap[b];T.noegg.push(id)}
 // 어디에 나오는지는 모두 data/v38_data.js 의 wild 에 있다 (12-30. 전에는 여기서 섞었다)
})();
