/* ---------- v3.8 펫의 꼬리와 귀, 숨쉬기 ----------
   서 있거나 걷는 그림 한 칸에서 꼬리와 귀를 찾아 떼어 두고, 그릴 때 끝만 살짝 휘어 그린다. 그림 파일은 건드리지 않고 저장도 하지 않는다. 직접 넣은 그림에도 똑같이 된다.
   - 찾기 limbFind: 몸 가운데에서 가장 먼 끝을 잡고, 거기서 안쪽으로 가며 굵기가 갑자기 커지는 자리를 뿌리로 본다. 크기를 반으로 줄여 찾는다
   - LMB[종]: 't' 꼬리, 'd' 땅까지 늘어진 꼬리, 'n' 땅 가까운 것은 다리라 뺀다, 'e' 귀나 머리 깃, 'E' 큰 귀. 없으면 꼬리만. '' 이면 숨만 쉰다
   - 준비는 쉬는 틈에 한 칸씩 한다. 준비 전에는 원래 그림 그대로다. 숨쉬기는 부드럽게 그리는 그림(meta.sm)에만 한다. 또렷한 도트에서는 가로줄이 떨려 보인다. 움직임 줄이기와 화면 품질 「빠르게」에서는 하지 않는다 */
const LMB={fang:'tn',sand:'tn',brook:'tn',dusk:'tn',skyfang:'tn',leaf:'tE',rock:'',coal:'',snowtiger:'tn',glowtail:'tn',primelion:'tn',lion_green:'td',lion_red:'td',lion_tawny:'td',lion_gold:'td',flamecrest:'te',suncrest:'te',leafcrest:'te',dino_red:'te',dino_brown:'te',dino_yellow:'te',moonear:'E',bloomhare:'E',frostleaf:'tE',snowcrest:'te',cloudcrest:'te',dawnwing:'te',aurorabird:'te',jujak:'te',emberhorn:'',jadehorn:'',silverhorn:'',tidehorn:'',magmahorn:'',starhorn:'',goldhorn:'',frosthorn:'',gloombeak:'',hyeonmu:'',steamback:'',mammoth:'',mammoth_green:'',mammoth_red:'',mammoth_gold:'',taesan:'',taesan2:'',taesan3:''};
const LMQ=[],LMC=new Set();let LMR=0,LMX=0; // LMX: 1 탑승(꼬리만), 2 하지 않음
function limbFind(al,W0,H0,dir,fg='t'){const has=c=>fg.includes(c);const w=W0>>1,h=H0>>1,n=w*h,m=new Uint8Array(n);let x0=w,x1=0,y0=h,y1=0,cnt=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(al[(y*2*W0+x*2)*4+3]>110){m[y*w+x]=1;cnt++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(cnt<200)return[];const HH=y1-y0+1,U=Math.sqrt(cnt),hs=/w/.test(dir)?-1:/e/.test(dir)?1:0,dt=new Float32Array(n);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;dt[i]=m[i]?x&&y?Math.min(dt[i-1]+1,dt[i-w]+1,dt[i-w-1]+1.41,x<w-1?dt[i-w+1]+1.41:9e9):1:0}
 let co=0;for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;if(!m[i])continue;const v=x<w-1&&y<h-1?Math.min(dt[i+1]+1,dt[i+w]+1,dt[i+w+1]+1.41,x?dt[i+w-1]+1.41:9e9):1;if(v<dt[i])dt[i]=v;if(dt[i]>dt[co])co=i}
 const N=[[1,0,5],[-1,0,5],[0,1,5],[0,-1,5],[1,1,7],[1,-1,7],[-1,1,7],[-1,-1,7]],geo=(s,lim)=>{const d=new Int32Array(n).fill(1e9),Q=[[s]];d[s]=0;for(let v=0;v<Q.length&&v<=lim;v++){const q=Q[v];if(!q)continue;for(const i of q){if(d[i]!=v)continue;const x=i%w,y=i/w|0;for(const[a,b,c]of N){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h)continue;const j=Y*w+X;if(m[j]&&d[j]>v+c){d[j]=v+c;(Q[v+c]||(Q[v+c]=[])).push(j)}}}}return d};
 const D=geo(co,1e9),used=new Uint8Array(n),out=[];for(let i=0;i<n;i++)if(m[i]&&D[i]>1e8)used[i]=1;
 for(let r=0;r<16;r++){let tip=-1;for(let i=0;i<n;i++)if(m[i]&&!used[i]&&(tip<0||D[i]>D[tip]))tip=i;if(tip<0||D[tip]<U*1.3)break;
  const lim=Math.round(U*4),d=geo(tip,lim),R=lim/5|0,wd=new Float32Array(R+1),sx=new Float32Array(R+1),sy=new Float32Array(R+1);for(let i=0;i<n;i++)if(d[i]<=lim){const k=d[i]/5|0;wd[k]++;sx[k]+=i%w;sy[k]+=i/w|0}
  const tx=tip%w,ty=tip/w|0,hi=has('E')&&ty<y0+HH*.35,rr=!hi&&(tx-(co%w))*hs<-U*.12,big=hi,lm=rr?.42:big?.46:.25;let L=2;const sm=k=>(wd[Math.max(0,k-1)]+wd[k]+wd[Math.min(R,k+1)])/3;while(L<R-1&&L<U*(rr?1.1:big?.9:.7)&&sm(L+1)<U*lm&&!(!rr&&!big&&L>U*.12&&sm(L+2)>sm(Math.max(1,L-3))*1.75+2))L++;
  const bx=sx[L]/wd[L],by=sy[L]/wd[L],vx=tx-bx,vy=ty-by,len=Math.hypot(vx,vy);
  for(let i=0;i<n;i++)if(d[i]<=Math.max(L,U*.13)*5+4)used[i]=1;
  const down=has('n')&&ty>y1-HH*.2||vy>0&&(has('d')?Math.abs(tx-(hs<0?x1:x0))>(x1-x0)*.24:Math.abs(vx)<vy*.9&&ty>y1-HH*.22),k0=(tx-(co%w))*hs;let kind='';
  if(L>=U*.2&&!down&&rr&&hs)kind='t';else if(L>=U*.07&&L<=U*(big?.95:.5)&&vy<-len*(big?.3:.45)&&ty<y0+HH*.42&&(big||!hs||k0>-U*.1))kind='e';
  if(kind)out.push({kind,L,d,tx,ty,bx,by,vx:vx/(len||1),vy:vy/(len||1),len})}
 const sc=o=>o.L*.7-(o.tx-(co%w))*hs-(!has('d')&&o.ty>y1-HH*.12&&o.vy>-.2?U*.7:0),T=out.filter(o=>o.kind=='t'&&has('t')).sort((a,b)=>sc(b)-sc(a)).slice(0,1),E=out.filter(o=>o.kind=='e'&&/e/i.test(fg)).sort((a,b)=>b.L-a.L).slice(0,2);return[...T,...E].map(o=>({...o,w,h,U}))}

