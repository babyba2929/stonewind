/* ---------- 물의 부족 「물결 부족」 (12-30) ----------
   함께 쓰는 틀은 v38_tribe.js. 땅: wa_vil 물너울(산호 섬 안쪽 얕은 바다 위의 기둥집), wa_beach 조개 모래벌, wa_coral 산호 숲, wa_cave·wa_cave2 달물 굴. 「물의 땅」은 돌바람 대륙 남서쪽 바다의 섬이고, 새 석상이나 물너울 선착장의 배로 오간다. 자료는 data/v38_water.js
   마을의 널빤지 다리는 칸 그림이 아니라 deck 이 바닥 그림에 한 번 그려 둔다(널 하나하나). 걸을 수 있는 칸도 같은 모양(DK)에서 만든다
   이야기 단계 S.fl.f0: 0 첫 펫 1 첫 사냥 2 샘지기 3 막힌 물길 셋 4 배 장인 5 조개 도둑 6 달물 굴 7 샘 되살리기 8 떠나기 9 끝 */
const WAD=window.V38&&V38.water||null;
if(WAD&&window.TR39&&window.trMk&&LAND&&W34.ok){
const T={k:'w',id:'water',p:'wa',el:'물',nm:'물의 부족',vil:WAD.vil,vm:'wa_vil',land:'물의 땅',D:WAD,pet:WAD.pet,home:[18,23],fly:[22,22],lose:[20,22],lost:'정신을 차려 보니 샘 곁이었다. 스톤을 조금 잃어버렸다.',z1:'wa_beach',z2:'wa_coral',sm:'뚝딱',maps:['wa_vil','wa_beach','wa_coral','wa_cave','wa_cave2'],base:{gr:'#ecdcb8',gr2:'#e6cfae',pc:'#e8bda6',bgm:'grass',tx:['sand','dirt','cpath','water'],sh39:'rgba(255,255,255,.62)',c22:'#4fbdb8',bg39:'#2c8fa8'},doll:{skin:'#e8b58a',fur:'#2f62b8',spot:'#f7eeda',hair:'#33304a'},
 glow:'120,240,255',veil:'radial-gradient(ellipse at 50% 60%,#4fc9c4 0%,#1f6f9c 48%,#0b2742 100%)',rdy:[1,3,7,8],
 Z:{spring:[538,408],chief:[661,495],gate:[604,416],dock:[577,451],boatm:[575,478],store:[592,476],inn:[610,467],pen:[621,447],tree:[410,367],sapling:[254,290],fan:[429,351],coral:[347,230],crag:[441,237],rock:[320,175],clam:[370,274],weed:[316,309],lamp:[292,335]},
 Z2:{wm_conch:[379,239],wm_drift:[460,250],wm_oar:[378,300],wm_pool:[434,219],wm_rock:[448,203],wm_sand:[422,204],wm_shell:[435,254],wm_stones:[386,196],wm_weed:[336,284],wr_base:[395,215],wr_black:[384,282],wr_brace:[472,249],wr_coral:[369,289],wr_coral2:[415,282],wr_fallen:[361,188],wr_heap:[417,251],wr_prop:[305,278],wr_wreck:[455,247],ws_board:[296,211],ws_boat:[446,248],ws_boat2:[463,311],ws_drum:[394,309],ws_gate:[462,282],ws_gate2:[437,306],ws_salt:[362,255],ws_ship:[467,311],ws_water:[364,255]},
 P2:{wa_yunseul:['윤슬',.98],fr_oni:['불지기 온이',.97],ai_sandeul:['소식꾼 산들',.98],ea_dodam:['도담',1.14],ai_byeori:['벼리',1],fr_garam:['가람',1.03],fr_maru:['마루',1.12],fr_maru_m:['마루',1.12],ai_tailor:['장인 무두',1.06],ea_smithw:['장인 옹이',1],fr_smithman:['대장장이 모루',1.05]}, // 손님의 이야기에 쓰는 것 (v38_water2.js)
 P:{wa_elder:['족장 한바다',1.12],wa_boatman:['배 장인 뚝딱',1],wa_keeper:['샘지기 옹달',.98],wa_trader:['상인 망태',1],wa_kid:['꼬마 찰랑',.82]},
 tx:{wa_vil:['wa_shal','wa_shal','wa_sand','wa_shal'],wa_beach:['wa_sand','wa_sand','wa_path','wa_shal'],wa_coral:['wa_csand','wa_csand','wa_sand','wa_shal'],wa_cave:['wa_dusk','wa_dusk','wa_dpath','cv_ice1'],wa_cave2:['wa_dpath','wa_dpath','wa_dusk','cv_ice1']},tex:['wa_sand','wa_csand','wa_shal','wa_dusk','wa_dpath','wa_path','wa_plank','wa_post.png','cv_ice1'],
 bt:[['rock',78],['coral',96],['crag',150],['weed',84],['coral',88],['fan',130],['clam',90],['rock',72],['sapling',84]],
 rim:(h,M,x,y)=>M.exits.some(e=>Math.abs(e.x-x)+Math.abs(e.y-y)<8&&x+y>e.x+e.y)?[h<.5?'coral':'rock',84]:M.cor?(h<.5?['fan',190+h*90]:h<.72?['crag',170+h*70]:h<.86?['tree',200+h*40]:['coral',130]):h<.36?['crag',160+h*90]:h<.58?['tree',190+h*60]:h<.8?['fan',130+h*50]:['coral',120],
 inn:(h,M)=>M.cor?(h<.34?['fan',118+h*90]:h<.6?['coral',98]:h<.74?['weed',74]:h<.9?['crag',122]:['clam',84]):h<.26?['rock',54+h*90]:h<.52?['coral',60+h*70]:h<.66?['clam',64+h*20]:h<.84?['sapling',40+h*60]:h<.93?['crag',122]:['fan',104],
 cvIn:h=>h<.34?['weed',62+h*50]:h<.5?['clam',50+h*60]:h<.78?['rock',20+h*76]:['coral',80],
 won:'손발이 척척 맞는다! 족장 한바다에게 돌아가자.',herds:[[5,'f0c','wa_coral',4,'산호 숲이 조용해졌다! 이제 조개 도둑을 찾아가자.','fc'],[6,'f0v','wa_cave',6,'짐승 떼가 물러났다! 굴 안쪽으로 가 보자.','fv']],
 open:k=>k=='wa_coral'?trS('w')>=5:/cave/.test(k)?trS('w')>=6:1,
 chief:'wa_elder',give:{wep:[`한바다: 벌써 손발이 맞는구나. 그런데 빈손으로 나갈 셈이냐?`,`한바다: 내가 첫 사냥에 들고 나간 나무 몽둥이다. 이제 네가 쓰거라.`,`한바다: 장착하고 아래쪽 문을 나서면 조개 모래벌이다. 한 번 이기면 내게 알려 다오.`],arm:[`한바다: 첫 사냥에서 이겼다고? 장하구나!`,`한바다: 그런데 팔에 긁힌 자국이 있구나. 물결 부족은 첫 사냥을 마친 사냥꾼에게 가죽옷을 지어 준단다.`,`한바다: 입고 다시 나가 보거라. ${WAD.wins}번은 이겨 봐야 어엿한 사냥꾼이지.`]},
 ask:['한바다: 돌바람 마을까지 하얀 새가 데려다줄 거다. 떠날 준비가 되었느냐?','한바다: 준비가 되면 말하거라. 「새 석상」이나 선착장의 배로도 갈 수 있다.'],
 first3:['돌바람 대륙의 돌바람 마을. 네 원소의 부족이 만나는 가운데 땅이다.','한바다 족장의 말대로 하늘에서 붉은 산의 재가 날려 샘과 시내에 내려앉는다. 먼저 약초꾼을 찾아가 보자.','물의 땅에는 새 석상이나 메뉴의 「마을 이동」으로 언제든 돌아갈 수 있다.'],
 hello:['바다 건너 물의 땅. 둥근 산호 섬 안쪽, 잔잔한 바다 위에 물너울이 있다. 오늘은 나루가 처음으로 사냥꾼의 길에 나서는 날이다.','먼저 샘 위쪽 큰 집 앞에 서 있는 족장 한바다를 찾아가 보자. 왼쪽 아래 둥근 패드를 밀거나 땅을 누르면 걸어간다.'],
 isl:{src:'assets/maps/water_land.webp',c:'#bff6ff',x:.167,y:.836,w:420,h:196,z:.84,vil:[98,132],cave:[372,92],name:[236,18],at:{wa_vil:(x,y)=>[98+(x-y)*3,94+(x+y-36)*1.9],wa_beach:trAff([[3,20],[142,122]],[[36,22],[262,104]],[[20,8],[210,60]]),wa_coral:trAff([[3,8],[262,106]],[[36,8],[352,96]],[[20,0],[312,62]]),wa_cave:()=>[366,78],wa_cave2:()=>[374,58]}}},
 {mk0,put,man,ring,ob,inn,bird}=trMk(T),WN=T.N,waS=()=>trS('w');
/* ----- 물너울 -----
   DK: 널빤지 다리. ['r',안지름,바깥지름] 둥근 마당, ['l',x0,y0,x1,y1,반너비] 다리, ['c',x,y,반지름] 끝의 둥근 자리. SD: 모래. 자리는 모두 마을 한가운데(C,C)에서 잰다 */
const C=18,DK=[['r',2.95,6.5],['l',-4.4,-4.4,-7.3,-7.3,1.5],['l',-6,1.1,-8.5,1.5,1.1],['l',1.1,-6,1.5,-8.5,1.1],['l',5.8,-2.3,8.5,-3.5,1.1],['l',-2.2,5.8,-3.4,8.5,1.1],['l',6,2.6,9.3,3.9,1.05],['l',4.4,4.4,8.7,8.7,1.8]],SD=[[0,0,2.7],[9.4,9.4,2.2],[11.2,11.2,3.5],[12.6,12.6,3.3],[14,14,2.7],[15.6,15.6,2.5],[17.2,17.2,2.6],[19,19,2.8],[21,21,3]],
 onDk=(x,y,p=0)=>DK.some(([t,a,b,c,d,e])=>{if(t=='r'){const r=Math.hypot(x,y);return r>=a+p&&r<=b-p}const dx=c-a,dy=d-b,L=Math.hypot(dx,dy),u=((x-a)*dx+(y-b)*dy)/L,v=Math.abs((x-a)*dy-(y-b)*dx)/L;return u>=-.6&&u<=L+.05&&v<=e-p}),
 onSd=(x,y,p=0)=>SD.some(([a,b,r],i)=>i&&Math.hypot(x-a,y-b)<=r-p);
{const N=36,m=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>onDk(x-C,y-C,.32)?0:x+y>=2*C+17&&onSd(x-C,y-C,1.1)?4:22)),M=mk0('wa_vil',{m,lowlv:12,no39:1,n:WAD.vil,gr:'#b98d5c',gr2:'#b0855a',bgm:'village',mix:2}),P=(k,x,y,w,o)=>put(M,k,C+x,C+y,w,o);
 P('spring',0,0,250,{r:2.2,oy:42,gl:[-120,170,.75]});P('chief',-9.4,-9.4,352,{r:2.1,oy:58});P('boatm',-10.6,1.7,268,{r:2,oy:52});P('store',1.7,-10.6,272,{r:2,oy:52});P('inn',10.6,-4.4,276,{r:2,oy:52});P('pen',-4.4,10.8,268,{r:2,oy:58});P('dock',11.3,4.6,238,{r:1.7,oy:50,dd:.2});
 for(const[a,b]of[[-5,10],[-4,10],[-5,11],[-4,11]])m[C+b][C+a]=0; // 우리 안: 짐승이 노닌다. 다리와 이어져 있지 않다
 P('gate',11.2,11.2,312,{oy:18,dd:-.6});for(const[a,b]of[[13,9],[14,8],[13,8],[9,13],[8,14],[8,13],[14,9],[9,14]])m[C+b][C+a]=22;
 for(const[x,y]of[[-5.4,-2.6],[-2.6,-5.4],[-6.1,3.6],[4.2,-5],[2.2,6.7],[8.3,5.6],[5.6,8.3]])P('lamp',x,y,58,{r:.4,oy:8,gl:[-86,80,.8],fl:x<y});
 // 물속의 산호와 바위, 물가 나무
 for(const[k,x,y,w,fl]of[['coral',-9.2,-3,96],['rock',-7.6,-4.6,66,1],['crag',-3.2,-9.4,130],['coral',-4.6,-7.8,78,1],['fan',6.4,-8.2,120],['rock',5.2,-6.9,60],['clam',9.2,-.4,84],['weed',8.4,.9,62],['coral',12.6,.4,96,1],['weed',-8.6,5.2,70],['clam',-7.4,6.6,80,1],['tree',-10.6,7.6,190],['coral',-9.2,9.4,92],['rock',-1.4,9.6,66],['weed',.6,8.6,64],['coral',2.4,10,90,1],['crag',4.6,12.6,130],['fan',1,13,130,1],['crag',14.4,-.6,140],['fan',14.6,1.6,120,1],['rock',8.2,6.4,54],['clam',-13,-3.2,86],['weed',-12.4,4.8,72],['fan',-13.2,-6.4,140],['coral',-6.4,-12.8,100],['weed',4.6,-12.6,74,1],['tree',7.4,-12.2,190]])P(k,x,y,w,{oy:8,fl});
 ring(M,C,15.8,27,[['crag',190],['fan',160],['coral',150],['crag',210]],0,.24);ring(M,C,18.4,24,[['tree',270],['crag',230],['fan',200],['tree',250]],1,.24);ring(M,C,21.8,24,[['tree',300],['crag',240],['tree',320]],2,.2);ring(M,C,25.4,26,[['tree',330],['crag',250]],3,.16);
 // 선착장 앞(화면 오른쪽 아래)을 가리는 큰 것은 뺀다
 M.fr=M.fr.filter(o=>!(o.rg!=null&&o.h>110&&o.x-C>7&&o.y-C>1&&o.y-C<o.x-C&&Math.hypot(o.x-C,o.y-C)<21));
 M.crit=[['neukdae_w',C-5,C+10,0],['neukdae_w',C-4,C+11,3]].filter(q=>SP[q[0]]);M.exits.push({x:C+14,y:C+14,to:'wa_beach',tx:4,ty:20,lk:()=>waS()>0,msg:'혼자 나가면 위험하다. 큰 집 앞의 족장 한바다에게 첫 펫부터 받자.'},{x:C+9,y:C+4,to:'village',tx:0,ty:0,boat:1,lb:'돌바람 대륙 가는 배',lk:()=>waS()>=8,msg:'돌바람 대륙으로 가는 배다. 아직 물너울에서 할 일이 남아 있다.'});
 M.deck39=r=>{const pl=IM.wa_plank,ps=IM.wa_post,sn=IM.wa_sand;if(!pl||!ps||!sn)return;const q=1.5,x=r.c.getContext('2d'),tf=(dy=0)=>x.setTransform(32*q,16*q,-32*q,16*q,r.ox*q,(r.oy+dy)*q),shp=(e,p)=>{const[t,a,b,c,d,w]=e;if(t=='r'){x.moveTo(C+b+p,C);x.arc(C,C,b+p,0,7);x.moveTo(C+a-p,C);x.arc(C,C,a-p,7,0,true);return}const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L,W1=w+p;x.moveTo(C+a-uy*W1,C+b+ux*W1);x.lineTo(C+c-uy*W1+ux*p,C+d+ux*W1+uy*p);x.lineTo(C+c+uy*W1+ux*p,C+d-ux*W1+uy*p);x.lineTo(C+a+uy*W1,C+b-ux*W1);x.closePath()},
  each=f=>{for(const e of DK){x.beginPath();shp(e,f.p||0);f(e)}},fill=(c,dy,p)=>{tf(dy);x.fillStyle=c;each(Object.assign(()=>x.fill('evenodd'),{p}))},sand=p=>{x.beginPath();for(const[a,b,s]of SD){x.moveTo(C+a+s+p,C+b);for(let i=1;i<=40;i++){const g1=i/40*6.2832,k=s+p+Math.sin(g1*3+a)*.1+Math.sin(g1*7+b*2)*.06;x.lineTo(C+a+Math.cos(g1)*k,C+b+Math.sin(g1)*k)}}x.fill()};
  x.save();tf();{const G=x.createRadialGradient(C,C,10,C,C,27);G.addColorStop(0,'rgba(14,92,150,0)');G.addColorStop(1,'rgba(14,74,138,.66)');x.fillStyle=G;x.fillRect(-24,-24,84,84)}
  x.fillStyle='rgba(255,255,255,.28)';sand(.62);x.fillStyle='rgba(255,255,255,.72)';sand(.34);x.fillStyle='#d9bd93';sand(.18);{const pt=x.createPattern(sn,'repeat');pt.setTransform(new DOMMatrix().scale(1/44));x.fillStyle=pt;sand(0)}
  fill('rgba(6,58,84,.16)',34,.1);fill('rgba(6,58,84,.22)',26,.02);
  // 기둥: 뒤쪽 가장자리는 윗부분만, 앞쪽은 물속까지
  const PO=[],po=(a,b,nx,ny)=>PO.push([a,b,nx+ny>.05]);for(let i=0;i<20;i++){const a=(i+.5)/20*6.2832,c=Math.cos(a),s=Math.sin(a),R=6.5;if(!DK.some(e=>e[0]=='l'&&(([,p,q2,u,v,w])=>{const L=Math.hypot(u-p,v-q2);return Math.abs((c*R-p)*(v-q2)-(s*R-q2)*(u-p))/L<w+.45&&(c*u+s*v)>0})(e)))po(c*R,s*R,c,s)}for(let i=0;i<10;i++){const a=(i+.25)/10*6.2832,c=Math.cos(a),s=Math.sin(a);po(c*2.95,s*2.95,-c,-s)}
  for(const[t,a,b,c,d,w]of DK)if(t=='l'){const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L,n=Math.max(1,Math.round(L/2.3));for(let i=0;i<=n;i++){const k=L*i/n,X1=a+ux*k,Y1=b+uy*k;for(const s of[1,-1]){const px=X1-uy*w*s,py=Y1+ux*w*s;if(Math.hypot(px,py)>6.75)po(px,py,-uy*s,ux*s)}}}
  PO.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);const pd=(L,fr)=>{x.setTransform(q,0,0,q,0,0);for(const[a,b,f]of L){const X=r.ox+(a-b)*32,Y=r.oy+(2*C+a+b)*16,w=19,h=w*ps.height/ps.width;if(f){if(fr){x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(X,Y+h*.43,w*.62,3.4,0,0,7);x.fill();x.drawImage(ps,X-w/2,Y-h*.53,w,h)}}else if(!fr)x.drawImage(ps,0,0,ps.width,ps.height*.62,X-w/2,Y-h*.5,w,h*.62)}};
  fill('#3a2413',13,.06);fill('#7a5230',11,.03);fill('#5a3a20',5,.05);
  // 널: 마당은 바퀴살처럼, 다리는 건너는 쪽과 엇갈리게
  let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,row=(k,dx,dy,w,h)=>{const L=Math.min(740,w*118),sx=rnd()*(740-L);x.drawImage(pl,sx,(k%10)*50.7+5,L,42,dx,dy,w,h);x.fillStyle=`rgba(${rnd()<.5?'255,226,170':'60,30,10'},${(rnd()*.13).toFixed(3)})`;x.fillRect(dx,dy,w,h);x.strokeStyle='rgba(58,32,14,.8)';x.lineWidth=.045;x.strokeRect(dx,dy,w,h)};
  tf();x.save();x.beginPath();shp(DK[0],0);x.clip('evenodd');for(let i=0;i<92;i++){const a=i/92*6.2832,w=6.5*6.2832/92;x.save();x.translate(C,C);x.rotate(a);x.beginPath();x.moveTo(2.9,-2.9*3.1416/92*1.02);x.lineTo(6.6,-w*.515);x.lineTo(6.6,w*.515);x.lineTo(2.9,2.9*3.1416/92*1.02);x.closePath();x.clip();row(i*7,2.9,-w/2,3.7,w);x.strokeStyle='rgba(58,32,14,.85)';x.lineWidth=.07;x.beginPath();x.moveTo(2.9,-2.9*3.1416/92);x.lineTo(6.6,-w/2);x.stroke();x.restore()}x.restore();
  const rim=()=>{x.strokeStyle='#4a2c16';x.lineWidth=.2;x.stroke();x.strokeStyle='#c39561';x.lineWidth=.11;x.stroke()};x.beginPath();x.arc(C,C,6.42,0,7);rim();x.beginPath();x.arc(C,C,3.03,0,7);rim();
  pd(PO,false);tf();
  for(const e of DK.slice(1)){const[,a,b,c,d,w]=e,L=Math.hypot(c-a,d-b),n=Math.round(L/.36);x.save();x.translate(C+a,C+b);x.rotate(Math.atan2(d-b,c-a));for(let i=0;i<n;i++){x.save();x.translate((i+.5)*L/n,0);x.rotate(Math.PI/2);row(i*3+2,-w,-L/n/2,w*2,L/n);x.restore()}for(const s of[1,-1]){x.beginPath();x.moveTo(Math.max(0,6.6-Math.hypot(a,b)),s*(w-.08));x.lineTo(L,s*(w-.08));rim()}x.restore()}
  pd(PO,true);x.restore()}}
