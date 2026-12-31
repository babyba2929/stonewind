/* ---------- v3.8 사냥 결과 창: 줄 맞춘 표 ----------
 전투마다 잠깐 떴다 사라지므로 한눈에 들어와야 한다(12-29 사용자: 사실만 딱딱, 그림은 없이, 정렬과 글씨로).
 세 칸이다: 갈래(경험치·얻은 것), 이름, 숫자(오른쪽 맞춤). 없는 것은 적지 않는다.
 계산과 지급, 닫히는 때는 전과 같다. v38_look.js 보다 앞에 있어야 한다(전투 중에 연 창을 닫은 뒤에 결과가 나오므로). */
{let G=null;const n0=v=>v.toLocaleString('en-US');
 {const a0=gearDrop,b0=gearGet;gearGet=function(t,k,n=1){if(G)G.push([t,k]);return b0(t,k,n)};gearDrop=function(a){const L=G=[];try{return a0(a)}finally{G=null;gearDrop.got=L}}}
 // 경험치와 얻은 것만 적는다. 레벨이 오르면 이름 옆에 노란 글씨로 「레벨업」만 작게 붙인다 (능력치 변화, 새 기술, 퀘스트 수는 저마다의 창에서 본다)
 function body(o){const L=(o.ups||[]).join('\n').split('\n'),X=[],I=[];
  for(const[n,x,u]of o.xs||[]){const up=u&&L.some(t=>t.startsWith(n+(u.hero?'의 레벨이 ':' Lv')));if(x||up)X.push([n,'+'+n0(x),'x',up?'레벨업':''])}
  if(!X.length)X.push([nm(S.hero),'+0','x']);
  for(const[t,k]of o.gear||[])I.push([GT[t][k].n,'×1','g']);
  for(const k of window.RG40&&RG40.got||[])I.push([RG40.BY[k].n,'×1','g']);for(const k in o.got||{})I.push([MAT[k].n,'×'+o.got[k]]);if(o.herb)I.push(['약초','×1']);
  const r=mkEl('div',null,'rs38');r.setAttribute('role','status');r.setAttribute('aria-label','사냥 결과');
  for(const[h,R]of[['경험치',X],['얻은 것',I]])R.forEach(([n,v,c,s],i)=>{const e=mkEl('div',null,'r '+(c||'')+(i?'':' h')),a=mkEl('span',n,'n');if(s)a.append(mkEl('i',s));e.append(mkEl('span',i?'':h,'k'),a,mkEl('b',v));r.append(e)});
  return r}
 {const r0=resultWin;resultWin=function(o){gearDrop.got=null;const p=r0(o),w=$('win');w.classList.remove('wall');delete w.dataset.w; // winOpen 을 거치지 않는 창이라 앞서 연 창의 꾸밈을 여기서 벗긴다
  try{o.gear=gearDrop.got||[];
   if(!w.hidden&&w.querySelector('h2')&&w.querySelector('h2').textContent=='사냥 결과'){
    const b=[...w.querySelectorAll('button')].pop(),n=body(o);w.textContent='';w.append(n);if(b&&!autoOn())w.append(b)}
   else if($('toast').textContent.startsWith('경험치 +')){const t=$('toast'),n=body(o);t.textContent='';t.append(n)}}catch(e){console.warn('result',e)}return p}}
 const e=document.createElement('style');e.textContent=`.rs38{display:grid;grid-template-columns:auto 1fr auto;white-space:nowrap;text-align:left;line-height:1.18}
.rs38 .r{display:contents}.rs38 .r>*{padding:2px 0;align-self:stretch;display:flex;align-items:center}
.rs38 .h:not(:first-child)>*{border-top:1px solid rgba(226,196,142,.28);margin-top:5px;padding-top:7px}
.rs38 .k{font-size:15px;color:#c9ab78;padding-right:18px!important}
.rs38 .n{font-size:19px;color:#fbf0d8;padding-right:30px!important}.rs38 .n i{font-style:normal;font-size:15px;color:#ffd257;margin-left:9px}
.rs38 b{font-size:22px;font-weight:400;color:#fbf0d8;justify-content:flex-end;font-variant-numeric:tabular-nums}
.rs38 .x b{font-size:25px;color:#ffd257}.rs38 .g .n{color:#ffd257}
#win:has(>.rs38){width:max-content;max-width:calc(100% - 20px);min-width:270px;padding:12px 24px}#win .rs38+button{display:block;margin:11px auto 0;min-width:170px}`;document.head.append(e)}