// 한 칸 준비: b 꼬리와 귀를 뗀 몸, P 조각들 {x,y,fr:[-3..3]}. 조각의 뿌리는 몸에도 조금 남겨 이음매가 보이지 않는다
const LMF=7,limbKey=(q,i)=>i+'l';
// 한 번에 다 하면 폰에서 화면이 멈칫하므로 조각마다 쉬어 간다 (yield)
function*limbMake(q,i,id){const f=q.fr[i],w=f[2]|0,h=f[3]|0,c=mkEl('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;x.drawImage(f.cv||q.cv,f.cv?0:f[0],f.cv?0:f[1],f.cv?f.cv.width:f[2],f.cv?f.cv.height:f[3],0,0,w,h);const im=x.getImageData(0,0,w,h),d0=new Uint8ClampedArray(im.data),L=limbFind(d0,w,h,q.map[i]||'sw',LMB[id]??'t');yield;if(!L.length)return{P:[]};
 const P=[];for(const o of L){const A=o.U*2*(o.kind=='t'?.06:.035)*Math.min(1,.45+o.L/o.U*.55),R=o.L*5,pw=o.w,ph=o.h,wt=new Float32Array(pw*ph);let ax=1e9,ay=1e9,bx=-1,by=-1;
  for(let k=0;k<wt.length;k++)if(o.d[k]<=R){wt[k]=Math.pow(1-o.d[k]/R,1.35)||1e-4;const X=k%pw,Y=k/pw|0;if(X<ax)ax=X;if(X>bx)bx=X;if(Y<ay)ay=Y;if(Y>by)by=Y}
  // 테두리의 흐린 점까지 품도록 무게를 두 겹 넓힌다. 몸 쪽(o.d 가 R 보다 큰 자리)으로는 넓히지 않는다
  for(let z=0;z<3;z++){const c0=wt.slice();for(let Y=Math.max(1,ay-3);Y<=Math.min(ph-2,by+3);Y++)for(let X=Math.max(1,ax-3);X<=Math.min(pw-2,bx+3);X++){const k=Y*pw+X;if(c0[k]||o.d[k]<1e8)continue;wt[k]=Math.max(c0[k-1],c0[k+1],c0[k-pw],c0[k+pw])}}
  const pad=Math.ceil(A)+6,X0=Math.max(0,ax*2-pad),Y0=Math.max(0,ay*2-pad),X1=Math.min(w,bx*2+2+pad),Y1=Math.min(h,by*2+2+pad),W=X1-X0,H=Y1-Y0,wa=(X,Y)=>{X=X/2-.25;Y=Y/2-.25;const u=Math.max(0,Math.min(pw-2,X|0)),v=Math.max(0,Math.min(ph-2,Y|0)),a=Math.min(1,Math.max(0,X-u)),b=Math.min(1,Math.max(0,Y-v)),k=v*pw+u;return(wt[k]*(1-a)+wt[k+1]*a)*(1-b)+(wt[k+pw]*(1-a)+wt[k+pw+1]*a)*b},nx=wt.slice();
  // 뗀 조각의 바깥에서도 당겨 올 수 있게, 무게를 둘레로 한 번 더 번지게 한다 (읽을 때만 쓴다)
  for(let z=0;z<Math.ceil(A/2)+2;z++){const c0=nx.slice();for(let Y=Math.max(1,(Y0>>1));Y<Math.min(ph-1,(Y1>>1)+1);Y++)for(let X=Math.max(1,X0>>1);X<Math.min(pw-1,(X1>>1)+1);X++){const k=Y*pw+X;if(!c0[k])nx[k]=Math.max(c0[k-1],c0[k+1],c0[k-pw],c0[k+pw])}}
  const ux=-o.vy*A,uy=o.vx*A,fr=[];for(let q1=0;q1<LMF;q1++){yield;const s=(q1-(LMF-1)/2)/((LMF-1)/2),I=new ImageData(W,H),D=I.data;
   for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const PX=X0+xx,PY=Y0+y,k0=Math.min(ph-1,PY>>1)*pw+Math.min(pw-1,PX>>1);if(!nx[k0])continue;let W1=nx[k0],SX=PX-ux*s*W1,SY=PY-uy*s*W1;for(let z=0;z<2;z++){const k=Math.max(0,Math.min(ph-1,SY>>1))*pw+Math.max(0,Math.min(pw-1,SX>>1));if(!nx[k])break;W1=(W1+wa(SX,SY))/2||W1;SX=PX-ux*s*W1;SY=PY-uy*s*W1}
    const u=Math.floor(SX),v=Math.floor(SY),a=SX-u,b=SY-v;let r=0,g1=0,bl=0,al=0;for(const[du,dv,m]of[[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]]){const e=u+du,t=v+dv;if(m<.002||e<0||t<0||e>=w||t>=h||!wt[Math.min(ph-1,t>>1)*pw+Math.min(pw-1,e>>1)])continue;const j=(t*w+e)*4,z=d0[j+3]*m;al+=z;r+=d0[j]*z;g1+=d0[j+1]*z;bl+=d0[j+2]*z}
    if(al>1){const j=(y*W+xx)*4;D[j]=r/al;D[j+1]=g1/al;D[j+2]=bl/al;D[j+3]=al}}fr.push(I)}
  for(let y=Y0;y<Y1;y++)for(let xx=X0;xx<X1;xx++)if(wt[Math.min(ph-1,y>>1)*pw+Math.min(pw-1,xx>>1)]&&wa(xx,y)>.12){const j=(y*w+xx)*4;if(d0[j+3]>40||wt[(y>>1)*pw+(xx>>1)]>.2)im.data[j+3]=0}
  P.push({x:X0,y:Y0,k:o.kind,w:W,h:H,fr})}
 yield;// 몸과 조각을 그림판 하나에 담는다: 위에 몸, 아래에 조각들
 const C=mkEl('canvas'),g2=C.getContext('2d',{willReadFrequently:true});C.width=Math.max(w,...P.map(p=>Math.ceil(p.w+1)*LMF));C.height=h+P.reduce((a,p)=>a+p.h+1,0);g2.putImageData(im,0,0);let Y=h+1;for(const p of P){p.fr.forEach((I,k)=>g2.putImageData(I,k*(p.w+1),Y));p.v=Y;delete p.fr;Y+=p.h+1}return{b:C,w,h,P}}
