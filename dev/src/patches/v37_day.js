/* ---------- v3.7 낮과 밤 ----------
   시간은 실제 시각에서 바로 셈한다 (실제 1분 = 게임 1시간, 하루 24분. V37.day.min). 저장하는 것은 S.fl.tof(시각을 미는 값, 게임 시간) 하나뿐이다. 여관과 움집 침대에서 자면 이 값을 바꿔 아침이나 밤으로 넘긴다.
   밤(20~5시)에는 화면에 푸른 어둠을 곱하고, 횃불·집·온천·용암·석상 둘레만 밝힌다. 이름표와 화살표는 어둠 위에 그린다. 굴과 집 안은 그대로다.
   밤에만 나오는 짐승은 V37.night, 보름달(moon 일마다) 밤에는 달빛사자가 드물게 나온다. V37.day.on 을 false 로 바꾸면 예전처럼 늘 낮이다 */
const D37=V37.day||{on:false},DAYON=()=>D37.on!==false,clk37=()=>Date.now()/6e4/(D37.min||1)+(+S.fl.tof||0),hour37=()=>((clk37()%24)+24)%24;
const sm37=(a,b,x)=>{x=cl01((x-a)/(b-a));return x*x*(3-2*x)},dark37=(h=hour37())=>!DAYON()||!S.fl?0:h>=18?sm37(18,20,h):h<5?1:h<7?1-sm37(5,7,h):0,night37=()=>dark37()>.6;
const nightNo=()=>Math.floor((clk37()+12)/24),full37=()=>{const m=D37.moon||3;return((nightNo()%m)+m)%m==0},out37=()=>!!(MAPS[S.map]&&MAPS[S.map].land);
// 시각을 맞춘다. full 이면 그날 밤이 보름달이 되게 한다
function setHour37(h,full){const m=24*(D37.moon||3),b=Date.now()/6e4/(D37.min||1),c=clk37();if(full){S.fl.tof=(((m-24+h-b)%m)+m)%m;return}S.fl.tof=(+S.fl.tof||0)+(((h-c%24)%24)+24)%24}
// 해 지기 전이 저녁 노을, 해 뜰 무렵이 새벽빛. 이 빛깔을 화면에 곱한다
const SKY37=[[0,[66,78,156]],[4.6,[66,78,156]],[5.6,[168,136,172]],[6.4,[255,208,182]],[7.2,[255,255,255]],[17.3,[255,255,255]],[18.3,[255,198,140]],[19.1,[210,132,138]],[19.8,[98,92,162]],[20.6,[66,78,156]],[24,[66,78,156]]];
function sky37(){const h=hour37();let c=SKY37[0][1];for(let i=1;i<SKY37.length;i++)if(h<=SKY37[i][0]){c=mix3(SKY37[i-1][1],SKY37[i][1],(h-SKY37[i-1][0])/(SKY37[i][0]-SKY37[i-1][0]));break}const d=dark37(h);if(full37())c=mix3(c,[126,142,206],.5*d);if(inC2())c=mix3(c,[118,134,200],.35*d);return c}
const GLC37=new Map;function glowOf(col){let c=GLC37.get(col);if(c)return c;c=mkC(128,128);const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,`rgba(${col},1)`);q.addColorStop(.35,`rgba(${col},.62)`);q.addColorStop(.7,`rgba(${col},.2)`);q.addColorStop(1,`rgba(${col},0)`);x.fillStyle=q;x.fillRect(0,0,128,128);GLC37.set(col,c);return c}
// 땅에 놓인 불빛: 줄마다 [x, 반지름, 빛깔, 세기, 흔들림, 높이]. 처음 밤이 올 때 한 번 찾아 둔다
const WARM='255,196,110',LAMP='255,214,150';let LT37=null;
function lights37(){if(LT37)return LT37;LT37=[];const m=LAND.m;for(let y=0;y<LAND.h;y++){const r=[];for(let x=0;x<LAND.w;x++){const t=m[y][x];if(t==16)r.push([x,150,WARM,1,1,46]);else if(t==5||t==11||t==18)r.push([x,t==18?150:118,LAMP,.85,.3,14]);else if(t==10||t==12)r.push([x,104,LAMP,.7,.3,26]);else if(t==9)r.push([x,96,'190,226,255',.6,0,30]);
   else if(t==3){const f=lfl(x,y);if(f=='O'&&lh(x,y,31)<.4)r.push([x,86,'120,236,226',.5,0,0]);else if(f=='l'&&lh(x,y,31)<.4)r.push([x,96,'255,120,40',.75,.5,0])}
   else if(t==1&&isC3(y)&&'zZ'.includes(lfl(x,y))&&lh(x,y,3)<.34)r.push([x,84,'176,140,255',.55,.2,20])}LT37.push(r)}return LT37}
