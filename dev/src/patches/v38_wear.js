/* ---------- v3.8 장비 외형 ----------
   장착한 무기를 손에 쥐여 주고 방어구의 빛깔과 무늬를 옷에 입힌다. 다섯 주인공의 모든 동작(서기, 걷기, 공격, 탑승)에 된다.
   - 무기와 옷이 놓일 자리는 미리 찾아 두었다: data/wear.js (칸마다 손 자리와 무기 각도, 옷의 네모), ext/baked/wear_<주인공>.png (R 옷, G 원래 돌칼, B 손). tools/wear/wear_mask.py 가 만든다
   - 새 그림은 장비 아이콘(ui 의 wep_*, arm_*)에서 가져온다. 아이콘이 바뀌면 모습도 바뀐다
   - 칸은 처음 그릴 때 하나씩 만들어 둔다. 모습 하나는 CUST0['h_w38_<번호>'] 이고, 나루는 PAL.k 가 그것을 가리킨다
   - 「장비 외형」을 끄면 원래 모습이다. 저장: S.fl.nw 1이면 끔 */
/* 갑옷 입은 모습: 뼈와 가죽 계열은 a1, 깃과 금빛 돌 계열은 a2 그림(ext/characters/<주인공>_a1, _a2)을 쓰고, 가죽이나 금빛 자리만 그 방어구의 빛깔로 바꾼다 (null 은 그림 그대로).
   여기에 없는 방어구는 예전처럼 옷에 무늬를 입힌다. 내 주인공만 쓴다. 다른 사냥꾼까지 쓰면 메모리가 늘어난다. 자리는 tools/wear/wear_armor.py 가 만든다 */
const WA38={bone:['a1'],fossilmail:['a1',[196,150,70]],drakemail:['a1',[190,62,38]],sandplate:['a1',[205,142,62]],galeplate:['a1',[112,140,148]],glacierplate:['a1',[84,160,232]],starmail:['a1',[122,88,222]],taesan_a:['a1',[150,142,110]],taesan_d:['a1',[190,40,66]],g80:['a1',[222,132,34]],g110:['a1',[108,56,200]],
 sunmail:['a2'],g95:['a2',[246,184,40]],godmail:['a2',[200,84,52]],auroramail:['a2',[136,92,236]],skymail:['a2',[74,176,112]],taesan_b:['a2',[140,188,66]],taesan_c:['a2',[236,100,40]],g65:['a2',[28,168,146]]};
const WR38=window.WEAR38||null,WRL=new Map,WRM={},WRI=new Map,WUP=new Set(['club','axe','flintaxe','glacieraxe','staraxe','g80','blade','fangblade','fossilblade','frostblade','moonblade','sunblade','g95']), // 위로 드는 무기: 몽둥이, 도끼, 칼(창은 원래 세워 든다) (12-31 사용자)
 WSP=new Set(['spear','skyspear','galespear','godspear','sunspear','auroraspear','byeorak_a','byeorak_b','byeorak_c','byeorak_d','harpoon','icicle','g65','g110']);let WRN=0;
