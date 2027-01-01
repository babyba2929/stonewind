/* ---------- v3.5 즐길 거리: 펫 선물 이벤트(출석·환영·레벨), 도전의 돌탑, 업적, 빛나는 짐승, 연승, 길에서 줍기 (2026-12-25) ----------
 값은 game/data/v35_data.js (window.V35). 저장은 모두 S.fl 에 적는다 (c_, h_ 로 시작하는 이름은 탐험 수에 쓰이므로 피한다):
  ad 마지막 출석 날짜 · an 출석 횟수 · wl 환영 선물 · lg<레벨> 레벨 선물 · a_<업적> 받음 · n_<업적> 알림 · tw 돌탑 최고 층 · tr<층> 돌탑 첫 보상 · twv 한울과 말함
  stk 지금 연승 · stkb 최고 연승 · shn 얻은 빛나는 펫 수 · evn 진화·각성 횟수 · trk 수상한 발자국 */
const V35=window.V35||{},TWMAX=V35.towerMax||40;

/* ----- 창 속 그림을 칸에 맞추기 -----
 그림을 안 보이는 그림판에 크게 그려 실제 테두리를 잰 뒤, 칸(W×H 픽셀) 안에 여백을 두고 가운데·바닥 맞춤으로 옮겨 그린다.
 종마다 크기와 발 위치가 달라도 머리나 꼬리가 잘리지 않는다. 테두리를 못 재면(그림을 읽을 수 없는 환경) false 를 돌려주고 예전 방식으로 그린다 */
let FITC=null;
function fitDraw(x,W,H,draw,pad=.07){try{const N=360;if(!FITC){FITC=document.createElement('canvas');FITC.width=FITC.height=N}const o=FITC.getContext('2d',{willReadFrequently:true});o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.clearRect(0,0,N,N);o.save();draw(o,N);o.restore();
 // 바닥 그림자(반투명)와 흐린 점이 테두리를 넓히지 않게, 또렷한 점(알파 150 초과)이 셋 이상 있는 줄과 칸만 센다
 const d=o.getImageData(0,0,N,N).data,R=new Uint16Array(N),C=new Uint16Array(N);for(let y=0;y<N;y++){const r=y*N*4+3;for(let i=0;i<N;i++)if(d[r+i*4]>150){R[y]++;C[i]++}}
 let x0=0,y0=0,x1=N-1,y1=N-1;while(x0<N&&C[x0]<3)x0++;while(x1>x0&&C[x1]<3)x1--;while(y0<N&&R[y0]<3)y0++;while(y1>y0&&R[y1]<3)y1--;
 if(x0>=N||y0>=N)return false;const w=x1-x0+1,h=y1-y0+1,k=Math.min(W*(1-2*pad)/w,H*(1-2*pad)/h),dw=w*k,dh=h*k;x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(FITC,0,0,N,N,(W-dw)/2-x0*k,H-H*pad-dh-y0*k,N*k,N*k);x.restore();return true}catch(e){return false}}
const monFit=(x,id,W,H)=>fitDraw(x,W,H,(o,N)=>mon(o,id,N/2,N*.82,1.5/SP[id].z,1,0,false,true));

/* ----- 지도 확대·축소와 옮겨 보기 -----
 지도 창의 그림판을 틀에 넣고 − + ◎ 단추, 마우스 휠, 두 손가락 벌리기, 끌기를 붙인다. 창을 열거나 탭을 바꾸면 처음 모습으로 돌아간다.
 「이 지역」(대륙): 보는 자리(MAPV.x, y)와 배율(MAPV.k, 0.5~4배)을 바꿔 지도를 다시 그린다. 끌면 대륙 어디든 볼 수 있고 글자가 흐려지지 않는다. ◎ 는 내 자리로.
 그 밖의 지도(세계, 동굴 안): 그림을 1~4배로 키우고 틀 안에서 끌어 옮긴다 */
