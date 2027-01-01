/* ---------- 네 원소의 부족: 함께 쓰는 틀 (12-30, 불의 부족 v38_fire.js 에서 떼어 냈다) ----------
   부족 하나는 TR39[글자] 에 적는다: f 불, w 물, e 땅, a 바람. 각 부족 파일(v38_fire.js, v38_water.js)이 trMk(T) 로 이름을 올리고 땅, 사람, 이야기를 만든다
   원소를 고른 새 게임은 그 부족 마을에서 시작해 Lv1~7 이야기를 마치고 돌바람 마을의 「재가 내린 샘」(S.q 3)으로 이어진다. 다른 원소와 하던 저장은 그대로이고, 하던 저장은 「마을 이동」으로 놀러 갈 수 있다
   - 땅은 대륙 지도에 붙지 않은 따로 된 지도다. M.fr39 가 부족 글자. 큰 그림(집, 나무, 바위)은 M.fr 에 [무엇, 자리, 너비]로 적어 두고 trDraw 가 그린다. 막힌 칸은 22(보이지 않음)
   - 그림과 바닥은 그 땅에 있을 때만 받고, 떠나면 비운다 (resource-pack.json 의 "lazy", 바닥은 T.tex)
   저장: S.fl.tr 부족 글자, S.fl.f0 이야기 단계 (0 첫 펫 ~ 8 떠나기, 9 끝), S.fl.fw 첫 사냥에서 이긴 수, S.fl.fs 셋을 모으는 일(비트), S.fl.f0c·f0v 들판과 굴에서 이긴 수, S.fl.f0m 장인에게 재료를 받음, S.fl.fh 돌바람 마을에 처음 닿음, S.fl.fg 불의 부족 하루 한 번
   「레벨 올리기」로 멈춰 세우는 단계는 없다(12-29 사용자). 펫과 장비를 하나씩 받고 쓰는 법을 익히는 가이드 퀘스트(v38_guide.js)와 이야기 속 사냥으로 저절로 레벨이 오른다
   T 에 적는 것: k 글자, id 이동 이름, p 그림 앞 글자, el 원소, nm 부족 이름, vil 마을, vm 마을 지도, land 땅 이름, D 자료, Z 그림 크기, P 사람, pet 첫 펫, home [x,y], fly [x,y], lose [x,y], lost 진 뒤의 글, by 돌바람 대륙으로 갈 때의 글(없으면 배), z1·z2 첫·둘째 들판, maps, capz, tx, tex, bt·rim·inn 들판의 물건, glow, veil, herds, first, rdy, plan(), open(k), isl 세계 지도의 섬, hello */
