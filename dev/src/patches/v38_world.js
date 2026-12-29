/* ---------- 돌바람 대륙과 동굴 새 단장 (GPT 그림 v9) ----------
   절벽(칸 6)과 굴의 벽은 마름모 한 칸짜리 덩어리 그림이라 틈 없이 이어 놓는다. 뒤에 걸을 수 있는 땅이 있으면 낮은 그림(_l)을 써서 사람이 가려지지 않게 한다
   굴: 다섯 곳마다 벽, 기둥, 볼거리, 바닥이 다르다. 바닥 그림은 그 굴에 가까이 가거나 들어갈 때 받는다. 그림이 없으면 예전 모습 그대로
   큰 볼거리(lm_*)는 막힌 칸 22 를 깔고 놓는다. 나머지 꾸밈은 밟고 지나가거나 원래 막힌 칸의 그림만 바꾼다. 지도 칸, 길, 짐승, 저장은 그대로 */
{const N={wall:['굴 벽',66],};const R=(k,n,h)=>{const o='o_'+k;AT[o]=AT.o_boulder;OBJN[o]=n;REFH[o]=h};
 for(const c of['fire','sand','wind','ice','abyss']){for(const i of[1,2,3]){R(`cv_${c}_wall${i}`,'굴 벽',75.5);R(`cv_${c}_wall${i}_l`,'굴 벽',52.2)}R(`cv_${c}_pillar`,'굴 기둥',88);R(`cv_${c}_spike`,'굴 바위',50);for(const i of[1,2,3,4])R(`cv_${c}_deco${i}`,'굴 볼거리',62)}
 for(const c of['high','red','moss','sand'])for(const i of[1,2,3]){R(`cl_${c}_${i}`,'절벽',75.5);R(`cl_${c}_${i}_l`,'절벽',55)}
 for(const c of['meadow','jungle','lake','coast','south','dry','high','volcano','port'])R('lm_'+c,'볼거리',c=='coast'?150:c=='lake'||c=='dry'?190:c=='port'?200:225);
 const D={flowers1:24,flowers2:24,log:30,stump:38,mushroom:34,reeds:50,lily:26,shells:18,driftwood:32,cactus:44,skullsmall:28,rocks_moss:40,lavarock:44,vent:50,campfire:36,tent:92,signpost:60,totem_small:62,fence_vine:42,hay:58};for(const k in D)R('dc_'+k,'꾸밈',D[k]);
 for(const k of['petals','leaves','pebbles','puddle','roots','cracks','tracks','tallgrass'])R('pt_'+k,'바닥 얼룩',k=='tallgrass'||k=='roots'?34:30)}
const WL39={on:!!(LAND&&WD.zones),HM:y=>y<C2Y,tx:{},NR:[[-1,0],[0,-1],[-1,-1]]};
// 벽 그림 고르기: 뒤(위쪽 세 칸)에 걸을 수 있는 땅이 있으면 낮은 것
const wlWall=(b,x,y,ok)=>{const i=1+Math.floor(lh(x,y,81)*2.9999),lo=WL39.NR.some(([a,c])=>ok(x+a,y+c)),n=b+(b.startsWith('o_cl')?'_':'')+i+(lo?'_l':'');return CUST[n]?n:wlOr(b+(b.startsWith('o_cl')?'_':''),lo,n)};
// 아직 받는 중이면 먼저 온 다른 조각을 쓰고, 하나도 없으면 비워 둔다(''). 그림이 아예 없는 판이면 null (예전 바위)
const wlWait=n=>LZ!==null&&LZ[n]&&!LZ[n].bad?'':null,wlOr=(b,lo,n)=>{for(const i of[1,2,3]){const q=b+i+(lo?'_l':'');if(CUST0[q])return q}return wlWait(n)};
/* ----- 대륙: 절벽 ----- */
const wlCliff=(x,y)=>{const z=zkey(x,y),f=lfl(x,y);return z=='volcano'||z=='volcave'||f=='v'||f=='l'?'red':z=='jungle'||f=='j'?'moss':z=='dry'||f=='d'?'sand':'high'};
{const o0=objL;objL=function(c,M,t,x,y,cx,cy,sc){if(t==6&&!B&&WL39.HM(y)){const n=wlWall('o_cl_'+wlCliff(x,y),x,y,lwalk);if(n==='')return;if(n){const[X,Y]=iso(x,y);return A(c,n,X,Y,1)}}return o0(c,M,t,x,y,cx,cy,sc)}}
/* ----- 대륙: 막힌 칸의 바위와 나무 사이에 새 꾸밈을 섞는다 ----- */
{const k0=lkind;lkind=function(x,y){const n=k0(x,y);if(!WL39.HM(y))return n;const r=lh(x,y,82),f=lfl(x,y),z=zkey(x,y),L=z=='village'?[[.05,'hay'],[.08,'totem_small'],[.11,'fence_vine'],[.15,'stump']]:f=='j'?[[.05,'log'],[.09,'mushroom'],[.15,'rocks_moss']]:f=='d'?[[.16,'cactus'],[.2,'skullsmall']]:f=='v'||f=='l'?[[.2,'lavarock'],[.27,'vent']]:f=='b'?[[.12,'driftwood'],[.2,'shells']]:f=='r'?[[.12,'rocks_moss']]:[[.035,'log'],[.07,'stump'],[.12,'rocks_moss'],[.127,'tent'],[.135,'campfire']];
  if(r<.3&&f!='j'&&f!='v'&&f!='l'&&LAND.m[y+1]?.[x]===4&&lh(x,y,83)<.09)return CUST.o_dc_signpost?'o_dc_signpost':n;for(const[p,k]of L)if(r<p){const o='o_dc_'+k;return CUST[o]?o:n}return n}}
