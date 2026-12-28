/* ---------- v3.6 하얀숨 대륙의 모습: 눈과 얼음 바닥, 눈 덮인 사물, 날씨 (2026-12-25) ----------
   두 번째 대륙(data/world2.js, 세로 칸 WD.c2.y0 부터)에서만 쓴다. 첫 대륙의 그림과 바닥은 건드리지 않는다.
   새 그림 파일은 넣지 않았다. 게임에 이미 있는 그림에 눈을 얹거나 얼음 빛을 입혀 필요할 때 만든다(der36). 바닥 무늬도 처음 쓸 때 만든다(TX36).
   나중에 그림이 오면 같은 이름으로 리소스 패키지에 넣기만 하면 그 그림을 먼저 쓴다:
     사물  environment/<이름>_snow, environment/<이름>_ice (예: environment/tree_pine_snow), 건물은 buildings/<이름>_snow
     바닥  textures 의 snow, snowdeep, snowaurora, glacier, ice, snowpath, warmsoil, hotspring, icefloor, icepath */
const V36=window.V36&&typeof window.V36=='object'?window.V36:{};
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],cl01=v=>v<0?0:v>1?1:v;

/* ----- 바닥 무늬: 256×256, 이어 붙여도 이음매가 없다 ----- */
const TX36=(()=>{const N=256,wr=(i,p)=>((i%p)+p)%p,
 vn=(x,y,f,s)=>{const p=N/f,X=x/f,Y=y/f,i=Math.floor(X),j=Math.floor(Y);let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const i0=wr(i,p),i1=wr(i+1,p),j0=wr(j,p),j1=wr(j+1,p);return(lh(i0,j0,s)*(1-a)+lh(i1,j0,s)*a)*(1-b)+(lh(i0,j1,s)*(1-a)+lh(i1,j1,s)*a)*b},
 fb=(x,y,s)=>vn(x,y,64,s)*.5+vn(x,y,32,s+1)*.3+vn(x,y,16,s+2)*.2,
 mk=fn=>{const c=mkC(N,N),x=c.getContext('2d'),I=x.createImageData(N,N),d=I.data;for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const q=fn(i,j);d[k]=q[0];d[k+1]=q[1];d[k+2]=q[2];d[k+3]=255}x.putImageData(I,0,0);return c},
 // 이음매를 넘어가는 선과 점: 아홉 번 옮겨 그린다
 tile=(c,f)=>{const x=c.getContext('2d');for(const a of[-N,0,N])for(const b of[-N,0,N]){x.save();x.translate(a,b);f(x);x.restore()}return c},
 crack=(x,s,col,w,len=9)=>{let a=lh(s,1,3)*N,b=lh(s,2,3)*N,t=lh(s,3,3)*6.283;x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);const bs=[];for(let i=0;i<len;i++){t+=(lh(s,i,7)-.5)*1.1;const l=8+lh(s,i,8)*16;a+=Math.cos(t)*l;b+=Math.sin(t)*l;x.lineTo(a,b);if(lh(s,i,9)<.4)bs.push([a,b,t+(lh(s,i,10)<.5?1:-1)*.9])}x.stroke();x.lineWidth=w*.7;for(const[p,q,r]of bs){x.beginPath();x.moveTo(p,q);x.lineTo(p+Math.cos(r)*13,q+Math.sin(r)*13);x.lineTo(p+Math.cos(r+.4)*22,q+Math.sin(r+.4)*22);x.stroke()}},
 snow=(lo,hi,dot,s)=>mk((i,j)=>{const n=fb(i,j,s),r=lh(i,j,s+5),v=cl01((n-.28)*1.9+Math.sin((i+j*2)/N*6.2832*3+n*7)*.09);if(r>.9968)return[255,255,255];if(r<.0042)return dot;const q=mix3(lo,hi,v),z=(lh(i>>1,j>>1,s+6)-.5)*5;return[q[0]+z,q[1]+z,q[2]+z*.6]});
 // 금이 간 덩어리 (빙하, 얼음 굴 바닥)
 const cells=(n,s,pal,edge,ew)=>{const P=[];for(let i=0;i<n;i++)P.push([lh(i,s,1)*N,lh(i,s,2)*N,lh(i,s,3)]);return mk((i,j)=>{let a=1e9,b=1e9,q=0;for(const p of P){let dx=Math.abs(i-p[0]),dy=Math.abs(j-p[1]);if(dx>N/2)dx=N-dx;if(dy>N/2)dy=N-dy;const e=dx*dx+dy*dy;if(e<a){b=a;a=e;q=p[2]}else if(e<b)b=e}const k=Math.sqrt(b)-Math.sqrt(a),f=fb(i,j,s+9),m=mix3(pal[0],pal[1],cl01(q*.62+f*.5-.05));if(k<ew)return mix3(edge,m,k/ew*.55);if(k<ew+2.2)return mix3(m,[255,255,255],.28);return m})};
 return{
  snow:()=>snow([211,224,242],[250,252,255],[176,196,226],101),
  snowdeep:()=>{const c=snow([188,206,230],[232,240,251],[156,180,212],131);return tile(c,x=>{for(let i=0;i<34;i++){const a=lh(i,5,31)*N,b=lh(i,6,31)*N,t=lh(i,7,31)*3.14;x.strokeStyle=i%3?'rgba(70,104,92,.34)':'rgba(120,92,66,.36)';x.lineWidth=1.2;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(t)*5,b+Math.sin(t)*5);x.stroke()}})},
  snowaurora:()=>{const c=snow([198,196,236],[242,240,255],[164,164,222],161);const x=c.getContext('2d'),I=x.getImageData(0,0,N,N),d=I.data;for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const v=cl01((vn(i,j,64,177)-.45)*2.4),w=cl01((vn(i,j,64,199)-.5)*2.6);d[k]-=v*34;d[k+1]+=v*8;d[k+2]-=v*2;d[k]+=w*4;d[k+1]-=w*20}x.putImageData(I,0,0);return c},
  glacier:()=>cells(20,211,[[126,184,226],[196,228,248]],[92,150,204],1.8),
  ice:()=>{const c=mk((i,j)=>{const n=fb(i,j,231),v=cl01((n-.3)*1.8),q=mix3([148,202,234],[202,234,250],v),z=(lh(i,j,233)-.5)*3;return[q[0]+z,q[1]+z,q[2]+z]});return tile(c,x=>{for(let i=0;i<5;i++)crack(x,300+i,'rgba(255,255,255,.72)',1.5);for(let i=0;i<4;i++)crack(x,340+i,'rgba(92,150,200,.4)',1.1,6);x.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<26;i++){x.beginPath();x.arc(lh(i,1,35)*N,lh(i,2,35)*N,.8+lh(i,3,35)*1.6,0,7);x.fill()}})},
  snowpath:()=>{const c=mk((i,j)=>{const n=fb(i,j,251),v=cl01((n-.25)*1.7),q=mix3([172,175,191],[212,215,227],v),z=(lh(i>>1,j>>1,253)-.5)*9;return[q[0]+z,q[1]+z,q[2]+z*.8]});return tile(c,x=>{for(let i=0;i<30;i++){const a=lh(i,1,37)*N,b=lh(i,2,37)*N,r=2+lh(i,3,37)*3;x.fillStyle='rgba(128,130,150,.34)';x.beginPath();x.ellipse(a,b,r*1.3,r*.8,lh(i,4,37)*3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(a,b+r*.6,r,r*.3,0,0,7);x.fill()}})},
  warmsoil:()=>mk((i,j)=>{const n=fb(i,j,271),m=vn(i,j,32,281)*.6+vn(i,j,16,283)*.4,r=lh(i,j,285);if(r>.993)return[196,206,120];if(r<.012)return[92,104,66];const q=mix3([112,128,74],[158,170,98],cl01((n-.28)*1.9)),b=cl01((m-.6)*5),z=(lh(i>>1,j>>1,287)-.5)*8,o=mix3(q,[146,120,90],b*.8);return[o[0]+z,o[1]+z,o[2]+z]}),
  hotspring:()=>{const c=mk((i,j)=>{const n=fb(i,j,311),v=cl01((n-.28)*1.9),q=mix3([54,176,188],[132,228,220],v);return q});return tile(c,x=>{x.strokeStyle='rgba(236,255,252,.62)';x.lineWidth=1.6;for(let i=0;i<22;i++){const a=lh(i,1,41)*N,b=lh(i,2,41)*N,r=5+lh(i,3,41)*9;x.beginPath();x.ellipse(a,b,r,r*.62,0,lh(i,4,41)*6,lh(i,4,41)*6+2.6);x.stroke()}})},
  icefloor:()=>cells(16,331,[[66,92,138],[112,146,190]],[38,58,98],2.4),
  icepath:()=>{const c=mk((i,j)=>{const n=fb(i,j,351),q=mix3([124,156,196],[182,208,234],cl01((n-.28)*1.8)),z=(lh(i>>1,j>>1,353)-.5)*8;return[q[0]+z,q[1]+z,q[2]+z]});return tile(c,x=>{for(let i=0;i<4;i++)crack(x,370+i,'rgba(236,246,255,.55)',1.2,6)})}}})();
