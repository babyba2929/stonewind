/* ---------- 내가 쓰러진 것 알아보기, 단추의 표시 ---------- (2027-01-02 사용자, 추가할 일 0-87, 0-88)
   1. 파티와 싸우다 내가 쓰러지면(FL45.on47) 화면이 어두워지고 나만 밝게 남은 채 「쓰러졌다!」가 1.2초 뜬다. 누워 있는 동안 ROUND 아래에 띠, 가장자리는 옅은 잿빛, 발치에 내 이름. 「자동」 단추는 숨긴다
      혼자 지는 싸움과 날아가는 때에는 나오지 않는다(그쪽 연출이 따로 있다). 일어나면 모두 걷힌다
   2. 전투 뒤 체력이 1 이면 지도에서 머리 위의 체력 막대가 4초 깜박인다
   3. 노란 점: 단추 → 「칭호」 탭 → 새 칭호의 칸으로 이어진다(S.fl.ntn 새 칭호의 이름). 메뉴의 점은 새로 열린 칸으로(S.fl.mnl)
      체력이 35% 아래면 캐릭터 단추에 느낌표가 아니라 작은 하트 */
const KO87=window.KO87=(()=>{let on=false,t0=-1e9,el=null,bd=null,vg=null,low=0;const MS=1200;
 {const H="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 20.4C4.6 14.6 1.6 11 1.6 7.2 1.6 4 4 1.8 6.9 1.8c2 0 3.9 1.1 5.1 3 1.2-1.9 3.1-3 5.1-3 2.9 0 5.3 2.2 5.3 5.4 0 3.8-3 7.4-10.4 13.2z' fill='%23ee3b2f' stroke='%233a1410' stroke-width='2'/%3E%3Cpath d='M6.2 4.8c-1.3.3-2 1.3-2 2.6' fill='none' stroke='%23ffd0c4' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E\")",s=mkEl('style');
  s.textContent=`#b0.low::after{content:'';left:-5px;top:-5px;width:21px;height:19px;border:0;border-radius:0;background:${H} center/contain no-repeat;animation:ko87h 1.1s ease-in-out infinite}@keyframes ko87h{50%{transform:scale(1.16)}}
#ko87{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:9;pointer-events:none;font:400 calc(54px*var(--k,1))/1 'Jua',sans-serif;color:#fff1ea;letter-spacing:.02em;white-space:nowrap;text-shadow:0 0 14px rgba(190,24,16,.9),0 3px 0 #5a120c,3px 0 0 #5a120c,-3px 0 0 #5a120c,0 -3px 0 #5a120c;animation:ko87 1.2s ease-out both}#ko87[hidden]{display:none}@keyframes ko87{0%{opacity:0;transform:translate(-50%,-50%) scale(1.7)}14%{opacity:1;transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0}}
#kb87{position:absolute;left:50%;top:calc(var(--st,0px) + 37px);transform:translateX(-50%);z-index:5;pointer-events:none;padding:3px 13px 4px;border-radius:10px;background:rgba(52,46,48,.9);border:1.5px solid #8d8588;color:#f3ecec;font:400 14px/1.25 'Jua',sans-serif;white-space:nowrap}#kb87[hidden]{display:none}#ui.ko87 #nt56{top:calc(var(--st) + 72px)}#ui.ko87 #toast{margin-top:34px}
#ui.ko87 #auto{display:none!important}#kg87{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,rgba(70,70,78,0) 46%,rgba(70,70,78,.5) 100%)}#kg87[hidden]{display:none}
.tabs .mdot{display:inline-block;width:11px;height:11px;margin-left:5px;vertical-align:1px}.tabs .mdot[hidden]{display:none}#win .tt38>.mdot{position:absolute;right:5px;top:5px}#menu .mt>.mdot{position:absolute;right:6px;top:6px}@media(prefers-reduced-motion:reduce){#b0.low::after,#ko87{animation:none}}`;document.head.append(s)}
 const mk=()=>{if(el)return;el=mkEl('div','쓰러졌다!');el.id='ko87';el.hidden=true;el.setAttribute('role','status');bd=mkEl('div','나는 쓰러짐 · 파티가 싸우는 중');bd.id='kb87';bd.hidden=true;vg=mkEl('div');vg.id='kg87';vg.hidden=true;cv.after(vg);$('ui').append(el,bd)};
 const set=v=>{if(v==on)return;mk();on=v;$('ui').classList.toggle('ko87',v);bd.hidden=vg.hidden=!v;if(v){t0=now();el.hidden=true;void el.offsetWidth;el.hidden=false;snd('ko87')}else el.hidden=true};
 FX.ko87=(o,t)=>{[[45,0,.5],[40,.2,.62],[33,.44,1]].forEach(([n,d,l])=>tone(o,t+d,hz(n),l,.34,{w:'triangle',a:.02}));nz(o,t,.3,.3,160,{q:.8})};
 // 전투 그림 위: 어둠과 나만 밝은 자리, 발치의 이름
 const over=tm=>{const v=!!(B&&FL45.on47());set(v);if(!v)return;const e=now()-t0,b=bx(S.hero),z=bZ(),X=bX()+(b.x-360)*z,Y=bY()+(b.y-250)*z;if(el&&!el.hidden&&e>MS)el.hidden=true;
  const k=e<160?e/160:e<MS-260?1:Math.max(0,(MS-e)/260);if(k>0){const r=72*z,q=g.createRadialGradient(X,Y-14*z,r*.55,X,Y-14*z,r*1.9);q.addColorStop(0,'rgba(12,8,14,0)');q.addColorStop(1,`rgba(12,8,14,${.68*k})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
  g.save();g.globalAlpha=.62;g.font=`${Math.round(13*Math.max(1,z))}px ${FONT}`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(20,16,18,.85)';const t=CRW.me?CRW.me():hnm('나루');g.strokeText(t,X,Y+26*z);g.fillStyle='#d9d3d6';g.fillText(t,X,Y+26*z);g.restore()};
 {const d0=drawBattle;drawBattle=function(tm){const r=d0(tm);try{over(tm)}catch(e){if(!KO87.er){KO87.er=1;console.warn('ko87',e)}}return r}}
 // 쓰러지는 순간 전투도 잠깐 멈춘다
 {const w0=FL45.wait;FL45.wait=async function(u){const r=await w0.apply(this,arguments);if(u===S.hero&&B&&FL45.on47())for(let i=0;i<30&&now()-t0<MS&&t0>0;i++)await sleep(50);return r}}
 {const b0=battle;battle=async function(f,b,o={}){t0=-1e9;try{return await b0(f,b,o)}finally{set(false);if(!(o&&o.test)&&S.hero.hp<=1)low=now()+4200}}}
 // 지도의 체력 막대
 {const c0=CRW.draw;CRW.draw=function(L,tm,vis){const r=c0.apply(this,arguments);if(low>now()&&!B&&S.hero.hp<st(S.hero).mhp*.35)L.push({d:1e9,f:()=>{const[x,y]=iso(S.fx,S.fy),a=reduce?1:.35+.65*Math.abs(Math.sin(now()/190)),w=46,Y=y-(S.ride?104:78);g.save();g.globalAlpha=a;g.fillStyle='#24120c';g.fillRect(x-w/2-2,Y-2,w+4,9);g.fillStyle='#5a2018';g.fillRect(x-w/2,Y,w,5);g.fillStyle='#ff4a3a';g.fillRect(x-w/2,Y,Math.max(4,w*S.hero.hp/st(S.hero).mhp),5);g.restore()}});return r}}
 // 창 안의 점
 let seen=null;const mark=()=>{const w=$('win');if(!w||w.hidden||!w.querySelector('.c38')){seen=null;return}const tg=w.querySelector('.tg38');if(tg&&(S.fl.ntn||S.fl.ntt)){seen=S.fl.ntn||seen;delete S.fl.ntn;delete S.fl.ntt;save()}
  for(const b of w.querySelectorAll('.tabs button'))if(/^칭호/.test(b.textContent)){let d=b.querySelector('.mdot');if(S.fl.ntt&&!d){d=mkEl('i',null,'mdot');b.append(d)}if(d)d.hidden=!S.fl.ntt}
  if(tg&&seen)for(const b of tg.querySelectorAll('.tt38'))if(!b.querySelector('.mdot')&&seen.includes(b.querySelector('b')?.textContent))b.append(mkEl('i',null,'mdot'))};
 new MutationObserver(()=>{try{mark()}catch(e){}}).observe($('win'),{childList:true,attributes:true,attributeFilter:['hidden']});
 {const m0=menuDraw;menuDraw=function(){const r=m0.apply(this,arguments);if(S.fl&&S.fl.mnl){KO87.mn=S.fl.mnl;delete S.fl.mnl;save()}for(const id of KO87.mn||[]){const b=MBOX.querySelector(`[data-m="${id}"]`);if(b&&!b.querySelector('.mdot')){b.style.position='relative';b.append(mkEl('i',null,'mdot'))}}return r}}
 {const s0=menuShut;menuShut=function(){KO87.mn=null;return s0.apply(this,arguments)}}
 return{on:()=>on,mark,blink:()=>low>now(),mn:null}})();
/* ----- 파티원이 한 칸에 겹쳐 서지 않게 ----- 지나온 길이 짧으면(전투 뒤, 땅을 옮긴 뒤) 내 둘레의 빈 칸으로 저마다 벌려 선다. crTick 이 부른다 */
function crSpread(n,g,used){const K=(x,y)=>x+','+y,ok=(x,y)=>okT(MAPS[S.map],x,y)&&!(x==S.x&&y==S.y)&&!used.has(K(x,y))&&!(MAPS[S.map].exits||[]).some(e=>e.x==x&&e.y==y);if(g&&ok(g[0],g[1])){used.add(K(...g));return g}
 const a=CRW.at(n);if(a&&Math.hypot(a.x-S.x,a.y-S.y)<2.9&&ok(a.x,a.y)){used.add(K(a.x,a.y));return[a.x,a.y]}
 for(const[x,y]of[[-1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[1,1],[0,1],[1,0],[-2,1],[1,-2],[-2,0],[0,-2],[2,-1],[-1,2]])if(ok(S.x+x,S.y+y)){used.add(K(S.x+x,S.y+y));return[S.x+x,S.y+y]}return g||[S.x,S.y]}