const wrOK=k=>{const q=CUST0['h_'+k],b=EXT.bk&&EXT.bk['characters/'+k];return!!(WR38&&WR38[k]&&q&&q.ext&&b&&b.h==WR38[k].h&&LZ&&LZ['h_'+k]&&!LZ['h_'+k].raw&&q.fr.length==WR38[k].c.length)};
// 가림판 읽기 (가림판만 고치면 g 를 올린다. 그림의 h 는 그대로라서 예전 것이 기억에 남아 있을 수 있다)
function wrMask(k){return WRM[k]||(WRM[k]=(async()=>{const r=await fetch(`${EXTD}baked/wear_${k}.png?h=${WR38[k].h}&g=9`);if(!r.ok)throw new Error('wear');const b=await lzImg(await r.blob()),c=mkC(b.width,b.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);const W=b.width,H=b.height,o=new Uint8Array(W*H);for(let y=0;y<H;y+=64){const n=Math.min(64,H-y),d=x.getImageData(0,y,W,n).data;for(let k=0,j=y*W;k<d.length;k+=4,j++)o[j]=(d[k]>128?1:0)|(d[k+1]>128?2:0)|(d[k+2]>128?4:0)}c.width=c.height=1;b.close&&b.close();return{o,W}})().catch(()=>{WRM[k]=null;return null}))}
// 방어구 아이콘에서 천 무늬: 투명한 자리는 그 방어구의 평균 빛깔로 메운다
function wrCloth(arm){const id='arm_'+arm,u=UISK[id];if(!u||arm=='none')return null;const im=WRI.get(id);if(im!==undefined)return im;WRI.set(id,null);const i=new Image();i.onload=()=>{try{const n=96,c=mkC(n,n),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,n,n);const I=x.getImageData(0,0,n,n),d=I.data;let r=0,g0=0,b=0,q=0,x0=n,x1=0,y0=n,y1=0;for(let k=0;k<n*n;k++)if(d[k*4+3]>200){r+=d[k*4];g0+=d[k*4+1];b+=d[k*4+2];q++;const X=k%n,Y=k/n|0;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}if(!q)return;const m=[r/q,g0/q,b/q];for(let k=0;k<n*n;k++)if(d[k*4+3]<=200){d[k*4]=m[0]*.8;d[k*4+1]=m[1]*.8;d[k*4+2]=m[2]*.8;d[k*4+3]=255}x.putImageData(I,0,0);const o=mkC(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);WRI.set(id,{c:o,m});for(const L of WRL.values())if(L.arm==arm)wrReset(L)}catch(e){}};i.onerror=()=>WRI.set(id,0);i.src=u.src;return null}
function wrIcon(wep){const id='wep_'+wep,u=UISK[id];if(!u)return null;const im=WRI.get(id);if(im!==undefined)return im;WRI.set(id,null);const i=new Image();i.onload=()=>{WRI.set(id,i);for(const L of WRL.values())if(L.wep==wep)wrReset(L)};i.onerror=()=>WRI.set(id,0);i.src=u.src;return null}
// 걷는 칸의 몸 가운데 맞추기: data/wear.js 의 sx 만큼 그리는 자리를 옮긴다 (12-30, 우루가 걸을 때 좌우로 덜컹거리던 것). tools/wear/wear_hand.py 가 잰다
const wrSway=(k,q)=>{const W=k[0]=='h'&&k[1]=='_'&&WR38&&WR38[k.slice(2)],b=W&&EXT.bk&&EXT.bk['characters/'+k.slice(2)];if(!W||!W.sx||!q||q.sw38||!b||b.h!=W.h||q.fr.length!=W.sx.length||window.BAKE38)return q;q.fr=q.fr.map((f,i)=>f&&W.sx[i]?[f[0],f[1],f[2],f[3],f[4]+W.sx[i],...f.slice(5)]:f);q.sw38=1;return q};
const wrReset=L=>{L.cv=[];L.q&&(L.q.gc=new Map)};
// 가림판은 미리 다듬은 그림의 배치를 따른다. 공격 동작을 비운 그림(lzLite)은 칸의 자리가 옮겨져 있으므로 원래 자리(EXT.bk 의 fr)로 찾는다
// 칸 하나를 입힌다. P: 무기가 칸 밖으로 나가므로 둘레에 두는 여백
const WRP=64;
// 아이콘에서 주먹이 쥐는 자리(가로, 세로, 0~1)와 무기의 크기. 도끼는 자루 끝이 아니라 가운데를 쥔다 (12-30 사용자: 끝을 쥐어 떨어질 듯하고 도끼머리가 크다). sp 창, bl 칼
const WGP={sp:[.42,.58,104],bl:[.25,.75,72],axe:[.33,.67,71],flintaxe:[.32,.68,71],glacieraxe:[.34,.66,72],staraxe:[.33,.67,72],g80:[.31,.69,74],club:[.31,.69,72]};
/* 무기 그림(왼쪽 아래가 자루 끝, 오른쪽 위가 머리)의 자루 재기. s: 대각선을 따라 자루가 시작하는 자리(0~1), v(자리): 그 자리에서 자루가 대각선에서 비켜난 만큼(작살의 덩굴처럼 옆에 붙은 것은 따라가지 않는다), r: 자루 굵기의 절반(그림 한 변에 대한 비율) */
const WAX={};function wrAx(k,im){if(WAX[k])return WAX[k];const n=128,c=mkC(n,n),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,n,n);const d=x.getImageData(0,0,n,n).data,B=new Array(n).fill(0).map(()=>[]);for(let y=0;y<n;y++)for(let X=0;X<n;X++)if(d[(y*n+X)*4+3]>128)B[Math.min(n-1,(X+n-1-y)>>1)].push((X+y-n+1)/2);let s=0;while(s<n-1&&B[s].length<2)s++;const run=(t,u)=>{const b=B[t].sort((a,b)=>a-b);let R=null,d=99;for(let i=0;i<b.length;){let j=i;while(j+1<b.length&&b[j+1]-b[j]<1.6)j++;const e=u<b[i]?b[i]-u:u>b[j]?u-b[j]:0;if(e<d){d=e;R=[b[i],b[j]]}i=j+1}return R},V=[],W=[];let u=null,r=5;for(let t=s;t<n;t++){const R=run(t,u||0);if(R){const c=(R[0]+R[1])/2;if(u==null)u=c;if(t-s<14){W.push((R[1]-R[0]+1)/2);if(t-s<9)u+=(c-u)*.5;r=W.slice().sort((a,b)=>a-b)[W.length>>1]}else{const l=Math.max(R[0],u-r-2),h=Math.min(R[1],u+r+2);u+=Math.max(-.6,Math.min(.6,(l+h)/2-u))}}V[t]=(u||0)/n}c.width=c.height=1;return WAX[k]={s:s/n,v:g=>V[Math.round(Math.max(s/n,Math.min(1,g))*n)]||0,r:r*Math.SQRT2/n}}
/* 무기를 쥔 손 (0-107, 2027-01-02 사용자: 무기가 주먹 뒤에 꽂혀 보인다)
   차례: 몸(손바닥과 엄지 뿌리) → 무기 → 감싼 손가락. 자루가 주먹의 엄지 쪽으로 들어가 새끼손가락 쪽으로 나오고 끝이 늘 조금 보인다.
   가림판의 손(m&4)은 팔찌를 뺀 주먹이다(dev/tools/wear/wear_fist.py). 손가락은 그 주먹의 빛깔을 그대로 쓰고, 자루와 맞닿는 데와 손가락 사이에 짙은 줄만 넣는다.
   휘두르는 칸은 원래 그림에 쥔 손가락이 있으니 주먹을 그대로 덮고, 자루 끝은 팔 뒤로 보낸다. 뒷모습은 손등이 보이므로 무기가 몸 뒤로 간다 */
