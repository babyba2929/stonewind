/* ---------- 불의 부족 「잿불 부족」 (12-29, 테스트판) ----------
   불 원소를 고른 새 게임은 돌바람 마을이 아니라 불씨골에서 시작한다. Lv1~7 이야기를 마치면 돌바람 마을로 떠나 「재가 내린 샘」(S.q 3)부터 이어진다. 다른 원소와 하던 저장은 그대로이고, 하던 저장은 「마을 이동」으로 놀러 갈 수 있다
   - 이 땅 전체의 이름은 「불의 땅」. 돌바람 대륙 남동쪽 바다의 섬이다(세계 지도에 나온다). 새 석상이나 잿빛 들 물가의 배로 오간다
   - 땅: fr_vil 불씨골, fr_ash 잿빛 들, fr_creek 불씨 개울, fr_cave·fr_cave2 불숨 굴. 대륙 지도에 붙지 않은 따로 된 지도다(M.fr39). 자료는 data/v38_fire.js
   - 큰 그림(집, 화로, 나무, 바위)은 M.fr 에 [무엇, 자리, 너비]로 적어 두고 frDraw 가 그린다. 막힌 칸은 22(보이지 않음)
   - 그림과 바닥은 이 땅에 있을 때만 받고, 떠나면 비운다 (resource-pack.json 의 "lazy":"fire", 바닥 fr_ash fr_pave 는 frTex)
   저장: S.fl.tr 'f' 불의 부족으로 시작함, S.fl.f0 이야기 단계 (0 성년식 1 첫 사냥 2 불지기 3 불씨 돌 4 대장장이 5 개울의 먹보 6 불숨 굴 7 첫 불 되살리기 8 떠나기 9 끝), S.fl.fw 첫 사냥에서 이긴 수, S.fl.fs 주운 불씨 돌(비트), S.fl.fg 첫 불을 지킨 날,
         S.fl.f0c 불씨 개울에서 이긴 수, S.fl.f0v 불숨 굴에서 이긴 수, S.fl.f0m 모루에게 재료를 받음, S.fl.gd 끝낸 가이드 퀘스트 (v38_guide.js)
   「레벨 올리기」로 멈춰 세우는 단계는 없다(12-29 사용자). 펫과 장비를 하나씩 받고 쓰는 법을 익히는 짧은 퀘스트와 이야기 속 사냥으로 저절로 레벨이 오른다 */
const FRD=window.V38&&V38.fire||null,FRZ={bush:[346,195],chief:[465,469],crack:[409,217],crag:[467,266],gate:[523,386],hearth:[433,405],inn:[446,413],pool:[431,341],rock:[219,114],sapling:[216,294],smith:[458,408],sprout:[158,136],store:[460,407],torch:[157,340],tree:[507,348]},
 FRP={fr_elder:['족장 화롱',1],fr_smithman:['대장장이 모루',1.05],fr_keeper:['불지기 온이',.97],fr_trader:['상인 보따리',1],fr_kid:['꼬마 불티',.8]},FRN={},frAt=(m=S.map)=>!!(MAPS[m]&&MAPS[m].fr39),frOn=()=>!!(FRD&&S&&S.fl&&S.fl.tr=='f'&&(S.fl.f0|0)<9),frS=()=>frOn()?S.fl.f0|0:9;
const FR39=window.FR39={tx:null,on:frOn};
if(FRD&&LAND&&W34.ok){
/* ----- 그림 이름 ----- */
for(const k in FRZ){const n='o_fr_'+k;AT[n]=AT.o_boulder;OBJN[n]='불씨골 '+k;REFH[n]=FRZ[k][1]}
for(const k in FRP){NPC0[k]=FRP[k][0];for(const n in AT)if(n.startsWith('h_elder_'))AT['h_'+k+n.slice(7)]=AT[n];REFH['h_'+k]=refH('h_elder')*FRP[k][1]}
/* ----- 땅 ----- */
const Z=FRD.zones,mk0=(id,o)=>{const z=Z[id],M=MAPS[id]={fr39:1,lock:()=>!frAt(),npcs:[],exits:[],fr:[],mix:.62,gr:'#a89a94',gr2:'#6a5c58',pc:'#8a5a4c',bgm:'grass',tx:['dirt','rock','cpath','lava'],...o};if(z){const t=z.t.filter(e=>SP[e[0]]);M.n=z.n;M.enc={t:t.map(e=>[...e]),lv:[...z.lv],n:[...z.n0],rows:['front','mixed']};ENC0[id]=t.map(e=>[...e])}return M},
 put=(M,k,x,y,w,o={})=>{const r=o.r;if(r)for(let b=0;b<M.m.length;b++)for(let a=0;a<M.m[0].length;a++)if((a-x)**2+(b-y)**2<=r*r)M.m[b][a]=22;M.fr.push({k:'o_fr_'+k,x,y,s:w/FRZ[k][0],w,h:FRZ[k][1]*w/FRZ[k][0],oy:o.oy!=null?o.oy:r?r*22:4,fl:!!o.fl,gl:o.gl,dd:o.dd||0})},
 man=(M,k,x,y,f)=>{const n={x,y,n:FRP[k][0],p:{k,skin:'#e8b58a',fur:'#c2573a',spot:'#f7eeda',hair:'#3a2418'},f,v34:k};M.npcs.push(n);FRN[k]=n;return n},
 way=(M,L,w=1)=>{for(let i=0;i<L.length-1;i++){const[x0,y0]=L[i],[x1,y1]=L[i+1],n=Math.ceil(Math.hypot(x1-x0,y1-y0)*3)||1;for(let q=0;q<=n;q++){const x=x0+(x1-x0)*q/n,y=y0+(y1-y0)*q/n;for(let b=Math.floor(y-w);b<=y+w;b++)for(let a=Math.floor(x-w);a<=x+w;a++)if((a-x)**2+(b-y)**2<=w*w&&M.m[b]&&M.m[b][a]!=null&&M.m[b][a]!=22)M.m[b][a]=4}}};
{const C=18,R=14.2,N=36,m=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>Math.hypot(x-C,y-C)<=R?0:22)),M=mk0('fr_vil',{m,lowlv:12,no39:1,n:FRD.vil,gr:'#c89a5c',gr2:'#8a8a4a',pc:'#8f8378',bgm:'village',mix:.5}),P=(k,x,y,w,o)=>put(M,k,C+x,C+y,w,o);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-C,y-C)<6.4)m[y][x]=4;
 for(const[x,y,w]of[[-6.4,-6.4,1.2],[-7,1.6,1],[1.6,-7,1],[7.4,-2.6,1],[2.6,7.6,.9],[14.6,14.6,1.2]])way(M,[[C,C],[C+x,C+y]],w);
 for(let i=8;i<15;i++)for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]])m[C+i+b][C+i+a]=4; // 문을 지나 밖으로 나가는 길
 P('hearth',0,0,218,{r:2.1,gl:[-120,190,1]});P('chief',-9.2,-9.2,318,{r:2.7});P('smith',-10.7,1.5,262,{r:2.4});P('store',1.5,-10.7,262,{r:2.4});P('inn',10.6,-4.6,262,{r:2.4});
 // 문은 양쪽 기둥 자리만 막는다
 P('gate',11.2,11.2,300,{oy:16,dd:-.6});for(const[a,b]of[[13,9],[14,8],[13,8],[9,13],[8,14],[8,13],[14,9],[9,14]])m[C+b][C+a]=22;
 P('pool',2,11,214,{r:1.9});P('tree',-7.8,8.6,300,{r:1});P('tree',13,3.4,270,{r:.9,fl:1});
 for(const[x,y]of[[-5,-3],[-3,-5],[-6.6,4.6],[4.6,-6.6],[8.8,-.8],[2.6,7],[-2.6,7.4]])P('torch',x,y,46,{r:.4,oy:8,gl:[-86,92,.75]});
 for(const[k,x,y,w,fl]of[['bush',-12.4,-2,92],['bush',-2.2,-12.2,96,1],['sapling',-3.6,-12,78],['bush',5.6,-8.6,84],['sapling',-12,6,76,1],['rock',-5.6,11.2,62],['bush',-4,12,92],['bush',8,9.6,84,1],['rock',6.4,10.6,56],['sapling',12,-.6,80],['bush',12.4,1.2,80],['rock',-6.6,-12,60],['bush',-13,-4.4,80,1],['sapling',5.4,12,84]])P(k,x,y,w,{r:.6,oy:8,fl});
 for(const[x,y]of[[-10.4,-3.2],[-3.2,-8.2],[-8.4,5.6],[5.4,11.6],[9.3,6.8],[-2.4,10.3],[5.7,-11.2],[-5.4,8.2],[10,1]])P('sprout',x,y,34,{dd:-.4});
 // 마을을 둘러싼 분화구 벽과 숲. 문 쪽(화면 아래)은 비운다
 const ring=(r,n,L,j,g)=>{for(let i=0;i<n;i++){const a=(i+.5*(j%2))/n*6.283,da=Math.abs(((a-Math.PI/4+9.4248)%6.283)-Math.PI);if(da<g)continue;const h=hash(i*7+j,j*13+3),[k,w]=L[Math.floor(h*97)%L.length];P(k,Math.cos(a)*(r+h*.5),Math.sin(a)*(r+h*.5),w*(.9+h*.25),{oy:10,fl:h>.5});M.fr[M.fr.length-1].rg=j}};
 ring(15.2,30,[['crag',190],['crag',210],['crack',190],['crag',200]],0,.17);ring(18,25,[['crag',240],['tree',270],['crag',230]],1,.2);ring(21.4,24,[['tree',330],['tree',300],['crag',240]],2,.17);ring(25,26,[['tree',330],['crag',250]],3,.14);
 M.crit=[['neukdae_f',C-5,C+6,0],['neukdae_f',C-7,C+4,3]].filter(q=>SP[q[0]]);M.exits.push({x:C+14,y:C+14,to:'fr_ash',tx:4,ty:18,lk:()=>frS()>0,msg:'혼자 나가면 위험하다. 큰 집 앞의 족장 화롱에게 첫 펫부터 받자.'})}