window.MAPV={x:0,y:0,k:1,on:0};
function mapZoom(c,tab){const box=mkEl('div'),vp=mkEl('div'),bar=mkEl('div'),lab=mkEl('span','100%'),live=!!(typeof LAND!='undefined'&&LAND&&tab=='area'&&MAPS[S.map].land),V=window.MAPV,Z0=live?.5:1;let z=1,bw=0,asp=c.width/c.height||1,raf=0;
 box.style.cssText='position:relative;min-width:0';vp.style.cssText='overflow:hidden;max-height:calc(var(--H) - 96px);touch-action:none;border-radius:6px;cursor:grab';
 c.style.maxHeight='none';c.style.objectFit='fill';c.style.display='block';c.style.maxWidth='none';c.style.margin='0 auto';c.style.boxSizing='border-box';
 const fit=()=>{const mh=parseFloat(getComputedStyle(vp).maxHeight)||300,vw=box.clientWidth||300;bw=Math.max(60,Math.min(vw,mh*asp))};
 const show=()=>{const k=live?V.k:z;lab.textContent=Math.round(k*100)+'%';bm.disabled=k<=Z0+.001;bp.disabled=k>=3.999};
 // 대륙 지도 다시 그리기 (한 화면에 한 번만)
 const redraw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const P=g2p(S.x,S.y);V.x=Math.max(-P[0],Math.min(WD.pic[0]-P[0],V.x));V.y=Math.max(-P[1],Math.min(WD.pic[1]-P[1],V.y));V.on=1;try{landArea(c)}finally{V.on=0}show()})};
 // (px,py): 틀 안에서 제자리에 머물 점 (CSS 픽셀). 없으면 가운데
 // 지도 그림이 틀 안에서 놓인 자리와 크기. 눕힌 화면(아이폰)에서는 가로와 세로를 바꿔 잰다 (01-02, 할 일 0-24)
 const mb40=()=>{const r=c.getBoundingClientRect(),v=vp.getBoundingClientRect();return ROT()?[r.top-v.top,v.right-r.right,r.height,r.width]:[r.left-v.left,r.top-v.top,r.width,r.height]};
 const zoomAt=(nz,px,py)=>{if(!bw)fit();nz=Math.max(Z0,Math.min(4,nz));
  if(live){const r=mb40(),cx=px==null?c.width/2:(px-r[0])*c.width/(r[2]||1),cy=py==null?c.height/2:(py-r[1])*c.height/(r[3]||1),f=400/c.width*(1/V.k-1/nz);V.x+=(cx-c.width/2)*f;V.y+=(cy-c.height/2)*f;V.k=nz;return redraw()}
  const w0=bw*z,h0=w0/asp,ox=px==null?vp.clientWidth/2:px,oy=py==null?vp.clientHeight/2:py,fx=w0?(vp.scrollLeft+ox)/w0:.5,fy=h0?(vp.scrollTop+oy)/h0:.5;z=nz;
  c.style.width=Math.round(bw*z)+'px';c.style.height=Math.round(bw*z/asp)+'px';vp.scrollLeft=fx*bw*z-ox;vp.scrollTop=fy*bw*z/asp-oy;show()};
 const pan=(dx,dy)=>{if(live){const f=c.width/(mb40()[2]||1)*400/(c.width*V.k);V.x-=dx*f;V.y-=dy*f;redraw()}else{vp.scrollLeft-=dx;vp.scrollTop-=dy}};
 const bm=btn('−',()=>{snd('tap');zoomAt((live?V.k:z)/1.5)}),bp=btn('+',()=>{snd('tap');zoomAt((live?V.k:z)*1.5)}),bh=btn('◎',()=>{snd('tap');if(live){V.x=V.y=0;V.k=1;redraw()}else zoomAt(1)});bm.setAttribute('aria-label','지도 축소');bp.setAttribute('aria-label','지도 확대');bh.setAttribute('aria-label',live?'내 자리로':'처음 크기로');
 for(const b of[bm,bp,bh])b.style.cssText='width:40px;min-width:40px;height:40px;min-height:40px;padding:0;font-size:22px;line-height:1';lab.style.cssText='min-width:44px;text-align:center;font-size:13px;color:#fff;text-shadow:0 1px 2px #000';
 bar.style.cssText='position:absolute;right:8px;top:8px;display:flex;gap:4px;align-items:center;background:rgba(30,18,10,.72);border-radius:8px;padding:3px 4px;z-index:2';bar.append(bm,lab,bp,bh);
 const tip=mkEl('span',live?'끌어서 옮겨 보기':'확대하면 끌어 볼 수 있다');tip.style.cssText='position:absolute;left:8px;top:12px;font-size:12px;color:#fff;background:rgba(30,18,10,.6);border-radius:6px;padding:2px 7px;pointer-events:none;z-index:2';
 const at=e=>local(e,vp).slice(0,2);
 vp.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=at(e);zoomAt((live?V.k:z)*(e.deltaY<0?1.2:1/1.2),x,y)},{passive:false});
 // 손가락 하나(또는 마우스)로 끌면 옮기고, 둘로 벌리면 확대한다
 const P=new Map();let d0=0,z0=1;const two=()=>{const[a,b]=[...P.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}};
 vp.addEventListener('pointerdown',e=>{if(e.button>0)return;P.set(e.pointerId,at(e));try{vp.setPointerCapture(e.pointerId)}catch(_){}if(P.size==2){d0=two().d;z0=live?V.k:z}vp.style.cursor='grabbing';tip.hidden=true});
 vp.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;const n=at(e);if(P.size>=2){const m0=two().m;P.set(e.pointerId,n);const t=two();pan(t.m[0]-m0[0],t.m[1]-m0[1]);zoomAt(z0*t.d/d0,t.m[0],t.m[1])}else{P.set(e.pointerId,n);pan(n[0]-o[0],n[1]-o[1])}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)d0=0;if(!P.size)vp.style.cursor='grab'};vp.addEventListener('pointerup',up);vp.addEventListener('pointercancel',up);
 V.x=V.y=0;V.k=1;V.on=0;vp.append(c);box.append(vp,bar,tip);
 requestAnimationFrame(()=>{asp=c.width/c.height||1;fit();c.style.width=Math.round(bw)+'px';c.style.height=Math.round(bw/asp)+'px';show()});return box}

/* ----- 전투 펫 -----
 「동료」 창의 「전투」로 고른 펫(p.fgt)이 싸움에 나선다. 싸움에는 한 마리만 나서고 쓰러지면 다음 펫이 나온다. 「탑승」으로 탄 펫(S.act)은 나루와 함께 싸운다.
 따로 고르지 않았으면 타고 있지 않을 때 앞장선 펫이 전투 펫이다 */
const batPet=()=>S.pets.find(p=>p.fgt)||(S.ride?null:S.pets[S.act]||null);

/* ----- 펫을 주는 보상 -----
 보상 표의 pet:[[ID, 레벨, 빛나는 개체면 1]]. 데리고 있는 펫이 5마리면 보관소로 간다 */
