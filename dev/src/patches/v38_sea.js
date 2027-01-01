/* ---------- 물의 땅 넓히기 (2027-01-01) ---------- 손님의 큰 이야기(v38_water2.js)에서 가는 새 땅. 짐승과 레벨은 data/v38_water2.js 의 maps
   산호 숲 안쪽 → wa_reef 이빠진 둑(70~77): 위쪽은 바다. 산호 둑이 세 군데 끊겨 물이 들이친다. 오른쪽 끝의 틈에 너울등이 등을 대고(s37), 나무 받침이 선다(s45)
   이빠진 둑 너머 → wa_shoal 달비늘 여울(72~80): 늘 달밤. 은빛 모래톱 위로만 걷는다. 안쪽 구석의 바위로 둘러싸인 못이 숨돌이 만
   그림과 바닥을 받는 법은 불의 땅과 같다(M.ks39, M.tex39, M.tx2. v38_fland.js 의 설명). 밤은 M.nt40 이 참일 때(맨 아래) */
if(WAD&&window.SS40&&TR39.w&&TR39.w.tool&&globalThis.landKit){
const T=TR39.w,{mk0,put,way}=T.tool,did=id=>!!(window.ST40&&ST40.did('w',id)),guest=()=>!!(window.ST40&&ST40.did('e','e38')),{dyn,clear,pickW,hs,K}=landKit(T,'s2'),fx=()=>window.ST40&&ST40.w?ST40.w.fx:{},hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()},now=()=>{const q=guest()&&ST40.w&&ST40.w.Q();return q?q.id:''};
for(const k of['wa_reef','wa_shoal'])WAD.zones[k]={n0:[1,3],...SS40.maps[k]};
/* ----- 이빠진 둑 ----- GAP 산호가 끊긴 틈 [가운데 x, 반너비] */
{const GAP=[[15,1.7],[27,1.9],[38.4,2.2]],gap=(x,p=0)=>GAP.some(([a,r])=>Math.abs(x-a)<=r+p),sea=(x,y)=>y<6.4+Math.sin(x*.5)*.5,run=(x,y)=>GAP.some(([a,r],i)=>{const e=[11.4,14.6,10.6][i];return y>=5&&y<=e&&Math.abs(x-a-Math.sin(y*.7+i)*(y-7)*.18)<=r*(1-(y-6)/(e-3.4)*.62)}),
 m=gen(46,30,1733,{grass:0,water:0,wall:.05,path:[[3,22],[11,22],[11,12],[22,12],[22,19],[33,19],[33,12],[42,12]]});
 for(let y=0;y<13;y++)for(let x=0;x<46;x++)if(sea(x,y)||run(x,y))m[y][x]=3;else if(y<=8)m[y][x]=x==0||x==45?1:22;else if(m[y][x]==3)m[y][x]=0;
 for(let y=13;y<16;y++)for(let x=1;x<45;x++)if(run(x,y)&&m[y][x]!=4)m[y][x]=3;
 const M=mk0('wa_reef',{m,sea39:sea,gr:'#d8ccb0',gr2:'#a8a49c',pc:'#ecc9b4',bgm:'grass',mixAt:(x,y)=>y<12?(gap(x,3)?.2:.5):hs(x>>2,y>>2)>.8?.5:9,tx:['sand','dirt','cpath','water'],tx2:['wa2_sand','wa2_rubble','wa_csand','wa_shal'],tex39:['wa2_sand','wa2_rubble','wa_csand'],ks39:K(['wr_coral','wr_coral2','wr_black','wr_prop','wr_fallen','wr_heap','wr_base','wr_brace','wr_wreck','wm_oar','wm_drift']),
  bt39:[['wr_coral2',150],['rock',78],['wr_coral',150],['coral',92],['wr_heap',130],['coral',88],['clam',84],['wr_black',130]],
  rim39:pickW(q=>q<.4?['fan',190+q*90]:q<.7?['crag',180]:['tree',210],q=>q<.34?['coral',88]:q<.58?['rock',70]:q<.76?['weed',76]:q<.9?['clam',78]:['fan',112],q=>q<.5?['rock',58]:['clam',56],q=>q<.45?['coral',124]:q<.8?['weed',104]:['rock',96])});M.inn39=M.rim39;
 // 산호 둑: 틈이 아닌 자리에 이어 세운다. 틈 곁은 재로 속이 빈 까만 산호
 for(let x=1.4;x<45;x+=3.05){if(gap(x,1))continue;const h=hs(x,5),b=gap(x,2.6);put(M,b?'wr_black':h<.62?'wr_coral':'wr_coral2',x,7.9+Math.sin(x*.5)*.4,b?176:196+h*20,{oy:14,fl:h*7%1<.5})}
 for(const[x,y,w,fl]of[[5,11,120],[19.6,10.6,110,1],[31.6,15.6,96],[44,9.8,120,1]])put(M,'coral',x,y,w,{oy:8,fl:!!fl});
 // 틈에 세운 받침과 뽑힌 받침
 for(const[k,x,y,w,fl]of[['wr_fallen',17.6,10.4,130],['wr_prop',12.6,9.6,112],['wr_heap',24,10.6,150],['wr_fallen',29.8,12.4,122,1],['wr_prop',30.2,9.6,110,1],['wr_heap',34.4,9.8,128]])put(M,k,x,y,w,{oy:12,fl:!!fl});
 // 부서진 배와 떠밀려 온 것
 for(const[k,x,y,w,fl]of[['wr_wreck',7.6,16.4,176],['wr_wreck',27.4,24.4,184,1],['wm_oar',15.4,16.4,84],['wm_drift',37,16.4,140],['wm_oar',19.6,24.6,80,1]])put(M,k,x,y,w,{oy:12,r:k=='wr_wreck'?.8:0,fl:!!fl});
 for(const[x,y,r]of[[5,22,3],[13,12,2.4],[17,13,3],[26,18,3],[33,16,2.6],[36,12,4],[41,12,2.6],[30,19,2],[22,15,2]])clear(M,x,y,r);
 // 다져 쌓은 자리(s43), 커다란 나무 받침(s45). 너울등이 받침에 기대 쉬는 동안(s47 끝)에는 그 그림에 받침이 함께 있다
 put(M,'wr_base',36.4,11.4,150,{oy:12,dd:-1});hd(M,()=>did('s43')||!!fx().base);put(M,'wr_brace',39.6,10.2,236,{oy:16});hd(M,()=>did('s48')&&!fx().rest||(did('s45')||!!fx().brace)&&(!!fx().spout&&!fx().calm||!did('s47')&&!fx().rest));
 M.nt40=()=>/^s4[67]$/.test(now())||now()=='s35'&&(S.fl.s2s|0)>0;
 M.exits.push({x:3,y:22,to:'wa_coral',tx:35,ty:18,st38:1},{x:42,y:12,to:'wa_shoal',tx:4,ty:24,lk:()=>guest()&&did('s34'),msg:'둑 너머는 달빛이 비치는 얕은 바다다. 아직 물이 깊다.'})}