/* ----- 들판 ----- */
const deco=(M,D)=>{const w=M.m[0].length;for(let y=1;y<M.m.length-1;y++)for(let x=1;x<w-1;x++){const h=hash(x*5+3,y*7+2),wet=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M.m[y+b]?.[x+a]==3);if(M.m[y][x]!==0||M.sea39&&M.sea39(x,y))continue;if(wet){if(h<.2)put(M,h<.1?'weed':'rock',x,y,h<.1?48:44,{dd:-.4});continue}for(const[p,k,w0]of D)if(h<p){put(M,k,x+(h*400%1-.5)*.5,y,w0*(.85+(h*900%1)*.3),{dd:-.4,fl:h*70%1<.5});break}}};
// 조개 모래벌: 위쪽은 바다. 사이사이 물웅덩이. sea39 는 지도 밖까지 바다인 자리
{const g0=gen(40,24,611,{grass:0,water:4,wall:.045,path:[[3,14],[9,14],[9,6],[19,6],[19,15],[28,15],[28,11],[36,11],[36,16]]}),sea=(i,y)=>y<5+Math.sin(i*.42+1)*1.3+Math.sin(i*1.1)*.4,m=[...Array.from({length:6},()=>Array(40).fill(0)),...g0];for(let y=0;y<10;y++)for(let x=0;x<40;x++)if(sea(x,y))m[y][x]=3;else if(y<=6)m[y][x]=x==0||x==39?1:0;
 const M=mk0('wa_beach',{m,sea39:sea,mix:2});deco(M,[[.018,'clam',46],[.034,'coral',50],[.05,'rock',42]]);
 M.exits.push({x:3,y:20,to:'wa_vil',tx:29,ty:29},{x:36,y:22,to:'wa_coral',tx:4,ty:8,lk:()=>waS()>=5,msg:'산호 숲으로 가는 길은 아직 물이 깊다. 물너울의 일을 먼저 끝내자.'})}
