/* ---------- 원소의 힘겨루기 ---------- (2027-01-02 사용자, 추가할 일 0-43)
   ① 타격 효과(모든 전투, 칠 때와 맞을 때 같게): 이기는 원소로 치면 그 원소의 효과가 1.5배로 터지고, 숫자가 크고 노랗고, 화면이 짧게 흔들린다. 지는 원소로 치면 효과가 작고 흐리고, 숫자가 작고 푸르스름하다.
     B.fx 의 e(피해에 곱해진 상성)를 본다. hit, gang(가장 센 쪽), sweep38 이 적어 넣는다(apply26_v38.py). 글로는 말하지 않는다. 숫자의 크기와 빛깔은 v38_juice.js 의 jFt
   ② 배우기 elm: 상점 다음, 중간 보스 앞(L2.f5). 마을의 지킴이가 말하고, 이기는 짐승과 지는 짐승을 하나씩 만난다. 지는 쪽은 져도 잃는 것이 없고 다시 하거나 넘어갈 수 있다. 저장 S.fl.gde 1 첫째를 이김, 3 끝
   값: V38.el43 */
const egood=f=>f.e>=EGOOD,ebad=f=>!!f.e&&f.e<=EBAD;
{const f0=window.FXHIT;window.FXHIT=(f,b,k,z)=>{if(ebad(f)){g.save();g.globalAlpha*=.55;const r=f0(f,b,k,z*.68);g.restore();return r}return f0(f,b,k,egood(f)?z*1.25:z)}}
{const b0=burst;burst=function(f,tm){const z=(f.u.hero?1:SP[f.u.id].z)*1.25,k=(tm-f.t0)/620;if(egood(f)){if(fxStrip(FXEL[f.el],bx(f.u),z*1.5,k))return}else if(ebad(f)){g.save();g.globalAlpha*=.5;const r=fxStrip(FXEL[f.el],bx(f.u),z*.68,k);g.restore();if(r)return}return b0(f,tm)}}
{const j0=jHit;jHit=function(f,tm){const n0=JU.P.length;j0(f,tm);if(!jOn()||!f.e)return;if(egood(f)){const b=bx(f.u),z=f.u.hero?1:SP[f.u.id].z,cy=b.y-28*z*(B.boss&&B.foes.includes(f.u)?1.9:1),C=jC[f.el]||['#fff6cf','#ffc23a'];JU.sh={t0:tm,a:Math.max(9,JU.sh?JU.sh.a:0),d:300};JU.stop=Math.max(JU.stop,tm+70);JU.P.push({k:'r',x:b.x,y:cy,r:78,t0:tm,d:320,c:C[0]},{k:'r',x:b.x,y:cy,r:50,t0:tm+60,d:260,c:C[1]});for(let i=0;i<8;i++){const a=i/8*6.283+Math.random()*.4,v=.3+Math.random()*.16;JU.P.push({k:'l',x:b.x+Math.cos(a)*10,y:cy+Math.sin(a)*8,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,r:3,t0:tm,d:240+Math.random()*140,c:C[i%2]})}}
  else if(ebad(f)&&!f.cr&&!f.ko){JU.P.length=Math.min(JU.P.length,n0+3);if(JU.sh&&JU.sh.t0==tm)JU.sh.a*=.35;if(JU.fz==tm)JU.stop=tm}}}