for(const k in TX36){let v=null;Object.defineProperty(IM,k,{configurable:true,enumerable:false,get(){return v||(v=TX36[k]())},set(n){Object.defineProperty(IM,k,{configurable:true,enumerable:true,writable:true,value:n})}})}
// 바닥 차례: 흙길(p) 바로 아래에 새 바닥을 끼운다
if(C2)LLAY.splice(LLAY.findIndex(l=>l[0]=='p'),0,['e','warmsoil',1.1],['u','snow',1.12],['U','snowdeep',1.08],['a','snowaurora',1.1],['I','glacier',1.02],['i','ice',.98],['q','snowpath',.95]);

/* ----- 눈 덮인 사물 ----- 이름 끝이 _snow 면 눈을 얹고, _ice 면 얼음 빛을 입힌 뒤 눈을 얹는다 */
const DO36={tree_pine:.05,tree_g:.06,tree_v:.05,tree_c:.05,tree_dry:.045,bush:.11,fern:.08,boulder:.16,rock_small:.2,crag:.07,cliff_a:.07,cliff_b:.07,rock_shore:.12,house:.075,house_hide:.07,stall:.06,tent_market:.06,statue:.05,totem:.05,torch:0,fence:.09,wall_low:.1,jar:.1,pot_flower:.09,well:.06,gate:.05,tuft:.12,grass_tall:.1,flower:.12,dock_post:.08,boat:.08,chest:.09,cave_mouth_wind:.07,monolith:.05,altar:.05,shrub_dry:.08},
 // 넓은 윗면(지붕)에 덩어리로 쌓이는 눈: 윗선에서 이만큼(그림 높이의 비율) 아래까지
 ROOF36={house:.46,house_hide:.5,tent_market:.4,stall:.34,gate:.24,well:.2,statue:.2,totem:.12,boulder:.5,crag:.3,cliff_a:.26,cliff_b:.24,rock_shore:.5,rock_small:.5,altar:.3,cave_mouth_wind:.34,monolith:.16,chest:.4,boat:.3,cave_rock_a:.2,cave_rock_b:.2,cave_rock_c:.12},
 LEAF36=new Set(['tree_pine','tree_g','tree_v','tree_c','bush','fern','tuft','grass_tall','flower','pot_flower']);