const TR39=window.TR39={},FR39=window.FR39={},myT=()=>S&&S.fl&&TR39[S.fl.tr]||null,trOn=()=>!!myT()&&(S.fl.f0|0)<9,trS=k=>trOn()&&S.fl.tr==k?S.fl.f0|0:9,frAt=(m=S.map)=>{const M=MAPS[m];return M&&M.fr39&&TR39[M.fr39]||null};
FR39.on=trOn;FR39.s=()=>trOn()?S.fl.f0|0:9;
if(LAND&&W34.ok){
/* ----- 부족 올리기: 그림 이름, 땅과 사람을 만드는 도구 ----- */
globalThis.trMk=T=>{TR39[T.k]=T;T.N={};const Z0=Object.keys(T.Z),P0=Object.keys(T.P),Z=Object.assign(T.Z,T.Z2),P=Object.assign(T.P,T.P2),D=T.D,o_='o_'+T.p+'_'; // Z2, P2: 이야기가 나아가면 쓰는 그림. 마을에 들어올 때 받지 않고 쓸 때 받는다(v38_fire2.js)
 for(const k in Z){const n=o_+k;AT[n]=AT.o_boulder;OBJN[n]=T.vil+' '+k;REFH[n]=Z[k][1]}
 for(const k in P){NPC0[k]=P[k][0];for(const n in AT)if(n.startsWith('h_elder_'))AT['h_'+k+n.slice(7)]=AT[n];REFH['h_'+k]=refH('h_elder')*P[k][1]}
 T.ks=Z0.map(k=>o_+k).concat(P0.map(k=>'h_'+k),T.pet);
 return T.tool={mk0:(id,o)=>{const z=D.zones[id],M=MAPS[id]={fr39:T.k,lock:()=>frAt()!==T,npcs:[],exits:[],fr:[],mix:.62,...T.base,...o};if(z){const t=z.t.filter(e=>SP[e[0]]);M.n=z.n;M.enc={t:t.map(e=>[...e]),lv:[...z.lv],n:[...z.n0],rows:['front','mixed']};ENC0[id]=t.map(e=>[...e])}return M},
  put:(M,k,x,y,w,o={})=>{const r=o.r;if(r)for(let b=0;b<M.m.length;b++)for(let a=0;a<M.m[0].length;a++)if((a-x)**2+(b-y)**2<=r*r)M.m[b][a]=22;M.fr.push({k:o_+k,x,y,s:w/Z[k][0],w,h:Z[k][1]*w/Z[k][0],oy:o.oy!=null?o.oy:r?r*22:4,fl:!!o.fl,gl:o.gl,dd:o.dd||0})},
  man:(M,k,x,y,f)=>{const n={x,y,n:P[k][0],p:{k,...T.doll},f,v34:k};M.npcs.push(n);T.N[k]=n;return n},
  way:(M,L,w=1)=>{for(let i=0;i<L.length-1;i++){const[x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.ceil(Math.hypot(x1-x0,y1-y0)*3)||1;for(let q=0;q<=n;q++){const x=x0+(x1-x0)*q/n,y=y0+(y1-y0)*q/n;for(let b=Math.floor(y-w);b<=y+w;b++)for(let a=Math.floor(x-w);a<=x+w;a++)if((a-x)**2+(b-y)**2<=w*w&&M.m[b]&&M.m[b][a]!=null&&M.m[b][a]!=22)M.m[b][a]=4}}},
  // 집을 둘러싼 고리. L 은 [무엇, 너비], g 는 문 쪽(화면 아래)을 비우는 각
  ring:(M,C,r,n,L,j,g,oy=10)=>{for(let i=0;i<n;i++){const a=(i+.5*(j%2))/n*6.283,da=Math.abs(((a-Math.PI/4+9.4248)%6.283)-Math.PI);if(da<g)continue;const h=hash(i*7+j,j*13+3),[k,w]=L[Math.floor(h*97)%L.length],s=w*(.9+h*.25)/Z[k][0];M.fr.push({k:o_+k,x:C+Math.cos(a)*(r+h*.5),y:C+Math.sin(a)*(r+h*.5),s,w:Z[k][0]*s,h:Z[k][1]*s,oy,fl:h>.5,dd:0,rg:j})}},
  ob:(M,o)=>{M.npcs.push(o);return o},
  // 쉬어 가는 집과 새 석상
  inn:(M,x,y,hy,v,a,b)=>{M.npcs.push({x,y,n:'쉬어 가는 집',ob:'tr_tag',hy,v34:v,f:async()=>{log(a);const i=await choose(['쉬어 간다','펫 보관소','닫기']);if(i==0){healAll();snd('heal');await talk([b]);save();hud()}else if(i==1)await boxWin('쉬어 가는 집')}})},
  bird:(M,x,y,d)=>{const n={x,y,n:'새 석상',ob:'fly36',tall:96,hy:112,fly:T.id,v34:'fly_'+T.id,f:async function(){const id=await flyPick(T.id);if(id)await flyTo(id)}};M.npcs.push(n);V36.fly[T.id]={n:T.vil,d};T36.fly[T.id]={to:T.fly,at:[x,y],npc:n}}}};
/* ----- 들판의 바위와 나무 ----- 테두리에는 큰 것, 안에는 작은 것. 굴의 벽은 v38_world.js 가 그리고, T.cvIn 이 있으면 굴 안의 물건만 바꾼다 */
{const o0=obj;obj=function(c,M,t,x,y,cx,cy,sc){const T=M.fr39&&TR39[M.fr39];if(!T||M.cv39&&(B||t!=1||!T.cvIn))return o0(c,M,t,x,y,cx,cy,sc);if(t!=1)return;const h=hash(x*3+7,y*5+1),w=M.m[0].length,e=M.m.length,A1=([k,W1])=>{const n=`o_${T.p}_${k}`;if(CUST[n])A(c,n,cx,cy+6,W1/T.Z[k][0],hash(y+2,x+9)<.5)};
 if(M.cv39){const wl=(a,b)=>{const q=M.m[b]?.[a];return q===1||q==null};if(!x||!y||x==w-1||y==e-1||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>wl(x+a,y+b)).length>1)return o0(c,M,t,x,y,cx,cy,sc);return x>0&&y>0&&x<w&&y<e?A1(T.cvIn(h)):void 0}
 if(B){const L=M.bt39||T.bt,[k,W1]=L[x%L.length];return A1([k,W1*sc/1.3])}
 if(x<=0||y<=0||x>=w-1||y>=e-1){if((x+y)%2||M.sea39&&(M.sea39(x,y)||M.sea39(x,y-1)))return;return A1((M.rim39||T.rim)(h,M,x,y))}
 return A1((M.inn39||T.inn)(h,M,x,y))}}
/* ----- 집과 큰 물건 ----- */
const trDraw=(L,tm)=>{const M=MAPS[S.map],T=frAt();if(!T)return;const VW=W/ZM,VH=H/ZM,X0=HP37.x,Y0=HP37.y;for(const o of M.fr){if(o.hd&&o.hd())continue;const[cx,cy]=iso(o.x,o.y),X=cx+cam.x,Y=cy+cam.y+o.oy,hw=o.w*.56;if(X<-hw||X>VW+hw||Y<-12||Y>VH+o.h)continue;L.push({d:o.x+o.y+o.dd,f:()=>{if(!CUST[o.k])return;const y=cy+o.oy,hid=o.h>100&&Math.abs(X0-cx)<o.w*.4&&Y0<cy-4&&Y0>y-o.h*.92;if(o.gl&&!reduce)trGlow(T.glow,cx,y+o.gl[0]*.35,o.gl[1],o.gl[2]*(o.h>150&&T.hot?T.hot():1),tm+o.x*70);if(hid)g.globalAlpha=.5;A(g,o.k,cx,y,o.s,o.fl);g.globalAlpha=1;if(T.fx&&!reduce)T.fx(o,cx,y,tm)}})}},
 trGlow=(c,x,y,r,a,tm)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*(.3+.05*Math.sin(tm/170)+.04*Math.sin(tm/73));g.drawImage(glowOf(c),x-r,y-r*.62,r*2,r*1.24);g.restore()};
{const d0=CRW.draw;CRW.draw=(L,tm,vis)=>{if(d0&&!(window.ST40&&ST40.hush))d0(L,tm,vis);trDraw(L,tm)}} // hush: 이야기의 장면을 보는 동안 다른 사냥꾼은 그리지 않는다
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob=='tr_tag')return label(c,n.n,x,y-40);const T=frAt(),f=T&&T.ob&&T.ob[n.ob];return f?f(c,n,x,y,tm):o0(c,n,x,y,tm)}}
{const b0=bake;bake=function(M,t){const r=b0(M,t);if(M.deck39)try{M.deck39(r)}catch(e){console.warn('deck',e)}return r}}
/* ----- 받기와 비우기 ----- */
FR39.tex=(T=frAt())=>!T?Promise.resolve(false):T.txp||(T.txp=Promise.all(T.tex.map(f=>{const n=f.replace(/\..*/,'');return IM[n]?1:uiImg(`${EXTD}textures/${/\./.test(f)?f:f+'.jpg'}`).then(im=>{if(!im)throw n;IM[n]=im})})).then(()=>{for(const k in T.tx){const M=MAPS[k];M.tx=T.tx[k];bkFree(M);M.bp=null;SC.delete('mm'+k)}return true}).catch(e=>{console.warn(T.vil+' 바닥',e);T.txp=null;return false}));
// 넓힌 땅: 그 땅의 그림(M.ks39)과 바닥(M.tex39, 다 받으면 M.tx2 를 깐다)
FR39.land=k=>{const M=MAPS[k];if(!M||!M.ks39)return Promise.resolve();return Promise.all([!M.tx2||M.tx===M.tx2?1:Promise.all(M.tex39.map(n=>IM[n]?1:uiImg(`${EXTD}textures/${n}.jpg`).then(im=>{if(!im)throw n;IM[n]=im}))).then(()=>{if(M.tx!==M.tx2){M.tx=M.tx2;bkFree(M);M.bp=null;SC.delete('mm'+k)}}),...M.ks39.filter(n=>!CUST0[n]).map(n=>extNeed(n))]).catch(e=>console.warn('땅',k,e))};
FR39.load=(ms,T=frAt()||TR39.f,map=S.map)=>Promise.race([Promise.all([FR39.tex(T),FR39.land(map),EXT.mp.then(()=>Promise.all(T.ks.map(k=>extNeed(k)))).catch(()=>{})]),new Promise(r=>setTimeout(r,ms||9000))]);
setInterval(()=>{try{if(!S||!S.map||B)return;const at=frAt();if(at){FR39.tex(at);for(const k of new Set([S.map,...MAPS[S.map].exits.map(e=>e.to)]))FR39.land(k)}for(const q in TR39)for(const k of TR39[q].maps)if(k!=S.map&&MAPS[k].bk)bkFree(MAPS[k]);
 if(LZ!==null&&mode=='map'&&!window.VLBAKE&&!window.BAKE38){let n=0;for(const k in LZ){const m=/^[oh]_([a-z]+)_/.exec(k),T=m&&Object.values(TR39).find(T=>T.p==m[1]);if(!T||T===at)continue;const q=CUST0[k];if(q&&q.ext&&LZU.n-(q.u||0)>34&&n++<6)lzDrop(k)}}}catch(e){}},1500);