function limbOf(q,i,id){const M=q.lm||(q.lm=new Map()),v=M.get(i);if(v){v.t=performance.now();return v.P&&v.P.length?v:null}if(!M.has(i)){M.set(i,0);LMQ.push([q,i,id]);if(!LMR){LMR=1;setTimeout(limbRun,60)}}return null}
function limbRun(){const j=LMQ.shift();if(!j){LMR=0;return}const[q,i,id]=j,it=limbMake(q,i,id),go=()=>{try{if(!q.lm){setTimeout(limbRun,40);return}const n=it.next();if(!n.done){setTimeout(go,18);return}const v=n.value;v.t=performance.now();q.lm.set(i,v);if(v.P.length)LMC.add([q,i]);if(LMC.size>14){let o=null;for(const e of LMC){const t=e[0].lm&&e[0].lm.get(e[1]);if(!t){LMC.delete(e);continue}if(!o||t.t<o[1])o=[e,t.t]}if(o){o[0][0].lm.delete(o[0][1]);LMC.delete(o[0])}}}catch(e){if(q.lm)q.lm.set(i,{P:[]})}setTimeout(limbRun,40)};window.requestIdleCallback?requestIdleCallback(go,{timeout:900}):go()}
// 지금 휘는 정도 -1..1. 꼬리는 잔잔히 흔들리다 가끔 한 번 살랑이고, 귀는 가끔 쫑긋한다
const limbAt=(kd,t,h,wk)=>{if(kd=='t'){const T=7e3+h%5*900,u=(t+h*977)%T,s=Math.sin(t/1150+h)*.34;return s+(u<1500?Math.sin(u/1500*Math.PI)*Math.sin(u/1500*Math.PI*4)*.55:0)+(wk!=null?Math.sin(wk*2*Math.PI)*.25:0)}const T=5200+h%7*700,u=(t+h*613)%T;return u<520?Math.sin(u/520*Math.PI)*Math.sin(u/520*Math.PI*3)*.9:0};
// 지도에서는 내 펫만 움직인다. 다른 사냥꾼의 펫까지 하면 무거워진다
const limbOn=(c,id)=>c===g&&(B||S.pets.some(p=>p.id==id))&&!reduce&&!(UI.q>1)&&LMX<2&&id[1]!='_'&&(!CA||CA=='idle');
function limbDraw(c,V,f,t,h,wk,dy=0){for(const p of V.P){if(LMX==1&&p.k!='t')continue;const a=Math.max(-1,Math.min(1,limbAt(p.k,t,h,wk))),i=Math.round((a+1)/2*(LMF-1));c.drawImage(V.b,i*(p.w+1),p.v,p.w,p.h,p.x-f[4],p.y-f[5]-dy,p.w,p.h)}}
{const r0=rider;rider=function(...a){const o=LMX;LMX=1;try{return r0(...a)}finally{LMX=o}}}