const deco=M=>{const w=M.m[0].length;for(let y=1;y<M.m.length-1;y++)for(let x=1;x<w-1;x++){const h=hash(x*5+3,y*7+2);if(M.m[y][x]===0&&h<.045&&![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M.m[y+b][x+a]==3))put(M,h<.034?'sprout':'bush',x+(h*400%1-.5)*.5,y,h<.034?34+h*300:46,{dd:-.4})}};
// 잿빛 들의 위쪽은 바다다. 배를 타고 돌바람 대륙으로 건너간다. sea39 는 지도 밖까지 바다인 자리
{const g0=gen(40,24,391,{grass:0,water:0,wall:.05,path:[[3,12],[11,12],[11,7],[23,7],[23,15],[36,15]]}),sea=(i,y)=>y<5.2+Math.sin(i*.5)*1.1-Math.max(0,10-i)*.9,m=[...Array.from({length:6},()=>Array(40).fill(0)),...g0];for(let y=0;y<9;y++)for(let x=0;x<40;x++)if(sea(x,y))m[y][x]=3;else if(y<=6)m[y][x]=x==0||x==39||y==0?1:0;
 const M=mk0('fr_ash',{m,sea39:sea,tx:['cpath','stone','dirt','water']});way(M,[[23,13],[26,12],[27,8]],.6);for(let b=6;b<9;b++)for(let a=25;a<30;a++)if(m[b][a]==1)m[b][a]=0;m[7][27]=4;deco(M);M.fr.push({k:'o_boat',x:28.7,y:5.3,s:1.7,w:130,h:92,oy:0,dd:0},{k:'o_dock_post',x:26,y:6.6,s:1.2,w:30,h:50,oy:0,dd:0});m[7][26]=22;
 M.exits.push({x:3,y:18,to:'fr_vil',tx:29,ty:29},{x:36,y:21,to:'fr_creek',tx:4,ty:8,lk:()=>frS()>=5,msg:'개울 쪽에서 뜨거운 바람이 불어온다. 불씨골의 일을 먼저 끝내자.'},{x:27,y:7,to:'village',tx:0,ty:0,boat:1,lb:'돌바람 대륙 가는 배',lk:()=>frS()>=8,msg:'돌바람 대륙으로 가는 배다. 아직 불씨골에서 할 일이 남아 있다.'})}
{const m=gen(40,24,407,{grass:0,water:0,wall:.05,path:[[3,8],[13,8],[13,14],[28,14],[28,8],[36,8]]}),M=mk0('fr_creek',{m,gr:'#7a6660',gr2:'#5a4a48',tx:['stone','cpath','dirt','lava']});for(let y=0;y<24;y++)for(let x=1;x<39;x++){const c=20+Math.sin(y*.42)*2.6,d=Math.abs(x-c);if(Math.abs(y-14)<=1){if(d<3.4)m[y][x]=4}else if(d<1.7)m[y][x]=3;else if(d<2.8&&m[y][x]==1)m[y][x]=0}
 deco(M);M.exits.push({x:3,y:8,to:'fr_ash',tx:35,ty:21},{x:36,y:8,to:'fr_cave',tx:4,ty:9,st38:2,lk:()=>frS()>=6,msg:'굴 앞을 커다란 먹보 달팽이가 막고 있다.'})}
{const cv=(id,seed,path,o)=>{const m=gen(28,18,seed,{grass:0,water:2,wall:.07,path});for(const[a,b]of[path[0],path[path.length-1]])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(m[b+j][a+i]!=4)m[b+j][a+i]=0;const C=CVT39.fire;return mk0(id,{m,cave:1,cv39:'fire',cs39:true,vig:C[1],gr:C[2],gr2:C[3],pc:C[4],bgm:'cave',tx:['stone','volcanic','cpath','lava'],...o})};
 const A=cv('fr_cave',423,[[3,9],[9,9],[9,4],[18,4],[18,13],[24,13]]),D=cv('fr_cave2',431,[[3,5],[10,5],[10,12],[19,12],[19,7],[23,7]]);
 A.exits.push({x:3,y:9,to:'fr_creek',tx:35,ty:8,st38:1},{x:24,y:13,to:'fr_cave2',tx:4,ty:5,st38:2});D.exits.push({x:3,y:5,to:'fr_cave',tx:23,ty:13,st38:1})}