/* ----- 드나들기 ----- */
const VEIL=mkEl('div'),VT=mkEl('b');VEIL.id='fr39';VEIL.append(VT);{const e=mkEl('style');e.textContent=`#fr39{position:absolute;inset:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .4s ease;display:flex;align-items:center;justify-content:center}#fr39.on{opacity:1;pointer-events:auto}#fr39 b{font:400 26px 'Jua',sans-serif;color:#fff3d0;letter-spacing:.04em;text-shadow:0 2px 0 rgba(0,0,0,.6)}@media (prefers-reduced-motion:reduce){#fr39{transition:none}}`;document.head.append(e)}stage.append(VEIL);
FR39.go=async function(map,x,y,t,why){path=[];dest=null;held=null;JD=null;if(typeof stopAll=='function')stopAll();autoSet(0);const T=frAt(map);VEIL.style.background=(T||frAt()||TR39.f).veil;VT.textContent=t;VEIL.classList.add('on');snd('warp');await sleep(reduce?80:430);if(T)await FR39.load(0,T,map);
 S.map=map;S.x=S.fx=x;S.y=S.fy=y;if(MAPS[map].land)S.map=zkey(x,y)||map;S.dir=0;S.safe=8;mv=null;fol=null;LZP=null;cam.m=null;miniKey='';save();hud();try{aqUI()}catch(e){}await sleep(reduce?60:420);VEIL.classList.remove('on');await sleep(reduce?40:320);if(why!=null)toast(MAPS[S.map].n+(why?'\n'+why:''),why?3400:1600)};