// 큰 그림(atlas)에 든 처음 13종: 칸 하나를 drawCust 와 같은 꼴로 싸서 같은 방법으로 그린다
const LMA={},limbA=(n,id)=>{const a=AT[n],q=LMA[n]||(LMA[n]={cv:sheetOf(a),fr:[a.slice(0,6)],map:[n.slice(n.lastIndexOf('_')+1)],gc:new Map()}),V=limbOf(q,0,id);return V&&[q,V]};
function limbMon(c,n,id,x,y,k,ph){if(!limbOn(c,id))return false;const r=limbA(n,id);if(!r)return false;const[q,V]=r,f=q.fr[0],u=AT[n][6],t=performance.now(),h=lh(id.charCodeAt(0)+(x/96|0)*13+(y/96|0)*31,id.length,5)*97|0,G=ph==null?null:gait('l'+n,V.b,[0,0,V.w,V.h,f[4],f[5]],q.map[0],false,q.gc);if(ph!=null&&!G)return false;
 c.save();c.translate(x,y);c.scale(k/u,k/u);c.imageSmoothingEnabled=false;if(G)c.drawImage(G.cv[gf(ph)],-G.ax,-G.ay);else c.drawImage(V.b,0,0,V.w,V.h,-f[4],-f[5],V.w,V.h);limbDraw(c,V,f,t,h,ph,G?G.bob[gf(ph)]:0);c.restore();return true}
