/* ---------- 상대팀은 레벨과 이름만 ---------- (2027-01-02 사용자, 추가할 일 0-34)
   전투에서 상대(짐승, 보스, 겨루는 사냥꾼과 그 펫)의 체력 막대는 그리지 않는다. 막대가 있던 발밑에 「Lv60 블루랩터」 한 줄만. 우리 팀은 그대로. 거대 보스의 왼쪽 위 큰 막대는 남긴다(v37_giant.js)
   apply26_v38.py 가 bBar 의 맨 앞에서 foe 이면 이것을 부르게 고친다. 머리 위의 이름과 고를 때의 이름은 겹치므로 뺐다
   이름끼리 닿으면 아래로 한 줄씩 내린다. 화면 왼쪽 밖으로 나가지 않고, 좁은 화면에서는 명령 칸 밑으로 들어가지 않는다(명령 칸의 자리는 그 전투에서 처음 나왔을 때 한 번 잰다)
   굵은 글씨를 쓰지 않는다: 게임 글꼴(Jua)은 굵은 것이 없어 폰이 억지로 굵게 만들면서 이름이 하얗게 뭉갰다
   멀리서 보는 전투(5대5)에서는 글자가 너무 작아지지 않게 키운다 */
const FTG40={w:new Map,k:'',m:null,fs:13,min:10};
// 명령 칸의 [왼쪽, 아래]를 전투 그림의 자리로
function foeCmd(kz){const c=$('btns');if(!B.pr40||B.pr40[2]!=W+','+H){if(!pending||!c.classList.contains('cmd')||!c.offsetWidth)return B.pr40=null;const r=c.getBoundingClientRect(),s=cv.getBoundingClientRect(),rt=ROT(),lw=rt?s.height:s.width,lh=rt?s.width:s.height;B.pr40=[((rt?r.top-s.top:r.left-s.left)-(lw-W*kz)/2)/kz,((rt?s.right-r.left:r.bottom-s.top)-(lh-H*kz)/2)/kz,W+','+H]}return B.pr40}
function foeTags(){const A=B.foes.filter(u=>u.hp>0),bz=bZ(),x0=bX(),y0=bY(),s=cv.clientWidth?Math.min(cv.clientWidth/W,cv.clientHeight/H):1,pr=foeCmd(s),k=A.map(u=>{const b=bx(u);return nm(u)+u.lv+','+Math.round(b.x)+','+Math.round(b.y)}).join()+'|'+[Math.round(x0),bz.toFixed(2),W,H,pr?1:0].join();if(FTG40.k==k)return FTG40.m;
 const M=new Map,P=[],fs=Math.round(Math.min(18,Math.max(FTG40.fs,FTG40.min/(bz*s)))*2)/2,lh=fs+1.5;g.font=`${fs}px ${FONT}`;for(const u of A.sort((p,q)=>bx(p).y-bx(q).y)){const b=bx(u),a=`Lv${u.lv} `,n=nm(u),t=fs+a+n;let w=FTG40.w.get(t);if(!w){w=[g.measureText(a).width,g.measureText(a+n).width];if(w[1]>0)FTG40.w.set(t,w)}
  const y=b.y+(B.boss?26:20),r=[b.x-w[1]/2,y,w[1]];if(pr&&(y-fs-250)*bz+y0<pr[1])r[0]=Math.min(r[0],360+(pr[0]-5-x0)/bz-w[1]);r[0]=Math.max(r[0],360+(6-x0)/bz);for(let i=0;i<4&&P.some(q=>r[0]<q[0]+q[2]+3&&q[0]<r[0]+r[2]+3&&Math.abs(r[1]-q[1])<lh);i++)r[1]+=lh;P.push(r);M.set(u,[a,n,...r,w[0],fs])}
 FTG40.k=k;return FTG40.m=M}
function foeTag(u){if(u.hp<=0||B.opt&&B.opt.giant)return;const q=foeTags().get(u);if(!q)return;const[a,n,x,y,w,aw,fs]=q;g.font=`${fs}px ${FONT}`;g.textAlign='left';g.lineJoin='round';g.lineWidth=3.5;g.strokeStyle='rgba(30,16,8,.92)';g.strokeText(a+n,x,y);g.fillStyle='#ffe9a8';g.fillText(a,x,y);g.fillStyle='#fffaf0';g.fillText(n,x+aw,y);g.textAlign='center'}
/* ---------- 들판의 겹치는 이름표 ---------- (2027-01-03 사용자, 추가할 일 0-124)
   「다크팽 Lv100랩터 Lv100」처럼 가까이 선 둘의 이름이 이어져 읽히지 않게, 먼저 그린 이름에 닿으면 한 줄 위(막혔으면 아래)로 비킨다. 그 화면에 그린 이름끼리만 견주고, 옮길 때는 미끄러지듯 움직인다
   NM24.f() 한 장면의 시작(apply26 이 들판 그리기 앞에서 부른다), NM24.y(글, x, y) 비킬 만큼 */
const NM24={r:[],s:new Map,w:new Map,n:new Map,d:new Set,t:0,dt:16,
 f(){const t=performance.now();this.dt=Math.min(60,t-this.t);this.t=t;this.r.length=0;this.n.clear();this.d.clear();if(this.s.size>160)this.s.clear();if(this.w.size>400)this.w.clear()},
 y(t,x,y){if(!t||B||this.d.has(t+'|'+x+'|'+y))return 0;const z=lbZ();let w=this.w.get(t);if(!w){const f=g.font;g.font='13px '+FONT;w=g.measureText(t).width;g.font=f;if(w>0)this.w.set(t,w)}w*=z;const k=(this.n.get(t)||0)+1,key=t+'#'+k,l=15*z;this.n.set(t,k);let s=this.s.get(key);if(!s)this.s.set(key,s={o:null,a:0});
  const hit=(o,m)=>this.r.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2+m&&Math.abs(q[1]-y-o)<l*.9);let a=0;if(hit(0,s.a?10:5)){a=s.a&&!hit(s.a*l,2)?s.a:[-1,1,-2,2].find(v=>!hit(v*l,4))||0}s.a=a;const o=a*l;s.o=s.o==null||reduce?o:s.o+(o-s.o)*Math.min(1,this.dt/90);if(Math.abs(s.o-o)<.3)s.o=o;this.r.push([x,y+o,w]);this.d.add(t+'|'+x+'|'+(y+s.o));return s.o}};
{const l0=label;label=function(c,t,x,y){return l0(c,t,x,c===g&&mode!='menu'?y+NM24.y(t,x,y):y)}}
// 파티 칸, 초대, 결투 순위: 레벨이 이름 앞에
{const e=mkEl('style');e.textContent=`#cr38 .cp{grid-template-columns:20px auto minmax(0,1fr);gap:5px}#win .rr{grid-template-columns:34px 38px minmax(0,1fr)}#win .hu small{margin:0 3px 0 0}#win .rr .rt,#win .tx small{margin-left:0}`;document.head.append(e)}
