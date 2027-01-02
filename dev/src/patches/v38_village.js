/* ---------- 돌바람 마을: 건물 그림과 간판, 사람 자리, 눌러서 들어가기 ---------- 배치는 v38_vilmap.js, 값은 V38.village
   건물 칸 종류(41~50)마다 전용 그림 o_b_<이름>(ext/buildings/b_<이름>)이 있으면 그것을, 없으면 돌집 그림을 쓴다 */
if(VL38){let i=0;for(const k in VB38){const b=VB38[k],n='o_'+b.art,f=b.fb||(k=='chief'?'o_house':i++%2?'o_house':'o_house_hide');b.k=k;b.fb=f;AT[n]=AT[n]||AT[f]||AT.o_house;OBJN[n]=b.n;REFH[n]=b.h||140;OBJK[b.t]=n;OBJS[b.t]=1}
 // 큰 석상: 전용 그림(o_symbol)이 없으면 거인의 돌기둥. 뒤에 서 있으면 비쳐 보인다
 AT.o_symbol=AT.o_symbol||AT.o_pillar_giant||AT.o_statue;OBJN.o_symbol=VL38.sym.n;REFH.o_symbol=VL38.sym.h;OBJK[51]='o_symbol';OBJS[51]=1;
 {const o1=objL;objL=function(c,M,t,x,y,cx,cy,sc){if(t!=51)return o1(c,M,t,x,y,cx,cy,sc);const own=CUST.o_symbol,u=S.x-S.y-(x-y),v=S.x+S.y-(x+y),dn=VL38.sym.w*.25+4/* 받침 가운데에서 그림 맨 아래까지 */,h=(VL38.sym.h-dn)/16,back=!window.VLBAKE&&v<0&&v>-h&&Math.abs(u)<4;c.save();/* 그림자는 받침 모양대로 옅게 하나 */{const a=VL38.sym.w*.5,b=a*.5,X=cx+9,Y=cy+dn-b+5;c.fillStyle='rgba(30,22,12,.2)';for(const k of[1,.97]){c.beginPath();c.moveTo(X-a*k,Y);c.lineTo(X,Y-b*k);c.lineTo(X+a*k,Y);c.lineTo(X,Y+b*k);c.closePath();c.fill()}}if(back)c.globalAlpha=.45;if(own)A(c,'o_symbol',cx,cy+dn,sc);else A(c,'o_pillar_giant',cx,cy+30,sc*VL38.sym.h/(REFH.o_pillar_giant||176));c.restore()}}
 const byT={};for(const k in VB38)byT[VB38[k].t]=VB38[k];
 const o0=objL;objL=function(c,M,t,x,y,cx,cy,sc){const b=byT[t];if(!b||isC2(y)||isC3(y)||isC4(y))return o0(c,M,t,x,y,cx,cy,sc);const own=CUST[OBJK[t]],big=b.k=='chief'?1.55:1.32;if(own)A(c,OBJK[t],cx,cy,sc);else A(c,b.fb,cx,cy,sc*big);if(!window.VLBAKE)vlSign(c,b,cx,cy-(own?REFH[OBJK[t]]*sc:big*sc*(b.fb=='o_house_hide'?113:104))-8)};
 // 간판: 그림과 글씨를 나무판에. 한 번 그려 두고 쓴다
 const SG=new Map;function vlSign(c,b,x,y){const ic=UISK[b.i],q=SG.get(b.k);let s=q&&q.ic===ic?q:null;if(!s){const R=3,m=mkC(8,8),t=m.getContext('2d');t.font='19px '+FONT;const w=Math.ceil(t.measureText(b.n).width)+(ic?34:10)+16,h=32;m.width=w*R;m.height=(h+8)*R;t.scale(R,R);t.font='19px '+FONT;
   t.lineWidth=2;t.strokeStyle='#2b1608';t.fillStyle='#5a3417';t.beginPath();t.roundRect(1.5,1.5,w-3,h-3,8);t.fill();t.stroke();t.strokeStyle='#e8b85a';t.lineWidth=1.6;t.beginPath();t.roundRect(4,4,w-8,h-8,6);t.stroke();t.fillStyle='#2b1608';t.beginPath();t.moveTo(w/2-7,h-2);t.lineTo(w/2+7,h-2);t.lineTo(w/2,h+7);t.closePath();t.fill();
   if(ic)uiDraw(t,b.i,8,4,24,24);t.textAlign='left';t.textBaseline='middle';t.fillStyle='#fff3d0';t.fillText(b.n,ic?36:13,h/2+1);s={c:m,w,h:h+8,ic};SG.set(b.k,s)}c.drawImage(s.c,Math.round(x-s.w/2),Math.round(y-s.h),s.w,s.h)}
 // 사람 자리
 for(const n in VL38.post){const q=LNPC.find(p=>p.n==n);if(q){const p=vlSpot(VL38.post[n]);q.x=p[0];q.y=p[1]}}
 // 집에서 나오면 문에서 두 칸 앞에 선다
 for(const k in VB38){const M=MAPS['b_'+k],b=VB38[k];if(M&&M.exits[0]){M.exits[0].tx=b.d[0];M.exits[0].ty=b.d[1]+2}}
 // 집을 누르면 문으로 (문이 없는 곳은 그 사람에게) 걸어간다
 window.vlTap=(wx,wy)=>{if(!MAPS[S.map].land||S.map!='village')return null;let best=null;for(const k in VB38){const b=VB38[k],[cx,cy]=iso(b.x,b.y);if(Math.abs(wx-cx)<96&&wy-cy<14&&wy-cy>-190&&(!best||b.x+b.y>best.x+best.y))best=b}return best}}
const vlGo=(wx,wy)=>{const b=window.vlTap&&vlTap(wx,wy);if(!b)return false;const id='b_'+b.k;if(LANDX.some(e=>e.to==id)){goTo(b.d[0],b.d[1]);return true}const n=LNPC.find(q=>q.n==b.who&&!(q.hide&&q.hide()));if(n){goTo(n.x,n.y,n);return true}return false};
// 저장된 자리가 집이나 사람에 막히면 가까운 빈 땅으로
{const b0=boot;boot=function(){if(S&&LAND&&MAPS[S.map]&&MAPS[S.map].land&&(!lwalk(S.x,S.y)||LANDX.some(e=>e.x==S.x&&e.y==S.y)||LNPC.some(n=>n.x==S.x&&n.y==S.y&&!(n.hide&&n.hide())))){const p=landNear(S.x,S.y);S.x=S.fx=p[0];S.y=S.fy=p[1]}return b0()}}

// 지도 창: 건물 이름표. 건물에 딸린 문과 사람은 이름을 따로 적지 않는다
const VLWHO=new Set;if(VL38)for(const k in VB38)if(VB38[k].who)VLWHO.add(VB38[k].who);
const vlOwn=e=>!!VL38&&(e.to?/^b_/.test(e.to)&&!!VB38[e.to.slice(2)]:VLWHO.has(e.n));
const vlLabs=(at,same,inb,lab)=>{if(VL38)for(const k in VB38){const b=VB38[k],[X,Y]=at(b.x,b.y);if(same(b)&&inb(X,Y))lab(X,Y-34,b.n,'#ffd98a',21)}};