let NCV37=null,LBQ=null;const HP37={x:0,y:0}; // 나루가 그려지는 자리 (drawMap 이 적는다)
{const l0=label;label=function(c,...a){if(LBQ&&c===g){LBQ.push(a);return}return l0(c,...a)}}
// 어둠 한 장을 만들어 곱한다. L: 화면 좌표의 불빛 [X, Y, 반지름, 빛깔, 세기]
function veil37(col,L,k){const q=.25,w=Math.max(8,Math.ceil(W*q)),h=Math.max(8,Math.ceil(H*q));if(!NCV37||NCV37.width!=w||NCV37.height!=h)NCV37=mkC(w,h);const x=NCV37.getContext('2d');x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle=`rgb(${col[0]|0},${col[1]|0},${col[2]|0})`;x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';
 for(const[X,Y,r,c,a]of L){x.globalAlpha=Math.min(1,a*k);x.drawImage(glowOf(c),(X-r)*q,(Y-r*.8)*q,2*r*q,1.6*r*q)}
 g.save();g.setTransform(DK,0,0,DK,0,0);g.imageSmoothingEnabled=true;g.globalCompositeOperation='multiply';g.drawImage(NCV37,0,0,W,H);g.globalCompositeOperation='lighter';for(const[X,Y,r,c,a,hot]of L)if(hot){g.globalAlpha=Math.min(.5,.26*a*k);g.drawImage(glowOf(c),X-r*.55,Y-r*.5,r*1.1,r)}g.restore()}
// 지도: 사물을 다 그린 뒤(f) 어둠을 곱하고, 그동안 모아 둔 이름표를 그 위에 적는다
const tint37d=()=>DAYON()&&out37()&&S.fl&&(()=>{const h=hour37();return h>17.3||h<7.2})();
function mapNight37(tm,f){if(!tint37d())return f();LBQ=[];try{f()}finally{const Q=LBQ;LBQ=null;const k=dark37(),L=[],M=MAPS[S.map],VW=W/ZM,VH=H/ZM,sx=cx=>(cx+cam.x)*ZM,sy=cy=>(cy+cam.y)*ZM;
  if(k>.02){const T=lights37(),[x0,x1,y0,y1]=landRange(VW,VH);for(let y=Math.max(0,y0-3);y<Math.min(LAND.h,y1+4)&&L.length<70;y++)for(const l of T[y]){if(l[0]<x0-3||l[0]>x1+3)continue;const[cx,cy]=iso(l[0],y),X=sx(cx),Y=sy(cy-l[5]);if(X<-l[1]*1.4||X>W+l[1]*1.4||Y<-l[1]*1.4||Y>H+l[1]*1.4)continue;const fl=l[4]&&!reduce?1-l[4]*.1*(1+Math.sin(tm/90+l[0]*7+y*3)*.6+Math.sin(tm/47+l[0])*.4):1;L.push([X,Y,l[1]*1.25*fl,l[2],l[3]*fl,l[4]])}
   for(const n of M.npcs){if(n.hide&&n.hide())continue;const r=n.ob=='fly36'?110:n.ob=='node'?56:n.ob=='art37'&&n.glow?170:n.ob=='spring36'||n.ob=='nest36'?120:n.ob?0:n.mon?120:54;if(!r)continue;const[cx,cy]=iso(n.x,n.y),X=sx(cx),Y=sy(cy-22);if(X<-r||X>W+r||Y<-r||Y>H+r)continue;L.push([X,Y,r*1.2,n.ob=='fly36'?'190,226,255':n.ob=='node'?'220,230,255':n.ob=='art37'?'170,150,255':n.ob?'130,230,230':n.mon?'255,220,190':LAMP,n.ob?.55:.34,0])}
   {const lamp=(ACC[S.hero.acc]||{}).lamp;L.push([(HP37.x+cam.x)*ZM,(HP37.y+cam.y)*ZM-18,lamp?300:170,lamp?'255,240,200':'214,220,255',lamp?.62:.36,0])}}
  veil37(sky37(),L,k);if(k>.3)fireflies37(tm,k);for(const a of Q)label(g,...a)}}