// 산호 숲: 가운데로 물길이 흐르고, 물이 빠져 드러난 모래톱으로 건넌다
{const m=gen(40,24,629,{grass:0,water:2,wall:.085,path:[[3,8],[12,8],[12,15],[27,15],[27,8],[36,8]]}),M=mk0('wa_coral',{m,cor:1,mix:2,gr:'#ecc9b4',gr2:'#e6bfaa',pc:'#ecdcb8'});for(let y=0;y<24;y++)for(let x=1;x<39;x++){const c=20+Math.sin(y*.36+.6)*2.8,d=Math.abs(x-c);if(Math.abs(y-15)<=1){if(d<4)m[y][x]=4}else if(d<2)m[y][x]=3;else if(d<3&&m[y][x]==1)m[y][x]=0}
 deco(M,[[.03,'coral',58],[.045,'weed',50],[.06,'rock',44],[.07,'clam',44]]);M.exits.push({x:3,y:8,to:'wa_beach',tx:35,ty:22},{x:36,y:8,to:'wa_cave',tx:4,ty:9,st38:2,lk:()=>waS()>=6,msg:'굴 앞에 덩치 큰 수달이 버티고 있다.'})}
// 달물 굴: 벽은 있는 굴 그림(땅속 깊은 굴), 바닥과 안의 물건은 물의 부족 것
{const cv=(id,seed,path,o)=>{const m=gen(28,18,seed,{grass:0,water:5,wall:.07,path});for(const[a,b]of[path[0],path[path.length-1]])for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(m[b+j][a+i]!=4)m[b+j][a+i]=0;return mk0(id,{m,cave:1,cv39:'abyss',vig:'4,22,48',gr:'#6f7f9c',gr2:'#66789a',pc:'#93879c',c3:'#3f9ad6',bgm:'cave',tx:['stone','stone','cpath','water'],mix:2,...o})};
 const A1=cv('wa_cave',643,[[3,9],[8,9],[8,13],[16,13],[16,5],[24,5]]),D1=cv('wa_cave2',659,[[3,12],[9,12],[9,5],[18,5],[18,11],[23,11]]);
 A1.exits.push({x:3,y:9,to:'wa_coral',tx:35,ty:8,st38:1},{x:24,y:5,to:'wa_cave2',tx:4,ty:12,st38:2});D1.exits.push({x:3,y:12,to:'wa_cave',tx:23,ty:5,st38:1})}