const petFree=()=>(5-S.pets.length)+(BOXMAX-S.box.length);
// 빛나는 개체: 자질이 모두 높게 뽑힌다 (등급 S). 이름 앞에 「빛나는」이 붙는다
function mkShy(id,lv){const m={id,lv:1,g:[0,0,0,0].map(()=>+rnd(1.12,1.2).toFixed(2)),xp:0};petInit(m);for(let i=1;i<lv;i++)petGrow(m);m.lv=lv;m.shy=1;m.name='빛나는 '+SP[id].n;m.hp=st(m).mhp;return m}
function petGive(id,lv,shy){if(!SP[id]||petFree()<1)return null;const m=shy?mkShy(id,lv):mk(id,lv);m.bd=10;S.dex[id]=1;S.sn[id]=1;if(SP[id].custom)S.fb[id]=SP[id].custom;const box=S.pets.length>=5;(box?S.box:S.pets).push(m);if(shy)S.fl.shn=(S.fl.shn|0)+1;return{m,box}}
// 자리가 없어 못 준 펫은 S.fl.pp 에 맡겨 두고 「이벤트 → 펫 선물」에서 찾는다
{const r0=rwd;rwd=function(r){const t=r0(r),out=t?[t]:[];for(const[id,lv,shy]of(r&&r.pet)||[]){if(!SP[id])continue;const q=petGive(id,lv,shy);if(q)out.push(`${nm(q.m)} Lv${lv}${q.box?' (보관소로 갔다)':''}`);else{(S.fl.pp||(S.fl.pp=[])).push([id,lv,shy?1:0]);out.push(`${SP[id].n} Lv${lv} (자리가 없어 맡겨 두었다. 메뉴 → 이벤트 → 펫 선물에서 찾는다)`)}}return out.join(', ')}}
const rw35Txt=r=>[rwdTxt(r||{}),...((r&&r.pet)||[]).map(([id,lv,shy])=>SP[id]?`펫 ${shy?'빛나는 ':''}${SP[id].n} Lv${lv}`:''),...((r&&r.egg)||[]).map(g=>['','알','귀한 알','빛나는 알'][g]||'알')].filter(Boolean).join(', ');
const rwOk=r=>petFree()>=((r&&r.pet)||[]).length;

/* ----- 빛나는 짐승 -----
 야생 싸움에서 드물게 나온다. 길들이면 빛나는 개체 그대로 동료가 된다. 진화해도 이름 앞의 「빛나는」은 남는다 */
{const t0=tamed;tamed=function(t){const m=t0(t);if(t.shy){m.shy=1;m.name='빛나는 '+SP[m.id].n;S.fl.shn=(S.fl.shn|0)+1}return m}}
{const e0=evoApply;evoApply=function(p,e){const r=e0(p,e);if(S.pets.includes(p)||S.box.includes(p))S.fl.evn=(S.fl.evn|0)+1;if(p.shy)p.name='빛나는 '+(p.aw?'각성 ':'')+SP[p.id].n;return r}}
// 싸움 화면: 빛나는 개체 둘레에 반짝이를 그린다
{const b0=bBar;bBar=function(u,b,foe,s){b0(u,b,foe,s);if(!u.shy||u.hp<=0)return;const t=now()/1000,z=SP[u.id].z||1;g.save();g.fillStyle='#fff3a0';
 for(let i=0;i<5;i++){const a=t*1.6+i*1.257,x=b.x+Math.cos(a)*(16+10*z),y=b.y-24*z+Math.sin(a*1.3)*13*z,k=(Math.sin(t*5+i*2)+1)/2,q=1.4+2.4*k;g.globalAlpha=.3+.7*k;
  g.beginPath();g.moveTo(x,y-q*2);g.lineTo(x+q*.55,y-q*.55);g.lineTo(x+q*2,y);g.lineTo(x+q*.55,y+q*.55);g.lineTo(x,y+q*2);g.lineTo(x-q*.55,y+q*.55);g.lineTo(x-q*2,y);g.lineTo(x-q*.55,y-q*.55);g.fill()}g.restore()}}
// 야생 무리 만들기: 수상한 발자국을 본 뒤의 첫 싸움에는 그 지역의 가장 귀한 종이 나오고, 드물게 빛나는 개체가 섞인다
{const w0=wild;wild=function(M){const fs=w0(M);try{const A=M.enc;
  if(S.fl.trk&&A){delete S.fl.trk;const top=Math.max(...A.t.map(e=>rar(e[0]))),id=pick(A.t.filter(e=>rar(e[0])==top).map(e=>e[0])),lv=Math.min(LVMAX,A.lv[1]+2),f=Math.random()<.2?mkShy(id,lv):mk(id,lv);f.w=1;f.t=TOUGH[S.map];f.hp=st(f).mhp;f.rare=1;fs[0]=f;setTimeout(()=>toast('발자국의 주인이 나타났다!',2200),300)}
  if(!fs.some(f=>f.shy)&&Math.random()<(V35.shinyRate||0)){const i=ri(0,fs.length-1),o=fs[i],f=mkShy(o.id,o.lv);f.w=1;f.t=o.t;f.hp=st(f).mhp;fs[i]=f}
  if(fs.some(f=>f.shy))setTimeout(()=>{toast('✦ 빛나는 짐승이 나타났다! 길들이면 빛나는 개체 그대로 동료가 된다.',3400);snd('level')},350)}catch(e){}return fs}}
// 자동 전투 중에도 빛나는 짐승을 만나면 이번 싸움은 직접 한다
{const a0=autoMeet;autoMeet=async function(foes,boss){if(!boss&&S.ao.bt&&foes.some(f=>f.shy)){B.man=1;ui();await msg('빛나는 짐승이다! 이번 싸움은 직접 한다.\n「자동 잠깐 멈춤」을 누르면 다시 알아서 싸운다.',1800);return}return a0(foes,boss)}}