/* ----- 사람 ----- */
const V=MAPS.fr_vil,ob=(M,o)=>{M.npcs.push(o);return o},last=n=>n.split(' ').pop();
man(V,'fr_elder',12,12,()=>frElder());man(V,'fr_keeper',21,20,()=>frKeeper());man(V,'fr_smithman',10,20,()=>frSmith());man(V,'fr_trader',20,10,async()=>{await shop34('fire')});
man(V,'fr_kid',15,23,async()=>{const s=frS();await talk([s<1?'불티: 오늘 성년식이지? 화롱 할머니가 아까부터 기다리셔!':s<5?'불티: 늑돌이는 불씨골에서만 태어나. 배를 쓸어 주면 꼬리에서 불티가 튀어!':s<7?'불티: 개울 돌다리는 밟아도 안 뜨거워. 용암만 조심하면 돼.':s<9?'불티: 불꽃이 다시 춤춘다! 나도 크면 사냥꾼 할래.':'불티: 밖에 나가면 다른 부족도 있다며? 물 위에 집을 짓는 부족도 있대!'])});
ob(V,{x:25,y:15,n:'쉬어 가는 집',ob:'fr_tag',hy:70,v34:'fr_inn',f:async()=>{log('따뜻한 돌침대와 짐승 우리가 있다.');const i=await choose(['쉬어 간다','펫 보관소','닫기']);if(i==0){healAll();snd('heal');await talk(['따끈한 돌침대에서 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}else if(i==1)await boxWin('쉬어 가는 집')}});
{const n=ob(V,{x:24,y:21,n:'새 석상',ob:'fly36',tall:96,hy:112,fly:'fire',v34:'fly_fire',f:async function(){const id=await flyPick('fire');if(id)await flyTo(id)}});V36.fly.fire={n:FRD.vil,d:'바다 건너 불의 땅, 잿불 부족의 마을. 하루 한 번 「첫 불 지키기」'};if(V36.fly.start)V36.fly.start.d='네 부족이 만나는 가운데 땅. 촌장, 병원, 상점, 은행이 있다';T36.fly.fire={to:[21,23],at:[n.x,n.y],npc:n}}
// 불씨 돌 셋, 개울의 먹보, 굴의 어미
[[9,23],[17,10],[30,24]].forEach(([x,y],i)=>{const at=cvSpot(MAPS.fr_ash,x,y);if(at)ob(MAPS.fr_ash,{x:at[0],y:at[1],n:'불씨 돌',ob:'fr_stone',hy:56,v34:'fr_st'+i,st:i,f:()=>frStone(i),hide:()=>frS()!=3||(S.fl.fs|0)>>i&1})});
{const q=FRD.glut,at=cvSpot(MAPS.fr_creek,33,9,{path:0})||[33,9];FRN.glut=ob(MAPS.fr_creek,{x:at[0],y:at[1],n:'먹보 달팽이',mon:q.sp,ms:2.4,lh:86,v34:'fr_glut',f:()=>frGlut(),hide:()=>frS()!=5})}
{const q=FRD.mother,at=cvSpot(MAPS.fr_cave2,22,8,{path:0})||[22,8];FRN.mother=ob(MAPS.fr_cave2,{x:at[0],y:at[1],n:'성난 뿔풍이',mon:q.sp,ms:2.4,lh:96,v34:'fr_mother',f:()=>frMother(),hide:()=>frS()!=6})}
V34.shop.fire=FRD.shop;
/* ----- 들판의 바위와 나무 ----- 테두리에는 큰 것, 안에는 작은 것 */
{const o0=obj;obj=function(c,M,t,x,y,cx,cy,sc){if(!M.fr39||M.cv39)return o0(c,M,t,x,y,cx,cy,sc);if(t!=1)return;const h=hash(x*3+7,y*5+1),w=M.m[0].length,e=M.m.length,A1=(k,W1)=>{const n='o_fr_'+k;if(CUST[n])A(c,n,cx,cy+6,W1/FRZ[k][0],hash(y+2,x+9)<.5)};
 if(B)return A1(['rock','sapling','crag','bush','rock','crack','sapling','rock','bush'][x%9],[70,86,150,100,64,130,80,74,96][x%9]*sc/1.3);
 if(x<=0||y<=0||x>=w-1||y>=e-1){if((x+y)%2||M.sea39&&(M.sea39(x,y)||M.sea39(x,y-1)))return;return A1(h<.42?'crag':h<.56?'crack':'tree',h<.56?168+h*80:210+h*50)}
 return h<.3?A1('rock',74):h<.5?A1('sapling',84):h<.72?A1('bush',94):h<.88?A1('crack',118):A1('crag',132)}}
/* ----- 집과 화로 ----- */
const frDraw=(L,tm)=>{const M=MAPS[S.map];if(!M.fr39)return;const VW=W/ZM,VH=H/ZM,X0=HP37.x,Y0=HP37.y;for(const o of M.fr){const[cx,cy]=iso(o.x,o.y),X=cx+cam.x,Y=cy+cam.y+o.oy,hw=o.w*.56;if(X<-hw||X>VW+hw||Y<-12||Y>VH+o.h)continue;L.push({d:o.x+o.y+o.dd,f:()=>{if(!CUST[o.k])return;const y=cy+o.oy,hid=o.h>100&&Math.abs(X0-cx)<o.w*.4&&Y0<cy-4&&Y0>y-o.h*.92;if(o.gl&&!reduce)frGlow(cx,y+o.gl[0]*.35,o.gl[1],o.gl[2]*(o.h>150?frHot():1),tm+o.x*70);if(hid)g.globalAlpha=.5;A(g,o.k,cx,y,o.s,o.fl);g.globalAlpha=1;if(o.k=='o_fr_hearth'&&!reduce&&frHot()>.6)frSpark(cx,y-108,tm)}})}},
 frHot=()=>{const s=frS();return s>1&&s<8?.35:1},
 frGlow=(x,y,r,a,tm)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*(.3+.05*Math.sin(tm/170)+.04*Math.sin(tm/73));g.drawImage(glowOf('255,140,50'),x-r,y-r*.62,r*2,r*1.24);g.restore()},
 frSpark=(x,y,tm)=>{for(let i=0;i<9;i++){const p=((tm/(1500+i*110)+i*.37)%1+1)%1,a=x+Math.sin(tm/420+i*2.1)*(8+p*20)+(hash(i,3)-.5)*56,b=y-p*92;g.globalAlpha=Math.sin(p*Math.PI)*.95;g.fillStyle=i%3?'#ffb53c':'#ffe88a';const z=2.6*(1-p*.5);g.fillRect(a-z/2,b-z/2,z,z)}g.globalAlpha=1};
{const d0=CRW.draw;CRW.draw=(L,tm,vis)=>{d0&&d0(L,tm,vis);frDraw(L,tm)}}
{const o0=obDraw;obDraw=function(c,n,x,y,tm){if(n.ob=='fr_tag')return label(c,n.n,x,y-40);if(n.ob=='fr_stone'){if(CUST.o_fr_crack)A(c,'o_fr_crack',x,y+6,104/FRZ.crack[0]);const a=reduce?.6:.5+.5*Math.sin(tm/300);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3+.3*a;c.drawImage(glowOf('255,150,50'),x-46,y-52,92,74);c.restore();label(c,n.n,x,y-58);return}return o0(c,n,x,y,tm)}}
/* ----- 받기와 비우기 ----- */
const TX={fr_vil:['dirt','rock','fr_pave','lava'],fr_ash:['fr_ash','stone','cv_firep',IM.sea?'sea':'water'],fr_creek:['stone','fr_ash','cv_firep','lava']},KS=Object.keys(FRZ).map(k=>'o_fr_'+k).concat(Object.keys(FRP).map(k=>'h_'+k),'neukdae_f');
FR39.tex=()=>FR39.tx||(FR39.tx=Promise.all(['fr_ash','fr_pave','cv_firep'].map(n=>IM[n]?1:uiImg(`${EXTD}textures/${n}.jpg`).then(im=>{if(!im)throw n;IM[n]=im}))).then(()=>{for(const k in TX){const M=MAPS[k];M.tx=TX[k];M.bk=M.bp=null;SC.delete('mm'+k)}return true}).catch(e=>{console.warn('불씨골 바닥',e);FR39.tx=null;return false}));
FR39.load=ms=>Promise.race([Promise.all([FR39.tex(),EXT.mp.then(()=>Promise.all(KS.map(k=>extNeed(k)))).catch(()=>{})]),new Promise(r=>setTimeout(r,ms||9000))]);
setInterval(()=>{try{if(!S||!S.map||B)return;const at=frAt();if(at)FR39.tex();for(const k of['fr_vil','fr_ash','fr_creek','fr_cave','fr_cave2'])if(k!=S.map&&MAPS[k].bk){MAPS[k].bk.c.width=1;MAPS[k].bk=null}
 if(!at&&LZ!==null&&mode=='map'&&!window.VLBAKE&&!window.BAKE38){let n=0;for(const k in LZ){if(!/^(o|h)_fr_/.test(k))continue;const q=CUST0[k];if(q&&q.ext&&LZU.n-(q.u||0)>34&&n++<6)lzDrop(k)}}}catch(e){}},1500);
/* ----- 드나들기 ----- */
const VEIL=mkEl('div'),VT=mkEl('b');VEIL.id='fr39';VEIL.append(VT);{const e=mkEl('style');e.textContent=`#fr39{position:absolute;inset:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .4s ease;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 62%,#b4431c 0%,#5c1d10 45%,#1c0a08 100%)}#fr39.on{opacity:1;pointer-events:auto}#fr39 b{font:400 26px 'Jua',sans-serif;color:#ffd98a;letter-spacing:.04em;text-shadow:0 2px 0 #3a1208}@media (prefers-reduced-motion:reduce){#fr39{transition:none}}`;document.head.append(e)}stage.append(VEIL);
FR39.go=async function(map,x,y,t,why){path=[];dest=null;held=null;JD=null;if(typeof stopAll=='function')stopAll();autoSet(0);VT.textContent=t;VEIL.classList.add('on');snd('warp');await sleep(reduce?80:430);if(MAPS[map].fr39)await FR39.load();
 S.map=map;S.x=S.fx=x;S.y=S.fy=y;if(MAPS[map].land)S.map=zkey(x,y)||map;S.dir=0;S.safe=8;mv=null;fol=null;LZP=null;cam.m=null;miniKey='';save();hud();try{aqUI()}catch(e){}await sleep(reduce?60:420);VEIL.classList.remove('on');await sleep(reduce?40:320);if(why!=null)toast(MAPS[S.map].n+(why?'\n'+why:''),why?3400:1600)};
{const f0=flyTo;flyTo=async function(k,why){if(k!='fire')return f0(k,why);S.seen.fire=1;const[x,y]=T36.fly.fire.to;await FR39.go('fr_vil',x,y,'불씨골',why||'');return true}}
{const f0=flyOpen;flyOpen=k=>k=='fire'?S.fl.tr=='f'||S.q>=3:frOn()&&frS()<8?false:f0(k)}
const home=()=>{const p=typeof wpt=='function'?wpt(WD.start):[4,10];return landNear(p[0],p[1])};{const e=MAPS.fr_ash.exits.find(e=>e.to=='village'),p=home();e.tx=p[0];e.ty=p[1]}
{const s0=stepTo;stepTo=function(x,y,tm){const M=MAPS[S.map];if(M.fr39){const e=M.exits.find(e=>e.x==x&&e.y==y);if(e&&e.lk&&!e.lk()){path=[];held=null;JD=null;if(window.AQ&&AQ.on)aqStop(e.msg);else say([e.msg]);return}}return s0(x,y,tm)}}
// 지면 첫 불 곁으로 돌아온다 (전투가 끝나는 자리에서 부른다)
FR39.lose=a=>{if(!MAPS[a]||!MAPS[a].fr39)return;S.map='fr_vil';S.x=20;S.y=22};
/* ----- 이야기 ----- */
// hold: 받은 장비를 바로 장착하지 않는다 (가이드 퀘스트가 직접 장착하게 이끈다)
function frUp(n,r,hold){S.fl.f0=n;const w={...r,xp:qXp()};rwd(w);if(!hold)wearUp(w);snd('level');save();hud();try{aqUI()}catch(e){}}
const frFight=(q,o)=>syFight([q.sp],{lv:Math.max(q.lv-1,Math.min(q.lv+1,S.hero.lv)),hp:q.t.hp,atk:q.t.atk,z:S.map,...o});
async function frElder(){const s=frS();
 if(s==0){await talk(['화롱: 왔구나, 나루야. 오늘은 네가 사냥꾼이 되는 날이란다.','화롱: 우리 잿불 부족은 세상의 「첫 불」을 지켜 왔지. 저 화로의 불이 바로 그 불이야.','화롱: 이 늑돌이가 너와 함께 불을 지키고 싶다는구나.']);if(!S.fl.st0){const p0=ST38.pet;if(SP[FRD.pet])ST38.pet=FRD.pet;try{await starterWin()}finally{ST38.pet=p0}}mode='talk';ui();
  await talk(['화롱: 좋은 눈빛이구나. 나무 몽둥이와 가죽옷을 가방에 넣어 두었다. 둘 다 장착하고 나서거라.',`화롱: 아래쪽 뼈 문을 나서면 잿빛 들이란다. ${FRD.wins}번만 이기고 돌아오너라.`]);S.fl.f0=1;S.fl.fw=0;save();tip('mark')}
 else if(s==1){if((S.fl.fw|0)<FRD.wins)await talk([`화롱: 잿빛 들에서 늑돌이와 손발을 맞춰 보거라. (${S.fl.fw|0}/${FRD.wins})`]);else{await talk(['화롱: 벌써 이만큼 해냈구나! 장하다. 이제 몽둥이 대신 이 돌도끼를 쓰거라.','휘익… 화로의 불길이 갑자기 잦아들었다.','화롱: 이런, 첫 불이 약해지다니… 태어나 처음 보는 일이야. 불지기 온이에게 가 보거라. 화로 곁에 있을 게다.']);frUp(2,FRD.rw.hunt);gotBar(FRD.rw.hunt)}}
 else if(s==8){await talk(['화롱: 첫 불이 되살아났구나! 네가 해냈어, 나루야.','화롱: 하지만 불기운을 끌어간 것은 따로 있다. 붉은 산의 주인 타오름이 깨어나 온 땅의 불기운을 모으고 있어.','화롱: 바다 건너 돌바람 마을로 가거라. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 게다.']);
  S.kills=Math.max(S.kills|0,6);S.fl.e1=4;S.fl.thf=4;S.fl.m1=0;S.fl.ms=0;S.fl.mp=0;S.q=Math.max(S.q,3);frUp(9,FRD.rw.leave);gotBig({...FRD.rw.leave},()=>{});await sleep(60);await frAsk()}
 else if(s==9&&S.fl.tr=='f')await frAsk();
 else if(s==9)await talk(['화롱: 먼 길을 왔구나. 여기는 잠든 화산 속 불씨골, 잿불 부족의 마을이란다.','화롱: 밤이면 짐승들이 첫 불을 노린단다. 불지기 온이를 도와주면 고맙겠구나.']);
 else await talk([['','','화롱: 불지기 온이가 화로 곁에 있을 게다.','화롱: 온이가 말한 불씨 돌은 잿빛 들에 있단다.','화롱: 대장장이 모루에게 들렀느냐? 집 왼쪽에 있단다.','화롱: 불씨 개울은 잿빛 들 끝에 있다. 먹보 달팽이를 조심하거라.','화롱: 불숨 굴 안쪽으로 가 보거라. 약초를 넉넉히 챙기고.','화롱: 어서 온이에게 불숨을 가져다주거라!'][s]]);save()}
async function frAsk(){mode='talk';ui();log('화롱: 돌바람 마을까지 하얀 새가 데려다줄 게다. 떠날 준비가 되었느냐?');const i=AQ.on?0:await choose(['돌바람 마을로 간다','조금 더 있다 간다']);if(i!=0){await talk(['화롱: 준비가 되면 말하거라. 「새 석상」이나 잿빛 들 물가의 배로도 갈 수 있단다.']);return}const p=home();await FR39.go('village',p[0],p[1],'돌바람 마을',null);mode='talk';ui();await frLand()}
async function frLand(){if(!S.fl.fh){S.fl.fh=1;save();await talk(['돌바람 대륙의 돌바람 마을. 네 원소의 부족이 만나는 가운데 땅이다.','화롱 할머니의 말대로 이곳 하늘에도 붉은 산의 재가 날린다. 먼저 약초꾼을 찾아가 보자.','불의 땅에는 새 석상이나 메뉴의 「마을 이동」으로 언제든 돌아갈 수 있다.'])}}
// 배: 잿빛 들의 물가에서 돌바람 대륙으로
{const a0=arrive;arrive=function(){const M=MAPS[S.map],e=M.fr39&&M.exits.find(e=>e.boat&&e.x==S.x&&e.y==S.y);if(!e)return a0.apply(this,arguments);path=[];dest=null;held=null;JD=null;mode='talk';ui();FR39.go('village',e.tx,e.ty,'배를 타고 돌바람 대륙으로',null).then(async()=>{mode='talk';ui();if(S.fl.tr=='f')await frLand();mode='map';ui();idle();toast('돌바람 마을')})}}
async function frKeeper(){const s=frS();
 if(s==2){await talk(['온이: 큰일이야, 첫 불이 자꾸 작아져. 장작을 아무리 넣어도 소용없어.',`온이: 잿빛 들에 빛이 새어 나오는 「불씨 돌」이 있어. ${FRD.need}개만 찾아다 줄래?`,'온이: 이제 전투가 손에 익었지? 「자동」을 켜면 펫과 알아서 싸울 수 있어. 가는 길에 짐승도 한 마리 더 벗으로 삼아 봐!']);S.fl.f0=3;S.fl.fs=0;snd('buy');save();hud();try{aqUI()}catch(e){}return}
 if(s==3){const n=frCnt();if(n<FRD.need)await talk([`온이: 불씨 돌은 잿빛 들에서 붉게 빛나고 있어. (${n}/${FRD.need})`]);else{await talk(['온이: 고마워! 자, 넣는다…','불씨 돌이 화로 안에서 타닥타닥 튀었다. 하지만 불꽃은 조금밖에 자라지 않았다.','온이: 이걸로는 며칠뿐이야. 불숨 굴에서 올라오던 뜨거운 바람이 끊긴 게 틀림없어.','온이: 굴로 가려면 개울을 건너야 해. 먼저 모루 아저씨에게 새 도끼를 부탁해!']);frUp(4,gOwn('arm','hide')?FRD.rw.stone:{...FRD.rw.stone,gear:[['arm','hide']]})}return}
 if(s==7){await talk(['온이: 그게 「불숨」이야? 따뜻하다… 화로에 넣어 볼게!','화아악! 불길이 하늘 높이 솟구쳤다.','온이: 살아났어! 첫 불이 살아났어! 어서 화롱 할머니께 알려 드려!']);snd('elfire');frUp(8,FRD.rw.mother);return}
 if(s<9){await talk([s<2?'온이: 난 첫 불을 지키는 온이야. 다치면 언제든 불 곁으로 와. 따뜻해지면 금방 나을 거야.':'온이: 조심해서 다녀와. 불은 내가 지키고 있을게.']);healAll();snd('heal');await talk(['첫 불의 온기로 모두 기운을 되찾았다!']);save();hud();return}
 for(;;){const dn=S.fl.fg==today();log(`온이: ${dn?'오늘은 덕분에 첫 불이 무사해. 내일 또 부탁할게!':'밤만 되면 짐승들이 첫 불을 노리고 몰려와. 오늘도 도와줄래?'}`);const i=await choose([{t:dn?'첫 불 지키기 (내일 다시)':'첫 불 지키기 (하루 한 번)',dis:dn},'불 곁에서 쉰다','닫기']);if(i==0){await frGuard();return}if(i==1){healAll();snd('heal');await talk(['첫 불의 온기로 모두 기운을 되찾았다!']);save();hud();continue}return}}
async function frSmith(){if(frS()==4){if(!S.fl.f0m&&!gOwn('wep','flintaxe')){await talk(['모루: 온이가 보냈다고? 어디 보자… 이 도끼로는 어림도 없지.','모루: 재료는 내가 주마. 사냥꾼이라면 제 무기는 제 손으로 두드릴 줄 알아야지!']);S.fl.f0m=1;rwd(FRD.rw.make);snd('buy');save();hud();gotBar(FRD.rw.make);try{aqUI()}catch(e){}}if(!gOwn('wep','flintaxe'))await craftWin('모루','wep');mode='talk';ui();await frMade();return}await forgeWin('모루')}
// 부싯돌 도끼를 만들었으면 다음 이야기로 (퀘스트 칸에서 연 제작 창을 닫을 때도 부른다)
async function frMade(){if(frS()!=4||!gOwn('wep','flintaxe'))return;await talk(['모루: 하하, 첫 솜씨치고 훌륭하구나!','모루: 개울 건너 굴 앞에 먹보 달팽이가 눌러앉았다. 불씨를 찾는 짐승들까지 몰려들어 야단이야.','모루: 개울의 짐승 무리부터 몰아내고, 먹보도 쫓아내 다오.']);frUp(5,FRD.rw.axe);gotBar(FRD.rw.axe)}
const frWin=(k,z)=>`${MAPS[z].n}의 짐승 무리 몰아내기 (${Math.min(FRD.herd,S.fl[k]|0)}/${FRD.herd})`,frLeft=k=>(S.fl[k]|0)<FRD.herd;
const frCnt=()=>{let n=0;for(let i=0;i<3;i++)n+=(S.fl.fs|0)>>i&1;return n};
async function frStone(i){if(frS()!=3||(S.fl.fs|0)>>i&1)return;await talk(['돌 틈에서 따뜻한 불씨 돌을 꺼냈다!']);S.fl.fs=(S.fl.fs|0)|1<<i;snd('level');save();hud();try{aqUI()}catch(e){}if(frCnt()>=FRD.need)await talk(['불씨 돌을 다 모았다. 온이에게 가져다주자.'])}
async function frGlut(){if(frS()!=5)return;if(frLeft('f0c')){await talk([`먹보 달팽이 둘레에 짐승들이 잔뜩 몰려 있다. 개울의 짐승부터 몰아내자. (${S.fl.f0c|0}/${FRD.herd})`]);return}await talk(['커다란 달팽이가 용암 가의 불씨를 우물우물 먹고 있다.']);if(!await frFight(FRD.glut,{bz:2.1,name:'먹보 달팽이',it:'먹보 달팽이가 껍데기를 세웠다!',sk:[{kind:'atk',w:3},{n:'불씨 뱉기',kind:'all',m:.7,w:1},{n:'껍데기 굴리기',kind:'one',m:1.4,charge:'껍데기 속으로 쏙 들어간다…',w:1}]})){await talk(['달팽이가 다시 불씨를 먹기 시작했다. 체력을 채우고 다시 오자.']);return}
 await talk(['달팽이는 불씨를 토해 내고 느릿느릿 개울로 돌아갔다.','굴 안에서 구슬픈 울음소리가 들려온다…']);frUp(6,FRD.rw.glut,1);gotBar(FRD.rw.glut)}
async function frMother(){if(frS()!=6)return;if(frLeft('f0v')){await talk([`굴 안에 짐승 떼가 가득해 다가갈 수 없다. 불숨 굴의 짐승부터 몰아내자. (${S.fl.f0v|0}/${FRD.herd})`]);return}await talk(['굴이 무너져 바람길이 막혔다. 그 앞에서 뿔풍이가 거칠게 울부짖는다.','돌 더미 아래 새끼가 갇혀 있다! 하지만 어미는 다가오는 모두를 적으로 여긴다.']);if(!await frFight(FRD.mother,{bz:2.2,name:'성난 뿔풍이',it:'성난 뿔풍이가 땅을 박찼다!',sk:[{kind:'atk',w:3},{n:'뜨거운 콧김',kind:'all',m:.75,w:1},{n:'큰 뿔 들이받기',kind:'one',m:1.5,charge:'뿔을 낮추고 힘을 모은다…',w:1}]})){await talk(['어미 뿔풍이는 아직도 새끼 곁을 지키고 있다. 체력을 채우고 다시 오자.']);return}
 await talk(['지친 어미가 주저앉았다. 나루와 늑돌이는 함께 돌 더미를 치웠다.','새끼가 어미 품으로 달려간다. 막혔던 굴에서 뜨거운 바람이 화악 불어왔다!','어미 뿔풍이가 고개를 숙이고 붉게 빛나는 숨결 하나를 내밀었다. 「불숨」을 받았다!']);S.fl.f0=7;healAll();save();hud();try{aqUI()}catch(e){}
 log('불씨골로 돌아갈까?');if(AQ.on||await choose(['바로 돌아간다','걸어서 간다'])==0)await FR39.go('fr_vil',21,22,'불씨골',null)}
// 첫 불 지키기: 하루 한 번, 세 무리. 무리 사이에 조금 쉰다. 지면 그날 다시 할 수 있다
async function frGuard(){const G=FRD.guard,L=G.t.filter(k=>SP[k]),lv=Math.max(5,S.hero.lv);for(let i=0;i<G.n.length;i++){const f=Array.from({length:G.n[i]},()=>pick(L));if(!await syFight(f,{lv:lv-2+(i>1?1:0),hp:G.hp+lv/150,atk:G.atk+lv/400,z:'fr_vil',it:`${i+1}번째 무리가 첫 불로 달려든다!`,name:'첫 불을 노리는 무리'})){S.map='fr_vil';await talk(['온이: 괜찮아? 불은 내가 지켰어. 숨 돌리고 다시 해 보자.']);return}for(const u of[S.hero,...S.pets])if(u.hp>0){const m=st(u).mhp;u.hp=Math.min(m,Math.round(u.hp+m*G.heal))}hud()}
 S.fl.fg=today();const w={...G.rw,sh:G.sh*lv,xp:Math.round(qXp()*.6)};rwd(w);snd('level');save();hud();await talk(['온이: 해냈다! 첫 불이 한 번도 흔들리지 않았어. 이건 부족의 선물이야.']);let g=null;if(!S.dex[FRD.pet]&&SP[FRD.pet]&&(g=petGive(FRD.pet,1))){save();hud();await talk(['꼬리에 불티를 단 늑돌이 한 마리가 졸졸 따라온다. 함께 가고 싶은 모양이다!'])}gotBig(g?{...w,pet:[[FRD.pet,1]]}:w,()=>{})}
// 첫 사냥: 이긴 전투를 센다
{const b0=battle;battle=async function(f,boss,opt){const at=S.map,r=await b0(f,boss,opt);if(r=='win'&&frS()==1&&at=='fr_ash'&&!(opt&&opt.id)&&(S.fl.fw|0)<FRD.wins){S.fl.fw=(S.fl.fw|0)+1;save();hud();if(S.fl.fw>=FRD.wins)setTimeout(()=>toast('손발이 척척 맞는다! 족장 화롱에게 돌아가자.',2800),700)}
 if(r=='win'&&!(opt&&opt.id))for(const[s,k,z,l,t]of[[5,'f0c','fr_creek',4,'개울이 조용해졌다! 이제 먹보 달팽이를 쫓아내자.'],[6,'f0v','fr_cave',6,'짐승 떼가 물러났다! 굴 안쪽으로 가 보자.']])if(frS()==s&&at==z&&frLeft(k)){S.fl[k]=(S.fl[k]|0)+1;save();hud();if(!frLeft(k)){const w={...FRD.rw[k=='f0c'?'fc':'fv'],xp:Math.max(qXp(),frTo(l))};rwd(w);wearUp(w);save();hud();setTimeout(()=>{toast(t,2800);gotBar(w)},700)}}return r}}
// 그 레벨까지 모자란 경험치 (한 번에 한 레벨 남짓까지만)
const frTo=n=>{const h=S.hero;let x=-h.xp;for(let l=h.lv;l<n;l++)x+=need(l);return h.lv<n?Math.min(x,Math.round(need(h.lv)*1.4)):0};
// 이야기를 하는 동안 개울과 굴의 짐승은 나보다 한 레벨 넘게 높지 않다
{const w0=wild;wild=function(M){const fs=w0(M);if(!frOn()||!/^fr_(creek|cave)/.test(S.map))return fs;return fs.map(f=>{if(f.lv<=S.hero.lv+1)return f;const n=mk(f.id,S.hero.lv+1);n.w=1;n.t=f.t;n.hp=st(n).mhp;return n})}}
/* ----- 목표, 화살표, 느낌표, 자동 진행 ----- */
const frMap=n=>Object.keys(MAPS).find(k=>MAPS[k].fr39&&MAPS[k].npcs.includes(n));
function frPlan(){const s=frS(),N=FRN,to=(n,txt,o)=>({to:n,txt,...o}),G=window.GD39&&GD39.now();if(G)return G;switch(s){case 0:return to(N.fr_elder,'족장 화롱에게 가기');case 1:return(S.fl.fw|0)<FRD.wins?{hunt:'fr_ash',txt:`잿빛 들에서 짐승과 싸워 이기기 (${S.fl.fw|0}/${FRD.wins})`}:to(N.fr_elder,'족장 화롱에게 돌아가기');case 2:return to(N.fr_keeper,'불지기 온이에게 가기');
  case 3:{const n=MAPS.fr_ash.npcs.filter(q=>q.ob=='fr_stone'&&!q.hide()).sort((a,b)=>Math.hypot(a.x-S.x,a.y-S.y)-Math.hypot(b.x-S.x,b.y-S.y))[0];return n&&frCnt()<FRD.need?to(n,`잿빛 들에서 불씨 돌 찾기 (${frCnt()}/${FRD.need})`):to(N.fr_keeper,'온이에게 불씨 돌 가져다주기')}
  case 4:return to(N.fr_smithman,'대장장이 모루에게 가기');case 5:return frLeft('f0c')?{hunt:'fr_creek',txt:frWin('f0c','fr_creek')}:to(N.glut,'불씨 개울의 먹보 달팽이 쫓아내기',{boss:1});case 6:return frLeft('f0v')?{hunt:'fr_cave',txt:frWin('f0v','fr_cave')}:to(N.mother,'불숨 굴 안쪽 살펴보기',{boss:1});case 7:return to(N.fr_keeper,'온이에게 불숨 가져다주기');case 8:return to(N.fr_elder,'족장 화롱에게 알리기')}return null}
FR39.plan=frPlan;FR39.made=frMade;FR39.s=frS;FR39.guard=frGuard;
// 불의 땅 안에서 다음에 밟을 문. 'land' 는 돌바람 대륙
function frHop(to){const Q=[[S.map,null]],seen=new Set([S.map]);for(const[m,f]of Q)for(const e of MAPS[m].exits){const k=MAPS[e.to].fr39?e.to:'land';if(seen.has(k)||e.lk&&!e.lk())continue;seen.add(k);const h=f||e;if(k==to)return h;if(k!='land')Q.push([k,h])}return null}
{const g0=goal;goal=function(){const p=frOn()&&frPlan();return p?`[불의 부족] ${p.txt}`:g0()}}
{const l0=landGuide;landGuide=function(){if(!frAt())return l0();const p=frOn()?frPlan():S.fl.tr=='f'&&S.q>=3&&!inC2()?{land:1}:null;if(!p||p.gd&&!p.hunt)return null;const m=p.land?'land':p.hunt||frMap(p.to);return m==S.map?p.to||null:frHop(m)}}
{const m0=marks;marks=function(){if(!frAt())return m0();const o=new Map(),p=frOn()?frPlan():null;if(p&&p.to&&p.to.p)o.set(p.to.n,[1,3,7,8].includes(frS())?'ready':'new');if(!frOn()&&S.fl.fg!=today())o.set(FRN.fr_keeper.n,'new');return o}}
{const m0=aqMain;aqMain=function(){return frOn()&&frPlan()||m0()}}
{const t0=aqTo;aqTo=function(map,x,y,npc){const M=MAPS[S.map],T=map&&MAPS[map]&&MAPS[map].fr39;if(!M.fr39)return T?false:t0(map,x,y,npc);if(T&&map==S.map)return aqWalk(M,x,y,npc);const e=frHop(T?map:'land');return!!e&&aqWalk(M,e.x,e.y)}}
/* ----- 지도 창 ----- 세계 지도의 돌바람 대륙 옆 바다에 불의 땅을 놓는다. 섬 그림은 게임 그림을 줄여 만든 것(tools/art_v12/island.py) */
FR39.n='불의 땅';FR39.open=k=>!!((S.fl.tr=='f'||flyOpen('fire'))&&(k=='fr_creek'?frS()>=5:/cave/.test(k)?frS()>=6:1));
const ISL={x:.605,y:.722,w:720/1881,h:290/1059,im:null,p:null},aff=(a,b,c)=>{const[[x0,y0],[u0,v0]]=a,[[x1,y1],[u1,v1]]=b,[[x2,y2],[u2,v2]]=c,D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);return(x,y)=>{const p=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/D,q=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/D;return[u0+p*(u1-u0)+q*(u2-u0),v0+p*(v1-v0)+q*(v2-v0)]}},
 IAT={fr_vil:(x,y)=>[165+(x-y)*4.6,144+(x+y-36)*3],fr_ash:aff([[3,18],[226,206]],[[36,21],[448,184]],[[27,7],[402,58]]),fr_creek:aff([[3,8],[436,184]],[[36,8],[574,170]],[[20,0],[528,112]]),fr_cave:()=>[582,158],fr_cave2:()=>[592,118]};
{const w0=landWorld;landWorld=function(c){w0(c);if(contOf(MCY)!=1)return;if(!ISL.im){if(!ISL.p)ISL.p=uiImg('assets/maps/fire_land.webp').then(im=>{ISL.im=im;if(!im)ISL.p=null;return im});ISL.p.then(im=>{if(im&&c.isConnected)landWorld(c)});return}
 const w=c.width,h=c.height,x=c.getContext('2d'),X0=ISL.x*w,Y0=ISL.y*h,W1=ISL.w*w,H1=ISL.h*h,{lab,dot}=landPen(x,w),P=(a,b)=>[X0+a/720*W1,Y0+b/290*H1],know=S.fl.tr=='f'||S.seen&&S.seen.fire;x.drawImage(ISL.im,X0,Y0,W1,H1);
 {const[a,b]=P(165,196);dot(a,b,know?'#ffe066':'rgba(255,255,255,.6)',know?7:5);lab(a,b+24,know?FRD.vil:'?',know?'#fff':'#efe6d2',know?19:17)}{const[a,b]=P(582,168);dot(a,b,FR39.open('fr_cave')?'#6fe6ff':'#8a8f96',7);if(know)lab(a,b+25,MAPS.fr_cave.n,'#c8f4ff',17)}{const[a,b]=P(385,268);lab(a,b,'불의 땅','#ffd98a',21)}
 if(frAt()){const[u,v]=IAT[S.map](S.x,S.y),[a,b]=P(u,v);dot(a,b,'#fff',10);dot(a,b,'#e2452c',7);lab(a,b-16,'나','#ffe066',22)}}}
// 「이 지역」: 지금 있는 땅을 실제 바닥과 물건 그림으로 작게 그린다 (굴은 예전 방식)
{const a0=areaMap;areaMap=function(c){const M=MAPS[S.map];if(!M.fr39||M.cave)return a0(c);const mw=M.m[0].length,mh=M.m.length,w=660,k0=w/((mw+mh)*32),h=Math.round((mw+mh)*16*k0+36),k=k0*(M.no39?1.42:1),x=c.getContext('2d');c.width=w;c.height=h;if(!M.bk)M.bk=bake(M);const ox=M.no39?w/2:mh*32*k,oy=M.no39?h/2-(mw+mh)*8*k+14:26,L=[];x.fillStyle='#241812';x.fillRect(0,0,w,h);x.save();x.translate(ox,oy);x.scale(k,k);x.imageSmoothingEnabled=true;x.drawImage(M.bk.c,-M.bk.ox,-M.bk.oy,M.bk.w,M.bk.h);
 for(let y=-1;y<=mh;y++)for(let i=-1;i<=mw;i++)if(M.m[y]?.[i]===1){const[X,Y]=iso(i,y);L.push([i+y,()=>obj(x,M,1,i,y,X,Y,1.3)])}for(const o of M.fr){if(o.rg)continue;const[X,Y]=iso(o.x,o.y);L.push([o.x+o.y+o.dd,()=>CUST[o.k]&&A(x,o.k,X,Y+o.oy,o.s,o.fl)])}L.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());x.restore();
 const{lab,dot}=landPen(x,w),at=(a,b)=>{const[X,Y]=iso(a,b);return[ox+X*k,oy+Y*k]};for(const e of M.exits){const[X,Y]=at(e.x,e.y);dot(X,Y,'#6fe6ff',8);lab(X,Y<h-40?Y+27:Y-14,e.lb||MAPS[e.to].n,'#c8f4ff',19)}for(const n of M.npcs)if(!(n.hide&&n.hide())){const[X,Y]=at(n.x,n.y);dot(X,Y,n.ob?'#9fe8ff':'#ffe066',n.ob?6:7);lab(X,Y-12,n.n,'#fff',17)}{const[X,Y]=at(S.x,S.y);dot(X,Y,'#fff',10);dot(X,Y,'#e2452c',7);lab(X,Y+30,'나','#ffe066',22)}
 c.setAttribute('role','img');c.setAttribute('aria-label',`불의 땅 ${M.n} 지도. 지금 동 ${S.x} 남 ${S.y}`)}}
/* ----- 시작 ----- 시작 화면에서 불 원소를 고른 새 게임 */
const frNew=()=>S.q==0&&!S.fl.tr&&!S.fl.st0&&!S.pets.length&&S.hero.lv==1&&!S.fl.rb&&Array.isArray(S.hero.ea)&&S.hero.ea[ELK.indexOf('불')]>0;
{const n0=newGo;newGo=async function(need,ready){const r=await n0(need,ready);if((need.includes('el')||need.includes('st'))&&frNew()){S.fl.tr='f';S.fl.f0=0;S.seen.fire=1;mode='talk';ui();await FR39.go('fr_vil',18,23,'불의 땅 · 불씨골',null)}return r}}
{const b0=boot;boot=function(){const r=b0.apply(this,arguments);if(frAt())FR39.tex();return r}}
FR39.hello=()=>say(['바다 건너 불의 땅. 잠든 화산의 품속에 불씨골이 있다. 오늘은 나루가 처음으로 사냥꾼의 길에 나서는 날이다.','먼저 화로 위쪽 큰 집 앞에 서 있는 족장 화롱을 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.']);
}