// 굴 안의 빛: 조개 등불과 빛나는 물풀, 큰 조개
for(const[id,L]of[['wa_cave',[[6,7,'lamp'],[11,12,'weed'],[13,6,'clam'],[18,8,'lamp'],[21,3,'weed'],[20,13,'clam'],[5,14,'weed'],[25,8,'lamp']]],['wa_cave2',[[6,10,'lamp'],[12,8,'clam'],[7,4,'weed'],[15,3,'lamp'],[20,7,'weed'],[16,13,'clam'],[24,13,'lamp'],[11,14,'weed']]]])for(const[a,b,k]of L){const at=cvSpot(MAPS[id],a,b);if(at)put(MAPS[id],k,at[0],at[1],{lamp:62,weed:70,clam:84}[k],{r:.4,oy:8,gl:k=='lamp'?[-90,120,1]:[-24,96,.8]})}
/* ----- 사람 ----- */
const V=MAPS.wa_vil;
man(V,'wa_elder',12,12,()=>waElder());man(V,'wa_keeper',21,20,()=>waKeeper());man(V,'wa_boatman',10,19,()=>waBoat());man(V,'wa_trader',19,10,async()=>{await shop34('water')});
man(V,'wa_kid',15,23,async()=>{const s=waS();await talk([s<1?'찰랑: 오늘 사냥꾼 되는 날이지? 한바다 족장님이 아까부터 기다리셔!':s<5?'찰랑: 물빛 늑돌이는 물너울에서만 태어나. 헤엄도 나보다 잘 쳐!':s<7?'찰랑: 산호 숲은 물이 빠졌을 때만 걸어서 갈 수 있어. 지금이 딱이야!':s<9?'찰랑: 샘이 다시 춤춘다! 나도 크면 사냥꾼 할래.':'찰랑: 소라를 귀에 대면 바다 건너 소리가 들려. 화산 속에 사는 부족도 있대!'])});
inn(V,26,14,70,'wa_inn','그물 침대가 바람에 흔들리고, 건너편 우리에서 짐승들이 논다.','그물 침대에서 푹 쉬었다. 모두 기운을 되찾았다!');
bird(V,23,20,'바다 건너 물의 땅, 물결 부족의 마을. 얕은 바다 위의 기둥집');
// 막힌 물길 셋, 조개 도둑, 굴 안쪽의 잠꾸러기
[[7,24],[16,10],[31,21]].forEach(([x,y],i)=>{const at=cvSpot(MAPS.wa_beach,x,y);if(at)ob(MAPS.wa_beach,{x:at[0],y:at[1],n:'막힌 물길',ob:'wa_dam',hy:56,v34:'wa_dam'+i,st:i,f:()=>waDam(i),hide:()=>waS()!=3||(S.fl.fs|0)>>i&1})});
{const q=WAD.otter,at=cvSpot(MAPS.wa_coral,33,9,{path:0})||[33,9];WN.otter=ob(MAPS.wa_coral,{x:at[0],y:at[1],n:'조개 도둑 수달',mon:q.sp,ms:2.2,lh:100,v34:'wa_otter',f:()=>waOtter(),hide:()=>waS()!=5})}
{const q=WAD.sleeper,at=cvSpot(MAPS.wa_cave2,22,12,{path:0})||[22,12];WN.sleeper=ob(MAPS.wa_cave2,{x:at[0],y:at[1],n:'잠꾸러기 돌말이',mon:q.sp,ms:2.4,lh:90,v34:'wa_sleeper',f:()=>waSleeper(),hide:()=>waS()!=6})}
V34.shop.water=WAD.shop;
/* ----- 샘 ----- 샘물이 줄어든 동안(2~7단계)은 빛이 여리고 물방울이 튀지 않는다 */
const waHot=T.hot=()=>{const s=waS();return s>1&&s<8?.35:1};
T.fx=(o,cx,y,tm)=>{if(o.k!='o_wa_spring'||waHot()<=.6)return;const Y=y-o.h*.62;for(let i=0;i<10;i++){const p=((tm/(900+i*70)+i*.41)%1+1)%1,s=(hash(i,5)-.5)*2,a=cx+s*p*52,b=Y-Math.sin(p*Math.PI)*(24+hash(i,9)*20)+p*30;g.globalAlpha=(1-p)*.9;g.fillStyle=i%3?'#c8fbff':'#ffffff';const z=2.6-p;g.fillRect(a-z/2,b-z/2,z,z)}g.globalAlpha=1};
T.ob={wa_dam:(c,n,x,y,tm)=>{if(CUST.o_wa_crag)A(c,'o_wa_crag',x,y+10,112/T.Z.crag[0]);if(CUST.o_wa_clam)A(c,'o_wa_clam',x+30,y+14,52/T.Z.clam[0]);const a=reduce?.6:.5+.5*Math.sin(tm/300);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.3*a;c.drawImage(glowOf('110,235,255'),x-48,y-44,96,70);c.restore();label(c,n.n,x,y-58)}};
/* ----- 이야기 ----- */
async function waElder(){const s=waS();
 if(s==0){await talk(['한바다: 하하, 왔구나 나루야! 오늘은 네가 사냥꾼이 되는 날이지.','한바다: 우리 물결 부족은 「마르지 않는 샘」을 지켜 왔단다. 바다 한가운데서도 늘 맑은 물이 솟는 샘이야.','한바다: 이 늑돌이가 아침부터 네 곁을 떠나지 않더구나. 함께 가겠다는 뜻이지.']);await trPet(T);
  await talk([S.fl.gl2?'한바다: 펫은 늘 네 곁에서 함께 싸운단다. 먼저 한번 쓰다듬어 주거라.':'한바다: 좋은 눈빛이다. 나무 몽둥이와 가죽옷을 가방에 넣어 두었다. 둘 다 장착하고 나서거라.',S.fl.gl2?'한바다: 그러고 나면 다시 내게 오너라. 줄 것이 있다.':`한바다: 아래쪽 문을 나서면 조개 모래벌이다. ${WAD.wins}번만 이기고 돌아오너라.`]);S.fl.f0=1;S.fl.fw=0;save();tip('mark')}
 else if(s==1&&await LRN39.gift(T));
 else if(s==1){if((S.fl.fw|0)<WAD.wins)await talk([`한바다: 조개 모래벌에서 늑돌이와 손발을 맞춰 보거라. (${S.fl.fw|0}/${WAD.wins})`]);else{await talk(['한바다: 벌써 이만큼 해냈구나! 장하다.','쪼르르… 힘차게 솟던 샘물이 갑자기 낮아졌다.','한바다: 샘물이 줄다니… 평생 처음 보는 일이다. 샘지기 옹달에게 가 보거라. 샘 곁에 있을 거다.']);const r=S.fl.gl2?{sh:WAD.rw.hunt.sh}:WAD.rw.hunt;trUp(2,r);gotBar(r)}}
 else if(s==8){await talk(['한바다: 샘이 다시 솟는구나! 네가 해냈다, 나루야.','한바다: 하지만 물에 섞인 이 검은 재는 바다 건너 붉은 산의 것이다. 산의 주인 타오름이 깨어난 모양이야.','한바다: 돌바람 마을로 가거라. 네 원소의 부족이 만나는 곳이란다. 이 뼈창이 너를 지켜 줄 거다.']);if(!RG40.has('smash'))await talk([RING.smash.w]);await trDone(T,{...WAD.rw.leave,ring:'smash'})}
 else if(s==9&&S.fl.tr=='w')await trAsk(T);
 else if(s==9)await talk(['한바다: 먼 길을 왔구나! 여기는 산호 섬 안의 물너울, 물결 부족의 마을이란다.','한바다: 샘물 한 모금 마시고 푹 쉬다 가거라. 지친 몸이 금세 가벼워질 거다.']);
 else await talk([['','','한바다: 샘지기 옹달이 샘 곁에 있을 거다.','한바다: 막힌 물길은 조개 모래벌에 있단다. 푸르게 빛나는 자리를 찾아보거라.','한바다: 배 장인 뚝딱에게 들렀느냐? 왼쪽 다리 끝에 있단다.','한바다: 산호 숲은 모래벌 끝에 있다. 조개 도둑을 조심하거라.','한바다: 달물 굴 안쪽으로 가 보거라. 약초를 넉넉히 챙기고.','한바다: 어서 옹달에게 첫 물방울을 가져다주거라!'][s]]);save()}