for(const k in DO36)for(const s of['snow','ice']){const o='o_'+k,n=o+'_'+s;if(!AT[o])continue;AT[n]=AT[o];OBJN[n]=(s=='snow'?'눈 덮인 ':'얼어붙은 ')+(OBJN[o]||k);REFH[n]=refH(o)}
// 한 장의 그림에 눈을 얹는다. src 의 (sx,sy,w,h) 를 읽어 새 캔버스로 돌려준다
function frost36(src,sx,sy,w,h,cap,leaf,ice,seed,roof=0){const c=mkC(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,sx,sy,w,h,0,0,w,h);const I=x.getImageData(0,0,w,h),d=I.data,O=new Uint8ClampedArray(d),W4=w*4,
  L=k=>O[k]*.3+O[k+1]*.59+O[k+2]*.11,body=k=>O[k+3]>150,put=(k,q,t)=>{d[k]+=(q[0]-d[k])*t;d[k+1]+=(q[1]-d[k+1])*t;d[k+2]+=(q[2]-d[k+2])*t};
 // 빛깔: 눈 나라의 푸른 그늘. 얼음은 밝기만 남기고 푸른 단계로 바꾼다
 for(let k=0;k<d.length;k+=4){if(O[k+3]<8)continue;const l=L(k)/255;if(ice){const q=l<.42?mix3([30,54,98],[92,146,202],l/.42):mix3([92,146,202],[222,241,252],Math.min(1,(l-.42)/.42));put(k,q,O[k+3]>150?.86:.3)}else{d[k]=O[k]*.93;d[k+1]=O[k+1]*.985;d[k+2]=Math.min(255,O[k+2]*1.05+5);
   if(leaf&&O[k+1]>O[k]*.98&&O[k+1]>O[k+2]*1.08){put(k,[96,150,150],.24);const v=cl01((l-.36)*2.7);if(v>0)put(k,[236,245,255],v*.62)}}}
 const HP=cap*h,top=new Int16Array(w).fill(-1);
 if(cap>0){for(let X=0;X<w;X++)for(let y=0;y<h;y++)if(body((y*w+X)*4)){top[X]=y;break}
  if(roof){const RH=roof*h,f=Math.max(7,h*.055),vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return(lh(i,j,s)*(1-a)+lh(i+1,j,s)*a)*(1-b)+(lh(i,j+1,s)*(1-a)+lh(i+1,j+1,s)*a)*b};
   for(let X=0;X<w;X++){if(top[X]<0)continue;for(let y=top[X];y<h&&y-top[X]<RH;y++){const k=(y*w+X)*4;if(!body(k))continue;const n=vn(X/f,y/f*1.35,seed+3)*.65+vn(X/f*2.3,y/f*3,seed+5)*.35,v=cl01(((1-(y-top[X])/RH)*1.15+(n-.62)*1.5)*3.2);if(v<=0)continue;const l=L(k);put(k,v>.75?[247,251,255]:[214,227,246],v*(l<58?.22:l<92?.62:.9))}}}
  for(let X=0;X<w;X++){const wob=.72+.5*Math.sin(X*.19+seed)*Math.sin(X*.071+seed*2.3)+.22*Math.sin(X*.53+seed);let gap=9;
   for(let y=0;y<h;y++){const k=(y*w+X)*4;if(!body(k)){gap++;continue}if(gap>=3){
     // 옆면처럼 가파른 곳에는 얇게 쌓인다: 이웃 줄의 윗선이 얼마나 다른지
     let a=0;for(const q of[-3,3]){let n=0;for(;n<14;n++){const Y=y-7+n;if(X+q>=0&&X+q<w&&Y>=0&&Y<h&&body((Y*w+X+q)*4))break}a=Math.max(a,Math.abs(n-7))}
     const T=Math.max(1.2,HP*wob/(1+a*.34)),n=Math.ceil(T);for(let i=0;i<=n&&y+i<h;i++){const m=((y+i)*w+X)*4;if(!body(m))break;const u=i/n,ol=i<2&&L(m)<78;if(ol)put(m,[104,122,164],.7);else if(i==n)put(m,[134,156,200],.55);else put(m,u<.55?[250,252,255]:mix3([250,252,255],[190,208,238],(u-.55)/.45),.96)}y+=Math.max(0,Math.round(T*.6))}
    // 안쪽의 윗면: 위보다 갑자기 밝아지는 줄에 눈을 살짝 얹는다
    else if(y>2){const v=L(k)-L(k-W4*2);if(v>26&&L(k)>84){put(k,[240,247,255],Math.min(.72,v/95));if(y+1<h&&body(k+W4))put(k+W4,[228,238,252],Math.min(.45,v/150))}}gap=0}}}
 x.putImageData(I,0,0);return c}