function wrGrip(g){const{x,body,bd,w,h,m,cx,cy,a,z,act,bk,sp,ax,big,inn,wd}=g,t=a*Math.PI/180,ux=Math.cos(t),uy=Math.sin(t),R=big?17:13.5,P=[];let lo=99,hi=-99;
 for(let y=Math.max(0,Math.floor(cy-R));y<=Math.min(h-1,cy+R);y++)for(let X=Math.max(0,Math.floor(cx-R));X<=Math.min(w-1,cx+R);X++)if(m[y*w+X]&4){const q=-(X-cx)*ux-(y-cy)*uy;P.push([X,y,q,((X-cx)*-uy+(y-cy)*ux)*(-uy*inn>0?1:-1)]);lo=Math.min(lo,q);hi=Math.max(hi,q)} // q: 엄지 쪽(-) → 새끼손가락 쪽(+), 네 번째: 몸 쪽이 +
 if(P.length<20){lo=-R*.7;hi=R*.7}const T=big?6.5:5,len=hi-lo,gs=sp?WGP.sp[0]:Math.min(.5,ax.s+(Math.min(hi,R*.85)+T)/(Math.SQRT2*z));
 if((bk||!P.length)&&!act){wd(cx,cy,a,gs);x.drawImage(body,WRP,WRP);return}
 if(act)wd(cx,cy,a,gs);x.drawImage(body,WRP,WRP);wd(cx,cy,a,gs,act);if(!P.length)return;
 const I=x.getImageData(WRP,WRP,w,h),o=I.data,hw=Math.max(2,ax.r*z),f0=lo+len*(act?.06:.17),f1=hi-len*(act?.06:.1),n=f1-f0<13?3:4,st=(f1-f0)/n;
 // 주먹의 빛깔을 밝은 데(A), 보통(B), 윤곽(D)으로 나눠 손가락을 칠한다
 const V=P.map(([X,y])=>{const j=(y*w+X)*4;return[bd[j]+bd[j+1]+bd[j+2],j]}).sort((a,b)=>b[0]-a[0]),av=(u,v)=>{const L=V.slice(V.length*u|0,Math.max(1+(V.length*u|0),V.length*v|0));return[0,1,2].map(t=>L.reduce((a,k)=>a+bd[k[1]+t],0)/L.length)},A=av(.02,.14),B=av(.3,.6),D=av(.86,.98),mx=(a,b,k)=>a.map((v,t)=>v+(b[t]-v)*k);
 for(const[X,y,q0,p]of P){const q=q0-(act?0:.028*p*p);if(q<f0||q0>f1)continue;const j=(y*w+X)*4,ap=Math.abs(p),ed=(q-f0<1||!act&&f1-q0<1)&&ap<hw+1.5;let c=[bd[j],bd[j+1],bd[j+2]];
  if(!act){const k=Math.max(0,(q-f0)/st),F=Math.min(n-1,k|0),e=Math.abs(k-Math.round(k))*st,ph=k-F,tip=hw+2.4+[.3,1,.6,-.4][F]*(big?1.3:1);
   if(p<tip){const r=(p+hw*.4)/(hw+3.2),hl=Math.max(0,1-r*r*1.1)*(ph<.2?.45:ph<.62?1:.35),ln=e<.52&&k>.4&&k<n-.4||p>tip-1.1;
    c=mx(c,ln?mx(B,D,.62):mx(mx(B,D,Math.max(0,Math.min(.3,r*r*.3))),A,hl*.85),p<-hw-1.5?.4:1)}}
  if(ed)c=mx(D,[0,0,0],.25);for(let t=0;t<3;t++)o[j+t]=c[t];o[j+3]=255}x.putImageData(I,WRP,WRP)}