async function waKeeper(){const s=waS(),rest=async()=>{healAll();snd('heal');await talk(['맑은 샘물을 마시고 모두 기운을 되찾았다!']);save();hud()};
 if(s==2){await talk(['옹달: 큰일이에요, 샘물이 반으로 줄었어요!',`옹달: 모래벌 밑으로 샘까지 물길이 이어져 있는데, 어디가 막힌 것 같아요. 「막힌 물길」 ${WAD.need}곳을 뚫어 주세요.`,S.fl.gl2?RING.teach.w:'옹달: 이제 전투가 손에 익었죠? 「자동」을 켜면 펫과 알아서 싸울 수 있어요. 가는 길에 짐승도 한 마리 더 벗으로 삼아 보세요!']);if(S.fl.gl2)LRN39.teach();S.fl.f0=3;S.fl.fs=0;snd('buy');save();hud();try{aqUI()}catch(e){}return}
 if(s==3){const n=FR39.cnt();if(n<WAD.need)await talk([`옹달: 막힌 물길은 조개 모래벌에서 푸르게 빛나고 있어요. (${n}/${WAD.need})`]);else{await talk(['옹달: 물소리가 들려요! 물길이 다시 열렸어요.','샘물이 조금 차올랐다. 하지만 예전만큼은 아니다.','옹달: 물이 처음 솟는 곳은 산호 숲 너머 달물 굴이에요. 거기서도 무슨 일이 생겼나 봐요.','옹달: 숲으로 가기 전에 뚝딱 할머니에게 도끼를 부탁해 보세요!']);trUp(4,gOwn('arm','hide')?WAD.rw.dam:{...WAD.rw.dam,gear:[['arm','hide']]})}return}
 if(s==7){await talk(['옹달: 그게 「첫 물방울」이에요? 진주조개에 담아 샘에 넣어 볼게요!','쏴아아! 샘물이 하늘 높이 솟구쳤다.','옹달: 살아났어요, 샘이 살아났어요! 그런데… 물에 검은 재가 섞여 있어요. 어서 한바다 족장님께 알려 주세요!']);snd('heal');trUp(8,WAD.rw.spring);return}
 await talk([s<2?'옹달: 저는 샘을 지키는 옹달이에요. 다치면 언제든 샘으로 오세요. 한 모금이면 금방 나아요.':s<9?'옹달: 조심해서 다녀오세요. 샘은 제가 지키고 있을게요.':'옹달: 덕분에 샘이 하루도 쉬지 않고 솟아요. 한 모금 드시고 가세요!']);await rest()}