const DR36=new Map;
function der36(n){const s=n.endsWith('_snow')?1:n.endsWith('_ice')?2:0;if(!s)return null;const o=n.slice(0,s==1?-5:-4),q=CUST[o],a=q?null:AT[o],key=q||a;if(!key)return null;const v=DR36.get(n);if(v&&v.k===key)return v.r;
 let sx,sy,w,h,ax,ay,src,H,op;if(q){const f=q.fr.find(f=>f);if(!f)return null;[sx,sy,w,h,ax,ay]=f;src=q.cv;H=q.H;op=q.o}else{[sx,sy,w,h,ax,ay]=a;src=sheetOf(a);H=a[5];op={s:1,dx:0,dy:0,seat:0};if(!src)return null}
 const k=o.slice(2),r={cv:frost36(src,sx,sy,w,h,DO36[k]||0,LEAF36.has(k),s==2,(k.length*7+k.charCodeAt(0))%13,ROOF36[k]||0),fr:[[0,0,w,h,ax,ay]],map:['sw'],act:['idle'],o:{...op},H,fps:{},gc:new Map,der:1};DR36.set(n,{k:key,r});return r}

/* ----- 칸마다 놓는 것 (두 번째 대륙) ----- */
const cu36=(n,alt)=>CUST['o_'+n]?'o_'+n:'o_'+alt;
{const k0=lkind;lkind=function(x,y){if(!isC2(y))return k0(x,y);const f=lfl(x,y),r=lh(x,y,3),pine=cu36('tree_pine','tree_c')+'_snow',dry=cu36('tree_dry','tree_v')+'_snow';
 if(f=='U')return r<.8?pine:r<.87?'o_bush_snow':r<.95?'o_boulder_snow':dry;
 if(f=='u')return r<.42?pine:r<.6?dry:r<.84?'o_boulder_snow':r<.93?'o_bush_snow':'o_crag_snow';
 if(f=='a')return r<.34?'o_crag_ice':r<.6?pine:r<.8?'o_boulder_ice':dry;
 if(f=='I'||f=='i')return r<.52?'o_boulder_ice':r<.86?'o_crag_ice':'o_boulder_snow';
 if(f=='e')return r<.26?'o_tree_g':r<.4?cu36('tree_dry','tree_v'):r<.62?'o_fern':r<.8?'o_bush':'o_boulder';
 return r<.5?pine:r<.75?'o_bush_snow':'o_boulder_snow'}}