function wrDraw(L,i){const q=L.base,f=q.fr[i],[w,h]=[f[2],f[3]],o=mkC(w+WRP*2,h+WRP*2),x=o.getContext('2d',{willReadFrequently:true}),C=WR38[L.k].c[i],M=L.mask,cl=L.a?L.a[1]&&{m:L.a[1]}:wrCloth(L.arm),wi=wrIcon(L.wep);x.imageSmoothingQuality='high';const body=mkC(w,h),b=body.getContext('2d',{willReadFrequently:true});b.drawImage(q.cv,f[0],f[1],w,h,0,0,w,h);
 const bare=L.wep=='none'; // 맨손: 원래 그림의 돌칼만 지운다
 if(!C||!M||!cl&&!wi&&!bare){x.drawImage(body,WRP,WRP);return o}
 const[hx,hy,an,x0,y0,x1,y1,act]=C,D=b.getImageData(0,0,w,h),d=D.data,m=(()=>{const m=new Uint8Array(w*h);const P=EXT.bk&&EXT.bk['characters/'+L.k],r=P&&P.p&&P.p.fr&&P.p.fr[i],F=r&&r[2]==w&&r[3]==h?r:f;for(let y=0;y<h;y++)m.set(M.o.subarray((F[1]+y)*M.W+F[0],(F[1]+y)*M.W+F[0]+w),y*w);return m})();
 if(L.a&&cl){const V=[];for(let k=0;k<w*h;k+=3)if(m[k]&1)V.push(Math.max(d[k*4],d[k*4+1],d[k*4+2]));V.sort((a,b)=>a-b);const rf=Math.max(40,V[V.length*.72|0]||160);for(let k=0;k<w*h;k++)if(m[k]&1){const s=Math.max(.16,Math.min(1.3,Math.max(d[k*4],d[k*4+1],d[k*4+2])/rf));for(let t=0;t<3;t++)d[k*4+t]=Math.min(255,cl.m[t]*s*.82+d[k*4+t]*.18)}}
 else if(cl){const W1=Math.max(2,x1-x0+5),H1=Math.max(2,y1-y0+5),t=mkC(W1,H1),tx=t.getContext('2d',{willReadFrequently:true});tx.imageSmoothingQuality='high';tx.drawImage(cl.c,0,0,W1,H1);const T=tx.getImageData(0,0,W1,H1).data,X0=x0-2,Y0=y0-2,V=[];for(let k=0;k<w*h;k+=3)if(m[k]&1)V.push(Math.max(d[k*4],d[k*4+1],d[k*4+2]));V.sort((a,b)=>a-b);const rf=Math.max(40,V[V.length*.7|0]||200);
  for(let k=0;k<w*h;k++)if(m[k]&1){const X=k%w-X0,Y=(k/w|0)-Y0,s=Math.max(.2,Math.min(1.18,.45+.62*Math.max(d[k*4],d[k*4+1],d[k*4+2])/rf)),j=X>=0&&Y>=0&&X<W1&&Y<H1?(Y*W1+X)*4:-1;for(let t=0;t<3;t++)d[k*4+t]=Math.min(255,(j<0?cl.m[t]:T[j+t])*s)}}
 // 원래 돌칼을 지운다. 칼이 몸을 가리던 자리(m 3)는 둘레의 가장 가까운 빛깔로 메운다
 if((wi||bare)&&act<2){const F=[];for(let k=0;k<w*h;k++)if(m[k]&2){if((m[k]&3)==3)F.push(k);else d[k*4+3]=0}const N=F.map(k=>{const X=k%w,Y=k/w|0;for(let r=1;r<26;r++)for(const[a,b]of[[-r,0],[r,0],[0,-r],[0,r],[-r,-r],[r,-r],[-r,r],[r,r]]){const u=X+a,v=Y+b;if(u<0||v<0||u>=w||v>=h)continue;const j=v*w+u;if(!(m[j]&6)&&Math.hypot(u-hx,v-hy)>(L.k.startsWith('hero5')?17:12)&&d[j*4+3]>200&&d[j*4]+d[j*4+1]+d[j*4+2]>150&&d[j*4]+d[j*4+1]+d[j*4+2]<590)return j}return-1});F.forEach((k,i)=>{const j=N[i];if(j<0)d[k*4+3]=0;else for(let t=0;t<4;t++)d[k*4+t]=d[j*4+t]})}
 b.putImageData(D,0,0);const sp=WSP.has(L.wep),g0=WGP[L.wep]||(sp?WGP.sp:WGP.bl),z=(WUP.has(L.wep)&&!act&&!L.k.startsWith('hero5')?g0[2]-3:g0[2])*(L.k.startsWith('hero5')?1.14:1)*(q.H/180),dir=q.map[i],bk=dir=='n'||dir=='nw'||dir=='ne',lf=(()=>{const k=act?-1:q.map.findIndex((d,j)=>d==dir&&q.act[j]=='idle'&&q.fr[j]),X=k<0?hx:WR38[L.k].c[k][0],o=k<0?f[4]:q.fr[k][4];return !act&&Math.abs(X-o)<q.H*.11&&/w|e/.test(dir)?/w/.test(dir):X<o})(),mr=!sp&&(act==1?/w/.test(dir):lf), // 도끼의 찍는 날이 땅 쪽(휘두르는 쪽)을 보게, 무기를 왼쪽으로 들면 자루를 축으로 뒤집는다
  ax=wi?wrAx(L.wep,wi):null,wd=(px,py,a,gs,up)=>{const gx=gs==null?g0[0]:gs+(ax?ax.v(gs):0),gy=gs==null?g0[1]:1-gs+(ax?ax.v(gs):0);x.save();x.translate(WRP+px,WRP+py);x.rotate((a+45)*Math.PI/180);if(mr)x.transform(0,-1,-1,0,0,0);if(up){x.beginPath();x.moveTo(-z,-z);x.lineTo(z,z);x.lineTo(z,-z);x.closePath();x.clip()}x.drawImage(wi,-gx*z,-gy*z,z,z);x.restore()};
 if(!wi)x.drawImage(body,WRP,WRP);
 else if(act==2){const l=dir=='sw'||dir=='s'||dir=='w'||dir=='nw',px=(x0+x1)/2+(l?-14:14),py=(y0+y1)/2+14,a=l?-62:-118;if(!bk)wd(px,py,a);x.drawImage(body,WRP,WRP);if(bk)wd(px,py,a)}
 // 쥔 손(0-107): 몸 → 무기 → 감싼 손가락. wrGrip 참고
 else{const a=sp&&!act?lf?-100:-80:WUP.has(L.wep)&&!act?(k=>lf?-90-k:k-90)(dir=='w'||dir=='e'?46:32):an; // 몽둥이는 다리 쪽으로 늘어뜨리지 않고 위로 든다. 옆모습은 얼굴을 가리지 않게 더 눕힌다 (12-31 사용자). lf: 왼쪽으로 기울인다. 손이 몸 가운데쯤에 있으면 보는 쪽으로(서 있다가 걸을 때 무기가 뒤에서 앞으로 튀지 않게). 걷는 칸은 서 있는 칸을 따른다
  wrGrip({x,body,bd:d,w,h,m,cx:hx,cy:hy,a,z,act,bk,sp,ax,big:L.k.startsWith('hero5'),inn:lf?1:-1,wd})}
 return o}