// 산호 숲에서 이빠진 둑으로
{const C=MAPS.wa_coral;way(C,[[27,15],[31,18],[36,18]],.9);C.m[18][36]=4;C.exits.push({x:36,y:18,to:'wa_reef',tx:4,ty:22,st38:2,lk:()=>guest()&&did('s27'),get msg(){return guest()?'산호 둑으로 가는 길이다. 아직 갈 일이 없다.':'산호 숲 너머는 물살이 세다. 아직 갈 수 없다.'}})}
/* ----- 달비늘 여울 ----- BR 모래톱마다 [꺾이는 점들, 반너비] */
{const BR=[[[[2,25],[9,23],[14,18],[21,17],[27,12],[35,11],[42,6.4]],2.3],[[[21,17],[28,20],[34,20.6]],2],[[[14,18],[12,12.4],[16,8]],1.7]],w=46,h=30,near=(x,y,p=0)=>BR.some(([L,r])=>L.some((q,i)=>{if(!i)return false;const[a,b]=L[i-1],[c,d]=q,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));return Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t)<=r+p+Math.sin(x*1.3+y*.9)*.22})),
 m=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>x&&y&&x<w-1&&y<h-1&&near(x,y)?0:3)),
 M=mk0('wa_shoal',{m,sea39:(x,y)=>x<0||y<0||x>=w||y>=h||m[y][x]==3,gr:'#9fb0c4',gr2:'#8c9cb4',pc:'#b8c4d4',bgm:'cave',sh39:'rgba(196,226,255,.5)',mixAt:()=>9,tx:['stone','stone','cpath','water'],tx2:['wa2_silver','wa2_silver','wa2_silver','wa2_night'],tex39:['wa2_silver','wa2_night'],ks39:K(['wm_rock','wm_weed','wm_shell','wm_sand','wm_drift','wm_pool','wm_conch','wm_stones','wm_oar']),
  bt39:[['wm_weed',110],['wm_stones',104],['wm_shell',104],['wm_weed',96],['wm_rock',130],['wm_conch',84],['wm_stones',92],['wm_weed',104]]});
 for(const[L]of BR)way(M,L.map(([x,y])=>[Math.round(x),Math.round(y)]),.8);
 // 바다 위의 바위와 물풀, 모래섬. 걷는 길 앞(화면 아래)에는 낮은 것만
 for(let i=0;i<150;i++){const x=1+hs(i,3)*(w-2),y=1+hs(i,7)*(h-2),bay=Math.hypot(x-39,y-21.4)<4.6;if(near(x,y,1)||bay)continue;const front=near(x-1.4,y-1.4,1.1)||near(x-2.6,y-2.6,1.1),k=hs(i,11);if(M.fr.some(o=>Math.hypot(o.x-x,o.y-y)<2.1))continue;put(M,k<.4?'wm_weed':k<.66?'wm_rock':k<.84?'wm_stones':'wm_sand',x,y,k<.4?front?62:96+hs(i,13)*26:k<.66?front?80:128+hs(i,13)*40:k<.84?front?66:104:150,{oy:8,fl:hs(i,17)<.5,dd:k>=.84?-2:front?-.4:0})}
 for(const[k,x,y,s0,o]of[['wm_shell',11.2,19.6,96,{r:.7,oy:10}],['wm_shell',30.4,9.6,110,{r:.7,oy:10}],['wm_conch',17.4,9.4,84,{r:.5,oy:8}],['wm_oar',24.6,13.4,72,{oy:6}],['wm_drift',7.6,25,112,{oy:6}],['wm_pool',15.6,6.6,130,{oy:12}],['wm_weed',19,19.4,64,{oy:6}],['wm_stones',38.4,7,88,{oy:6}],['wm_conch',29,22.4,58,{oy:4}]])put(M,k,x,y,s0,o);
 // 숨돌이 만: 바위로 둘러싸인 못. 왼쪽이 트여 있다
 for(let i=0;i<17;i++){const a=i/17*6.283,c=Math.cos(a),s=Math.sin(a);if(c<-.72&&Math.abs(s)<.7)continue;const x=39+c*4.4,y=21.4+s*4.4,f=c+s>.2;put(M,hs(i,5)<.62?'wm_stones':'wm_rock',x,y,f?74:112+hs(i,9)*26,{oy:8,fl:i%2==0})}
 for(const[x,y,s0]of[[35.6,18,84],[43.2,17.6,96],[36.2,25,60]])put(M,'wm_weed',x,y,s0,{oy:8});
 M.nt40=()=>true;M.exits.push({x:3,y:25,to:'wa_reef',tx:41,ty:12,st38:1})}