const NOSN=new Set([16]); // 횃불에는 눈이 쌓이지 않는다
{const o0=objL;objL=function(c,M,t,x,y,cx,cy,sc){if(!isC2(y)||B)return o0(c,M,t,x,y,cx,cy,sc);
 if(t==1){const n=lkind(x,y);A(c,n,cx,cy,sc*((n.startsWith('o_tree_pine')?.86:.7)+lh(x,y,5)*.24));return}
 const warm=lfl(x,y)=='e';
 if(t==6){const cb=CUST.o_cliff_b,n=warm?(cb?'o_cliff_b':'o_crag'):lh(x,y,6)<.8&&cb?'o_cliff_b_ice':'o_crag_ice';const m=LAND.m,ax=(m[y]?.[x-1]==6)+(m[y]?.[x+1]==6),ay=(m[y-1]?.[x]==6)+(m[y+1]?.[x]==6);A(c,n,cx,cy,sc*(.82+lh(x,y,5)*.2),ax>ay||ax==ay&&lh(x,y,7)>.5);return}
 const n=OBJK[t];if(!n)return o0(c,M,t,x,y,cx,cy,sc);const nm=warm||NOSN.has(t)||!DO36[n.slice(2)]?n:n+'_snow';
 if(t==7||t==17){const m=LAND.m,ax=m[y]?.[x-1]==t||m[y]?.[x+1]==t,ay=m[y-1]?.[x]==t||m[y+1]?.[x]==t;A(c,nm,cx,cy,sc*OBJS[t],ay&&!ax);return}
 A(c,nm,cx,cy,sc*OBJS[t])}}
{const c0=caveMouth;caveMouth=function(cx,cy,door){return door=='icecave_d'?A(g,'o_cave_mouth_wind_ice',cx,cy,1.05):c0(cx,cy,door)}}
// 피어오르는 김
let PUFF=null;const puff36=()=>{if(PUFF)return PUFF;const c=PUFF=mkC(64,64),x=c.getContext('2d'),r=x.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,.85)');r.addColorStop(.5,'rgba(248,252,255,.4)');r.addColorStop(1,'rgba(240,248,255,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return c};
function steam36(c,x,y,tm,s=1,al=1,sd=0){const P=puff36();c.save();for(let i=0;i<3;i++){const ph=reduce?.3+i*.2:((tm/4200+i/3+sd)%1+1)%1,r=(15+ph*30)*s;c.globalAlpha=Math.min(1,al*Math.sin(Math.min(1,ph*1.25)*Math.PI)*.95);c.drawImage(P,x+Math.sin(ph*4+i*2+sd*9)*9*s-r,y-ph*82*s-r,r*2,r*2)}c.restore()}
// 간헐천: 여섯 자리에서 돌아가며 물기둥이 솟는다
function geyser36(c,x,y,tm,sd){const T=9000,ph=((tm/T+sd)%1+1)%1;if(ph<.2&&!reduce){const k=ph/.2,h=Math.sin(Math.min(1,k*1.4)*Math.PI/2)*78*(k>.75?(1-k)/.25:1);c.save();c.globalAlpha=.85;const gr=c.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(240,255,255,.15)');gr.addColorStop(.35,'rgba(226,250,252,.85)');gr.addColorStop(1,'rgba(130,220,224,.9)');c.fillStyle=gr;c.beginPath();c.moveTo(x-5,y);c.quadraticCurveTo(x-6,y-h*.7,x-11,y-h);c.quadraticCurveTo(x,y-h-10,x+11,y-h);c.quadraticCurveTo(x+6,y-h*.7,x+5,y);c.fill();c.fillStyle='rgba(240,255,255,.9)';for(let i=0;i<9;i++){const a=lh(i,3,51)*2-1,q=(k*1.6+lh(i,4,51))%1;el(c,x+a*(10+q*26),y-h+q*h*.9-Math.sin(q*3)*12,1.8,1.8)}c.restore()}
 steam36(c,x,y-4,tm,1.25,ph<.4?1:.6,sd)}
const FLOE36=new Map,HK36={},GEY36=new Map;
if(C2){for(const[x,y,s]of C2.floes||[])FLOE36.set(y*LAND.w+x,s);for(const k in C2.hubs)HK36[C2.hubs[k].y*LAND.w+C2.hubs[k].x]=k;(C2.pools||[]).forEach(([x,y],i)=>GEY36.set(y*LAND.w+x,i*.17))}
function floe36(x,y,s,sd,tm){const b=reduce?0:Math.sin(tm/1100+sd*7)*1.6,n=7;g.save();g.translate(x,y+b);const P=k=>{g.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283+sd,r=(17+lh(i,sd*99|0,61)*9)*s;g.lineTo(Math.cos(a)*r,Math.sin(a)*r*.5+k)}g.closePath()};g.fillStyle='rgba(20,60,110,.28)';P(9*s);g.fill();g.fillStyle='#86bfe4';P(5*s);g.fill();g.fillStyle='#eef8ff';P(0);g.fill();g.strokeStyle='rgba(120,170,214,.8)';g.lineWidth=1.2;g.stroke();g.restore()}
{const t0=landTile;landTile=function(L,M,x,y,cx,cy,tm){if(!isC2(y))return t0(L,M,x,y,cx,cy,tm);const t=LAND.m[y]?.[x]??3,f=lfl(x,y),K=y*LAND.w+x,hk=HK36[K];
 if(hk=='mgate_e'||hk=='mgate_s')L.push({d:x+y-.45,f:()=>A(g,'o_gate_snow',cx,cy-6,1,hk=='mgate_s')});
 if(t==3){
  if(f=='O'){const vil=zkey(x,y)=='morak',al=vil?warm36():1;if(!reduce&&lh(x,y,8)<.55){g.fillStyle='rgba(240,255,252,.5)';const w=Math.sin(tm/700+x*2+y)*4;g.fillRect(cx-11+w,cy-3,8,1.5);g.fillRect(cx+3-w,cy+3,7,1.5)}
   if(GEY36.has(K))L.push({d:x+y+1.2,f:()=>geyser36(g,cx,cy,tm,GEY36.get(K))});else if(lh(x,y,21)<(vil?.72:.34))L.push({d:x+y+1.2,f:()=>steam36(g,cx,cy-2,tm,1,al,lh(x,y,22))});return}
  if(f=='s'){const s=FLOE36.get(K);if(s)L.push({d:x+y-.6,f:()=>floe36(cx,cy,s,lh(x,y,23),tm)})}
  if(!reduce&&lh(x,y,8)<.4){g.fillStyle='rgba(255,255,255,.42)';const w=Math.sin(tm/600+x*2+y)*4;g.fillRect(cx-12+w,cy-4,9,1.5);g.fillRect(cx+2-w,cy+4,8,1.5)}return}
 if(t==22)return;const warm=f=='e',fl=lh(x,y,14)>.5,ox=(lh(x,y,12)-.5)*20,oy=(lh(x,y,13)-.5)*8;
 if(t==2){if(lh(x,y,9)<.5)L.push({d:x+y,f:()=>A(g,(lh(x,y,10)<.4?'o_grass_tall':'o_tuft')+(warm?'':'_snow'),cx+ox,cy+oy,1.1,fl)});return}
 if(t==0||t==4){if(DOORAT.has(K)){L.push({d:x+y-.4,f:()=>caveMouth(cx,cy,DOORAT.get(K))});return}
  // 마을 온천 둘레에 두른 돌
  if(t==4){if(f=='P')for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(lfl(x+a,y+b)=='O')L.push({d:x+y+(a+b)*.4,f:()=>A(g,lh(x+a,y,24)<.4?'o_boulder':'o_rock_small',cx+(a-b)*13+ox*.2,cy+(a+b)*6.5+2,lh(x,y+b,25)*.25+(lh(x+a,y,24)<.4?.62:1.35),fl)});return}
  const h=lh(x,y,11),n=warm?(h<.05?'o_flower':h<.08?'o_rock_small':h<.12?'o_grass_tall':null):f=='i'?null:h<.028?'o_rock_small_snow':h<.05&&f!='I'?'o_tuft_snow':null;
  if(n)L.push({d:x+y-.3,f:()=>A(g,n,cx+ox,cy+oy,1,fl)});return}
 if(t==6&&!(lwalk(x+1,y)||lwalk(x-1,y)||lwalk(x,y+1)||lwalk(x,y-1)||lh(x,y,15)<.3))return;
 const jit=t==1||t==6,jx=jit?(lh(x,y,16)-.5)*22:0,jy=jit?(lh(x,y,17)-.5)*10:0;L.push({d:x+y,f:()=>objL(g,M,t,x,y,cx+jx,cy+jy,1.3)})}}