/* ----- 배우기 ----- */
if(window.LRN39&&window.GD39&&GD39.G&&V38.el43){const D43=V38.el43,EI='ewfa',mine=()=>{const a=S.hero.ea||[];return EI[a.indexOf(Math.max(...a))]||S.fl.tr||'e'},win=k=>EI[(EI.indexOf(k)+1)%4],lose=k=>EI[(EI.indexOf(k)+3)%4],nmE={e:'땅',w:'물',f:'불',a:'바람'},T43=()=>S.fl.tr&&TR39[S.fl.tr]||null,kp=()=>{const T=T43();return T&&T.N[T.p+'_keeper']||null},on=()=>LRN39.on()&&!window.GDOFF&&FR39.on();
 GD39.G.elm={k:'elm',t:'원소의 힘겨루기',d:'이기는 원소를 치면 더 아프다',to:()=>kp(),when:()=>on()&&!!kp(),done:()=>(S.fl.gde|0)>=3};
 // 원소 넷을 화살표로 이은 둥근 그림
 {const e=mkEl('style');e.textContent=`#el43{position:absolute;left:50%;top:calc(var(--st) + 44px);transform:translateX(-50%);z-index:9;width:178px;height:178px;border-radius:50%;background:rgba(30,18,10,.93);box-shadow:0 0 0 3px #c9a25e,0 6px 22px rgba(0,0,0,.6);pointer-events:none}#el43>div{position:absolute;width:54px;height:62px;display:grid;justify-items:center;align-content:center;font:400 14px/1 'Jua',sans-serif;color:#fff3da;text-shadow:0 1px 2px #000;transform:translate(-50%,-50%)}#el43>div.me b{color:#ffe066}#el43 b{font-weight:400}#el43 svg{position:absolute;inset:0}@media(max-height:360px){#el43{width:152px;height:152px;top:calc(var(--st) + 40px)}}`;document.head.append(e)}
 function ring43(){off43();const d=mkEl('div'),P=[[50,18],[82,50],[50,82],[18,50]];d.id='el43';d.setAttribute('role','img');d.setAttribute('aria-label','땅은 물을, 물은 불을, 불은 바람을, 바람은 땅을 이긴다');const a=(r,x)=>{const q=r*Math.PI/180;return[50+x*Math.sin(q),50-x*Math.cos(q)].map(v=>v.toFixed(1)).join(' ')};
  d.innerHTML=`<svg viewBox="0 0 100 100" fill="none" stroke="#ffd257" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${[0,90,180,270].map(r=>{const e=r+63,q=a(e,37).split(' ').map(Number),t=(r+63+90)*Math.PI/180,u=[Math.sin(t),-Math.cos(t)],w=[-u[1],u[0]];return`<path d="M${a(r+30,37)}A37 37 0 0 1 ${a(e,37)}"/><path d="M${(q[0]-u[0]*5+w[0]*3.6).toFixed(1)} ${(q[1]-u[1]*5+w[1]*3.6).toFixed(1)}L${q[0]} ${q[1]}L${(q[0]-u[0]*5-w[0]*3.6).toFixed(1)} ${(q[1]-u[1]*5-w[1]*3.6).toFixed(1)}"/>`}).join('')}</svg>`;
  [...EI].forEach((k,i)=>{const c=mkEl('div',null,k==mine()?'me':'');c.style.left=P[i][0]+'%';c.style.top=P[i][1]+'%';{const q=UIEL[nmE[k]];c.append(UISK[q]?uiIco(q,'',38):eaDot(i,36),mkEl('b',nmE[k]))};d.append(c)});$('ui').append(d)}
 function off43(){const d=$('el43');if(d)d.remove()}
 // 자리표: {나}=내 원소, {이}=내가 이기는 원소, {져}=나를 이기는 원소. 뒤에 붙는 말도 맞춘다 ({이:을})
 const fill=(s,m)=>{const V={나:nmE[m],이:nmE[win(m)],져:nmE[lose(m)]};return s.replace(/\{([나이져])(?::([^}]+))?\}/g,(_,k,p)=>V[k]+(p?j(V[k],p,{을:'를',은:'는',이:'가'}[p]):''))};
 const fight=E43=>{const[el,c]=E43,id=c.sp+'_'+el,lv=Math.max(2,S.hero.lv+(c.lv|0)),m=mk(id,lv);m.w=1;m.g=[1,1,1,1];{const k=(c.ez||1)**n40;m.t={hp:c.hp*k,atk:c.atk*k}}m.hp=st(m).mhp;return m};
 let busy=0,n40=0;
 async function elm43(T,n){if(busy)return;busy=1;n40=0;const m=mine(),L=D43.say[T.k]||D43.say.w,A=MAPS[T.z1]?T.z1:S.map,say=async k=>talk(L[k].map(s=>fill(s,m))),war=async c=>{const f=fight(c);await Promise.race([extNeed(f.id),new Promise(r=>setTimeout(r,6000))]);healAll();const r=await battle([f],false,{id:'elm40',soft:1,flee:1,nc:1,area:A,nocap:'지금은 포획할 때가 아니다.',intro:`${SP[f.id].n}${j(SP[f.id].n,'이','가')} 나타났다!`});if(r!='win')n40++;AQ.ls=0;/* 여기서 지는 것은 자동 진행을 멈추게 하지 않는다 */mode='talk';ui();await sleep(reduce?60:260);return r=='win'};
  try{if(!(S.fl.gde|0)){await talk([fill(L.a[0],m)]);ring43();await talk(L.a.slice(1).map(s=>fill(s,m)));off43();while(!await war([win(m),D43.win])){log(fill(L.no,m));if(await choose(['다시 해 본다','나중에'])!=0){mode='map';save();idle();return}}S.fl.gde=1;save();await say('b')}else{ring43();await talk([fill(L.b[L.b.length-1],m)]);off43()}
   let ok=await war([lose(m),D43.lose]);while(!ok){log(fill(L.no,m));const i=await choose(['다시 해 본다','알겠다']);if(i!=0)break;ok=await war([lose(m),D43.lose])}
   await say('c');S.fl.gde=3;healAll();mode='map';save();hud();ui();idle()}finally{off43();busy=0}}
 for(const k in TR39){const T=TR39[k],n=T.N[T.p+'_keeper'];if(!n||!n.f)continue;const f0=n.f;n.f=function(){const c=on()&&GD39.cur();return c&&c.k=='elm'?elm43(T,n):f0.apply(this,arguments)}}
}