/* 12-30 고침: 옷과 무기가 원래 그림으로 돌아갔다 오던 것.
   바탕 그림(CUST0.h_heroN)은 가벼운 묶음(전투 칸 없음)과 온전한 묶음이 서로 바뀔 수 있다. 예전에는 그때마다 모습을 버리고 새로 만들어서, 만드는 동안 원래 옷이 보이고 버린 모습은 메모리에 남았다.
   이제 바탕만 갈아 끼우고(같은 그림이라 만들어 둔 칸을 그대로 쓴다), 장비를 바꿀 때도 새 모습이 다 될 때까지 앞의 모습을 쓴다 */
const wrRoot=k=>k.replace(/_a\d$/,''),wrBy=key=>{for(const L of WRL.values())if(L.key==key)return L;return null};
// 가림판과 아이콘이 다 왔나 (못 받은 것은 없는 것으로 친다)
const wrReady=L=>{if(!L.mask)return false;const w=L.wep!='none'&&UISK['wep_'+L.wep],a=!L.a&&L.arm!='none'&&UISK['arm_'+L.arm];if(w)wrIcon(L.wep);if(a)wrCloth(L.arm);return!(w&&WRI.get('wep_'+L.wep)===null||a&&WRI.get('arm_'+L.arm)===null)};
function wrKill(L){L.dead=1;delete CUST0['h_'+L.key];const c=L.cv.filter(v=>v);L.cv=[];setTimeout(()=>bmFree(c),4000)}
// 칸 하나. 처음 그릴 때 만든다. 바탕이 비워졌으면 있는 칸으로 버틴다
function wrCell(L,f,i){const g0=[0,0,f[2]+WRP*2,f[3]+WRP*2,f[4]+WRP,f[5]+WRP,...f.slice(6)];if(g0[8]!=null){g0[8]+=WRP;g0[9]+=WRP}const g1=g0.slice();
 Object.defineProperty(g0,'cv',{get(){if(L.cv[i])return L.cv[i];if(!(L.base.cv&&L.base.cv.width>0))return L.cv.find(v=>v)||mkC(1,1);const[c,x,y]=bmTrim(wrDraw(L,i));g0[2]=c.width;g0[3]=c.height;g0[4]=g1[4]-x;g0[5]=g1[5]-y;if(g1[8]!=null){g0[8]=g1[8]-x;g0[9]=g1[9]-y}return L.cv[i]=c}});return g0}
