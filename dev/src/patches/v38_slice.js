/* ---------- 마을, 들판, 굴의 바닥을 조각으로 ---------- (12-30 최적화)
   대륙이 아닌 지도(부족의 땅, 굴, 집 안)의 바닥은 지도 전체를 한 장에 그려 두었다. 물너울은 한 장이 4416×2232 점(39MB)이고, 굽는 동안에는 같은 크기의 그림판을 네다섯 장 더 썼다.
   폰의 그래픽 장치는 4096(어떤 폰은 2048)보다 넓은 그림을 한 번에 다루지 못해, 넘으면 화면마다 다시 잘라 올리느라 느려진다
   이제 1016 점마다 잘라(겹침 8) 화면에 보이는 조각만 그때 굽는다. 곁의 조각은 틈이 날 때 미리 굽고, 오래 안 보인 조각은 비운다. 그림은 점 하나까지 같다
   - bake(M,t): t 가 있으면 그 조각만. bake 를 감싸는 쪽(v38_world.js, v38_tribe.js)은 t 를 그대로 넘기고 r.ox, r.oy 로 자리를 잡는다 */
const BK9={S:1016,G:8,q:1.5,n:0,k:0};
bake=function(M,t){const mw=M.m[0].length,mh=M.m.length,q=BK9.q,w=(mw+mh+2*PAD)*32+64,h=(mw+mh+2*PAD)*16+48,X0=t?t.x:0,Y0=t?t.y:0,cw=t?t.w:w*q,ch=t?t.h:h*q,ox=(mh+PAD)*32+32-X0/q,oy=PAD*16+24-Y0/q,c=mkEl('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d'),l=BK9.l||(BK9.l=mkEl('canvas')),z=l.getContext('2d');
 // 이 조각에 닿는 칸만 본다 (칸 하나가 번지는 넓이는 가운데서 1.5칸)
 const mx=1.55*64*q,my=1.55*32*q,hit=(i,y)=>{const a=(i-y)*32*q+ox*q,b=(i+y)*16*q+oy*q;return a>-mx&&a<cw+mx&&b>-my&&b<ch+my},wipe=()=>{if(l.width!=cw||l.height!=ch){l.width=cw;l.height=ch}else{z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.clearRect(0,0,cw,ch)}z.setTransform(32*q,16*q,-32*q,16*q,ox*q,oy*q)};
 const layer=(tex,test,soft,ex=0)=>{wipe();let any=false;
  for(let y=-PAD;y<mh+PAD;y++)for(let i=-PAD;i<mw+PAD;i++)if(hit(i,y)&&test(M.m[y]?.[i],i,y)){any=true;if(soft){const jx=i+(hash(i,y)-.5)*.3,jy=y+(hash(y,i)-.5)*.3,gr=z.createRadialGradient(jx,jy,0,jx,jy,soft);gr.addColorStop(0,'#000');gr.addColorStop(.6,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');z.fillStyle=gr;z.fillRect(i-1.5,y-1.5,3,3)}else{z.fillStyle='#000';z.fillRect(i-.5-ex,y-.5-ex,1+2*ex,1+2*ex)}}
  if(!any)return;z.globalCompositeOperation='source-in';const pt=z.createPattern(IM[tex],'repeat');pt.setTransform(new DOMMatrix().scale(1/44));z.fillStyle=pt;z.fillRect(-PAD-1,-PAD-1,mw+2*PAD+2,mh+2*PAD+2);x.drawImage(l,0,0)};
 layer(M.tx[0],()=>true,0,.75);layer(M.tx[1],(t,i,y)=>t!=3&&gsel(M,i,y),1.05);layer(M.tx[2],t=>t==4,.92);
 if(!M.cave){wipe();z.fillStyle=M.sh39||'rgba(60,40,20,.5)';for(let y=0;y<mh;y++)for(let i=0;i<mw;i++)if(M.m[y][i]==3&&hit(i,y)){z.beginPath();z.arc(i,y,.86,0,7);z.fill()}x.drawImage(l,0,0)}
 layer(M.tx[3],(t,i,y)=>t==3||M.sea39&&M.sea39(i,y),.9);return{c,ox,oy,w:cw/q,h:ch/q}};
const bkNew=M=>{const mw=M.m[0].length,mh=M.m.length,w=(mw+mh+2*PAD)*32+64,h=(mw+mh+2*PAD)*16+48;return{T:new Map,ox:(mh+PAD)*32+32,oy:PAD*16+24,w,h,W:w*BK9.q,H:h*BK9.q}},
 bkTile=(M,k,a,b)=>{const id=a*99+b;let t=k.T.get(id);if(!t){const S=BK9.S,G=BK9.G,x=a*S,y=b*S,w=Math.min(S+G,k.W-x),h=Math.min(S+G,k.H-y);if(w<=0||h<=0)return null;t={c:bake(M,{x,y,w,h}).c,x,y,w,h,u:0};k.T.set(id,t);BK9.n++}t.u=BK9.k;return t},
 bkFree=M=>{const k=M.bk;if(k)for(const t of k.T.values())t.c.width=0;M.bk=null},
 bkPut=(c,t,k)=>c.drawImage(t.c,-k.ox+t.x/BK9.q,-k.oy+t.y/BK9.q,t.w/BK9.q,t.h/BK9.q);
// 화면에 보이는 조각을 그린다 (drawMap). 화면의 왼쪽 위는 지도에서 (-cam.x, -cam.y)
function bkShow(M,VW,VH){const k=M.bk||(M.bk=bkNew(M)),q=BK9.q,S=BK9.S,n0=BK9.n,x0=(k.ox-cam.x)*q,y0=(k.oy-cam.y)*q,x1=x0+VW*q,y1=y0+VH*q,A=Math.ceil(k.W/S),R=Math.ceil(k.H/S),cl=(v,n)=>Math.max(0,Math.min(n-1,Math.floor(v/S)));BK9.k++;
 for(let b=cl(y0-BK9.G,R);b<=cl(y1,R);b++)for(let a=cl(x0-BK9.G,A);a<=cl(x1,A);a++){const t=bkTile(M,k,a,b);t&&bkPut(g,t,k)}
 // 새로 구운 것이 없는 장에는 곧 보일 조각을 하나 미리 굽고, 오래 안 보인 것을 비운다
 if(BK9.n==n0&&BK9.k%6==0){const m=420*q;let done=0;for(let b=cl(y0-m*.6,R);b<=cl(y1+m*.6,R)&&!done;b++)for(let a=cl(x0-m,A);a<=cl(x1+m,A)&&!done;a++)if(!k.T.has(a*99+b)){bkTile(M,k,a,b);done=1}else k.T.get(a*99+b).u=BK9.k;if(!done&&BK9.k%120==0)for(const[id,t]of k.T)if(BK9.k-t.u>600){t.c.width=0;k.T.delete(id)}}}
// 지도 전체를 작은 그림판에 (지도 창). 안 구운 조각은 구워서 쓰고 바로 비운다
function bkAll(M,x){const k=M.bk||(M.bk=bkNew(M)),S=BK9.S,G=BK9.G;for(let b=0;b*S<k.H;b++)for(let a=0;a*S<k.W;a++){const o=k.T.get(a*99+b);if(o){bkPut(x,o,k);continue}const t={x:a*S,y:b*S,w:Math.min(S+G,k.W-a*S),h:Math.min(S+G,k.H-b*S)};if(t.w<=0||t.h<=0)continue;t.c=bake(M,t).c;bkPut(x,t,k);t.c.width=0}}