FR39.veil=(on,T,t='')=>{if(on){VEIL.style.background=(T||TR39.f).veil;VT.textContent=t}VEIL.classList.toggle('on',!!on)};
const byId=id=>Object.values(TR39).find(T=>T.id==id);
{const f0=flyTo;flyTo=async function(k,why){const T=byId(k);if(!T&&FAR40.shut()){toast(FAR40.no,3200);return false}if(!T)return f0(k,why);(S.seen=S.seen||{})[T.id]=1;await FR39.go(T.vm,...T.fly,T.vil,why||'');return true}}
{const f0=flyOpen;flyOpen=k=>{const T=byId(k);return T?S.fl.tr==T.k||S.q>=3:trOn()&&FR39.s()<8?false:f0(k)}}
FR39.here=()=>{const T=frAt();return T&&S.map==T.vm?T.id:null};
const home=FR39.home=()=>{const p=typeof wpt=='function'?wpt(WD.start):[4,10];return landNear(p[0],p[1])};
{const s0=stepTo;stepTo=function(x,y,tm){const M=MAPS[S.map];if(M.fr39){const e=M.exits.find(e=>e.x==x&&e.y==y);if(e&&e.lk&&!e.lk()){path=[];held=null;JD=null;if(window.AQ&&AQ.on)aqStop(e.msg);else say([e.msg]);return}}return s0(x,y,tm)}}
// 지면 마을 한가운데로 돌아온다 (전투가 끝나는 자리에서 부른다)
FR39.lose=a=>{const T=frAt(a);if(!T)return;S.map=T.vm;[S.x,S.y]=T.lose};FR39.lost=a=>{const T=frAt(a);return T?T.lost:''};
/* ----- 이야기 ----- */
// hold: 받은 장비를 바로 장착하지 않는다 (가이드 퀘스트가 직접 장착하게 이끈다)
globalThis.trUp=(n,r,hold)=>{S.fl.f0=n;const w={...r,xp:qXp()};rwd(w);if(!hold)wearUp(w);snd('level');save();hud();try{aqUI()}catch(e){}};
globalThis.trFight=(q,o)=>syFight([q.sp],{lv:Math.max(q.lv-1,Math.min(q.lv+1,S.hero.lv)),hp:q.t.hp,atk:q.t.atk,z:S.map,...o});
// 첫 펫을 받는다
globalThis.trPet=async T=>{if(!S.fl.st0){const p0=ST38.pet;if(SP[T.pet])ST38.pet=T.pet;try{await starterWin()}finally{ST38.pet=p0}}mode='talk';ui()};
// stay: 바로 떠나지 않고 부족의 큰 이야기(v38_fire2.js)로 이어 간다
// 부족 이야기를 마치면 1장 첫머리(첫 사냥, 열매 도둑, 도끼, 대왕 퐁당이, 밀림)를 한 것으로 치고 「재가 내린 샘」부터 이어 간다
globalThis.trDone=async(T,r,stay)=>{r=RG40.rw(r);S.kills=Math.max(S.kills|0,6);S.fl.e1=4;S.fl.thf=4;S.fl.m1=0;S.fl.ms=0;S.fl.mp=0;S.q=Math.max(S.q,3);trUp(9,r);if(stay)return;gotBig({...r},()=>{});await sleep(60);await trAsk(T)};
/* ----- 돌바람은 80레벨에 ----- (2027-01-01) 원소로 시작한 새 게임(S.fl.n80 1. 처음에는 불만이었고 할 일 48 에서 넷 모두)은 네 부족의 이야기를 모두 마치고 레벨 80 이 되어야 돌바람 대륙에 간다. 한 번 열리면 2 가 되어 다시 잠기지 않는다(환생해도). 하던 저장에는 이 값이 없어 전처럼 열려 있다 */
const FAR40=window.FAR40={shut:()=>{const F=S&&S.fl;if(!F||F.n80!=1)return false;if(window.ST40&&F.tr&&ST40.fin(ST40.near(F.tr,-1))&&S.hero.lv>=(window.SS40&&SS40.end||80)){F.n80=2;return false}return true},no:'돌바람 대륙까지는 먼 길이다. 네 부족을 모두 돕고 더 단단해진 다음에 가자.'};
// 자동 진행이 배에 닿았을 때: 할 일이 다른 부족이면(sail) 그리로
FR39.auto=async()=>{const P=FR39.plan();if(!P||!P.sail)return false;await flyTo(P.sail);return true};
// 배에서 갈 곳 고르기. L [[이동 이름, 글], …]. 돌바람은 갈 수 있을 때만. 고르지 않으면 null
FR39.boat=async L=>{log('어디로 갈까?');const st=[['start','돌바람 마을로 간다']],Q=FAR40.shut()?L:S.fl.n80==2?[...st,...L]/* 네 부족을 다 돌고 열린 길이면 맨 위에 */:[...L,...st],i=await choose(Object.assign([...Q.map(q=>q[1]),...(Q.length<4?['더 있다 간다']:[])],{x:-1}));/* 넷이면 좁은 화면에서 다섯째가 잘려 창의 ✕ 로 물러난다 */return Q[i]?Q[i][0]:null};
globalThis.trAsk=async T=>{mode='talk';ui();if(FAR40.shut())return void await talk([FAR40.no]);log(T.ask[0]);const i=AQ.on?0:await choose(['돌바람 마을로 간다','조금 더 있다 간다']);if(i!=0){await talk([T.ask[1]]);return}const p=home();await FR39.go('village',p[0],p[1],'돌바람 마을',null);mode='talk';ui();await trLand(T)};
const trLand=async T=>{if(!S.fl.fh){S.fl.fh=1;save();await talk(T.first3)}};
// 배: 부족 땅의 물가에서 돌바람 대륙으로
setTimeout(()=>{for(const k in TR39)for(const m of TR39[k].maps)for(const e of MAPS[m]&&MAPS[m].exits||[])if(e.boat){const l0=e.lk,m0=e.msg,b0=e.lb;e.lk=()=>(!l0||l0())&&!(FAR40.shut()&&k==S.fl.tr&&!ST40.fin(k));Object.defineProperty(e,'msg',{get:()=>FAR40.shut()&&(!l0||l0())?FAR40.no:m0});Object.defineProperty(e,'lb',{enumerable:true,get:()=>FAR40.shut()?/굴길/.test(b0)?'다른 부족에게 가는 굴길':/나루/.test(b0)?b0:'다른 부족에게 가는 배':b0})}},0);
{const a0=arrive;arrive=function(){const M=MAPS[S.map],T=frAt(),e=T&&M.exits.find(e=>e.boat&&e.x==S.x&&e.y==S.y);if(!e)return a0.apply(this,arguments);path=[];dest=null;held=null;JD=null;mode='talk';ui();const p=home();(async()=>{if(T.sail&&await T.sail(AQ.on)||FAR40.shut()&&(aqStop(FAR40.no),toast(FAR40.no,3000),1)){mode='map';ui();save();idle();return 1}await FR39.go('village',p[0],p[1],T.by||'배를 타고 돌바람 대륙으로',null)})().then(async r=>{if(r)return;mode='talk';ui();if(TR39[S.fl.tr])await trLand(TR39[S.fl.tr]);mode='map';ui();idle();toast('돌바람 마을')})}}
const herdN=T=>T.D.herd;FR39.left=k=>(S.fl[k]|0)<herdN(myT()||TR39.f);FR39.herd=(k,z)=>`${MAPS[z].n}의 짐승 무리 몰아내기 (${Math.min(herdN(myT()),S.fl[k]|0)}/${herdN(myT())})`;
// 셋을 모으는 일
FR39.cnt=()=>{let n=0;for(let i=0;i<3;i++)n+=(S.fl.fs|0)>>i&1;return n};FR39.bit=async(i,a,b)=>{if((S.fl.fs|0)>>i&1)return;await talk(a);S.fl.fs=(S.fl.fs|0)|1<<i;snd('level');save();hud();try{aqUI()}catch(e){}if(FR39.cnt()>=myT().D.need)await talk(b)};
// 첫 사냥과 무리 몰아내기: 이긴 전투를 센다
{const b0=battle;battle=async function(f,boss,opt){const at=S.map,r=await b0(f,boss,opt);if(r!='win'||opt&&opt.id||!trOn())return r;const T=myT(),D=T.D,s=S.fl.f0|0;if(s==1&&at==T.z1&&(S.fl.fw|0)<D.wins){S.fl.fw=(S.fl.fw|0)+1;save();hud();if(S.fl.fw>=D.wins)setTimeout(()=>toast(T.won,2800),700)}
 for(const[q,k,z,l,t,rw]of T.herds)if(s==q&&at==z&&FR39.left(k)){S.fl[k]=(S.fl[k]|0)+1;save();hud();if(!FR39.left(k)){const w={...D.rw[rw],xp:Math.max(qXp(),frTo(l))};rwd(w);wearUp(w);save();hud();setTimeout(()=>{toast(t,2800);gotBar(w)},700)}}return r}}
