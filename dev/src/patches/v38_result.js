/* ---------- v3.8 사냥 결과 창: 줄 맞춘 표 ----------
 전투마다 잠깐 떴다 사라지므로 한눈에 들어와야 한다(12-29 사용자: 사실만 딱딱, 그림은 없이, 정렬과 글씨로).
 세 칸이다: 갈래(경험치·재료·장비·퀘스트), 이름, 숫자(오른쪽 맞춤). 없는 것은 적지 않는다.
 계산과 지급, 닫히는 때는 전과 같다. v38_look.js 보다 앞에 있어야 한다(전투 중에 연 창을 닫은 뒤에 결과가 나오므로). */
{let G=null;const n0=v=>v.toLocaleString('en-US');
 {const a0=gearDrop,b0=gearGet;gearGet=function(t,k,n=1){if(G)G.push([t,k]);return b0(t,k,n)};gearDrop=function(a){const L=G=[];try{return a0(a)}finally{G=null;gearDrop.got=L}}}
 // rows: [갈래, [[이름, 숫자, 모양, 이름 옆의 작은 글]]]
 function body(o,ex,left){const L=(o.ups||[]).join('\n').split('\n'),X=[],I=[],E=[],Q=[],N=[];
  for(const[n,x,u]of o.xs||[]){const M=u?L.filter(t=>t.startsWith(n+(u.hero?'의 레벨이 ':' Lv'))):[];if(!x&&!M.length)continue;X.push([n,'+'+n0(x),'x',M.length?'Lv '+u.lv:'']);if(!M.length)continue;
   if(u.hero)N.push(['능력치 점수','+'+M.length*3,'x']);else{const g=[0,0,0,0];for(const t of M)['공격력','방어력','순발력','체력'].forEach((q,i)=>{const m=t.match(new RegExp(q+' \\+(-?\\d+)'));if(m)g[i]+=+m[1]});X.push([['공','방','순','체'].map((q,i)=>g[i]?`${q}+${g[i]}`:'').filter(Boolean).join('  '),'','s'])}}
  for(const k in o.got||{})I.push([MAT[k].n,'×'+o.got[k]]);if(o.herb)I.push(['약초','×1']);
  for(const[t,k]of o.gear||[])E.push([GT[t][k].n,'','g']);
  for(const t of L){const m=t.match(/「(.+?)」.*익혔다/);if(m)N.push([`새 기술 「${m[1]}」`,'','g'])}
  for(const t of ex){const m=t.match(/^(.*?)\s*(\d+\/\d+)$/);Q.push(m?[m[1],m[2],'x']:[t,''])}
  if(left!=null)X.push(['다음 레벨까지',n0(left),'s']);
  const r=mkEl('div',null,'rs38');r.setAttribute('role','status');r.setAttribute('aria-label','사냥 결과');
  for(const[h,R]of[['경험치',X],['레벨 업',N],['재료',I],['장비',E],['퀘스트',Q]])R.forEach(([n,v,c,s],i)=>{const e=mkEl('div',null,'r '+(c||'')+(i?'':' h')),a=mkEl('span',n,'n');if(s)a.append(mkEl('i',s));e.append(mkEl('span',i?'':h,'k'),a,mkEl('b',v));r.append(e)});
  return r}
 {const r0=resultWin;resultWin=function(o){gearDrop.got=null;const p=r0(o),w=$('win');try{o.gear=gearDrop.got||[];
   if(!w.hidden&&w.querySelector('h2')&&w.querySelector('h2').textContent=='사냥 결과'){const ex=[],dl=w.querySelector('dl');if(dl)for(let i=0;i+1<dl.children.length;i+=2)if(!['경험치','재료','주운 것','장비'].includes(dl.children[i].textContent))ex.push(dl.children[i+1].textContent);
    const b=[...w.querySelectorAll('button')].pop(),n=body(o,ex);w.textContent='';w.append(n);if(b&&!autoOn())w.append(b)}
   else if($('toast').textContent.startsWith('경험치 +')){const t=$('toast'),n=body(o,[],Math.max(0,need(S.hero.lv)-S.hero.xp));t.textContent='';t.append(n)}}catch(e){console.warn('result',e)}return p}}
 const e=document.createElement('style');e.textContent=`.rs38{display:grid;grid-template-columns:auto 1fr auto;white-space:nowrap;text-align:left;line-height:1.18}
.rs38 .r{display:contents}.rs38 .r>*{padding:2px 0;align-self:stretch;display:flex;align-items:center}
.rs38 .h:not(:first-child)>*{border-top:1px solid rgba(226,196,142,.28);margin-top:5px;padding-top:7px}
.rs38 .k{font-size:15px;color:#c9ab78;padding-right:18px!important}
.rs38 .n{font-size:19px;color:#fbf0d8;padding-right:30px!important}.rs38 .n i{font-style:normal;font-size:16px;color:#2b1a0c;background:#ffd257;border-radius:5px;padding:0 7px;margin-left:9px;line-height:1.35}
.rs38 b{font-size:22px;font-weight:400;color:#fbf0d8;justify-content:flex-end;font-variant-numeric:tabular-nums}
.rs38 .x b{font-size:25px;color:#ffd257}.rs38 .g .n{color:#ffd257}.rs38 .s>*{padding-top:0;font-size:15px!important;color:#d9c39a!important;white-space:pre}
#win:has(>.rs38){width:max-content;max-width:calc(100% - 20px);min-width:270px;padding:12px 24px}#win .rs38+button{display:block;margin:11px auto 0;min-width:170px}`;document.head.append(e)}