/* ----- 눈 위의 발자국 ----- */
const FP36=[];
{const s0=stepTo;stepTo=function(x,y,tm){const a=S.x,b=S.y,r=s0(x,y,tm);if(C2&&isC2(b)&&MAPS[S.map].land&&(S.x!=a||S.y!=b)&&'uUaq'.includes(lfl(a,b))){FP36.push([a,b,S.x-a,S.y-b,performance.now()]);if(FP36.length>26)FP36.shift()}return r}}
{const f0=landFloor;landFloor=function(VW,VH){f0(VW,VH);if(!FP36.length||!isC2(S.y))return;const tm=performance.now();for(const[x,y,dx,dy,t]of FP36){const k=1-(tm-t)/12000;if(k<=0)continue;const[cx,cy]=iso(x,y),a=Math.atan2((dx+dy)*16,(dx-dy)*32),c=Math.cos(a),s=Math.sin(a);g.fillStyle=`rgba(122,146,192,${.42*k})`;for(const q of[-1,1]){g.beginPath();g.ellipse(cx+c*q*9-s*q*4.5,cy+s*q*9+c*q*3,4.6,2.6,a,0,7);g.fill()}}while(FP36.length&&tm-FP36[0][4]>12000)FP36.shift()}}

/* ----- 날씨: 눈, 눈보라, 오로라 ----- 지도 위에만 덮어 그린다. 움직임 줄이기 설정이면 멈춘 채 옅게 보인다 */
const WX36={snow:[.75,.05,0],pine:[.55,.03,0],icelake:[.6,.06,0],glacier:[1,.13,0],aurora:[.3,.02,1],morak:[.4,.03,0],steam:[0,0,0],icecave:[.12,0,0]},wx36=[0,0,0,0];
let AUR=null,AURC=null;function aurStrip(){if(AUR)return AUR;const c=AUR=mkC(3,64),x=c.getContext('2d');[['90,255,190','70,190,255'],['120,240,255','150,120,255'],['190,130,255','110,255,210']].forEach(([a,b],i)=>{const r=x.createLinearGradient(0,0,0,64);r.addColorStop(0,`rgba(${b},0)`);r.addColorStop(.35,`rgba(${b},.34)`);r.addColorStop(.78,`rgba(${a},.66)`);r.addColorStop(.93,`rgba(${a},.22)`);r.addColorStop(1,`rgba(${a},0)`);x.fillStyle=r;x.fillRect(i,0,1,64)});return c}
// 빛의 커튼 세 겹을 가로 112칸짜리 판에 그린다 (천천히 움직이므로 1초에 열네 번만). 화면에는 늘려서 밝게 겹친다
let AURT=-1e9;function aurora36(tm){if(AURC&&Math.abs(tm-AURT)<70)return AURC;AURT=tm;const P=aurStrip(),c=AURC||(AURC=mkC(112,48)),x=c.getContext('2d'),w=112,h=48;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;
 for(let b=0;b<3;b++){const t=reduce?b:tm/(2600+b*700);for(let i=0;i<w;i++){const u=i/w*6.283,a=(.5+.5*Math.sin(u*1.3+t+b*2.1))*(.5+.32*Math.sin(u*2.7-t*.7+b)+.18*Math.sin(u*9+t*1.7+b*3));if(a<=.03)continue;const q=h*(.58+.2*Math.sin(u*.9+t*.6+b*1.7)),y=h*(-.12+b*.09)+Math.sin(u+t*.8+b)*h*.1+Math.sin(u*5+t)*h*.02;x.globalAlpha=Math.min(1,a);x.drawImage(P,b,0,1,64,i,y,1,q)}}return c}