/* ----- 연승, 길에서 줍기 ----- */
// 지거나 도망치면 연승이 끊긴다
{const b0=battle;battle=async function(foes,boss,opt={}){const r=await b0(foes,boss,opt);if(r!='win'&&!opt.test&&S.fl)S.fl.stk=0;return r}}
// 사냥 결과 창에 더할 줄: 연승 보너스(2연승부터 조개 +5%씩, 최대 +50%), 새로 이룬 업적
{const w0=winExtra;winExtra=function(o){const ex=w0(o);try{if(B&&!B.test){const k=S.fl.stk=(S.fl.stk|0)+1;S.fl.stkb=Math.max(S.fl.stkb|0,k);
   if(k>=2){const b=Math.round((o.sh||0)*Math.min(.5,(k-1)*.05));S.sh+=b;ex.push(['연승',`${k}연승${b?` · 조개 +${b}`:''}`])}
   for(const a of achNew())ex.push(['업적',`「${a[1]}」 달성! 메뉴 → 이벤트에서 보상을 받자`])}}catch(e){}return ex}}
// 걷다가 가끔 무언가를 줍는다 (자동 이동 중에도 멈추지 않게 알림만 띄운다)
function find35(){const M=MAPS[S.map];if(!M.enc||B||Math.random()>=(V35.findRate||0))return;const lv=M.enc.lv[1],r=Math.random();
 if(r<.5){const n=ri(4,10)+lv*2;S.sh+=n;toast(`풀숲에서 조개 ${n}개를 주웠다.`);hud()}
 else if(r<.72){S.inv.herb=(S.inv.herb||0)+1;toast('쓸 만한 약초를 한 포기 주웠다.')}
 else if(r<.88){const k=lv<8?'shell':lv<15?'amber':'ore';if(!MAT[k])return;S.mat[k]=matN(k)+1;toast(`${MAT[k].n}${j(MAT[k].n,'을','를')} 주웠다.`)}
 else if(r<.94&&typeof eggAdd=='function'){toast('풀숲에서 알을 주웠다! '+eggAdd(1),3400)}
 else{if(S.fl.trk)return;S.fl.trk=1;toast('수상한 발자국을 발견했다. 근처에 귀한 짐승이 있는 것 같다!',3400)}
 snd('heal')}
{const g0=gather;gather=function(){g0();try{find35()}catch(e){}}}

/* ----- 자동 전투: 함께 공격하는 차례 -----
 순발력이 비슷한 동료가 있으면 차례의 절반쯤은 모두 「공격」으로 같은 적(위쪽부터)을 노려 합동 공격을 낸다. 회복, 강화, 상태 이상 기술은 그대로 쓴다 */
function gangTurn(u){if(!B)return false;if(B.gr!=B.round){B.gr=B.round;B.gv=Math.random()<(V35.gangRound||0)}return B.gv&&[S.hero,...B.pets].some(x=>x!=u&&x.hp>0&&gangP(u,x)>=.5)}
{const p0=autoPet;autoPet=function(p,al){const a=p0(p,al);return a&&a.t=='pskill'&&a.tg&&typeof a.tg=='object'&&!SFX[a.k[1]]&&gangTurn(p)?{u:p,t:'atk',tg:autoTg(p,al)}:a}}
{const h0=autoHero;autoHero=function(al){const a=h0(al);return a&&a.t=='skill'&&a.sk&&a.sk.tgt&&!a.sk.fx&&a.tg&&gangTurn(S.hero)?{t:'atk',tg:autoTg(S.hero,al)}:a}}

/* ----- 업적 ----- [이름표, 이름, 설명, 지금 값, 목표]. 보상은 V35.ach */
const killN=()=>Object.values(S.kc||{}).reduce((a,b)=>a+(b|0),0),obN=k=>W34.ob.filter(n=>n.ob==k),obGot=k=>obN(k).filter(n=>S.fl[n.v34]).length;
const ACH=[
 ['k50','사냥꾼의 첫걸음','짐승 50마리 물리치기',killN,50],['k300','이름난 사냥꾼','짐승 300마리 물리치기',killN,300],['k1000','대륙의 사냥꾼','짐승 1000마리 물리치기',killN,1000],
 ['w10','멈추지 않는 발','10연승 하기',()=>S.fl.stkb|0,10],['w30','지칠 줄 모르는 부족','30연승 하기',()=>S.fl.stkb|0,30],
 ['c10','상자 찾기','보물상자 10개 열기',()=>obGot('chest'),10],['call','보물 사냥꾼','보물상자를 모두 열기',()=>obGot('chest'),()=>obN('chest').length],['hall','숨은 길의 주인','숨은 곳을 모두 찾기',()=>obGot('spot'),()=>obN('spot').length],
 ['e1','새로운 모습','펫을 처음 진화시키기',()=>S.fl.evn|0,1],['e5','진화의 달인','진화·각성 5번 하기',()=>S.fl.evn|0,5],
 ['bd','둘도 없는 벗','친밀도 100인 펫 만들기',()=>[...S.pets,...S.box].filter(p=>(p.bd|0)>=100).length,1],
 ['s1','빛나는 인연','빛나는 펫을 동료로 맞기',()=>[...S.pets,...S.box].filter(p=>p.shy).length?1:0,1],
 ['t20','돌탑의 도전자','도전의 돌탑 20층 넘기',()=>S.fl.tw|0,20],['t40','돌탑의 주인','도전의 돌탑 꼭대기에 오르기',()=>S.fl.tw|0,TWMAX],
 ['b4','네 개의 증표','신수의 증표 4개 모으기',()=>tokN(),4],['g4','신수의 주인','사신수 4종을 모두 길들이기',()=>SACRED.filter(k=>S.dex[k]).length,4]];
const achGoal=a=>typeof a[4]=='function'?a[4]():a[4],achDone=a=>{const g=achGoal(a);return g>0&&a[3]()>=g},achCan=a=>!S.fl['a_'+a[0]]&&achDone(a);
// 방금 이룬 업적 (한 번만 알린다)
function achNew(){const out=[];for(const a of ACH)if(!S.fl['n_'+a[0]]&&achDone(a)){S.fl['n_'+a[0]]=1;out.push(a)}return out}

