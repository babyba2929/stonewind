/* ---------- v3.5 탑승 모습 바로잡기 + 전투 이름표의 우리 편 레벨 ----------
   탄 사람이 펫 그림(앞 덮개, ride_front)에 가려 머리카락만 보이던 것을 그릴 때 바로잡는다. 그림 파일과 목록(JSON)은 고치지 않는다.
   - 등을 보이는 방향(nw, n, ne): 펫의 머리가 탄 사람보다 멀리 있으므로, 윗몸이 가려지는 펫은 탄 사람을 덮개 위에 다시 그린다 (V35.rideTop: 1 이면 다리까지 온몸, .62 면 윗몸만).
   - 그 밖의 방향: 머리 쪽(위쪽 42%)이 25% 넘게 가리면, 가리지 않을 만큼만 탄 사람을 위로 올린다.
   값은 펫·방향마다 처음 한 번 작은 캔버스에 그려서 재고 RFX 에 넣어 둔다. rider() 는 window.RNO 가 'm' 이면 사람만, 'c' 이면 가리는 쪽만 그린다. */
const RFX=new Map;let RFXB=0,RFXC=null;
function rideFix(m,hd,dir,pal,d8){if(RFXB||!V35.rideFix)return null;const cq=CUST[m.id],f=cq?frameOf(cq,d8||(dir==3?'n':'s')+(hd<0?'w':'e'),'idle',0)[0]:null,key=m.id+'|'+(d8||dir)+'|'+hd+'|'+(pal&&pal.k),
  sig=cq?[cq.fr.length,cq.o.s,cq.o.dx,cq.o.dy,cq.o.seat,f?f[8]:'',f?f[9]:'',f?f[10]:'',CUST['h_'+(pal&&pal.k)]?1:0].join():'-';
 const v=RFX.get(key);if(v&&v.sig==sig)return v;
 RFXB=1;let o=null;try{const Z=320,X=160,Y=270,cv=RFXC||(RFXC=document.createElement('canvas'));cv.width=cv.height=Z;const c=cv.getContext('2d',{willReadFrequently:true});
  const grab=k=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,Z,Z);window.RNO=k;try{rider(c,m,X,Y,1,hd,dir,0,false,pal,d8,null)}finally{window.RNO=0}return c.getImageData(0,0,Z,Z).data};
  const M=grab('m'),C=grab('c');let x0=Z,y0=Z,x1=-1,y1=-1,n=0;for(let y=0;y<Z;y++)for(let x=0;x<Z;x++)if(M[(y*Z+x)*4+3]>40){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(n>30){const h=y1-y0+1,hid=(part,dy)=>{const ye=y0+Math.round(h*part);let a=0,b=0;for(let y=y0;y<ye;y++)for(let x=x0;x<=x1;x++)if(M[(y*Z+x)*4+3]>40){a++;const yy=y-dy;if(yy>=0&&C[(yy*Z+x)*4+3]>40)b++}return a?b/a:0};
   const back=d8?d8[0]=='n':dir==3,beh=f?f[10]:0;let lift=0,top=0;
   // 가까운 쪽 다리: 왼쪽 위를 보면(nw) 왼쪽 다리, 오른쪽 위를 보면(ne) 오른쪽 다리가 보는 사람 쪽에 있다. 아래 40% 가운데 그쪽 절반이 얼마나 가리는지
   const side=d8=='nw'?-1:d8=='ne'?1:!d8&&dir==3?(hd<0?-1:1):0,xm=(x0+x1)/2,ys=y0+Math.round(h*.6);let la=0,lb=0;if(side)for(let y=ys;y<=y1;y++)for(let x=x0;x<=x1;x++)if((x-xm)*side>0&&M[(y*Z+x)*4+3]>40){la++;if(C[(y*Z+x)*4+3]>40)lb++}
   const leg=la?lb/la:0;
   if(back)top=!beh&&(hid(.62,0)>.08||leg>(V35.rideLeg==null?.45:V35.rideLeg))?1:0;else{const mx=Math.round(h*.7);while(lift<mx&&hid(.42,lift)>.25)lift++;if(lift)lift+=1}
   const ft=rideFit(c,Z,M,C,[x0,y0,x1,y1],lift,back,m,hd,d8||(dir==3?'n':'s')+(hd<0?'w':'e'),beh);
   o={sig,lift:lift-ft[1],dx:ft[0],top,leg:+leg.toFixed(2),box:[x0-X+ft[0],y0-Y,x1-X+ft[0],y1-Y],fit:ft}}}catch(e){console.warn('rideFix',e)}RFXB=0;if(o)RFX.set(key,o);return o}
/* 몸에 붙여 앉히기: 탄 사람의 다리(아래 38%)가 펫 몸과 겹치는 비율이 V35.rideHug 에 못 미치면, 겹칠 때까지 몸 쪽으로(가로) 그리고 등 쪽으로(아래로) 가장 조금만 옮긴다.
   윗몸이 펫 몸을 새로 많이 가리거나(머리를 덮는 것), 앞 덮개에 얼굴이 가리는 자리는 피한다. 앞뒤 모습(s, n)은 몸의 가운데에 앉힌다. 돌려주는 값: [가로, 아래로, 전 비율, 뒤 비율] (배율 1의 픽셀) */
