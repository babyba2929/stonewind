/* ---------- 때리고 맞는 몸의 무게 ---------- (2027-01-02 사용자, 추가할 일 0-115. 견본 dev/tools/hit_preview.py 와 같은 느낌으로)
   전에는 어느 펫이든 0.38초에 달려들어 때리고 상대가 16 밀렸다. 이제 무게 셋(가벼움, 보통, 무거움)에 따라 웅크림 → 달려듦 → 닿아서 멈춤 → 밀려남 → 돌아옴의 때와 거리가 다르다. 값은 data/v38_move.js 의 hit 한곳
   - 때리는 쪽: 펫과 탄 펫. 그림 네 칸을 때에 맞춘다(셋째 칸이 닿는 순간과 멈춤 내내). 사람은 전과 같고, 다굴에서만 제 차례에 낀다
   - 맞는 쪽: 눌리고 떨다가 무게 차이만큼 밀린다. 가벼운 것이 무거운 것에 맞으면 붕 떠서 나동그라지고, 무거운 것은 가벼운 것에 꿈쩍하지 않는다
   - 다굴: 모두 웅크린 뒤 가벼운 쪽부터 차례로 꽂혀 붙어 있다가, 마지막 한 방에 상대가 날아가면 함께 돌아온다
   피해, 순서, 규칙은 바꾸지 않는다. 움직임 줄이기에서는 전처럼 한다. b.hm 때리는 몸, b.hd 맞는 몸, b.hx·b.hy 지금 자리에서 벗어난 거리 */