/* ----- 이벤트: 출석 선물, 펫 선물(환영, 레벨) ----- */
const today=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const attCan=()=>(V35.attend||[]).length>0&&S.fl.ad!==today();
// n번째 출석 칸의 보상. 둘째 바퀴부터는 펫 칸이 무작위 펫으로 바뀐다 (roll: 실제로 뽑는다)
function attR(n,roll){const A=V35.attend||[],r=A[n%A.length]||{};if(n<A.length||!r.rand)return r;const o={...r};delete o.rand;o.pet=roll?[[pick(r.rand.ids.filter(k=>SP[k])),r.rand.lv]]:null;return o}
const attTxt=n=>{const A=V35.attend||[],r=A[n%A.length]||{};return n>=A.length&&r.rand?[rwdTxt(r),`무작위 펫 1마리 Lv${r.rand.lv}`].filter(Boolean).join(', '):rw35Txt(r)};
const wlCan=()=>S.q>=2&&!S.fl.wl&&V35.welcome,lgCan=()=>(V35.level||[]).some(([l])=>S.hero.lv>=l&&!S.fl['lg'+l]);
const STG=V35.stages||[],stgCan=G=>S.fl['es_'+G.k]&&!S.fl['er_'+G.k],ppCan=()=>(S.fl.pp||[]).length>0&&petFree()>0;
const giftCan=()=>!!(V35.gift&&V35.gift.rw&&!S.fl['gf_'+V35.gift.k]);
const evDot=k=>k=='d'?dqCan():k=='e'?STG.some(stgCan):k=='a'?attCan():k=='g'?!!(wlCan()||lgCan()||ppCan()||giftCan()):ACH.some(achCan),evAny=()=>evDot('d')||evDot('e')||evDot('a')||evDot('g')||evDot('c');
function eventWin(){return new Promise(res=>{let tab=evDot('d')?'d':evDot('e')?'e':evDot('a')?'a':evDot('g')?'g':evDot('c')?'c':'d',note='';const shut=a=>{winShut();save();hud();res(a&&a.k?a:null)};
 const take=(r,done)=>{if(!rwOk(r)){note='펫을 둘 자리가 없다. 조련사나 여관에서 보관소를 비운 뒤 다시 받자.';snd('miss');return draw()}done();const t=rwd(r);snd('level');note='얻은 것: '+(t||'없음');save();hud();draw()};
 const draw=()=>{const w=winOpen('이벤트',1,()=>shut()),tb=mkEl('div',null,'tabs');for(const[k,t]of[['d','오늘의 할 일'],['e','이벤트 도전'],['a','출석'],['g','펫 선물'],['c','업적']]){const b=btn(t+(evDot(k)?' ●':''),()=>{tab=k;note='';draw()});if(k==tab)b.className='on';tb.append(b)}w.append(tb);
  const box=mkEl('div');box.style.cssText='max-height:calc(var(--H) - 150px);overflow:auto;font-size:14.5px;line-height:1.45';
  if(note){const p=mkEl('p',note);p.style.cssText='margin:6px 0;padding:6px 8px;border-radius:6px;background:rgba(255,224,102,.16);color:#ffe9a8';box.append(p)}
  const line=(a,d,bt,f,dis,on,ic)=>{const r=mkEl('div');r.style.cssText='display:flex;gap:8px;align-items:center;padding:6px 2px;border-bottom:1px solid rgba(255,255,255,.12)'+(on?';background:rgba(255,224,102,.1)':'');const L=mkEl('div');L.style.cssText='flex:1;min-width:0';const d2=mkEl('div',d);d2.style.cssText='font-size:13px;opacity:.85';L.append(mkEl('b',a),d2);if(ic)try{const c=petMini(ic,true,40);c.style.flex='none';r.append(c)}catch(e){}r.append(L);
   if(bt){const b=btn(bt,f,dis);b.style.cssText='flex:none;min-width:78px;min-height:40px';r.append(b)}box.append(r)};
  if(tab=='d')dqTab(box,line,take);
  else if(tab=='e'){box.append(mkEl('p','무리를 차례로 물리치고 우두머리까지 이기면 이벤트를 깬 것이다. 처음 깨면 펫을 받는다. 싸움 사이에 HP는 돌아오지 않고, 져도 잃는 것은 없다.','note'));
   for(const G of STG){evPic(box,G.pic);const cl=S.fl['es_'+G.k],got=S.fl['er_'+G.k],lock=S.q<2||!S.pets.length;line(`${G.n}${cl?' ✔':''}`,`${G.d} · 권장 ${G.rec} · 무리 ${G.waves.length} · ${got?'다시 깨면 '+rw35Txt(G.again):'보상 '+rw35Txt(G.rw)}`,cl&&!got?'보상 받기':lock?'잠김':cl?'다시 도전':'도전',cl&&!got?()=>take(G.rw,()=>{S.fl['er_'+G.k]=1}):()=>shut(G),lock&&!(cl&&!got),!lock&&!got,G.rw.pet&&G.rw.pet[0]&&G.rw.pet[0][0])}
   if(S.q<2||!S.pets.length)box.append(mkEl('p','촌장의 첫 부탁(짐승 길들이기)을 마치면 도전할 수 있다.','note'))}
  else if(tab=='a'){const A=V35.attend||[],n=S.fl.an|0,i0=n%A.length,base=n-i0,can=attCan();box.append(mkEl('p',`하루에 한 번 선물을 받는다. ${A.length}칸을 다 받으면 처음으로 돌아가고, 다음 바퀴의 펫 칸은 무작위 펫이 나온다. (지금까지 ${n}번 받았다)`,'note'));
   A.forEach((_,i)=>{const cur=i==i0;line(`${i+1}일째`,attTxt(base+i),i<i0?'받음':cur?(can?'받기':'내일'):'',cur&&can?()=>{const r=attR(n,1);take(r,()=>{S.fl.ad=today();S.fl.an=n+1})}:null,!(cur&&can),cur&&can)})}
  else if(tab=='g'){const W=V35.welcome,PP=S.fl.pp||[];if(typeof eggLines=='function')eggLines(box);
   if(giftCan()){const G=V35.gift;evPic(box,G.pic);line(G.n,rw35Txt(G.rw),'받기',()=>{S.fl['gf_'+G.k]=1;const t=rwd(G.rw);snd('level');note='얻은 것: '+t;save();hud();draw()},false,true)}
   PP.forEach((q,i)=>{if(SP[q[0]])line(`맡겨 둔 펫: ${q[2]?'빛나는 ':''}${SP[q[0]].n} Lv${q[1]}`,'자리가 없어 받지 못한 펫이다.','찾기',()=>{if(petFree()<1){note='펫을 둘 자리가 없다. 조련사나 여관에서 보관소를 비운 뒤 다시 받자.';snd('miss');return draw()}PP.splice(i,1);const g=petGive(q[0],q[1],q[2]);snd('level');note=`${nm(g.m)}${j(nm(g.m),'을','를')} 찾았다.${g.box?' (보관소로 갔다)':''}`;save();hud();draw()},false,true,q[0])});
   if(W){const lv=Math.max(W.lv[0],Math.min(W.lv[1],S.hero.lv));if(S.fl.wl)line('환영 선물','이미 받았다: '+(SP[S.fl.wl]?SP[S.fl.wl].n:''),'받음',null,true);
    else if(S.q<2)line('환영 선물','촌장의 첫 부탁(짐승 길들이기)을 마치면 펫 셋 가운데 하나를 고를 수 있다.','잠김',null,true);
    else{box.append(mkEl('p',`환영 선물: 아래 셋 가운데 한 마리를 고른다. (Lv${lv}, 한 번만)`,'note'));for(const id of W.ids)if(SP[id])line(SP[id].n,`[${eaTxt(eaOf(id))}] · ${RARN[rar(id)]||''}`,'고르기',()=>take({pet:[[id,lv]]},()=>{S.fl.wl=id}),false,true,id)}}
   for(const[l,r]of V35.level||[]){const got=S.fl['lg'+l],ok=S.hero.lv>=l;line(`나루 Lv${l} 달성`,rw35Txt(r),got?'받음':ok?'받기':`Lv${S.hero.lv}/${l}`,ok&&!got?()=>take(r,()=>{S.fl['lg'+l]=1}):null,got||!ok,ok&&!got)}
   box.append(mkEl('p','도전의 돌탑(돌바람 마을의 돌탑지기 한울)에서도 10·20·30·40층을 처음 넘으면 펫을 받는다.','note'))}
  else{const T=typeof titleOf=='function'?titleOf():null;box.append(mkEl('p',`업적을 이루면 보상을 받고, 그 이름을 칭호로 달 수 있다. 칭호를 달면 나루의 능력치가 조금 오른다.${T?` 지금 칭호: [${T.n}] (${titleBonus(T.k)||'효과 없음'})`:' 지금은 단 칭호가 없다.'}`,'note'));
   for(const a of ACH){const g=achGoal(a),c=Math.min(g,a[3]()),got=S.fl['a_'+a[0]],ok=achDone(a),r=(V35.ach||{})[a[0]]||{},on=S.fl.ttl==a[0],tb=typeof titleBonus=='function'?titleBonus(a[0]):'';
    line(a[1]+(on?' (다는 중)':''),`${a[2]} (${c}/${g}) · ${got?'보상 받음':rw35Txt(r)||'보상 없음'}${tb?` · 칭호 ${tb}`:''}`,!ok?'':!got?'받기':on?'칭호 떼기':'칭호 달기',!ok?null:!got?()=>take(r,()=>{S.fl['a_'+a[0]]=1}):()=>{snd('tap');titleSet(a[0]);note=S.fl.ttl==a[0]?`칭호 [${a[1]}]${j(a[1],'을','를')} 달았다.`:'칭호를 뗐다.';draw()},!ok,ok&&!got||on)}}
  const c=btn('닫기',()=>shut());c.style.width='100%';w.append(box,c)};draw()})}