function rideFit(c,Z,M,C,bx4,lift,back,m,hd,d,beh){const no=[0,0],T=V35.rideHug==null?.88:V35.rideHug;if(!T||beh)return no;const[x0,y0,x1,y1]=bx4,h=y1-y0+1;
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,Z,Z);mon(c,m.id,Z/2,270,rideS(m.id),hd,0,false,false,d[0]=='n',d);const D=c.getImageData(0,0,Z,Z).data,P=new Uint8Array(Z*Z),V=new Uint8Array(Z*Z);let n=0,sx=0,px0=Z,px1=-1;
 for(let i=0;i<Z*Z;i++){if(D[i*4+3]>150){P[i]=1;n++;const x=i%Z;sx+=x;if(x<px0)px0=x;if(x>px1)px1=x}if(C[i*4+3]>40)V[i]=1}if(n<60)return no;
 const L=[],U=[],F=[];let mx=0,mn=0;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(M[(y*Z+x)*4+3]>60){mx+=x;mn++;const q=[x,y-lift];if((x+y)&1)continue;if(y-y0>h*.62)L.push(q);else U.push(q);if(y-y0<h*.42)F.push(q)}if(!L.length||!U.length)return no;
 const at=(A,G,dx,dy)=>{let k=0;for(const[x,y]of A){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<Z&&Y<Z&&G[Y*Z+X])k++}return k/A.length},c0=at(L,P,0,0),u0=at(U,P,0,0),f0=at(F,V,0,0),mid=sx/n-mx/mn,W=px1-px0+1,fr=d=='s'||d=='n',far=Math.abs(mid)>W*(fr?.1:.26);
 if(c0>=T&&!far)return[0,0,c0,c0];
 const sg=mid<0?-1:1,mdx=Math.min(30,Math.ceil(Math.abs(mid)*(fr?1.05:.9)));let best=[0,0],bj=1e9,bc=c0;
 for(let a=0;a<=mdx;a++)for(let dy=-3;dy<=16;dy++){const dx=a*sg,cc=at(L,P,dx,dy);let j=3*Math.max(0,T-cc)+.004*a+.01*Math.abs(dy)+.02*Math.max(0,dy-4)+(fr?.05*Math.max(0,Math.abs(mid-dx)-W*.04):.022*Math.max(0,Math.abs(mid-dx)-W*.12));if(j>=bj)continue;j+=(back?.5:1.3)*Math.max(0,at(U,P,dx,dy)-Math.max(u0,.22))+(back?0:3*Math.max(0,at(F,V,dx,dy)-Math.max(f0,.22)));if(j<bj){bj=j;best=[dx,dy];bc=cc}}
 return[best[0],best[1],+c0.toFixed(2),+bc.toFixed(2)]}
// 덮개를 그린 뒤 탄 사람을 다시 그린다 (등을 보이는 방향). 뒤에서 보면 두 다리가 펫의 옆구리에 걸쳐 보이므로 기본은 온몸이다
function rideTop(c,rf,x,y,dy,psc,man){const pt=V35.rideTop==null?1:V35.rideTop;if(pt>=1)return man();const b=rf.box,h=b[3]-b[1]+1;c.save();c.beginPath();c.rect(x+(b[0]-3)*psc,y+dy+(b[1]-3)*psc,(b[2]-b[0]+7)*psc,(h*pt+3)*psc);c.clip();man();c.restore()}

// 전투 이름표: 우리 편(주인공, 펫, 탄 펫)도 레벨을 적는다. 속성 그림을 끈 자리(막대 왼쪽)에 놓는다
function lvMine(lv,x,y){const t='Lv'+lv;g.save();g.font='bold 10px '+FONT;g.textAlign='right';g.lineWidth=3;g.strokeStyle='rgba(30,16,8,.85)';g.strokeText(t,x,y);g.fillStyle='#ffe9a8';g.fillText(t,x,y);g.restore()}
{const b0=bBar;bBar=function(u,b,foe,s){b0(u,b,foe,s);if(foe||!V35.batLv||u.hp<=0)return;const fq=UISK.bar_frame_foe,bh=fq&&UISK.bar_hp?fq.h*46/fq.w:7;lvMine(u.lv,b.x-23-(V35.batEl&&s.el?22:4),b.y+9+bh/2+3.5)}}
{const r0=bBarRide;bBarRide=function(m,b,y){r0(m,b,y);if(!V35.batLv||m.hp<=0)return;const fq=UISK.bar_frame_foe,bh=fq&&UISK.bar_hp?fq.h*46/fq.w:5;lvMine(m.lv,b.x-23-4,y+bh/2+3.5)}}