T.maps.push('wa_reef','wa_shoal');{const o0=T.open;T.open=k=>k=='wa_reef'?guest()&&did('s27'):k=='wa_shoal'?guest()&&did('s34'):o0(k)}
Object.assign(T.isl.at,{wa_reef:trAff([[3,22],[338,122]],[[42,12],[392,104]],[[22,12],[364,108]]),wa_shoal:trAff([[3,25],[384,128]],[[42,6],[416,104]],[[21,17],[400,114]])});
/* ----- 달밤 ----- 대륙의 밤(v37_day.js)과 같은 어둠 한 장을 M.nt40 이 참인 땅에도 곱한다. 이름표는 그 위에 적는다 */
const nt=M=>!!(M&&M.nt40&&M.nt40()),MOON=[178,190,228];
{const m0=mapNight37;mapNight37=function(tm,f){const M=MAPS[S.map];if(!nt(M))return m0(tm,f);LBQ=[];try{f()}finally{const Q=LBQ;LBQ=null;const L=[],sx=x=>(x+cam.x)*ZM,sy=y=>(y+cam.y)*ZM,lit=(X,Y,r,c,a)=>{if(X>-r&&X<W+r&&Y>-r&&Y<H+r)L.push([X,Y,r,c,a,0])};if(M.ug40)for(const o of M.fr){const q=/eg_big|eg_small/.test(o.k)&&!(o.hd&&o.hd());if(!q)continue;const[cx,cy]=iso(o.x,o.y);lit(sx(cx),sy(cy+o.oy-o.h*.4),o.w*1.15,'150,255,232',.5)}for(const n of M.npcs){if(n.hide&&n.hide()||!(n.p||n.mon||n.ob=='spot'))continue;const[cx,cy]=iso(n.x,n.y),X=sx(cx),Y=sy(cy-22);if(X<-90||X>W+90||Y<-90||Y>H+90)continue;L.push([X,Y,n.mon?110:78,'214,226,255',.34,0])}L.push([sx(HP37.x),sy(HP37.y)-18,170,'214,224,255',.42,0]);veil37(M.tint40||MOON,L,1);for(const a of Q)label(g,...a)}}}
{const b0=batNight37;batNight37=function(tm){if(!B||!nt(MAPS[B.area]))return b0(tm);veil37(MAPS[B.area].tint40||[172,186,226],[[W*.32,H*.46,W*.3,'214,220,240',.3,0],[W*.68,H*.62,W*.32,'214,224,255',.4,0]],1)}}
{const l0=locSet;locSet=function(M){l0(M);if(nt(M)&&!M.ug40){const e=$('loc');if(!e.dataset.nt||e.dataset.nt!=LOCK37){const c=e.querySelector('canvas');if(c)c.replaceWith(todPic('f'));e.dataset.nt=LOCK37}}else if($('loc').dataset.nt){delete $('loc').dataset.nt;LOCK37='';l0(M)}}}
}