// 메뉴에 「이벤트」. 받을 것이 있으면 점이 붙는다
const EVB=mkEl('button','이벤트');
{const box=$('menu').firstElementChild,ref=$('m5');EVB.setAttribute('role','menuitem');EVB.onclick=()=>{snd('tap');menuShut();sys(async()=>{const G=await eventWin();if(G)await evStage(G)})};box.insertBefore(EVB,ref)}
{const h0=hud;hud=function(){h0();try{EVB.textContent='이벤트'+(evAny()?' ●':'')}catch(e){}}}
// 화면 아래 단추 줄에 「도감」 (캐릭터 왼쪽). 메뉴의 「도감」과 같은 창을 연다
{const b=mkEl('button',null,'hbtn');b.id='b3';b.style.cssText='right:240px;bottom:0';b.setAttribute('aria-label','도감');
 b.append(uiIco('icon_dex','<path d="M5 6h9.5c1.4 0 2.5 1 2.5 2.4V27c0-1.2-1.1-2-2.5-2H5z" fill="#e2bd84" stroke="#3a2a1c" stroke-width="1.5" stroke-linejoin="round"/><path d="M27 6h-7.5C18.100 6 17 7 17 8.400V27c0-1.200 1.100-2 2.500-2H27z" fill="#f2e8cf" stroke="#3a2a1c" stroke-width="1.500" stroke-linejoin="round"/><circle cx="22" cy="13" r="2.600" fill="#e2552d" stroke="#3a2a1c" stroke-width="1"/><path d="M8 11h6M8 15h6M8 19h4" stroke="#6b3f1a" stroke-width="1.600" stroke-linecap="round"/>',30),mkEl('span','도감'));
 $('act').append(b);press(b,()=>{audio();if(!B)later(()=>sys(dexWin))})}