// 그 레벨까지 모자란 경험치 (한 번에 한 레벨 남짓까지만)
const frTo=n=>{const h=S.hero;let x=-h.xp;for(let l=h.lv;l<n;l++)x+=need(l);return h.lv<n?Math.min(x,Math.round(need(h.lv)*1.4)):0};
// 이야기를 하는 동안 둘째 들판과 굴의 짐승은 나보다 한 레벨 넘게 높지 않다
{const w0=wild;wild=function(M){const fs=w0(M),T=frAt();if(!T||!trOn()||S.map==T.z1)return fs;return fs.map(f=>{if(f.lv<=S.hero.lv+1)return f;const n=mk(f.id,S.hero.lv+1);n.w=1;n.t=f.t;n.hp=st(n).mhp;return n})}}
/* ----- 목표, 화살표, 느낌표, 자동 진행 ----- */
const frMap=n=>Object.keys(MAPS).find(k=>MAPS[k].fr39&&MAPS[k].npcs.includes(n));
FR39.plan=()=>{if(!trOn())return null;const G=window.GD39&&GD39.now();return G||myT().plan(S.fl.f0|0)};FR39.made=()=>{const T=myT();return T&&trOn()?T.made():null};
FR39.near=(M,ob)=>MAPS[M].npcs.filter(q=>q.ob==ob&&!q.hide()).sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y))[0];
// 부족 땅 안에서 다음에 밟을 문. 'land' 는 돌바람 대륙
function frHop(to){if(to!='land'&&MAPS[to]&&MAPS[to].fr39!=MAPS[S.map].fr39)to='land';/* 다른 부족의 땅은 배로 간다 */const Q=[[S.map,null]],seen=new Set([S.map]);for(const[m,f]of Q)for(const e of MAPS[m].exits){const k=MAPS[e.to].fr39?e.to:'land';if(seen.has(k)||e.lk&&!e.lk())continue;seen.add(k);const h=f||e;if(k==to)return h;if(k!='land')Q.push([k,h])}return null}
{const g0=goal;goal=function(){const p=FR39.plan();return p?p.gt||`[${myT().nm}] ${p.txt}`:g0()}}
{const l0=landGuide;landGuide=function(){const T=frAt();if(!T)return l0();const p=FR39.plan()||(!trOn()&&S.fl.tr==T.k&&S.q>=3&&!inC2()?{land:1}:null);if(!p||p.gd&&!p.hunt&&!p.to)return null;const m=p.land?'land':p.hunt||frMap(p.to);return m==S.map?p.to||null:frHop(m)}}
{const m0=marks;marks=function(){const T=frAt();if(!T)return m0();const o=new Map(),p=FR39.plan();if(p&&p.mk){for(const[n,k]of p.mk)o.set(n,k);return o}if(p&&p.to&&p.to.p)o.set(p.to.n,T.rdy.includes(S.fl.f0|0)?'ready':'new');const d=!trOn()&&T.day&&T.day();if(d)o.set(d,'new');return o}}
{const m0=aqMain;aqMain=function(){return FR39.plan()||m0()}}
{const t0=aqTo;aqTo=function(map,x,y,npc){const M=MAPS[S.map],T=map&&MAPS[map]&&MAPS[map].fr39;if(!M.fr39)return T?false:t0(map,x,y,npc);if(T&&map==S.map)return aqWalk(M,x,y,npc);const e=frHop(T?map:'land');return!!e&&aqWalk(M,e.x,e.y)}}
/* ----- 지도 창 ----- 세계 지도의 돌바람 대륙 옆 바다에 부족의 섬을 놓는다. 섬 그림은 게임 그림을 줄여 만든 것(tools/art_v12/island.py, art_v16/island.py) */
FR39.open=k=>{const T=frAt(k);return!!T&&(S.fl.tr==T.k||flyOpen(T.id))&&!!T.open(k)};FR39.n=M=>TR39[M.fr39].land;FR39.know=T=>S.fl.tr==T.k||!!(S.seen&&S.seen[T.id]);
globalThis.trAff=(a,b,c)=>{const[[x0,y0],[u0,v0]]=a,[[x1,y1],[u1,v1]]=b,[[x2,y2],[u2,v2]]=c,D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);return(x,y)=>{const p=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D,q=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D;return[u0+p*(u1-u0)+q*(u2-u0),v0+p*(v1-v0)+q*(v2-v0)]}};
// isl: {src, x, y 지도에서의 자리(0~1), w, h 섬 그림 크기, z 줄이는 배수, vil·cave·name [x,y] 글자 자리, at {지도: (x,y)=>[u,v]}}
{const w0=landWorld;landWorld=function(c){w0(c);if(contOf(MCY)!=1)return;const w=c.width,h=c.height,x=c.getContext('2d'),{lab,dot}=landPen(x,w);for(const q in TR39){const T=TR39[q],I=T.isl;if(!I)continue;if(!I.im){if(!I.p){I.p=uiImg(I.src).then(im=>{I.im=im;if(!im)I.p=null;return im});I.p.then(im=>{if(im&&c.isConnected)landWorld(c)})}continue}
 const X0=I.x*w,Y0=I.y*h,W1=I.w*(I.z||1)/1881*w,H1=I.h*(I.z||1)/1059*h,P=([a,b])=>[X0+a/I.w*W1,Y0+b/I.h*H1],know=FR39.know(T);x.drawImage(I.im,X0,Y0,W1,H1);
 {const[a,b]=P(I.vil);dot(a,b,know?'#ffe066':'rgba(255,255,255,.6)',know?7:5);lab(a,b+24,know?T.vil:'?',know?'#fff':'#efe6d2',know?19:17)}{const[a,b]=P(I.cave),k=T.maps.find(k=>MAPS[k].cave);dot(a,b,FR39.open(k)?'#6fe6ff':'#8a8f96',7);if(know)lab(a,b+25,MAPS[k].n,'#c8f4ff',17)}{const[a,b]=P(I.name);lab(a,b,T.land,I.c||'#ffd98a',21)}
 if(frAt()===T){const[a,b]=P(I.at[S.map](S.x,S.y));dot(a,b,'#fff',10);dot(a,b,'#e2452c',7);lab(a,b-16,'나','#ffe066',22)}}}}
