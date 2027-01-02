/* ---------- 중요한 싸움은 몇 명이 가나 ---------- (2027-01-02 사용자, 추가할 일 0-60)
   나까지 세어서. 안 적은 것은 다섯이다. 이야기의 보스는 자료의 Q.pm, 나머지는 V38.pm(표 하나). 친구와 함께 싸우는 것(Q.with)은 친구만 나오고 파티원은 쉰다
   - PM60.max(무리, 보스인가, opt) 몇 명. 0 은 친구와 함께
   - PM60.who(파티, 무리, 보스인가, opt): 전투를 시작하기 전에 v38_crowd.js 가 부른다. 나올 파티원을 돌려준다. 데리고 있는 수가 더 많으면 「누구와 갈까요?」 창(자동 진행이면 창 없이 센 차례). 창에서 취소하면 null → 싸우지 않는다
   - PM60.n 이번 전투에 나온 파티원 수. 체력이 늘어나는 것(crBoss), 파티 배우기(v38_pty.js, v38_learn.js)가 이것으로 센다
   - 쉬는 사람은 맵에 서서 기다린다. 처음 한 번만 말하고(S.fl.pm60) 그다음부터는 말풍선만. 경험치도, 머무는 전투 수도 그대로다 */
const PM60=window.PM60=(()=>{const MAN='<svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><circle cx="6" cy="3.4" r="3"/><path d="M.8 14C.8 9.6 2.9 7.4 6 7.4s5.2 2.2 5.2 6.6z"/></svg>',man=(c,x,y)=>{c.beginPath();c.arc(x+6,y+3.4,3,0,7);c.moveTo(x+.8,y+14);c.bezierCurveTo(x+.8,y+9.6,x+2.9,y+7.4,x+6,y+7.4);c.bezierCurveTo(x+9.1,y+7.4,x+11.2,y+9.6,x+11.2,y+14);c.closePath();c.lineWidth=3;c.strokeStyle='rgba(30,16,8,.85)';c.stroke();c.fillStyle='#ffe066';c.fill()};
 const T=V38.pm,ONE=/^(duel|duel39|spar|rb_ghost|elm40)$/,st60={n:0,rest:[]};
 const cur=()=>{const E=window.ST40&&(ST40.at()||S.fl&&S.fl.tr&&ST40.home(S.fl.tr));return E&&E.Q?E.Q():null},
 sq=f=>{const Q=cur(),u=[f].flat();return Q&&Q.ty=='boss'&&Q.b&&u.length==1&&u[0]&&(u[0].name||SP[u[0].id].n)==Q.b.n?Q:null},
 max=(f,b,o={})=>{if(o.test||ONE.test(o.id||''))return o.ex&&o.ex.length?0:1;if(o.ex&&o.ex.length)return 0;if(o.id=='sy38'){const Q=b&&sq(f);return Q?Q.pm||5:5}if(!o.id)return b?T.boss||5:o.nc?1:5;return T[o.id]||5},
 pw=i=>{const q=CRW.unit(i),a=st({...q.u}),p=st(q.pet);return a.atk+p.atk+(a.mhp+p.mhp)/6};
 // 사람 모양 그림을 그 수만큼. 하나면 「혼자」, 친구와 함께면 「온이와 함께」. 다섯이면 아무것도 없다
 const fr=w=>{const L=w.map(h=>h.n),a=L.join(', ');return`${a}${j(a,'과','와')} 함께`},
 chip=(n,w)=>{const e=mkEl('span',null,'pm60');if(w&&w.length)e.append(fr(w));else if(n==1)e.append('혼자');else if(n>1&&n<5){for(let i=0;i<n;i++)e.insertAdjacentHTML('beforeend',MAN);e.setAttribute('aria-label',n+'명까지')}else return null;return e},
 chipQ=Q=>Q&&(Q.ty=='boss'||Q.ty=='hunter')?Q.with&&Q.with.length?chip(0,Q.with):Q.ty=='hunter'?chip(1):chip(Q.pm||5):null;
 const say=async(i,t)=>{const m=mode;DLG39.at={n:CRD.list[i].n,p:CRW.palOf(i)};mode='talk';ui();try{await talk([`${CRD.list[i].n}: ${t}`])}finally{DLG39.at=null;mode=m;ui()}};
 const win=(L,k)=>new Promise(res=>{dlgOff();const on=new Set(L.slice(0,k)),sel=[...on];let done=0;const end=v=>{if(done)return;done=1;winShut();res(v)},w=winOpen('누구와 갈까요?',0,()=>end(null)),g=mkEl('div',null,'pw60'),h=w.querySelector('h2'),c=chip(k+1);if(h&&c)h.append(c);
  const B0=L.map(i=>{const b=mkEl('button'),f=mkEl('i');b.type='button';CRW.face(CRW.keyOf(i),f);b.append(f,mkEl('b',CRD.list[i].n),mkEl('small','Lv'+CRW.lvOf(i)));b.onclick=()=>{snd('tap');const at=sel.indexOf(i);if(at>=0)sel.splice(at,1);else{if(sel.length>=k)sel.shift();sel.push(i)}put()};g.append(b);return b}),put=()=>B0.forEach((b,n)=>{const v=sel.includes(L[n]);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)});put();
  const a=mkEl('div',null,'pa60'),go=btn('전투',()=>{snd('tap');end(sel.slice())});go.className='go';a.append(go,btn('취소',()=>{snd('tap');end(null)}));w.append(g,a);w.classList.add('w60')});
 {const s=mkEl('style');s.textContent=`.pm60{display:inline-flex;align-items:center;gap:1px;margin-left:8px;padding:1px 7px;border-radius:9px;background:rgba(255,211,77,.18);border:1px solid rgba(255,211,77,.5);color:#ffe9a8;font:400 13px/1.3 'Jua',sans-serif;vertical-align:middle;white-space:nowrap}.pm60 svg{fill:#ffe066;display:block}.pm60{min-height:18px;gap:2px}
#win .pw60{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;padding:8px 2px 12px}#win .pw60 button{all:unset;box-sizing:border-box;display:grid;justify-items:center;gap:2px;width:96px;padding:8px 4px 7px;border-radius:12px;background:rgba(0,0,0,.28);border:2px solid rgba(201,162,94,.4);cursor:pointer;opacity:.62;-webkit-tap-highlight-color:transparent}#win .pw60 button.on{opacity:1;border-color:#ffd34d;background:rgba(255,211,77,.16)}#win .pw60 button:focus-visible{outline:3px solid #ffd34d}#win .pw60 i{width:52px;height:52px;border-radius:50%;background:rgba(0,0,0,.4) center/cover;box-shadow:0 0 0 2px rgba(201,162,94,.6)}#win .pw60 button.on i{box-shadow:0 0 0 2px #ffd34d}#win .pw60 b{font:400 14px/1.2 'Jua',sans-serif;color:#fff;white-space:nowrap}#win .pw60 small{font-size:12px;color:#ffd98a}#win .pa60{display:grid;grid-template-columns:1fr 1fr;gap:10px}#win .pa60 button{min-height:46px;font-size:17px}#win.w60{min-width:min(460px,92%)}`;document.head.append(s)}
 const who=async(ps,f,b,o={})=>{st60.n=0;st60.rest=[];if(!ps.length||CRW.on&&!CRW.on())return ps;const n=max(f,b,o);if(n>=5){st60.n=ps.length;return ps}
  const L=[...ps].sort((a,b)=>pw(b[0])-pw(a[0])),k=Math.max(0,n-1);let go=[];if(k&&ps.length<=k)go=ps;else if(k){if(AQ.on||window.PM60W===0)go=L.slice(0,k);else{const v=await win(L.map(p=>p[0]),k);if(!v){FELL40=performance.now()+900;SV40.fly=false;return null}go=ps.filter(p=>v.includes(p[0]))}}
  const rest=ps.filter(p=>!go.includes(p));st60.n=go.length;st60.rest=rest.map(p=>p[0]);if(o.test||!o.id&&!b)return go; // 대련, 투기장처럼 늘 혼자 하던 것은 말하지 않는다
  if(rest.length&&!/^(duel|spar|rb_ghost|elm40)$/.test(o.id||'')){const i=rest[0][0],ky=n==1?1:2,F=S.fl.pm60|0;if(!(F&ky)){S.fl.pm60=F|ky;await say(i,n==1?'이번엔 혼자 해야 해요. 여기서 응원할게요!':'저는 여기서 기다릴게요!')}else{const a=CRW.at(i);if(a)a.say=[n==1?'여기서 응원할게요!':'여기서 기다릴게요!',performance.now()+3600]}}return go};
 // 맵에서 그 짐승의 이름 옆. 지금 하는 이야기의 보스와 표에 있는 것만
 const tag=(c,n,x,y)=>{const Q=cur();if(!Q||Q.ty!='boss'||!Q.b||n.n!=Q.b.n||!n.mon)return;const k=Q.pm||5,t=Q.with&&Q.with.length?fr(Q.with):k==1?'혼자':'';if(!t&&k>=5)return;c.save();c.font='13px '+FONT;const w=c.measureText(n.n).width/2;if(t){c.font='12px '+FONT;c.textAlign='left';c.lineWidth=3;c.strokeStyle='rgba(30,16,8,.85)';c.strokeText(t,x+w+6,y);c.fillStyle='#ffe066';c.fillText(t,x+w+6,y)}else for(let i=0;i<k;i++)man(c,x+w+6+i*14,y-12);c.restore()};
 return Object.assign(st60,{max,who,chip,chipQ,tag,cur,win})})();
// 고르는 창의 제목 옆: 대륙의 보스와 사신수
const pmHead=n=>{const h=$('win')&&!$('win').hidden&&$('win').querySelector('h2'),c=h&&PM60.chip(n);if(c&&!h.querySelector('.pm60'))h.append(c)};
// 혼자 하게 된 것의 세기 (재어서 맞춘 값 V38.pmt)
for(const k in V38.pmt)if(BOSS[k])Object.assign(BOSS[k].t,V38.pmt[k]);
{const t0=twFoes;twFoes=function(f){const F=t0(f);if(f>=20&&f%5==0)for(const b of F){b.t={hp:b.t.hp*V38.pmt.tower[0],atk:b.t.atk*V38.pmt.tower[1]};b.hp=st(b).mhp}return F}}