/* ----- 도전의 돌탑 -----
 돌바람 마을의 돌탑지기 한울에게 말을 걸어 오른다. 층마다 짐승 무리, 5층마다 수호자. 층 사이에 HP는 돌아오지 않는다.
 져도 잃는 것은 없고 그 자리에서 기운을 되찾는다. 넘은 수호자 층 다음부터 다시 오를 수 있다. 짐승은 대륙의 지역 순서대로 세진다 */
const TWZ=['grass','lake','south','jungle','coast','volcano','cave','dry','sandcave','highland','windcave'].filter(k=>MAPS[k]&&MAPS[k].enc);
const twZone=f=>TWZ[Math.min(TWZ.length-1,Math.floor((f-1)*TWZ.length/TWMAX))],twLv=f=>Math.min(LVMAX,Math.round(3+f*1.175));
const twBp=f=>({sk:[{kind:'atk',w:3},{n:'돌탑 흔들기',kind:'all',m:.8,w:2},{n:'내려찍기',kind:'one',m:1.7,w:2,charge:f>=20?'몸을 크게 젖힌다… 다음 차례에 큰 공격이 온다!':0},...(f>=15?[{n:'으르렁',kind:'all',m:.5,fx:'weak',w:1}]:[])],phase:[{hp:.4,msg:'수호자가 돌탑의 기운을 받아 단단해졌다! 방어가 올랐다.',fx:'wall',t:4}]});
function twFoes(f){const t=MAPS[twZone(f)].enc.t,lv=twLv(f),solo=id=>SP[id].solo||(typeof TIG!='undefined'&&TIG.includes(id));
 if(f%5==0){const top=Math.max(...t.map(e=>rar(e[0]))),id=pick(t.filter(e=>rar(e[0])==top).map(e=>e[0])),b=mk(id,Math.min(LVMAX,lv+1));b.t={hp:2+f*.05,atk:1.1+f*.004};b.name=`${f}층 수호자 ${SP[id].n}`;b.hp=st(b).mhp;return[b]}
 const n=f<3?1:f<12?2:3,tot=t.reduce((s,e)=>s+e[1],0),fs=[];
 for(let i=0;i<n;i++){let r=Math.random()*tot,id=t[0][0];for(const e of t){r-=e[1];if(r<0){id=e[0];break}}if(solo(id)&&fs.some(q=>solo(q.id)))id=t[0][0];const m=mk(id,lv);m.w=1;m.t={hp:1.05+f*.012,atk:1+f*.004};m.hp=st(m).mhp;fs.push(m)}return fs}