// 만드는 것을 배우기 전(새 게임)에는 제작 창을 열지 않는다 (12-31)
async function waBoat(){if(LRN39.on()&&!window.GDOFF&&waS()<4){await talk(['뚝딱: 지금은 배를 고치느라 손이 없구나. 때가 되면 네 무기 만드는 법을 가르쳐 주마.']);return}if(waS()==4){if(!S.fl.f0m&&!gOwn('wep','flintaxe')){await talk(['뚝딱: 옹달이가 보냈다고? 어디 보자… 그 무기로는 어림도 없지.','뚝딱: 재료는 내가 주마. 사냥꾼이라면 제 무기는 제 손으로 만들 줄 알아야지!']);S.fl.f0m=1;rwd(WAD.rw.make);snd('buy');save();hud();gotBar(WAD.rw.make);try{aqUI()}catch(e){}}if(!gOwn('wep','flintaxe'))await craftWin('뚝딱','wep');mode='talk';ui();await waMade();return}await forgeWin('뚝딱')}
// 부싯돌 도끼를 만들었으면 다음 이야기로 (퀘스트 칸에서 연 제작 창을 닫을 때도 부른다)
async function waMade(){if(waS()!=4||!gOwn('wep','flintaxe'))return;await talk(['뚝딱: 하하, 첫 솜씨치고 훌륭하구나!','뚝딱: 산호 숲에 덩치 큰 수달이 눌러앉았다. 샘에서 떠내려간 진주조개를 제 것이라며 안 내놓는다더구나.','뚝딱: 사나워진 숲의 짐승 무리부터 몰아내고, 조개도 찾아와 다오.']);trUp(5,WAD.rw.axe);gotBar(WAD.rw.axe)}
const waDam=i=>waS()==3?FR39.bit(i,['쌓인 조개와 산호를 치우자 맑은 물이 졸졸 흐르기 시작했다!'],['막힌 물길을 모두 뚫었다. 옹달에게 알리자.']):0;
async function waOtter(){if(waS()!=5)return;if(FR39.left('f0c')){await talk([`수달 둘레에 짐승들이 잔뜩 몰려 있다. 산호 숲의 짐승부터 몰아내자. (${S.fl.f0c|0}/${WAD.herd})`]);return}await talk(['덩치 큰 수달이 진주조개를 끌어안고 배를 벅벅 긁고 있다.']);if(!await trFight(WAD.otter,{bz:2,name:'조개 도둑 수달',it:'수달이 조개를 등 뒤로 감추고 이를 드러냈다!',sk:[{kind:'atk',w:3},{n:'조개 던지기',kind:'all',m:.7,w:1},{n:'물장구 돌진',kind:'one',m:1.4,charge:'배를 깔고 미끄러질 준비를 한다…',w:1}]})){await talk(['수달이 다시 조개를 끌어안았다. 체력을 채우고 다시 오자.']);return}
 await talk(['수달은 조개를 슬그머니 내려놓고 물속으로 달아났다. 진주조개를 되찾았다!','굴 안에서 드르렁, 낮게 코 고는 소리가 들려온다…']);const r=LRN39.noAcc(WAD.rw.otter);trUp(6,r,1);gotBar(r)}