// 「이 지역」: 지금 있는 땅을 실제 바닥과 물건 그림으로 작게 그린다 (굴은 예전 방식)
{const a0=areaMap;areaMap=function(c){const M=MAPS[S.map];if(!M.fr39||M.cave)return a0(c);const mw=M.m[0].length,mh=M.m.length,w=660,k0=w/((mw+mh)*32),h=Math.round((mw+mh)*16*k0+36),k=k0*(M.no39?1.42:1),x=c.getContext('2d');c.width=w;c.height=h;const ox=M.no39?w/2:mh*32*k,oy=M.no39?h/2-(mw+mh)*8*k+14:26,L=[];x.fillStyle=M.bg39||'#241812';x.fillRect(0,0,w,h);x.save();x.translate(ox,oy);x.scale(k,k);x.imageSmoothingEnabled=true;bkAll(M,x);
 for(let y=-1;y<=mh;y++)for(let i=-1;i<=mw;i++)if(M.m[y]?.[i]===1){const[X,Y]=iso(i,y);L.push([i+y,()=>obj(x,M,1,i,y,X,Y,1.3)])}for(const o of M.fr){if(o.rg||o.hd&&o.hd())continue;const[X,Y]=iso(o.x,o.y);L.push([o.x+o.y+o.dd,()=>CUST[o.k]&&A(x,o.k,X,Y+o.oy,o.s,o.fl)])}L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());x.restore();
 const{lab,dot}=landPen(x,w),at=(a,b)=>{const[X,Y]=iso(a,b);return[ox+X*k,oy+Y*k]};for(const e of M.exits){const[X,Y]=at(e.x,e.y);dot(X,Y,'#6fe6ff',8);lab(X,Y<h-40?Y+27:Y-14,e.lb||MAPS[e.to].n,'#c8f4ff',19)}for(const n of M.npcs)if(!(n.hide&&n.hide())){const[X,Y]=at(n.x,n.y);dot(X,Y,n.ob?'#9fe8ff':'#ffe066',n.ob?6:7);lab(X,Y-12,n.n,'#fff',17)}{const[X,Y]=at(S.x,S.y);dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y+30,'나','#ffe066',22)}
 c.setAttribute('role','img');c.setAttribute('aria-label',`${FR39.n(M)} ${M.n} 지도. 지금 동 ${S.x} 남 ${S.y}`)}}