const twPend=()=>Object.keys(V35.tower||{}).map(Number).filter(f=>f<=(S.fl.tw|0)&&!S.fl['tr'+f]);
async function twClimb(f){let run=false;
 for(;f<=TWMAX;f++){const gd=f%5==0,foes=twFoes(f),n0=nm(foes[0]);
  const r=await battle(foes,gd,{soft:1,nc:1,area:twZone(f),nocap:'돌탑의 짐승은 길들일 수 없다.',intro:gd?`돌탑 ${f}층. ${n0}${j(n0,'이','가')} 앞을 막아선다!`:`돌탑 ${f}층. 짐승 ${foes.length}마리가 지키고 있다!`,...(gd?{id:'tower',bp:twBp(f),bz:1.7,onWin:async()=>{}}:{})});
  mode='talk';ui();
  if(r!='win'){await talk([r=='lose'?`${f}층에서 쓰러졌다. 한울이 돌탑 밖으로 데리고 나와 기운을 되찾게 해 주었다. (잃은 것은 없다)`:`${f}층에서 물러났다.`]);return}
  const first=f>(S.fl.tw|0),sh=f*(first?8:3);if(first)S.fl.tw=f;S.sh+=sh;const L=[`돌탑 ${f}층을 넘었다!${first?' (새 기록)':''} 조개 +${sh}`],R=(V35.tower||{})[f];
  if(R&&!S.fl['tr'+f]){if(rwOk(R)){S.fl['tr'+f]=1;snd('level');L.push('첫 돌파 보상: '+rwd(R))}else L.push('첫 돌파 보상에 펫이 있는데 둘 자리가 없다. 보관소를 비운 뒤 한울에게 「못 받은 보상 받기」를 고르자.')}
  for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 메뉴 → 이벤트에서 보상을 받자.`);
  save();hud();
  if(f>=TWMAX){await talk([...L,'돌탑 꼭대기에 올랐다!','한울: 꼭대기까지 오른 사람은 네가 처음이란다. 정말 대단하구나.']);return}
  if(run&&!gd&&L.length==1){toast(L[0],1600);await sleep(500);continue}
  await talk(L);log(`다음은 ${f+1}층${(f+1)%5==0?' (수호자)':''}. 나루 HP ${S.hero.hp}/${st(S.hero).mhp}`);const i=await choose(['다음 층으로','쉬지 않고 오른다 (수호자 층까지)','내려간다']);if(i==2)return;run=i==1}}
async function tower35(){S.fl.twv=1;for(;;){const best=S.fl.tw|0,cp=Math.min(TWMAX-5,Math.floor(best/5)*5),pd=twPend();
  log(`한울: 여기는 도전의 돌탑이란다. 층마다 짐승이 지키고, 5층마다 수호자가 있지.\n최고 기록 ${best} / ${TWMAX}층 · 져도 잃는 것은 없지만 층 사이에 HP는 돌아오지 않는다.`);
  const o=['1층부터 오른다'];if(cp>=5)o.push(`${cp+1}층부터 오른다`);if(pd.length)o.push('못 받은 보상 받기');o.push('보상 보기','나간다');const t=o[await choose(o)];
  if(t=='나간다'||t==null)return;
  if(t=='보상 보기'){const T=V35.tower||{};await talk(['한울: 층을 넘을 때마다 조개를 주고, 수호자 층을 처음 넘으면 특별한 선물을 준단다.',Object.keys(T).map(f=>`${f}층: ${rw35Txt(T[f])}${S.fl['tr'+f]?' (받음)':''}`).join('\n')]);continue}
  if(t=='못 받은 보상 받기'){const L=[];for(const f of pd){const R=V35.tower[f];if(rwOk(R)){S.fl['tr'+f]=1;L.push(`${f}층 보상: ${rwd(R)}`)}else L.push(`${f}층 보상은 펫을 둘 자리가 없어 받지 못했다.`)}snd('level');await talk(L);save();hud();continue}
  await twClimb(t.startsWith('1층')?1:cp+1)}}
if(W34.ok){const V=hubAt('start');PALS.tower={k:'elder',skin:'#c98f66',fur:'#6b5a8a',spot:'#f7eeda',hair:'#dcdcdc'};addNpc34('tower','돌탑지기 한울','tower',spot(V[0]-11,V[1]-4,0,12),tower35)}
/* ----- 이벤트 도전 -----
 「이벤트 → 이벤트 도전」에서 고른다. 무리를 차례로 물리치고 마지막 우두머리까지 이기면 깬 것이고, 처음 깨면 펫을 받는다 (표: V35.stages) */
async function evStage(G){const W=G.waves,zone=TWZ[Math.min(TWZ.length-1,Math.floor(G.lv/4.5))];
 for(let i=0;i<W.length;i++){const last=i==W.length-1,ids=W[i].filter(k=>SP[k]),top=last&&ids.length==1,foes=ids.map(k=>{const f=mk(k,Math.min(LVMAX,G.lv+(top?2:0)));f.w=1;{const T=V35.stageT||{hp:1.1,atk:1.02,batk:1.1};f.t=top?{hp:G.hp||2.2,atk:T.batk}:{hp:T.hp,atk:T.atk}}if(top&&G.boss)f.name=G.boss;f.hp=st(f).mhp;return f}),n0=nm(foes[0]);
  const r=await battle(foes,top,{soft:1,nc:1,area:zone,nocap:'이벤트의 짐승은 길들일 수 없다.',intro:top?`${n0}${j(n0,'이','가')} 모습을 드러냈다!`:`「${G.n}」 ${i+1}번째 무리가 몰려온다!`,...(top?{id:'event',bp:twBp(G.lv),bz:1.8,onWin:async()=>{}}:{})});
  mode='menu';ui();
  if(r!='win'){await talk([r=='lose'?'쓰러졌다… 정신을 차려 보니 기운이 돌아와 있다. (잃은 것은 없다. 다시 도전할 수 있다)':'이벤트에서 물러났다.']);return}
  if(!last)await talk([`${i+1}번째 무리를 물리쳤다! (${i+1}/${W.length})`])}
 S.fl['es_'+G.k]=1;const L=[`「${G.n}」${j(G.n,'을','를')} 깼다!`];
 if(!S.fl['er_'+G.k]){if(rwOk(G.rw)){S.fl['er_'+G.k]=1;snd('level');L.push('이벤트 보상: '+rwd(G.rw))}else L.push('보상에 펫이 있는데 둘 자리가 없다. 보관소를 비운 뒤 「이벤트 → 이벤트 도전」에서 「보상 받기」를 누르자.')}
 else if(G.again)L.push('다시 깬 보상: '+rwd(G.again));
 for(const a of achNew())L.push(`업적 「${a[1]}」 달성! 「이벤트 → 업적」에서 보상을 받자.`);
 save();hud();await talk(L)}
// 보스를 처음 물리치면 펫도 받는다. 싸움에 펫이 한 마리만 나서므로 보스 HP를 낮춘다
for(const k in V35.bossPet||{})if(BOSS[k]&&SP[V35.bossPet[k][0]])BOSS[k].first={...BOSS[k].first,pet:[V35.bossPet[k]]};
if(V35.bossHp)for(const k in BOSS)BOSS[k].t={...BOSS[k].t,hp:+(BOSS[k].t.hp*V35.bossHp).toFixed(2)};
for(const k in V35.bossAtk||{})if(BOSS[k])BOSS[k].t={...BOSS[k].t,atk:+(BOSS[k].t.atk*V35.bossAtk[k]).toFixed(3)};
// 아직 말을 걸어 보지 않았으면 한울 머리 위에 느낌표
{const m0=marks;marks=function(){const o=m0();if(!S.fl.twv&&S.pets.length&&!o.has('돌탑지기 한울'))o.set('돌탑지기 한울','new');return o}}

// 켤 때: 받을 선물이 있으면 알린다 (처음 시작한 직후의 안내와 겹치지 않게 촌장의 첫 부탁을 받은 뒤부터)
function post35(){if(S.q>=1&&(!window.LRN39||LRN39.open('event'))&&evAny())setTimeout(()=>toast('받을 수 있는 선물이 있다. 메뉴 → 「이벤트」',4200),3200)}
{const b0=boot;boot=function(){b0();try{post35()}catch(e){}}}