async function waSleeper(){if(waS()!=6)return;if(FR39.left('f0v')){await talk([`굴 안에 짐승 떼가 가득해 다가갈 수 없다. 달물 굴의 짐승부터 몰아내자. (${S.fl.f0v|0}/${WAD.herd})`]);return}await talk(['물이 솟는 구멍을 커다란 돌말이가 몸을 둥글게 말고 막고 있다. 쿨쿨 잠들었다!','살살 흔들어 깨워 보았지만, 단잠을 깨운 것이 몹시 못마땅한 모양이다.']);if(!await trFight(WAD.sleeper,{bz:2.2,name:'잠꾸러기 돌말이',it:'잠에서 깬 돌말이가 등껍질을 곤두세웠다!',sk:[{kind:'atk',w:3},{n:'데굴데굴',kind:'all',m:.75,w:1},{n:'등껍질 박치기',kind:'one',m:1.5,charge:'몸을 둥글게 말고 힘을 모은다…',w:1}]})){await talk(['돌말이는 하품을 하고 다시 물구멍 위에서 잠들었다. 체력을 채우고 다시 오자.']);return}
 await talk(['돌말이가 데굴데굴 굴러 물구멍에서 비켜났다. 하품을 하더니 그 자리에서 또 잠든다.','쏴아아! 막혔던 물이 힘차게 솟아올라 물길을 따라 흘러간다.','물줄기에서 푸르게 빛나는 물방울 하나가 떠올랐다. 「첫 물방울」을 받았다!']);S.fl.f0=7;LRN39.giveAcc();healAll();save();hud();try{aqUI()}catch(e){}
 log('물너울로 돌아갈까?');if(AQ.on||await choose(['바로 돌아간다','걸어서 간다'])==0)await FR39.go('wa_vil',20,22,'물너울',null)}