/* ----- 대륙: 걷는 땅의 꽃, 낙엽, 잔돌, 물가의 갈대 ----- */
const WLD={g:[[.018,'pt_tallgrass'],[.03,'pt_petals'],[.04,'dc_flowers1'],[.049,'dc_flowers2'],[.054,'pt_pebbles'],[.057,'pt_puddle']],j:[[.035,'pt_leaves'],[.055,'pt_roots'],[.066,'dc_mushroom']],d:[[.03,'pt_cracks'],[.038,'pt_pebbles'],[.043,'dc_skullsmall']],v:[[.035,'pt_cracks'],[.05,'pt_pebbles']],r:[[.05,'pt_pebbles'],[.07,'pt_tallgrass']],b:[[.022,'dc_shells'],[.03,'pt_pebbles']],p:[[.012,'pt_tracks'],[.02,'pt_pebbles']]};
const LM39=[['meadow',79,145],['jungle',126,88],['lake',122,102],['coast',174,130],['south',171,182],['dry',116,191],['high',81,88],['volcano',71,118]],LMK39=new Map;
if(WL39.on){for(const[k,x,y]of LM39){if(LAND.m[y]?.[x]==null)continue;for(let b=-3;b<=0;b++)for(let a=-3;a<=0;a++){if((a==-3||a==0)&&(b==-3||b==0)&&!(a==0&&b==0))continue;const t=LAND.m[y+b][x+a];if(t===0||t===1||t===2||t===6)LAND.m[y+b][x+a]=22}LMK39.set(y*LAND.w+x,k)}LMK39.set(107*LAND.w+181,'port');ZCELL=LREACH=ZPT=null}
{const t0=landTile;landTile=function(L,M,x,y,cx,cy,tm){if(!WL39.HM(y))return t0(L,M,x,y,cx,cy,tm);const K=y*LAND.w+x,lm=LMK39.get(K);
  if(lm){const n='o_lm_'+lm,q=lm=='port';if(CUST[n])L.push({d:x+y-(q?0:.6),f:()=>{const b=q&&!reduce&&!window.VLBAKE?Math.sin(tm/900)*2:0,u=S.x-S.y-(x-y),v=S.x+S.y-(x+y),hid=!window.VLBAKE&&v<-1&&v>-13&&Math.abs(u)<4;if(hid)g.globalAlpha=.5;A(g,n,cx,cy-(q?0:22)+b,1);g.globalAlpha=1}});if(q)t0(L,M,x,y,cx,cy,tm);return}
  t0(L,M,x,y,cx,cy,tm);const t=LAND.m[y]?.[x],f=lfl(x,y);if(DOORAT.has(K))return;
  if(t===3&&f=='w'){const r=lh(x,y,84),e=lwalk(x+1,y)||lwalk(x-1,y)||lwalk(x,y+1)||lwalk(x,y-1);if(e?r<.3:r<.05)L.push({d:x+y-.2,f:()=>A(g,e?'o_dc_reeds':'o_dc_lily',cx+(lh(x,y,12)-.5)*18,cy+4,1,r<.15)});return}
  if(t!==0&&t!==4||zkey(x,y)=='village'&&f!='g')return;const T=WLD[t===4?'p':f];if(!T)return;const r=lh(x,y,85);for(const[p,k]of T)if(r<p){const n='o_'+k,fl=k[0]=='p';if(CUST[n])L.push({d:x+y-(fl?1.4:.3),f:()=>A(g,n,cx+(lh(x,y,12)-.5)*18,cy+(lh(x,y,13)-.5)*8,1,lh(x,y,14)>.5)});return}}}