function sky36(tm){const Z=S.map,on=C2&&(MAPS[Z].c2||0),T=on&&WX36[Z]||[0,0,0],done=on&&MAPS[Z].land&&Z!='steam'&&(S.fl.n4|0)>=9?.34:0,k=1-Math.exp(-Math.min(120,tm-(wx36[3]||0))/700);for(let i=0;i<3;i++){const v=i==2?Math.max(T[2],done):T[i];wx36[i]+=(v-wx36[i])*k;if(Math.abs(v-wx36[i])<.004)wx36[i]=v}wx36[3]=tm;const[sn,hz0,au]=wx36;if(!sn&&!hz0&&!au)return;
 g.save();if(au>.01){// 오로라 언덕은 저녁 빛
  g.globalCompositeOperation='multiply';g.fillStyle=`rgba(112,104,190,${.42*Math.min(1,au)})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';g.globalAlpha=Math.min(1,au*.95);g.imageSmoothingEnabled=true;g.drawImage(aurora36(tm),0,0,W,H*.72);g.globalCompositeOperation='source-over';g.globalAlpha=1}
 if(hz0>.004){g.fillStyle=`rgba(226,238,255,${hz0})`;g.fillRect(0,0,W,H)}
 if(sn>.01){const n=Math.round((W<700?58:92)*sn),wd=Z=='glacier'?1.9:.8,cxw=(cam.x||0)*ZM,cyw=(cam.y||0)*ZM,ww=W+40,hh=H+40,t=reduce?0:tm;g.fillStyle='#fff';for(let i=0;i<n;i++){const z=.45+lh(i,1,71)*.9,s=.8+z*1.9,x=((lh(i,2,71)*ww+cxw*z*.75+t*.012*wd*z*(1.6)+Math.sin(t/900+i)*9*z)%ww+ww)%ww-20,y=((lh(i,3,71)*hh+cyw*z*.75+t*.034*z*(Z=='glacier'?1.5:1))%hh+hh)%hh-20;g.globalAlpha=.42+z*.38;if(s<1.7)g.fillRect(x,y,s*1.3,s*1.3);else{g.beginPath();g.arc(x,y,s*.72,0,7);g.fill()}}}
 g.restore()}
{const d0=drawMap;drawMap=function(tm){d0(tm);if(C2)sky36(tm)}}
// 싸움터에도 눈이 내린다
{const d0=drawBattle;drawBattle=function(tm){d0(tm);if(C2&&B&&MAPS[B.area]&&MAPS[B.area].c2){const m=S.map;sky36(tm)}}}