const HT15=(()=>{const M=V38.move&&V38.move.hit;if(!M||!IDL)return null;const ez=t=>1-(1-t)**3,ein=t=>t*t*t,sm=q=>q*q*(3-2*q),c1=v=>v<0?0:v>1?1:v,TAU=Math.PI*2,KH={};for(const[,n,h]of V38.kind.list)KH[n]=h;let P=null,N=0;
 const cls=id=>{const k=IDL.kd(id);return M.heavy.includes(k)?3:(KH[k]||(SP[id]?SP[id].z*V38.kind.unit:1))<M.light?1:2},
  man=u=>u.hero||u.id=='h38'||u.hk,ride=u=>u.hero?(u==S.hero?B.rp:u.rm)||null:null,boss=u=>!!B.boss&&B.foes.includes(u),
  wt=u=>{if(!u||!B)return 2;const m=ride(u);return m?cls(m.id):man(u)?2:boss(u)?3:cls(u.id)};
 // 몸의 [키, 오른쪽 반, 왼쪽 반]
 const body=u=>{const m=ride(u),foe=B.foes.includes(u);if(!m&&man(u))return[62,17,17];const e=bBody((m||u).id,foe?1:0)||[60,34,34],k=boss(u)?(B.opt&&B.opt.bz||2.6)/1.25:1;return[e[0]*k,e[1]*k,e[2]*k]},
  reach=(u,t)=>{const a=body(u),d=body(t),s=bx(t).x<bx(u).x;return(s?a[2]+d[1]:a[1]+d[2])*.68+5};
 const keep=(b)=>{const e=now()-(b.ht||-1e9);return e<60?[b.hx||0,b.hy||0]:[0,0]};
 // 하나가 하나를 친다. 닿을 때까지의 시간(ms)을 돌려준다. 0 이면 전의 움직임을 쓴다
 const go=(u,t,o={})=>{if(reduce||!B||!u||!t||!ride(u)&&(man(u)||u.gh38))return 0;const b=bx(u),q=bx(t),wa=wt(u),T=M.t[wa],dx=q.x-b.x,dy=q.y-b.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,c=keep(b);b.hm={t0:now(),T,wa,wd:wt(t),ux,uy,D:Math.max(L*.3,L-reach(u,t)),H:body(u)[0],sk:o.sk?1:0,cx:c[0],cy:c[1]};b.hd=null;return(T[0]+T[1])*1e3};
 // 맞는 순간. us 때린 쪽, ko 쓰러졌나
 const land=(t,u,o={})=>{if(reduce||!B)return;const b=bx(t),a=bx(u),wa=wt(u),wd=wt(t),T=M.t[wa],L=Math.hypot(b.x-a.x,b.y-a.y)||1,p=M.push[wa]*M.pm[wd]*(o.ko?1.25:1),c=keep(b),pet=!man(t)&&!ride(t);b.hd={t0:now(),h:T[2]*(o.ko?1.5:1),k:T[3],r:T[4],x:(b.x-a.x)/L*p,y:(b.y-a.y)/L*p,p,wa,sq:.05+.05*Math.max(0,wa-wd+1),fly:pet&&(wa>wd||!!o.ko),ko:!!o.ko&&pet,cx:c[0],cy:c[1],pet};if(b.hm)b.hm=null;if(wa==3&&jOn())jDust({x:a.x+(a.hx||0),y:a.y+(a.hy||0)},12,1.25)};
 const tail=(u,ko)=>{const w=wt(u),T=M.t[w];return reduce?620:ko?(T[2]*1.5+T[3]*.8)*1e3:!ride(u)&&man(u)?600:M.tail[w]*1e3};
 const sh=(u,foe,a,i)=>{if(man(u)||ride(u))return 0;const s=boss(u)?B.opt&&B.opt.bz||2.6:1.25;return IDL.shiftX(u.id,foe?'se':'nw',a,i,s*SP[u.id].z*1.1)};
 /* ----- 때리는 몸 ----- bk 는 전의 셈(0~820)으로 바꾼 때: 탄 펫(rideBat)과 동작 그림이 없는 펫(petMove)이 그것을 쓴다 */
 const att=(m,tm,u,foe)=>{if(m.g)return gatt(m,tm,u,foe);const[a,b,h,k,r]=m.T,w=m.wa,cb=M.back[w],bo=w<m.wd?.3:.06;let e=(tm-m.t0)/1e3,x=0,z=0,sx=1,sy=1,i=0,A='a',bk;if(e<0)e=0;
  if(e<a){const q=ez(e/a);x=-cb*q;sx=1+.06*q;sy=1-.08*q;bk=240+90*q}
  else if((e-=a)<b){const q0=e/b,q=w>1?ein(q0):q0;x=-cb+(m.D+cb)*q;z=Math.sin(q*Math.PI)*M.jump[w]*Math.min(110,m.H);sx=1.05;sy=.97;i=1;bk=330+45*q0}
  else if((e-=b)<h){x=m.D;sx=1.07;sy=.93;i=2;bk=380+18*e/h}
  else if((e-=h)<k){const q=ez(e/k);x=m.D*(1-bo*q);z=w<m.wd?Math.sin(q*Math.PI)*15:0;i=q<.55?2:3;bk=400+99*e/k}
  else if((e-=k)<r){const q=sm(e/r);x=m.D*(1-bo)*(1-q);z=Math.abs(Math.sin(q*TAU))*4;A='';bk=501+318*q}else return null;
  return{x:x*m.ux+(A?sh(u,foe,A,i):0),y:x*m.uy,z,sx,sy,A,i,sk:m.sk,bk,m:1,r:A?0:1}};
 /* ----- 맞는 몸 ----- */
 const def=(d,tm,u,b,foe)=>{if(d.g)return gdef(d,tm,u,b,foe);let e=(tm-d.t0)/1e3;if(e<0)e=0;const k=Math.abs(b.rx||16)/16;let x=0,y=0,z=0,sx=1,sy=1,A='h',w=0;
  if(e<d.h){const f=1-.4*e/d.h;sx=1+d.sq*f;sy=1-d.sq*1.4*f;x=(Math.floor(performance.now()/34)%2?1:-1)*(1.2+d.wa*.8)*f;w=e<.05?.75:.22}
  else if((e-=d.h)<d.k){const q=e/d.k,z0=ez(q);x=d.x*k*z0;y=d.y*k*z0;z=Math.sin(q*Math.PI)*d.p*k*(d.fly?.45:.12);if(d.fly&&q<.9)A='d'}
  else if(d.ko){x=d.x*k;y=d.y*k;A=b.dt>d.t0?'':'d';if(b.dt>d.t0){const q=tm-b.dt;if(q>260&&q<500)z=Math.sin((q-260)/240*Math.PI)*8}}
  else if((e-=d.k)<d.r){const q=sm(e/d.r);x=d.x*k*(1-q);y=d.y*k*(1-q);if(q>=.35)A=''}else return null;
  return{x:x+(d.pet&&A?sh(u,foe,A,0):0),y,z,sx,sy,A:d.pet?A:'',i:0,bk:-1,w:d.pet?w:0,nf:d.pet}};
 /* ----- 다굴 ----- (0-126. 견본 dev/tools/gang_preview.py) 함께 땅에 붙어 달려 상대 앞에 한 덩어리로 모인 다음, 순발력이 높은 쪽부터 한 명씩 짧게 다가가 치고 바로 제자리로 달려 돌아간다. 마지막 한 방에만 크게 번쩍이고 밀려난다
    숫자는 하나: 칠 때마다 올라가고 커진다. ps 는 저마다의 피해(빗나간 쪽은 없음). wait 마지막 한 방까지의 ms, tail() 그 뒤 다음 차례까지 */
 const gang=(us,t,ps,o={})=>{if(reduce||!B)return null;const G=M.g,q=bx(t),n=us.length,L=us.map((u,i)=>({u,p:ps[i],w:wt(u),b:bx(u),sp:bdS(u),m:!!u.hero||u.id=='h38'})).sort((a,b)=>b.sp-a.sp||b.m-a.m),td=body(t),T0=now();
  // 모이는 자리: 서 있던 모양을 그대로 줄여 상대 바로 앞에
  const mx=L.reduce((s,e)=>s+e.b.x,0)/n,my=L.reduce((s,e)=>s+e.b.y,0)/n,d=mx>q.x?1:-1,hw=L.reduce((s,e)=>s+body(e.u)[1],0)/n,o0=(d>0?td[1]:td[2])+hw*.5+G.near,ox=o0+Math.max(0,Math.min(44,...[Math.max(...L.map(e=>(d>0?td[1]:td[2])*.8+(d>0?body(e.u)[2]:body(e.u)[1])-o0-d*(e.b.x-mx)*G.pack[0]))])),oy=ox*.5*d;// 맨 앞에 선 몸이 상대의 얼굴을 가리지 않을 만큼 물러선다
  const gap=n<4?G.gap[1]:Math.max(G.gap[0],G.gap[1]-(n-3)*.03),h0=G.run+G.rest+G.lunge,hits=L.map((_,i)=>(h0+gap*i+(i==n-1&&n>1?G.pause:0))*1e3),last=hits[n-1],tk=last+G.hold*1e3,sw=L.reduce((s,e)=>s+e.w,0),push=Math.min(G.most,G.push+G.more*sw)*[0,1.15,1,.7][wt(t)]*(boss(t)?.7:1);
  L.forEach((e,i)=>{const X=q.x+d*ox+(e.b.x-mx)*G.pack[0],Y=q.y+oy+(e.b.y-my)*G.pack[1]+(e.m?4:-3),dx=q.x-X,dy=q.y-Y,D=Math.hypot(dx,dy)||1,a=body(e.u),f=Math.min(.5,Math.max(0,(D-((d>0?td[1]:td[2])*.5+a[1]*.55))/D)),c=keep(e.b);e.b.hm={g:1,t0:T0,hit:hits[i],wa:e.w,X:X-e.b.x,Y:Y-e.b.y,cX:X+dx*f-e.b.x,cY:Y+dy*f-e.b.y,cx:c[0],cy:c[1],man:man(e.u)&&!ride(e.u),rd:!!ride(e.u),me:e.u==S.hero,dir:d,sh:Math.hypot(X-e.b.x,Y-e.b.y)};e.b.hd=null;e.b.at=e.u.id=='h38'?T0+hits[i]-250:T0;e.b.sk=0;e.b.big=0});
  const c=keep(q),L0=Math.hypot(mx-q.x,my-q.y)||1,ux=(q.x-mx)/L0,uy=(q.y-my)/L0,pet=!man(t)&&!ride(t);q.hm=null;q.hd={g:1,t0:T0,hits,tk,x:ux*push,y:uy*push*.7,p:push,cx:c[0],cy:c[1],pet,ux,uy,ok:L.map(e=>!!e.p)};
  const F={u:t,t:'',t0:-1e9,c:'#ffe04a',cr:0,sz:30,life:1e5,jx:0,dy:-14,lb:'',fq:1};q.hd.F=F;let acc=0,k=0;
  L.forEach((e,i)=>HTW(()=>{if(!B||q.hd==null)return;const z=i==n-1;if(!e.p){snd('miss');dgGo(e.u,t);return}acc+=e.p.dm;k++;if(!F.fin)F.t='-'+acc,F.t0=now(),F.sz=Math.round(Math.min(50,27+(n>5?2:3.4)*k)),F.lb=k>1?`다굴 ${k}명!`:'',F.c=o.c||F.c,F.lc=o.lc;if(!B.ft.includes(F))B.ft.push(F);if(!z){B.fx.push({u:t,t0:now(),el:0,e:1,by:e.u,cr:0,ko:false,sm:1});snd(o.gd?'guard':'hit',e.w)}else snd(o.gd?'guard':'hit',3);if(e.w==3&&jOn())jDust({x:e.b.x+(e.b.hx||0),y:e.b.y+(e.b.hy||0)},6,1)},hits[i]));
  return{wait:last,F,tail:()=>{if(t.hp<=0&&q.hd)q.hd.ko=pet;return(G.hold+(t.hp<=0?G.fly*.75:G.tail))*1e3}}};
 const gatt=(m,tm,u,foe)=>{const G=M.g,e=(tm-m.t0)/1e3,h=m.hit/1e3,R=G.run,lg=G.lunge,w=m.wa,inn=m.dir>0?2:1,out=3-inn;let x=m.X,y=m.Y,z=0,sx=1,sy=1,i=0,A='',bk=-1,ak=null,jo=null,r=0;const walk=(q,dir)=>{z=Math.abs(Math.sin(q*Math.PI*3))*2.6;r=1;jo=[0,0,1,m.man||m.rd?dir:0,q*Math.max(1.4,Math.min(3.2,m.sh/90)),1];bk=m.man?-1:600};
  if(e<R){const q=sm(Math.max(0,e)/R);x=m.X*q;y=m.Y*q;walk(q,inn)}
  else if(e<h-lg){if(e>h-lg-.2){A='a';bk=250;ak=m.rd?-1:0}}
  else if(e<h){const q=(e-h+lg)/lg;x=m.X+(m.cX-m.X)*q;y=m.Y+(m.cY-m.Y)*q;A='a';i=1;bk=330+45*q;ak=m.rd?190+120*q:160+170*q;sx=1.04;sy=.97}
  else if(e<h+G.touch){const f=1-(e-h)/G.touch;x=m.cX;y=m.cY;A='a';i=2;sx=1+.06*f;sy=1-.06*f;bk=380+20*(1-f);ak=m.rd?330+90*(1-f):400}
  else if(e<h+G.touch+G.back){const q0=(e-h-G.touch)/G.back,q=sm(q0);x=m.cX*(1-q);y=m.cY*(1-q);if(q0<.2){A='a';i=3;bk=450;ak=m.rd?460:505}else walk(q,out)}else return null;
  return{x:x+(A?sh(u,foe,A,i):0),y,z,sx,sy,A:m.man?'':A,i,bk:m.man?-1:bk,ak:ak??-1,jo,r,m:1,wk:jo&&m.man?jo[4]:null,wb:jo&&jo[3]==2}};
 const gdef=(d,tm,u,b,foe)=>{const G=M.g,e=tm-d.t0;let x=0,y=0,z=0,sx=1,sy=1,A='',w=0,n=0,l=-1,nf=false;d.hits.forEach((h,i)=>{if(e>=h&&d.ok[i]){n++;l=i}});if(l<0)return{x,y,z,sx,sy,A,i:0,bk:-1};const S=Math.min(14,1.4*n),big=l==d.hits.length-1;
  if(e<d.tk){const t1=e-d.hits[l],q=Math.max(0,1-t1/130),a=big?.15:.06;if(t1<190||big){A='h';nf=true}sx=1+a*q;sy=1-a*1.3*q;const j=q*(big?3:2)*(Math.floor(performance.now()/34)%2?1:-1);x=d.ux*S+j;y=d.uy*S;w=t1<45?big?.75:.42:0}
  else{const t1=e-d.tk,F=G.fly*1e3,k=c1(t1/F),X=d.ux*S+d.x,Y=d.uy*S+d.y;if(k<1){const q=ez(k);x=d.ux*S+d.x*q;y=d.uy*S+d.y*q;z=Math.sin(k*Math.PI)*d.p*.4;A=k<.92?'d':'h';nf=true}else if(d.ko){x=X;y=Y;A=b.dt>d.t0?'':'d';if(b.dt>d.t0){const q=tm-b.dt;if(q>260&&q<500)z=Math.sin((q-260)/240*Math.PI)*8}}else{const q0=(t1-F)/(G.ret*1e3);if(q0>=1)return null;const q=sm(q0);x=X*(1-q);y=Y*(1-q);A=q<.4?'h':'';nf=true}}
  return{x:x+(d.pet&&A?sh(u,foe,A,0):0),y,z,sx,sy,A:d.pet?A:'',i:0,bk:-1,w:d.pet?w:0,nf:d.pet&&nf}};
 // drawBattle 이 하나를 그리기 앞에 부른다
 const at=(u,b,tm,foe)=>{P=null;if(reduce||!b.hm&&!b.hd){b.hx=b.hy=0;return null}let r=null;if(b.hm){r=att(b.hm,tm,u,foe);if(!r)b.hm=null}if(b.hd){const q=def(b.hd,tm,u,b,foe);if(!q)b.hd=null;else r=r?{...q,x:q.x+r.x,y:q.y+r.y,z:q.z+r.z,bk:r.bk,ak:r.ak,jo:r.jo,r:r.r,m:1}:q}if(!r){b.hx=b.hy=0;return null}
  const s=b.hd&&(!b.hm||b.hd.t0>b.hm.t0)?b.hd:b.hm,c=Math.max(0,1-(tm-s.t0)/150);if(c>0&&(s.cx||s.cy)){r.x+=s.cx*c*c;r.y+=s.cy*c*c}b.hx=r.x;b.hy=r.y;b.ht=now();r.id=u.id;r.hero=!!u.hero;return P=r};
 const AC={a:'attack',h:'hit',d:'death'},ca=p=>{if(!p.A){if(p.r){CA='run';CAT=0}else CA=null;return}const a=p.A=='a'&&p.sk?'skill':AC[p.A],q=CUST[p.id];if(!q||!q.act)return;if(p.A!='a'&&!q.act.includes(a)){return}if(p.A=='a'&&!q.act.includes('attack'))return;CA=a;CAT=p.A=='a'?[32,97,162,227][p.i]:0};
 // 발을 축으로 눌리고 늘어난다. 하얗게 번쩍이는 것은 같은 그림을 한 번 더 더해 밝힌다
 const wrap=(c,x,y,f,T,A,white)=>{const p=P;N++;c.save();try{if(p.sx!=1||p.sy!=1){c.translate(x,y);c.scale(p.sx,p.sy);c.translate(-x,-y)}const r=f.apply(T,A);if(white&&p.w){const o=c.globalCompositeOperation;c.globalCompositeOperation='lighter';c.globalAlpha=p.w;const a=CA,t=CAT;f.apply(T,A);CA=a;CAT=t;c.globalCompositeOperation=o;c.globalAlpha=1}return r}finally{c.restore();N--}};
 {const m0=mon;mon=function(c,id,x,y){return P&&B&&c===g&&!N&&!P.hero&&id===P.id?wrap(c,x,y,m0,this,arguments,1):m0.apply(this,arguments)}}
 for(const k of[0]){const p0=person;person=function(c,x,y){return P&&B&&c===g&&!N&&P.hero?wrap(c,x,y,p0,this,arguments):p0.apply(this,arguments)};const r0=rider;rider=function(c,m,x,y){return P&&B&&c===g&&!N&&P.hero?wrap(c,x,y,r0,this,arguments):r0.apply(this,arguments)};const b0=rideBat;rideBat=function(c,m,x,y){return P&&B&&c===g&&!N&&P.hero?wrap(c,x,y,b0,this,arguments):b0.apply(this,arguments)}}
 {const d0=drawBattle;drawBattle=function(){P=null;try{return d0.apply(this,arguments)}finally{P=null}}}
 // 흔들림: 무거운 쪽은 더 크게. 다굴의 작은 것은 작게
 {const j0=jHit;jHit=function(f,tm){const s=JU.sh;if(f.sm){j0(f,tm);if(JU.sh)JU.sh={...JU.sh,a:2.4,d:90};JU.stop=Math.min(JU.stop,tm+18);return}j0(f,tm);if(!jOn())return;const w=f.by&&!f.gang?wt(f.by):0;if(w==3&&JU.sh)JU.sh={...JU.sh,a:Math.max(JU.sh.a,9.5),d:Math.max(JU.sh.d,290)};else if(w==1&&JU.sh&&!f.cr&&!f.ko)JU.sh={...JU.sh,a:JU.sh.a*.6};if(f.gang&&JU.sh)JU.sh={...JU.sh,a:13,d:300}}}
 // 소리: 있는 「툭」을 무게에 따라 낮고 크게, 높고 작게
 if(FX.hit){FX.hit=(o,t,w=2)=>{const k=[1,1.5,1,.66][w]||1,v=[1,.72,1,1.3][w]||1;tone(o,t,190*k,w==3?.2:.14,.55*v,{to:62*k});nz(o,t,w==3?.13:.09,.4*v,900*k,{q:.7})}}
 // 마지막 한 방의 숫자: 올라가던 그 숫자가 진짜 피해에서 멈춘다
 const sum=(t,v,n,e,o={})=>{const d=bx(t).hd,F=d&&d.F||{u:t,cr:0,jx:0,dy:-14,fq:1};F.fin=1;F.t='-'+v;F.t0=now();F.c=o.c||(e<=EBAD?'#a9c8ea':'#ffe04a');F.sz=e>=EGOOD?58:e<=EBAD?40:o.sz||52;F.lb=`다굴 ${n}명!`;F.lc=o.lc;F.life=1250;if(!B.ft.includes(F))B.ft.push(F)};
 return{go,land,tail,gang,sum,at,ca,wt,cls,wk:u=>M.size[!ride(u)&&man(u)?2:wt(u)],get p(){return P},M}})();
// 전투의 때에 맞춘 기다림(배속을 따른다, 0-123)
function HTW(f,ms){setTimeout(f,ms)}
// 탄 펫의 그림 칸(v35_rideb.js 의 rideBat)이 물어 본다
window.HT15P=()=>HT15&&HT15.p;
function HY15(u){const b=bx(u);return b.y+(b.hy||0)}