/* ----- 시작 ----- 시작 화면에서 고른 원소의 부족이 있으면 그 마을에서 시작한다 */
const trNew=()=>S.q==0&&!S.fl.tr&&!S.fl.st0&&!S.pets.length&&S.hero.lv==1&&!S.fl.rb&&Array.isArray(S.hero.ea)?Object.values(TR39).find(T=>S.hero.ea[ELK.indexOf(T.el)]>0):null;
{const n0=newGo;newGo=async function(need,ready){const r=await n0(need,ready),T=(need.includes('el')||need.includes('st'))&&trNew();if(T){S.fl.tr=T.k;S.fl.f0=0;if(!window.GDOFF)S.fl.n80=1;(S.seen=S.seen||{})[T.id]=1;mode='talk';ui();await FR39.go(T.vm,...T.home,`${T.land} · ${T.vil}`,null)}return r}}
{const b0=boot;boot=function(){const r=b0.apply(this,arguments);if(frAt())FR39.tex();return r}}
FR39.hello=()=>{const T=myT();return T?say(T.hello):null};
// 다 올린 뒤: 배가 닿는 자리
FR39.ready=T=>{const p=home();for(const k of T.maps)for(const e of MAPS[k].exits)if(e.to=='village'){e.tx=p[0];e.ty=p[1]}};
}