// 바탕을 정한다(또는 갈아 끼운다). 칸의 번호와 크기가 같으므로 있던 칸은 그대로 두고 없던 칸(전투 동작)만 더한다
function wrBase(L,base){const o=L.q;L.base=base;L.q={...base,gc:o?o.gc:new Map,lm:o?o.lm:null,pc:null,lite:0,def:1,ext:1,fr:base.fr.map((f,i)=>f?o&&o.fr[i]||wrCell(L,f,i):null)};CUST0['h_'+L.key]=L.q}
const wrAsk=L=>{L.tm=now();wrMask(L.k).then(m=>{if(!m||L.dead)return;L.mask=m;wrReset(L);wrWarm(L)})};
// 모습 하나를 마련한다. 돌려주는 값: 인물 키 (예: w38_3). 아직 준비가 안 됐으면 prev(지금 보이는 모습)가 같은 인물이면 그것을, 아니면 원래 키
function wearLook(k,wep,arm,me,prev){let A=null;const k0=k,keep=()=>{const P=prev&&wrBy(prev);return P&&wrRoot(P.k)==k0?prev:k0};if(me&&WA38[arm]&&HR38&&LZ){const n=k+'_'+WA38[arm][0],z=LZ['h_'+n];if(z&&WR38[n]&&!z.bad){if(!CUST0['h_'+n])extNeed('h_'+n);else if(wrOK(n)){k=n;A=WA38[arm]}}}
 if(!HR38||!wrOK(k)||wep!='none'&&!UISK['wep_'+wep]&&!UISK['arm_'+arm])return k0;const id=k+'|'+wep+'|'+arm;let L=WRL.get(id);
 if(!L){const n='w38_'+WRN++;L={k,a:A,wep,arm,key:n,base:null,mask:null,cv:[],q:null};WRL.set(id,L);wrBase(L,CUST0['h_'+k]);
  REFH['h_'+n]=refH('h_hero');for(const a in AT)if(a.startsWith('h_hero_'))AT['h_'+n+a.slice(6)]=AT[a];wrAsk(L);
  if(WRL.size>5){const old=[...WRL.entries()].find(([,o])=>o!==L&&PAL.k!=o.key&&prev!=o.key&&!(window.wrUsed&&wrUsed(o.key)));if(old){WRL.delete(old[0]);wrKill(old[1])}}}
 else if(L.base!==CUST0['h_'+k]){const lack=L.q.fr.some((f,i)=>!f&&CUST0['h_'+k].fr[i]);wrBase(L,CUST0['h_'+k]);if(lack&&L.mask)wrWarm(L)}
 else if(!L.mask&&now()-L.tm>5e3)wrAsk(L);
 L.t=now();return wrReady(L)?L.key:keep()}