// 풀밭에 들꽃이 모여 핀 자리: 한 가지 무늬가 되풀이되어 보이지 않게 한다
{const o0=landOps,vn=(i,j)=>{const a=Math.floor(i/6),b=Math.floor(j/6),u=i/6-a,v=j/6-b,s=q=>q*q*(3-2*q),U=s(u),V=s(v),h=(p,q)=>lh(p,q,86);return(h(a,b)*(1-U)+h(a+1,b)*U)*(1-V)+(h(a,b+1)*(1-U)+h(a+1,b+1)*U)*V};
 landOps=function(ci,cj){const D=o0(ci,cj);if(!IM.dl_grass2||!WL39.HM(D.b1))return D;const i=D.ops.findIndex(o=>o[0]=='l'&&o[4]=='@grass');if(i>=0){const C=D.ops[i][1],G=[];for(let n=0;n<C.length;n+=2)if(vn(C[n],C[n+1])>.6)G.push(C[n],C[n+1]);if(G.length)D.ops.splice(i+1,0,['l',G,1.25,null,'@dl_grass2',1])}return D}}
/* ----- 굴 ----- */
const CV39={cave:'fire',sandcave:'sand',windcave:'wind',icecave:'ice',abyss:'abyss'},CVT39={fire:['lava','44,10,0','#4a2a28','#5a3430','#8a4a3a'],sand:['cv_quicksand','44,26,6','#c08a4a','#cf9c5c','#dcb074'],wind:['water','6,18,22','#5e7274','#6a7c58','#7a706a'],ice:['water','4,14,44','#2c6a94','#8fb6d8','#8fbcd8'],abyss:['cv_abysswater','16,6,44','#342c50','#3a3038','#66546e']},CVS39=new Set(['stone','volcanic','dryland','rock','icefloor','glacier','primaldeep']);
for(const k in MAPS){const M=MAPS[k],c=CV39[M.base38||k];if(!c||!M.cave||M.land||k.startsWith('b_'))continue;M.cv39=c;M.cs39=!!M.tx&&CVS39.has(M.tx[0]);if(M.cs39){M.vig=CVT39[c][1];if(M.water==null){M.gr=CVT39[c][2];M.gr2=CVT39[c][3];M.pc=CVT39[c][4]}}}
// 바닥 그림을 받아 그 굴의 모든 층에 깐다. 짝수 층은 두 바닥을 맞바꾼다
function cvTex39(c){if(WL39.tx[c])return WL39.tx[c];if(LZ!==null)for(const k in LZ)if(k.startsWith(`o_cv_${c}_`)&&!CUST0[k])extNeed(k);const L=[`cv_${c}1`,`cv_${c}2`,`cv_${c}p`,...(CVT39[c][0].startsWith('cv_')?[CVT39[c][0]]:[])];return WL39.tx[c]=Promise.all(L.map(n=>IM[n]?1:uiImg(`${EXTD}textures/${n}.jpg`).then(im=>{if(!im)throw n;IM[n]=im}))).then(()=>{for(const k in MAPS){const M=MAPS[k];if(M.cv39!=c||!M.cs39)continue;const e=(M.fl38||1)%2==0;M.tx=[e?L[1]:L[0],e?L[0]:L[1],L[2],CVT39[c][0]];M.mix=e?.66:.62;bkFree(M);M.bp=null}return true}).catch(e=>{console.warn('굴 바닥',e);WL39.tx[c]=null;return false})}
setInterval(()=>{try{if(!S||!S.map||!LAND)return;const M=MAPS[S.map];if(M.cv39){if(M.cs39)cvTex39(M.cv39);return}if(M.land)for(const e of LANDX){const c=CV39[e.to];if(c&&!WL39.tx[c]&&Math.abs(e.x-S.x)+Math.abs(e.y-S.y)<26){cvTex39(c);break}}}catch(e){}},700);
{const b0=bake;bake=function(M,t){const r=b0(M,t);if(M.cv39){const x=r.c.getContext('2d'),q=1.5,w=M.m[0].length,h=M.m.length,P=PAD+2;x.setTransform(32*q,16*q,-32*q,16*q,r.ox*q,r.oy*q);x.globalCompositeOperation='source-over';x.fillStyle='#09070b';for(const a of[[-P,-P,w+2*P,P-.4],[-P,h-.6,w+2*P,P],[-P,-P,P-.4,h+2*P],[w-.6,-P,P,h+2*P]])x.fillRect(...a);x.setTransform(1,0,0,1,0,0)}return r}}
{const o0=obj;obj=function(c,M,t,x,y,cx,cy,sc){const v=M.cv39;if(t!=1||!v)return o0(c,M,t,x,y,cx,cy,sc);const w=M.m[0].length,h=M.m.length,b='o_cv_'+v+'_';
  if(B){const n=b+['spike','pillar','deco1','spike','deco2','deco3','spike','pillar','deco4'][x%9];return CUST[n]?A(c,n,cx,cy,sc*.9,y%2>0):o0(c,M,t,x,y,cx,cy,sc)}
  const at=(a,e)=>M.m[e]?.[a],wl=(a,e)=>{const q=at(a,e);return q===1||q==null},ok=(a,e)=>{const q=at(a,e);return q===0||q===2||q===4},[X,Y]=iso(x,y);if(x<0||y<0||x>=w||y>=h)return;
  if(!x||!y||x==w-1||y==h-1||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,e])=>wl(x+a,y+e)).length>1){const n=wlWall(b+'wall',x,y,ok);return n?A(c,n,X,Y,1):n===''?void 0:o0(c,M,t,x,y,cx,cy,sc)}
  if(!M.cs39)return o0(c,M,t,x,y,cx,cy,sc);const nr=(M.ex39||(M.ex39=new Set([...M.exits,...M.npcs].flatMap(e=>[[1,1],[1,0],[0,1],[2,2],[1,2],[2,1]].map(([a,b])=>(e.y+b)*99+e.x+a))))).has(y*99+x);if(nr&&CUST[b+'spike'])return A(c,b+'spike',X,Y+4,.66);const r=lh(x,y,87),n=b+(r<.4?'spike':r<.58?'pillar':'deco'+(1+Math.floor(lh(x,y,88)*3.9999)));return CUST[n]?A(c,n,X,Y+4,1.12,lh(x,y,89)<.4&&!/deco/.test(n)):wlWait(n)===''?void 0:o0(c,M,t,x,y,cx,cy,sc)}}
// 굴과 큰 볼거리 그림은 한동안(40초쯤) 화면에 없으면 비운다. 다시 가면 그때 받는다
setInterval(()=>{try{if(LZ===null||!S||B||mode!='map'||window.VLBAKE||window.BAKE38)return;let n=0;for(const k in LZ){if(!/^o_(cv|lm)_/.test(k))continue;const q=CUST0[k];if(q&&q.ext&&LZU.n-(q.u||0)>34&&n++<6)lzDrop(k)}}catch(e){}},2300);
// 새로 막힌 자리(큰 볼거리)에 서 있던 저장은 가까운 땅으로 옮긴다
{const b0=boot;boot=function(){const r=b0.apply(this,arguments);try{if(WL39.on&&MAPS[S.map]&&MAPS[S.map].land&&LAND.m[S.y]?.[S.x]===22){const[x,y]=landNear(S.x,S.y);S.x=S.fx=x;S.y=S.fy=y;save()}}catch(e){}return r}}