// 반딧불: 풀이 있는 지역의 밤하늘에 떠다닌다 (자리는 땅에 붙어 있다)
const FFZ=new Set(['grass','lake','south','jungle','coast','highland','village','port','isle','primal','steam']);
function fireflies37(tm,k){if(reduce||!FFZ.has(S.map))return;const S0=150,l=-cam.x,t=-cam.y,i0=Math.floor(l/S0),i1=Math.floor((l+W/ZM)/S0),j0=Math.floor(t/S0),j1=Math.floor((t+H/ZM)/S0),G=glowOf('206,255,120');g.save();g.globalCompositeOperation='lighter';for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)for(let n=0;n<2;n++){if(lh(i,j,81+n)>.62)continue;const p=lh(i,j,91+n)*6.28,x=(i+lh(i,j,83+n))*S0+Math.sin(tm/2300+p)*34+Math.sin(tm/900+p*2)*8,y=(j+lh(i,j,87+n))*S0+Math.cos(tm/2900+p)*22,a=k*Math.pow(.5+.5*Math.sin(tm/800+p*3),2);if(a<.06)continue;g.globalAlpha=a*.8;g.drawImage(G,x-11,y-11,22,22);g.globalAlpha=a;g.fillStyle='#f4ffd0';g.fillRect(x-1.2,y-1.2,2.4,2.4)}g.restore()}
// 싸움터: 바닥만 어둡게 하고 싸우는 짐승은 또렷하게 둔다
function batNight37(tm){if(!B||!DAYON()||!S.fl)return;const M=MAPS[B.area];if(B.opt&&B.opt.giant||!M||!M.land)return;const h=hour37();if(!(h>17.3||h<7.2))return;const k=dark37(h);veil37(mix3(sky37(),[255,255,255],.12),k>.02?[[W*.32,H*.46,W*.3,'214,206,190',.4,0],[W*.68,H*.62,W*.32,LAMP,.5,0]]:[],k)}