// 쉬는 틈에 걷는 칸을 미리 만들어 첫걸음이 끊기지 않게 한다
function wrWarm(L){const ac=i=>LZACT.test(L.q.act[i]||''),ix=L.q.fr.map((f,i)=>f&&(B||!ac(i))?i:-1).filter(i=>i>=0).sort((a,b)=>ac(b)-ac(a)||a-b);const go=()=>{if(L.dead||![...WRL.values()].includes(L))return;const i=ix.shift();if(i==null)return;if(L.cv[i])return go();if(L.q.fr[i])try{void L.q.fr[i].cv}catch(e){}setTimeout(go,mv?90:35)};setTimeout(go,B?30:200)}
// 전투에 들어가면 휘두르는 칸을 먼저 만들어 첫 공격이 끊기지 않게 한다
{const b0=battle;battle=function(...a){const r=b0(...a);for(const L of WRL.values())if(L.mask&&(L.key==PAL.k||window.wrUsed&&wrUsed(L.key)))wrWarm(L);return r}}
const wearOn=()=>!(S&&S.fl&&S.fl.nw);
// 나루: 장비나 주인공이 바뀌면 모습을 바꾼다
function wearMe(){if(!S||!S.hero||!HR38)return;const k=heroNow();if(!CUST0['h_'+k]&&LZ&&LZ['h_'+k]&&!LZ['h_'+k].bad){extNeed('h_'+k);const P=wrBy(PAL.k);if(P&&wrRoot(P.k)==k)return}const b=k=='hero'||CUST0['h_'+k]?k:'hero',n=wearOn()?wearLook(b,S.hero.wep,S.hero.arm,1,PAL.k):b;if(PAL.k!=n){PAL.k=n;actKey='';wrFree()}}
// 안 입은 갑옷 그림은 메모리에서 비운다
function wrFree(){const on=[...WRL.values()].find(L=>L.key==PAL.k);if(!on)return;for(const[id,L]of[...WRL])if(L!==on&&!(window.wrUsed&&wrUsed(L.key))){WRL.delete(id);wrKill(L)}for(const k in LZ||{})if(/^h_\w+_a\d$/.test(k)&&CUST0[k]&&k!='h_'+on.k&&![...WRL.values()].some(L=>L.base===CUST0[k]))lzDrop(k)}
if(WR38){setInterval(()=>{try{wearMe()}catch(e){}},400);const h0=hud;hud=function(){try{wearMe()}catch(e){}return h0()};
 // 캐릭터 창의 큰 그림: 외형을 켰으면 입은 모습
 window.wearPic=k=>{const c=mkEl('canvas'),x=c.getContext('2d'),dpr=Math.min(3,window.devicePixelRatio||1);c.width=Math.round(300*dpr);c.height=Math.round(200*dpr);const draw=()=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);const q=CUST0['h_'+PAL.k]||CUST0['h_'+k]||CUST0.h_hero;if(!q)return person(x,c.width/2,c.height*.92,0,0,PAL,false,c.height/62);const[f]=frameOf(q,'sw','idle',0),f0=f.cv,s=c.height*.93/q.H,ax=f[4],ay=f[5],mx=c.width*.5+(ax-Math.min(f[2]-ax,q.H*.36))/2*s; // 무기까지 넣어 가운데에 놓는다 (무기가 칸 밖으로 잘리지 않게)
  x.imageSmoothingQuality='high';x.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],mx-ax*s,c.height*.965-ay*s,f[2]*s,f[3]*s)};draw();let n=0;const t=setInterval(()=>{if(!c.isConnected&&n>2||n++>12)return clearInterval(t);draw()},260);return c};
 window.wearRow=draw=>{const r=mkEl('div',null,'pt38'),b=btn(wearOn()?'켜짐':'꺼짐',()=>{snd('tap');if(S.fl.nw)delete S.fl.nw;else S.fl.nw=1;save();wearMe();draw()});r.style.background='rgba(0,0,0,.2)';r.style.borderColor='rgba(201,162,94,.4)';r.append(mkEl('span','장비 모습을 캐릭터에 보이기'),b);return r}}