T.plan=s=>{const N=WN,to=(n,txt,o)=>({to:n,txt,...o});switch(s){case 0:return to(N.wa_elder,'족장 한바다에게 가기');case 1:return(S.fl.fw|0)<WAD.wins?{hunt:'wa_beach',txt:`조개 모래벌에서 짐승과 싸워 이기기 (${S.fl.fw|0}/${WAD.wins})`}:to(N.wa_elder,'족장 한바다에게 돌아가기');case 2:return to(N.wa_keeper,'샘지기 옹달에게 가기');
  case 3:{const n=FR39.near('wa_beach','wa_dam');return n&&FR39.cnt()<WAD.need?to(n,`조개 모래벌에서 막힌 물길 뚫기 (${FR39.cnt()}/${WAD.need})`):to(N.wa_keeper,'옹달에게 알리기')}
  case 4:return to(N.wa_boatman,'배 장인 뚝딱에게 가기');case 5:return FR39.left('f0c')?{hunt:'wa_coral',txt:FR39.herd('f0c','wa_coral')}:to(N.otter,'산호 숲의 조개 도둑 찾아가기',{boss:1});case 6:return FR39.left('f0v')?{hunt:'wa_cave',txt:FR39.herd('f0v','wa_cave')}:to(N.sleeper,'달물 굴 안쪽 살펴보기',{boss:1});case 7:return to(N.wa_keeper,'옹달에게 첫 물방울 가져다주기');case 8:return to(N.wa_elder,'족장 한바다에게 알리기')}return null};
T.made=waMade;FR39.ready(T);
}