/* ----- 화면 위의 시계: 지역 이름 앞의 해와 달 ----- */
let LOCK37='';const todK=()=>{const h=hour37(),d=dark37(h);return d>.6?(full37()?'f':'n'):h>=17.3?'s':h<7.2?'r':'d'};
function todPic(k){const c=mkC(40,40),x=c.getContext('2d');c.style.cssText='display:inline-block;width:19px;height:19px;vertical-align:-4px;margin-right:6px';c.setAttribute('aria-hidden','true');x.lineWidth=2.4;x.strokeStyle='rgba(40,20,8,.85)';
 if(k=='n'){x.fillStyle='#ffeeb0';x.beginPath();x.arc(20,20,14,.7,5.05);x.arc(26,15,11.5,4.35,1.35,true);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';for(const[a,b]of[[31,10],[34,24]]){x.beginPath();x.arc(a,b,1.7,0,7);x.fill()}}
 else if(k=='f'){const q=x.createRadialGradient(20,20,8,20,20,20);q.addColorStop(0,'rgba(255,244,190,.9)');q.addColorStop(1,'rgba(255,244,190,0)');x.fillStyle=q;x.fillRect(0,0,40,40);x.fillStyle='#fff3c0';x.beginPath();x.arc(20,20,12.5,0,7);x.fill();x.stroke();x.fillStyle='rgba(200,170,110,.6)';for(const[a,b,r]of[[16,16,3],[24,22,2.4],[17,25,1.8]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}}
 else{const low=k!='d',y0=low?25:20;x.save();if(low){x.beginPath();x.rect(0,0,40,27);x.clip()}x.strokeStyle=low?'#ff9a4a':'#ffd24a';x.lineWidth=3;x.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(20+Math.cos(a)*13,y0+Math.sin(a)*13);x.lineTo(20+Math.cos(a)*17.5,y0+Math.sin(a)*17.5);x.stroke()}x.fillStyle=low?'#ff8a3c':'#ffd84f';x.strokeStyle='rgba(40,20,8,.7)';x.lineWidth=2;x.beginPath();x.arc(20,y0,9.5,0,7);x.fill();x.stroke();x.restore();if(low){x.strokeStyle='#ffe0b0';x.lineWidth=2.6;x.beginPath();x.moveTo(4,30);x.lineTo(36,30);x.stroke()}}
 return c}
const TODN={d:'낮',s:'저녁',n:'밤',f:'보름달 밤',r:'새벽'};
function locSet(M){const e=$('loc'),k=DAYON()&&S.fl?todK():'',s=M.n+calmT()+'|'+k;if(s==LOCK37&&e.firstChild)return;LOCK37=s;e.textContent='';if(k)e.append(todPic(k));e.append(M.n+calmT());if(k)e.setAttribute('aria-label',`${M.n}, ${TODN[k]}`);else e.removeAttribute('aria-label')}
// 해가 지고 뜨는 것을 알린다
let NT37=null;function dayTick(){if(!DAYON()||!S||!S.fl||S.fl.tof==null)return;locSet(MAPS[S.map]);const n=night37();if(NT37===null){NT37=n;return}if(n==NT37)return;if(mode!='map'||B||!$('toast').hidden)return;NT37=n;if(!out37())return;
 if(n){snd('night');toast((full37()?'보름달이 뜨는 밤이 되었다. 은빛 짐승이 돌아다닌다는 소문이 있다.':'밤이 되었다.')+`\n밤에만 나오는 짐승이 돌아다닌다. (경험치 +${Math.round(((D37.xp||1)-1)*100)}%)`,4200)}else toast('아침이 밝았다.',1800);miniKey='';try{idle()}catch(e){}}
setInterval(dayTick,2500);
{const b0=boot;boot=function(){const old=S.intro,r=b0();if(DAYON()&&S.fl.tof==null){setHour37(old?17:8,1);if(old)save()}NT37=null;LOCK37='';locSet(MAPS[S.map]);return r}}

/* ----- 밤에만 나오는 짐승 ----- */
{const w0=wild;wild=function(M){const fs=w0(M);try{const N=(V37.night||{})[S.map];if(!M.land||!night37()||!N)return fs;const T=N.filter(e=>SP[e[0]]),tot=T.reduce((s,e)=>s+e[1],0),mk1=(id,lv,o)=>{const m=mk(id,Math.max(2,lv));m.w=1;m.t=o.t;m.hp=st(m).mhp;return m};
  if(full37()&&SP.moonmane&&M.enc.lv[0]>=(D37.moonLv||12)&&Math.random()<(D37.moonRate||0)){const f=mk1('moonmane',Math.min(LVMAX,M.enc.lv[1]+shift(S.map)+1),fs[0]);f.rare=1;fs[0]=f;setTimeout(()=>toast('보름달 아래 달빛사자가 모습을 드러냈다!',2600),300);return fs}
  let solo=fs.some(f=>SP[f.id].solo||TIG.includes(f.id));fs.forEach((f,i)=>{if(!tot||f.rare||f.shy||Math.random()>=(D37.mix??.4))return;let r=Math.random()*tot,id=T[0][0];for(const e of T){r-=e[1];if(r<0){id=e[0];break}}const was=SP[f.id].solo||TIG.includes(f.id);if(SP[id].solo&&solo&&!was)return;if(SP[id].solo)solo=true;fs[i]=mk1(id,f.lv,f)})}catch(e){console.warn('night',e)}return fs}}
{const x0=xpShare;xpShare=function(){const r=x0();return B&&!B.boss&&!B.test&&MAPS[B.area]&&MAPS[B.area].land&&night37()?r.map(([u,x])=>[u,Math.round(x*(D37.xp||1))]):r}}
function nightZ37(id){if(id=='moonmane')return['보름달이 뜬 밤 (Lv'+(D37.moonLv||12)+' 이상 지역)'];const N=V37.night||{};return Object.keys(N).filter(z=>MAPS[z]&&N[z].some(e=>e[0]==id)).map(z=>`${MAPS[z].n} (밤)`)}

/* ----- 잠자기: 여관과 움집 침대에서 아침이나 밤으로 넘긴다 ----- */
async function sleep37(){if(!DAYON())return;const n=night37(),i=await choose(['바로 일어난다',n?'아침까지 푹 잔다':'밤이 될 때까지 쉰다']);if(i!=1)return;const d=mkEl('div');d.style.cssText='position:absolute;inset:0;z-index:59;background:#080a1c;opacity:0;transition:opacity .5s';stage.append(d);await sleep(30);d.style.opacity=1;await sleep(reduce?80:620);setHour37(n?7.3:20.7);NT37=!n;save();locSet(MAPS[S.map]);await sleep(reduce?60:420);d.style.opacity=0;await sleep(reduce?60:520);d.remove();
 await talk([n?'창밖이 환하다. 새 아침이 밝았다!':full37()?'눈을 떠 보니 창밖에 커다란 보름달이 떠 있다.':'눈을 떠 보니 밤이 깊었다. 풀벌레 소리가 들린다.'])}

/* ----- 밤장수 ----- 밤에만 돌바람 마을과 모락 마을에 온다. 달빛 조각을 다른 물건과 바꿔 준다 */
async function trade37(){for(;;){const n=matN('moonshard'),T=V37.trade||[];log(`어스름: 쉿… 달빛 조각을 가져왔어? 좋은 것과 바꿔 줄게. (가진 달빛 조각 ${n}개)`);const i=await choose([...T.map(t=>({t:`달빛 조각 ${t[0]}개 → ${t[2]}`,dis:n<t[0]||t[1].gear&&t[1].gear.some(([a,b])=>gOwn(a,b))})),'다른 물건을 본다','밤 이야기를 듣는다','나간다']);
  if(i>=0&&i<T.length){S.mat.moonshard=n-T[i][0];snd('buy');await talk(['얻은 것: '+rwd(T[i][1])]);save();hud()}else if(i==T.length)await shop34('night');else if(i==T.length+1)await talk([pick(['어스름: 물가에는 반딧꼬리, 풀밭에는 달귀. 둘 다 순해서 처음 사귀기 좋아.','어스름: 그늘범은 밤마다 길을 바꿔. 고원과 솔눈 숲에서 봤다는 사람이 많더군.',`어스름: 보름달은 ${D37.moon||3}일에 한 번 떠. 그 밤에만 나오는 은빛 사자가 있다던데.`,'어스름: 별빛뿔의 털에는 진짜 별자리가 흐른대. 푸른 빙하나 오로라 언덕에서 찾아봐.'])]);else break}}
if(DAYON()&&W34.ok){PALS.nightman={k:'shop',skin:'#b98a6a',fur:'#4a3a7a',spot:'#cfc8f0',hair:'#1a1428'};const day=()=>!night37(),v=wpt(WD.start);addNpc34('night_v','밤장수 어스름','nightman',at36(v[0]+5,v[1]+4),trade37,day);if(C2)addNpc34('night_m','밤장수 어스름','nightman',at36(C2.pool[0]+7,C2.pool[1]+6),trade37,day)}

// 마을에 횃불을 더 세운다. 둘레 여덟 칸이 모두 트인 풀밭에만 놓으므로 길이 막히지 않는다 (지형 파일은 그대로, 게임을 열 때 한 번)
let TOR37=0;function torches37(){if(TOR37||!DAYON()||!LAND)return;TOR37=1;const m=LAND.m,ok=(x,y)=>{if(m[y]?.[x]!==0&&m[y]?.[x]!==2)return false;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(!lwalk(x+a,y+b)||LNPC.some(n=>n.x==x+a&&n.y==y+b)||LANDX.some(e=>Math.abs(e.x-x-a)+Math.abs(e.y-y-b)<2))return false;return true},near=(x,y)=>{for(let r=0;r<5;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(Math.max(Math.abs(a),Math.abs(b))==r&&ok(x+a,y+b)){for(let q=-4;q<=4;q++)for(let p=-4;p<=4;p++)if(m[y+b+q]?.[x+a+p]===16)return null;return[x+a,y+b]}return null};
 const ring=(c,R,n,o=0)=>{for(let i=0;i<n;i++){const a=o+i/n*6.283,p=near(Math.round(c[0]+Math.cos(a)*R),Math.round(c[1]+Math.sin(a)*R));if(p)m[p[1]][p[0]]=16}},P=WD.hubs.port;
 ring(wpt(WD.start),7,6,.4);ring(wpt(WD.start),14,9,.1);if(P){ring([P.x,P.y],6,5,.3);ring([P.x,P.y],12,6,.8)}if(C2)ring(C2.pool,12,7,.2);if(C3){ring(C3.start,9,4,.5);ring(C3.field,13,8,.39)}}
{const b0=boot;boot=function(){try{torches37()}catch(e){console.warn('torch',e)}return b0()}}

/* ----- 밤의 소리 ----- */
FX.night=(o,t)=>{for(const[n,d]of[[64,0],[69,.22],[72,.44],[76,.7]])tone(o,t+d,hz(n),.9,.12,{w:'triangle',a:.02})};
FX.cricket=(o,t)=>{for(let i=0;i<4;i++)tone(o,t+i*.055,4150+(i%2)*90,.035,.028,{a:.004})};
Object.assign(BGM,{
 night:{bpm:80,lead:'flute',mel:[69,0,0,0,72,0,0,0,74,0,72,0,69,0,0,0,67,0,0,0,69,0,0,0,64,0,0,0,0,0,0,0],bass:[45,0,0,0,0,0,52,0,41,0,0,0,0,0,48,0],dr:'x.......'}});
const NB37={grass:'night',jungle:'night',snow:'night',primal:'night'};
const bgm37=n=>inTown37()?'town':DAYON()&&S.fl&&out37()&&night37()&&NB37[n]||n;
let CR37=0;{const d0=drawMap;drawMap=function(tm){d0(tm);if(tm>CR37&&mode=='map'){CR37=tm+900+Math.random()*2200;if(FFZ.has(S.map)&&DAYON()&&night37())snd('cricket')}}}
