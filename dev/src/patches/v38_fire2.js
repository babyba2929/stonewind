/* ---------- 부족의 큰 이야기 (12-31) ----------
   부족 마을의 첫 이야기(S.fl.f0 이 9)를 마친 뒤 그 부족의 땅에서 이어지는 긴 이야기. 불의 부족 8~30레벨이 처음이다. 글과 상은 data/v38_fire2.js, 설명은 dev/docs/기획_불부족.md
   엔진은 부족을 가리지 않는다: ST40.mk({k 부족 글자, D 자료, p 저장 이름의 앞 글자}). 짜임은 돌바람 1장의 이야기(v38_story.js)와 같고, 그쪽은 돌바람 대륙에서만, 이쪽은 부족의 땅에서만 돈다
   - 자기 부족의 땅에 있을 때만 할 일, 화살표, 느낌표, 자동 진행을 맡는다(FR39.plan 을 바꿔 끼운다). 배를 타고 나가면 전처럼 돌바람의 이야기다
   - 자료의 made 까지만 나온다. 거기까지 끝나면 「다음 이야기는 곧 이어진다.」
   - 저장(p 가 f2 일 때): S.fl.f2 몇째 이야기인지, f2s 0 맡으러 가기 · 1 하는 중 · 2 돌아가기, f2p 한 일(자리마다 한 비트, 또는 센 수), f2x 작은 퀘스트 {번호: 0~3, 번호_: 한 일}, f2g·f2gn 오늘의 손님을 만난 날과 수, f2o 강화해 볼 재료를 받음
   - 자료의 cast: 그 이야기를 하는 동안 자리에 나와 있는 사람 {번호:[[사람, 옆 칸, 아래 칸], …]}. 첫째가 상대(hunter)이고 나머지는 곁에 선다. scene: 끝나는 글의 몇째 줄 앞에서 [줄, 'gone' 사람이 떠난다] [줄, 'prop', 물건, 너비, 옆 칸, 아래 칸(, [땅, x, y] 를 더하면 거기서부터)], [줄, 'swap', 사람, 다른 사람] 가면을 벗는다, [줄, 'flag', 이름] 땅의 모습이 바뀐다(E.fx, v38_fland.js 가 본다), [줄, 'man', 사람, 옆 칸, 아래 칸] 나타난다, [줄, 'mon', 짐승, 크기, 옆 칸, 아래 칸] 짐승이 나타난다, [줄, 'off', 사람] 물러난다, [줄, 'at', x, y] 주인공이 설 자리, [줄, 'mv', 사람·짐승, x, y] 거기 있던 이가 자리를 옮긴다, [줄, 'go', 땅, x, y, 1] 화면이 어두워졌다가 그곳이 보인다(1이면 주인공 없이)
   - 상대 사냥꾼은 여덟 칸 그림 ext/npcs/<앞 글자>_<이름>/fight.webp 로 싸운다(윗줄 정면·서기·들기·내리치기, 아랫줄 무릎·뒷모습 셋). 전투원 h38 에 hk 가 있으면 여기서 그린다. 지면 무릎을 꿇는다
   ST40.at() 자기 땅에 있나 (그동안 돌바람 마을에서 배울 것은 미룬다. v38_learn.js), ST40.here() 거기서 이야기를 하는 중인가, ST40.f 불의 이야기 */
const ST40=window.ST40={A:[]};
ST40.at=()=>{if(!S||!S.fl||typeof frAt!='function')return null;const M=MAPS[S.map],b=M&&M.hg&&S.fl.hgb,T=frAt()||b&&frAt(b.m);return T&&ST40.A.find(E=>E.T===T&&E.may())||null}; // 자기 땅에서 사냥터로 들어간 동안도 자기 땅으로 친다
ST40.guest=()=>{const E=ST40.at();return!!E&&E.T.k!=S.fl.tr}; // 다른 부족의 땅에 손님으로 와서 이야기를 하고 있나
// 태어난 부족의 이야기(없으면 undefined)와 그 이야기에서 새것이 열리는 때. 부족마다 번호만 다르다
ST40.home=k=>({f:ST40.f,a:ST40.ah,e:ST40.eh,w:ST40.wh})[k];
const MILE40={evt:{f:'f15',a:'h15',e:'d15',w:'m15'},enh:{f:'f24',a:'h24',e:'d24',w:'m24'},duel:{f:'f2b',a:'h2b',e:'d2b',w:'m2b'}};
ST40.mile=k=>{const t=S.fl.tr,E=ST40.home(t),id=MILE40[k][t];return!!E&&!!id&&ST40.did(E.id,id)};
ST40.here=()=>{const E=ST40.at();return!!(E&&E.Q())};
// 그 이야기까지 마쳤나
ST40.did=(k,id)=>{const E=ST40[k];return!!E&&E.may()&&E.i()>E.D.list.findIndex(q=>q.id==id)};
/* ----- 네 부족을 도는 차례 ----- 태어난 부족에서 시작해 불 → 바람 → 땅 → 물 → 불 … 로 돈다(할 일 48). 손님의 이야기는 바로 앞 부족의 이야기를 모두 마쳐야 시작한다
   ST40.gid(글자) 손님 이야기의 이름(불은 fg. f 는 불에서 태어난 사람의 것), near(글자, 몇) 차례에서 몇 칸 뒤, fin(글자) 그 부족에서 할 이야기를 다 했나, came(글자) 그 부족에 손님으로 갈 수 있나 */
const RND40='faew';
ST40.gid=k=>k=='f'?'fg':k;ST40.near=(k,d)=>RND40[(RND40.indexOf(k)+d+4)%4];
ST40.fin=k=>{const t=S&&S.fl&&S.fl.tr;if(!t)return false;const E=k==t?ST40.home(t):ST40[ST40.gid(k)];return!!E&&E.may()&&E.i()>=E.L.length};
ST40.came=k=>{const t=S&&S.fl&&S.fl.tr;return!!t&&t!=k&&ST40.fin(ST40.near(k,-1))};
// 손님의 이야기를 올린다. base 는 자료(o.D)를 쓴 본래의 시작 원소. 다른 원소로 시작한 저장의 것은 그 사람이 거기 갈 수 있게 되었을 때 만든다(v38_guest.js 의 ST40.vary 가 레벨과 글을 바꾼다). setup(E, 자료) 은 하루 한 번 하는 일처럼 이야기마다 붙이는 것
ST40.mkGuest=(o,base,setup)=>{const id=ST40.gid(o.k),V={},make=t=>{const D=t==base?o.D:ST40.vary(o.k,t,o.D),E=V[t]=ST40.mk({...o,D,id:id+'_'+t,may:()=>!!S&&!!S.fl&&S.fl.tr==t&&ST40.came(o.k)});if(setup)setup(E,D);if(D.last&&!E.tip&&ST40.weak)E.tip=ST40.weak(o.k);return E};make(base);
 Object.defineProperty(ST40,id,{configurable:true,enumerable:true,get:()=>V[S&&S.fl&&S.fl.tr]||V[base]});
 const need=ST40.need[id]=()=>{const t=S&&S.fl&&S.fl.tr;if(t&&t!=o.k&&!V[t]&&ST40.vary&&ST40.came(o.k)){make(t);return true}return false};setInterval(()=>{try{if(mode=='map'&&!B)need()}catch(e){console.warn(e)}},600)};
ST40.need={};{const b0=boot;boot=function(){const r=b0.apply(this,arguments);try{for(const k of'aewf'){const n=ST40.need[ST40.gid(k)];n&&n()}for(const k of'aewf'){const n=ST40.need[ST40.gid(k)];n&&n()}}catch(e){console.warn(e)}return r}}
// 배: 지금 갈 수 있는 다른 부족. 없으면 false(전처럼 돌바람으로). back 은 그만둘 때 한 걸음 물러나기
ST40.sail=async(T,auto,back)=>{const L=[1,2,3].map(d=>ST40.near(T.k,d)).filter(k=>TR39[k]&&(k==S.fl.tr||ST40.came(k))),to={f:'불씨골로 간다',a:'바람재로 간다',e:'뿌리터로 간다',w:'물너울로 간다'};if(!L.length)return false;if(auto)return FR39.auto();const E=ST40.at(),g=E&&!E.Q()&&ST40.last(E)&&FAR40.shut()&&E.L[E.L.length-1].g80;if(g)await talk(g);const q=await FR39.boat(L.map(k=>[TR39[k].id,to[k]]));if(q=='start')return false;if(q)await flyTo(q,'');else if(back)back();return true};
// 네 부족 가운데 마지막인가
ST40.last=E=>!!S.fl.tr&&E.T.k!=S.fl.tr&&ST40.near(E.T.k,1)==S.fl.tr;
// 그 부족의 이야기를 모두 마친 뒤의 할 일: 다음 부족으로 가는 배. 마지막 부족이면 레벨 80까지 올리기
ST40.leave=E=>{if(ST40.last(E)){if(!FAR40.shut())return null;const M=E.D.maps,z=Object.keys(M).sort((a,b)=>M[b].lv[1]-M[a].lv[1]||M[b].lv[0]-M[a].lv[0])[0],txt=`레벨 80까지 올리기 (지금 ${S.hero.lv})`;return{hunt:z,mk:[],txt,gt:txt}}
 const k=ST40.near(E.T.k,1),X=k!=S.fl.tr&&ST40.came(k)&&ST40[ST40.gid(k)];if(!X||!X.Q())return null;const txt=`배를 타고 ${X.T.vil}로 가기`;return{to:X.T.N[X.T.chief],txt,gt:txt,sail:X.T.id,mk:[]}};
if(typeof trMk=='function'&&LAND&&W34.ok){
// 레벨을 올릴 땅: 지금 걸어서 갈 수 있는 자기 땅 가운데 내 레벨을 넘지 않는 가장 높은 곳 (easy 면 한 단계 낮은 곳). 전에는 진 자리의 낮은 땅에서 백 번씩 싸웠다
ST40.train=easy=>{const T=ST40.at().T,m0=T.maps.includes(S.map)?S.map:T.vm,Q=[m0],lv=S.hero.lv,E=k=>MAPS[k].enc,L=[];for(const k of Q){if(E(k)&&E(k).lv[0]<=lv+(easy?-2:1)&&E(k).lv[1]<=lv+(easy?0:3))L.push(k);for(const e of MAPS[k].exits)if(T.maps.includes(e.to)&&!Q.includes(e.to)&&!(e.lk&&!e.lk()))Q.push(e.to)}return L.sort((a,b)=>E(b).lv[1]-E(a).lv[1])[0]||null};
// 자리: 들어가는 문에서 걸어간 거리로 0~1. 길을 따라 재고 길 바로 옆의 빈 칸을 고른다
ST40.spot=(z,fr)=>{const M=MAPS[z],w=M.m[0].length,h=M.m.length,ok=(a,b)=>{const t=M.m[b]?.[a];return t===0||t===2||t===4},D=new Map,q=[[M.exits[0].x,M.exits[0].y]];D.set(q[0][1]*w+q[0][0],0);let mx=0,best=null,bd=1e9;const P=[];
 for(let i=0;i<q.length;i++){const[x,y]=q[i],d=D.get(y*w+x);if(M.m[y][x]==4){P.push([x,y,d]);mx=Math.max(mx,d)}for(const[dx,dy]of D8){const a=x+dx,b=y+dy;if(a<0||b<0||a>=w||b>=h||!ok(a,b)||D.has(b*w+a)||dx&&dy&&(!ok(a,y)||!ok(x,b)))continue;D.set(b*w+a,d+1);q.push([a,b])}}
 for(const[x,y,d]of P){const e=Math.abs(d-mx*fr);if(e<bd){bd=e;best=[x,y]}}return best&&cvSpot(M,best[0],best[1],{path:1})};
// 있는 사냥꾼 모습으로 나오는 사람(k:'crowd', ci 몇째). 우리 파티에 있는 사람은 뺀다
ST40.crowd=n=>{if(!S||!S.fl)return n;const L=[...CRD.list.keys()].filter(i=>!CRW.inP(i));return L[(n*6+3)%L.length]};
// 졌을 때 덧붙이는 한 줄(그 부족의 이야기가 E.tip 에 적는다)
ST40.tip=()=>{const E=ST40.at();return E&&E.tip&&E.tip()||''};
/* ----- 여덟 칸 사람 ----- 싸울 때만 받고 끝나면 비운다 */
const ST8={};ST40.sheet=(T,k)=>ST8[k]?Promise.resolve(1):uiImg(`${EXTD}npcs/${T.fig&&T.fig[k]||T.p+'_'+k}/fight.webp`).then(im=>{if(im)ST8[k]=im;return!!im});ST40.has=k=>!!ST8[k];
ST40.man8=(c,k,x,y,row,col,sc=1,fl)=>{const im=ST8[k];if(!im)return;const z=refH('h_elder')*1.03*sc/268*384;c.save();c.translate(x,y);if(fl)c.scale(-1,1);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,col*384,row*384,384,384,-z/2,-z*.85,z,z);c.restore()};
{const m0=mon;mon=function(c,id,x,y,s,dir,t,white,...r){const u=id=='h38'&&HU38&&HU38.hk?HU38:null;if(!u){if(B&&c===g&&HU38&&HU38.pz&&HU38.id==id)s*=HU38.pz;return m0(c,id,x,y,s,dir,t,white,...r)}if(white)return;const b=bx(u),k=b&&b.at?t-b.at:-1;el2(c,x,y);ST40.man8(c,u.hk,x,y,u.hp<=0?1:0,u.hp<=0?0:k>=130&&k<330?2:k>=330&&k<560?3:1,s/1.25)};
 {const p0=person;person=function(c,x,y,dir,t,p,walk,s=1,sit,hd,ps,d8){if(!p||!p.hk)return p0.apply(this,arguments);el2(c,x,y);const dn=p.u&&p.u.hp<=0,bk=dir==3;ST40.man8(c,p.hk,x,y,dn||bk?1:0,dn?0:ps=='atk1'?2:ps=='atk2'?3:1,s/1.25)}} // 우리 편으로 나온 이야기의 사람(pal.hk)
 const el2=(c,x,y)=>{c.fillStyle='rgba(0,0,0,.24)';el(c,x,y,17,7)};const p0=petMove;petMove=function(c,u,b,bk,tm,face,sc,dd,win){if(u.hk&&dd)return;return p0(c,u,b,bk,tm,face,sc,dd,win)}}
ST40.mk=o=>{const T=TR39[o.k],D=o.D,K=o.p,Ks=K+'s',Kp=K+'p',Kx=K+'x',Kg=K+'g',L=D.list.slice(0,D.list.findIndex(q=>q.id==D.made)+1),SD=D.side||[],OB=[],E={T,D,L,SD,OB,K,op:{},days:[],leave:()=>ST40.leave(E),fin:()=>ST40.last(E)&&S.fl.n80?'이제 돌바람 마을로 가는 배를 탈 수 있다.':'',may:o.may||(()=>!!S&&!!S.fl&&S.fl.tr==T.k)},HS=Q=>Q.h?[].concat(Q.h):[],H1=Q=>(HS(Q)[0]||{}).n,SV=o.svc||/온이|모루|보따리/;ST40.A.push(E);ST40[E.id=o.id||o.k]=E;for(const q of SD)q.sd=1;
 /* ----- 어디까지 했나 ----- 큰 이야기와 작은 퀘스트가 같은 함수를 쓴다. st0 0 맡기 전 · 1 하는 중 · 2 돌아가기 · 3 끝(작은 퀘스트만) */
 const i=E.i=()=>{const F=S.fl;if(!E.may()||F.tr==T.k&&(F.f0|0)<9)return-1;if(F[K]==null){F[K]=0;F[Ks]=0;F[Kp]=0}return F[K]},Q0=E.Q=()=>{const n=i();return n>=0&&n<L.length?L[n]:null},
 X=()=>S.fl[Kx]||(S.fl[Kx]={}),X0=E.X=()=>{if(i()<0)return null;const off=n=>{if(E.posted(n))return false;const p=npc(n);return!!(p&&p.hide&&p.hide())},q=SD.find(q=>{const z=X()[q.id]|0;return z!=3&&!off(q.who)&&!(q.to||[]).some((t,k)=>off(t[0])&&!(z&&(X()[q.id+'_']|0)>>k&1))});return q&&S.hero.lv>=q.lv?q:null}, // 작은 퀘스트는 레벨이 되면 하나씩
 raw=Q=>Q.sd?X()[Q.id]|0:S.fl[Ks]|0,setS=(Q,v)=>{if(Q.sd)X()[Q.id]=v;else S.fl[Ks]=v},prg=Q=>Q.sd?X()[Q.id+'_']|0:S.fl[Kp]|0,setP=(Q,v)=>{if(Q.sd)X()[Q.id+'_']=v;else S.fl[Kp]=v},live=Q=>(Q.sd?X0():Q0())===Q,
 bit=(Q,k)=>prg(Q)>>k&1,num=Q=>Q.ty=='catch'||Q.ty=='open'?Q.n:(Q.at||Q.to||[]).length,cnt=Q=>{if(Q.ty=='catch'||Q.ty=='open')return Math.min(Q.n,prg(Q));let n=0;for(let k=0;k<num(Q);k++)n+=bit(Q,k);return n},
 mats=Q=>Object.keys(Q.need).map(m=>[m,Math.min(Q.need[m],matN(m)),Q.need[m]]),st0=E.st=Q=>{const s=raw(Q);return s==1&&Q.ty=='mat'&&mats(Q).every(q=>q[1]>=q[2])?2:s},
 lvOf=Q=>Math.max(Q.lv-1,Math.min(Q.lv+1,S.hero.lv)),upd=()=>{save();hud();try{aqUI()}catch(e){}},short=n=>/^재 가면/.test(n)?n:n.split(' ').pop(),
 // 이야기를 맡기는 사람. 땅에 나와 있을 때(D.posts)는 거기 있는 사람이다
 PO=[],npc=n=>Object.values(T.N).find(p=>p.n==n),posted=E.posted=n=>{const Q=Q0(),q=Q&&PO.find(q=>q.ids.includes(Q.id)&&q.n.n==n);return q?q.n:null},giver=Q=>posted(Q.who)||npc(Q.who);
 const prog=Q=>Q.ty=='mat'?` (${mats(Q).map(([m,a,b])=>`${MAT[m].n} ${a}/${b}`).join(', ')})`:num(Q)?` (${cnt(Q)}/${num(Q)})`:'',goal=E.goal=Q=>{const s=st0(Q);return s==1?Q.g+prog(Q):s==2?Q.ty=='catch'&&Q.on?`${Q.on} 살펴보기`:`${short(Q.who)}에게 돌아가기`:`${short(Q.who)}에게 가기`};
 E.rw=Q=>({...Q.rw,xp:Math.round(need(Math.min(S.hero.lv,Q.lv+2))*(Q.sd?D.xs||.25:D.xpc&&D.xpc[Q.c]||D.xp))}); // 경험치는 그 이야기의 레벨까지만 센다(레벨이 높은 하던 저장이 거저 오르지 않게)
 E.hint=(ms=4600)=>{const Q=Q0();if(Q&&!AQ.on)setTimeout(()=>{if(mode=='map'&&!pending&&!B)toast(`다음 이야기 「${Q.t}」`,2600)},ms)};
 /* ----- 장면 ----- 끝나는 글을 읽으며 사람이 떠나고 물건이 놓인다 */
 let gone=0,PR=[],SW=[],MV=[];const fx=E.fx={},at0=E.pos={},clear=()=>{gone=0;ST40.off=ST40.hush=0;for(const[n,x,y]of MV){n.x=x;n.y=y}MV=[];for(const k in fx)delete fx[k];for(const[n,k,t]of SW){n.p.k=k;n.n=t}SW=[];for(const[M,n]of PR){const i=M.npcs.indexOf(n);if(i>=0)M.npcs.splice(i,1)}PR=[]};
 const at40=(m,x,y)=>{x=Math.round(x);y=Math.round(y);/* 칸의 한가운데에만 선다. 소수 자리에 서면 걷지도 못하고 길 찾기가 끝나지 않는다 */ST40.hush=1;S.map=m;S.x=S.fx=x;S.y=S.fy=y;path=[];dest=null;held=null;mv=null;fol=null;cam.m=null;miniKey='';S.safe=8;hud()/* 땅 이름 */},act=async(Q,q)=>{if(q[1]=='go'){FR39.veil(1,T);await sleep(reduce?40:420);{const T2=TR39[MAPS[q[2]].fr39];if(T2)await FR39.load(5000,T2,q[2])}at40(q[2],q[3],q[4]);ST40.off=q[5]|0;await sleep(reduce?40:160);FR39.veil(0);await sleep(reduce?40:320)}else if(q[1]=='at')at40(S.map,q[2],q[3]);else if(q[1]=='mv'){const n=MAPS[S.map].npcs.find(n=>(n.p&&n.p.k||n.mon)==q[2]&&!(n.hide&&n.hide()));if(n){MV.push([n,n.x,n.y]);n.x=q[3];n.y=q[4]}}else if(q[1]=='gone'){gone=1;snd('warp')}else if(q[1]=='flag'){fx[q[2]]=1;if(q[2]=='sleep')snd('heal')}else if(q[1]=='man'){const[z,x,y]=q[5]||at0[Q.id]||[S.map,S.x,S.y],M=MAPS[z],n={x:x+q[3],y:y+q[4],n:q[6]||T.P[q[2]][0],p:{k:q[2],...T.doll},hide:()=>false,f(){}};extNeed('h_'+q[2]);M.npcs.push(n);PR.push([M,n])}else if(q[1]=='mon'){const[z,x,y]=q[6]||at0[Q.id]||[S.map,S.x,S.y],M=MAPS[z],n={x:x+q[4],y:y+q[5],n:'',mon:q[2],ms:q[3],lh:56,hide:()=>false,f(){}};extNeed(q[2]);M.npcs.push(n);PR.push([M,n])}else if(q[1]=='off'){for(const[M,n]of PR)if(n.p&&n.p.k==q[2]||n.mon==q[2])n.hide=()=>true}else if(q[1]=='swap'){const n=MAPS[S.map].npcs.find(n=>n.p&&n.p.k==q[2]&&!(n.hide&&n.hide()));if(n){SW.push([n,n.p.k,n.n]);n.p.k=q[3];n.n=T.P[q[3]][0];extNeed('h_'+q[3])}}else{const[z,x,y]=q[6]||at0[Q.id]||[S.map,S.x,S.y],M=MAPS[z],n={x:x+q[4],y:y+q[5],n:'',ob:'st_img',k:`o_${T.p}_${q[2]}`,w:q[3]/T.Z[q[2]][0],f(){},hide:()=>false};M.npcs.push(n);PR.push([M,n])}},
 play=async(Q,L)=>{const C=D.scene&&D.scene[Q.id]||[];let a=0;for(let n=0;n<=L.length;n++){const F=C.filter(q=>q[0]==n);if((n==L.length||F.length)&&n>a){await talk(L.slice(a,n));a=n}for(const q of F)await act(Q,q)}};
 T.ob=T.ob||{};T.ob.st_img=(c,n,x,y)=>{if(CUST[n.k])A(c,n.k,x,y+6,n.w);if(n.n)label(c,n.n,x,y-(n.hy||56))};
 // 그 이야기에 쓰는 그림. 앞 이야기를 할 때 미리 받아 둔다
 const pics=Q=>[...(D.cast&&D.cast[Q.id]||[]).map(q=>'h_'+q[0]),...(D.scene&&D.scene[Q.id]||[]).filter(q=>/prop|swap|man/.test(q[1])).map(q=>q[1]=='swap'?'h_'+q[3]:q[1]=='man'?'h_'+q[2]:`o_${T.p}_${q[2]}`),...HS(Q).map(h=>h.pet),...PO.filter(q=>q.ids.includes(Q.id)).map(q=>'h_'+q.k),...(Q.im?[`o_${T.p}_${Q.im[0]}`]:[])];
 setInterval(()=>{try{if(!S||!S.map||B||LZ===null||ST40.at()!==E)return;const n=i();for(const Q of[L[n],L[n+1]])if(Q)for(const k of[...pics(Q),...(o.keep?o.keep():[])])if(!CUST0[k])extNeed(k)}catch(e){}},1500);
 /* ----- 하는 일 ----- */
 const rest=k=>{for(const u of[S.hero,...S.pets])if(u.hp>0){const m=st(u).mhp;u.hp=Math.min(m,Math.round(u.hp+m*k))}hud()},fight=async(f,o)=>{const m=S.map,r=await syFight(f,o);if(!SV40.now())S.map=m;return r}; // 이어 싸울 때 무리 사이에 조금 쉰다
 const mark=(k,Q)=>{setP(Q,prg(Q)|1<<k);if(cnt(Q)>=num(Q))setS(Q,2);upd()},back=async Q=>{if(raw(Q)!=2)return;if(Q.back===0)return end(Q);await talk([`${short(Q.who)}에게 돌아가자.`])};
 async function spot(Q,k){if(!live(Q)||bit(Q,k))return;const a=Q.at[k],e=a[3];if(a[2])await talk(a[2]);if(e&&!await fight(e.f,{lv:lvOf(Q),hp:e.hp||D.tf&&D.tf[0],atk:e.atk||D.tf&&D.tf[1],z:a[0],name:e.n,it:`${e.n}${j(e.n,'이','가')} 덤벼든다!`})){await talk(['숨을 고르고 다시 오자.',...tip()]);return}snd('level');mark(k,Q);await back(Q)}
 // 겁먹은 짐승 달래기: 셋 가운데 하나를 고른다. 틀리면 다시. 자동 진행이면 맞는 것
 async function soothe([id,see,opt,ok,yes],nm){const n=nm||SP[id].n;log(`${n}: ${see}\n어떻게 할까?`);const c=AQ.on?ok:await choose(Object.assign([...opt],{x:-1}));if(!(c>=0))return false;/* 창의 ✕ 가 물러나기다. 단추 넷은 좁은 화면에서 넷째가 잘렸다 */if(c!=ok){fx.ok=0;snd('miss');await talk([`${n}${j(n,'이','가')} 더 겁을 먹었다. 다시 살펴보자.`]);return false}snd('heal');fx.ok=1;await talk([yes]);return true}
 E.soothe=soothe;async function calm(Q,k){if(!live(Q)||bit(Q,k))return;if(await soothe(Q.at[k].slice(2),Q.nm)){mark(k,Q);await back(Q)}}
 // bout: 싸움만 한다. 이기면 참. 검사(story_lib.js 의 rate)가 이것만 여러 번 돌려 이기는 비율을 잰다
 const tip=()=>{const t=ST40.tip();return t?[t]:[]};
 const bout=E.bout={waves:async Q=>{for(let n=0;n<Q.wv.length;n++){if(!await fight(Q.wv[n],{lv:lvOf(Q),hp:Q.hp,atk:Q.atk,z:Q.z,name:'몰려온 짐승들',it:`${n+1}번째 무리가 몰려온다!`}))return false;rest(.5)}return true}};
 bout.spots=bout.track=async Q=>{const a=Q.at.find(a=>a[3]),e=a[3];return fight(e.f,{lv:lvOf(Q),hp:e.hp||D.tf&&D.tf[0],atk:e.atk||D.tf&&D.tf[1],z:a[0],name:e.n,it:e.n})}; // 검사가 비율을 잴 때만 쓴다
 async function waves(Q){if(await bout.waves(Q))await end(Q);else await talk(['숨을 고르고 다시 오자.',...tip()])}
 /* 사냥꾼과 1대1: 앞에 펫, 뒤에 주인. 세기는 그 레벨의 보통 장비를 갖춘 사냥꾼에 h.hp, h.atk 를 곱한다. 우리 파티원은 쉰다. 져도 잃는 것이 없다 */
 const two=h=>{const lv=Math.max(h.lv-1,Math.min(h.lv+1,S.hero.lv)),p=(lv-1)*3,q=st({hero:1,vp:1,lv,a:[.3,.36,.3,.04].map(v=>Math.round(p*v)),wep:CRW.gear('wep',lv),arm:CRW.gear('arm',lv),acc:null}),u={id:'h38',...(h.k=='crowd'?{ci:ST40.crowd(h.ci|0)}:{ci:-1,hk:h.k}),lv,g:[1,1,1,1],xp:0,name:h.n,v:[q.mhp*h.hp,q.atk*h.atk,q.def,q.spd],v0:[1,1,1,1]},m=mk(h.pet,Math.max(h.plv-1,Math.min(h.plv+1,S.hero.lv)));m.mn=1;m.w=0;if(h.pz)m.pz=h.pz;m.name=h.pn;m.g=[1,1,1,1];m.t={hp:h.hp,atk:h.atk};m.hp=st(m).mhp;u.hp=st(u).mhp;return[m,u]};
 bout.hunter=async Q=>{const H=HS(Q),h=H[0],A=Q.with||[],m0=S.map;await Promise.race([Promise.all([...H,...A].flatMap(h=>[h.k=='crowd'?extNeed('h_'+CRW.palOf(ST40.crowd(h.ci|0)).k):ST40.sheet(T,h.k),extNeed(h.pet)])),new Promise(r=>setTimeout(r,8000))]);healAll();const F=H.map(two),nm=H.map(h=>h.n).join(', ');
  const r=await battle([...F.map(f=>f[0]),...F.map(f=>f[1])],false,{id:'duel39',duel:1,soft:1,...(Q.lose?{lose40:1}:{}),nc:1,ex:A.map(ally),area:Q.z,rows:'team',nocap:'다른 사냥꾼의 펫은 포획할 수 없다.',intro:H.length>1?`${nm}${j(nm,'이','가')} 펫과 함께 맞선다!`:`${h.n}${j(h.n,'이','가')} ${h.pn}${j(h.pn,'과','와')} 함께 맞선다!`,title:nm});for(const h of[...H,...A])delete ST8[h.k];if(!SV40.now())S.map=m0;healAll();delete S.sn.h38;delete S.kc.h38;mode='talk';ui();return r=='win'};
 async function hunt(Q){if(!live(Q)||raw(Q)!=1)return;if(Q.mid)await talk(Q.mid);if(await bout.hunter(Q))await end(Q);else if(Q.lose)await end(Q,1);else await talk(['졌다. 잃은 것은 없다. 숨을 고르고 다시 오자.',...tip()]);save();hud()}
 /* 보스: 이름 있는 한 마리 */
 // 함께 싸우는 사람 {n, k 그림, lv, pet, pn, plv, pz}: 파티 자리에 넣는다. 우리 파티원은 이 전투에서 쉰다
 const ally=h=>{const lv=h.lv,p=(lv-1)*3,u={hero:1,vp:1,ci:-1,hk:h.k,name:h.n,lv,a:[.3,.36,.3,.04].map(v=>Math.round(p*v)),wep:CRW.gear('wep',lv),arm:CRW.gear('arm',lv),acc:null},m=mk(h.pet,h.plv);Object.defineProperties(u,{pal:{enumerable:false,value:{...PAL,hk:h.k,u}},rl:{enumerable:false,value:null},xs:{enumerable:false,writable:true,value:0},xr:{enumerable:false,writable:true,value:null}});u.hp=st(u).mhp;m.name=h.pn;m.g=[1,1,1,1];if(h.pz)m.pz=h.pz;m.hp=st(m).mhp;return{u,pet:m}};
 bout.boss=async Q=>{const b=Q.b;if(Q.with||b.keep){const W=Q.with||[];const m0=S.map,f=mk(b.sp,Math.max(b.lv-1,Math.min(b.lv+1,S.hero.lv)));f.g=[1,1,1,1];f.t={hp:b.hp,atk:b.atk};f.name=b.n;f.hk=1;if(b.play)f.pl40=1;f.hp=st(f).mhp;await Promise.race([Promise.all([...W.flatMap(h=>[ST40.sheet(T,h.k),extNeed(h.pet)]),extNeed(b.sp)]),new Promise(r=>setTimeout(r,8000))]);
   let won=false;await battle([f],true,{id:'sy38',onWin:async()=>{won=true},title:b.n,soft:1,...(Q.lose?{lose40:1}:{}),flee:1,nc:1,...(Q.with?{ex:W.map(ally)}:{}),area:Q.z,bz:b.z,intro:b.it,nocap:'지금은 포획할 때가 아니다.',bp:{sk:b.sk}});for(const h of W)delete ST8[h.k];if(!SV40.now())S.map=m0;mode='talk';ui();return won}
  return fight([b.sp],{lv:Math.max(b.lv-1,Math.min(b.lv+1,S.hero.lv)),hp:b.hp,atk:b.atk,z:Q.z,bz:b.z,it:b.it,sk:b.sk,name:b.n})};
 async function boss(Q){if(!live(Q)||raw(Q)!=1)return;if(Q.mid)await talk(Q.mid);if(await bout.boss(Q)){if(Q.back===0)return end(Q);setS(Q,2);upd();await back(Q)}else await talk(['아직 힘이 모자란다. 체력을 채우고 다시 오자.',...tip()])}
 // 길 열기: 막은 것을 n 번 눌러 치운다
 async function clearWay(Q){if(!live(Q)||raw(Q)!=1)return;setP(Q,prg(Q)+1);snd(prg(Q)>=Q.n?'crit':'hit');upd();if(prg(Q)>=Q.n)return end(Q);toast(`${Q.on} 치우기 (${prg(Q)}/${Q.n})`,1500);await sleep(reduce?120:420)}
 // 하나를 마친다: 끝말 → 이어지는 장면 → 상 → 열리는 것 → 다음
 // 끝말을 읽는 도중에 껐다 켜면 싸움을 다시 하지 않고 끝말부터 이어진다. 저장 S.fl[f2e] [번호, 땅, x, y]
 const Ke=K+'e';let busy=0;
 async function end(Q,lost){/* lost: 져도 이어지는 싸움(lose:1)에서 졌다. 끝말만 다르고 상은 같다 */if(!live(Q)||busy)return;busy=1;S.fl[Ke]=[Q.id,S.map,S.x,S.y,...(lost?[1]:[])];save();try{await play(Q,[...(lost&&Q.end2||Q.end),...(Q.after||[])]);if(Q.rs&&!(Q.rw&&Q.rw.ring&&RG40.has(Q.rw.ring)))await talk([Q.rs])/* 반지를 주며 하는 말 */}finally{busy=0}delete S.fl[Ke];if(Q.ty=='mat')for(const m in Q.need)S.mat[m]=matN(m)-Q.need[m];const go=!Q.sd&&(L[i()+1]||{}).go;if(!go)clear();const w=RG40.rw(E.rw(Q));if(Q.sd){setS(Q,3);delete X()[Q.id+'_']}else{S.fl[K]=i()+1;S.fl[Ks]=0;S.fl[Kp]=0}rwd(w);wearUp(w);snd('level');AQ.sig='';AQ.hit=0;/* 같은 사람이 바로 이어 싸움을 맡겨도 자동 진행이 멈추지 않게 */upd();if(E.op[Q.id])E.op[Q.id]();
  if(Q.sd)return;const N=Q0();if(N&&N.go){/* 함께 있던 사람이 그 자리에서 바로 이어 맡긴다 */await sleep(reduce?80:700);await talk(N.ask);clear();if(live(N)&&!raw(N)){setS(N,1);setP(N,0);snd('buy');upd()}return}if(N)E.hint();else if(ST40.need[ST40.gid(ST40.near(T.k,1))]&&ST40.need[ST40.gid(ST40.near(T.k,1))](),E.leave&&E.leave()){const l=E.leave();if(l.sail)setTimeout(()=>{if(mode=='map')toast(`이제 배로 ${ST40.near(T.k,1)=='f'?'불씨골':{a:'바람재',e:'뿌리터',w:'물너울'}[ST40.near(T.k,1)]}까지 갈 수 있다`,3200)},2600)}else{const m=E.fin&&E.fin()||'다음 이야기는 곧 이어진다.';if(AQ.on)aqStop(m);else setTimeout(()=>toast(m,3000),2600)}}
 setInterval(()=>{try{const e=S&&S.fl&&S.fl[Ke];if(!e||!E.may()/* 같은 땅의 이야기가 시작한 원소마다 따로 있고 저장 이름은 같다. 남의 것을 지우지 않는다 */||busy||mode!='map'||B||pending||mv||!$('win').hidden||!$('menu').hidden)return;const Q=[...L,...SD].find(q=>q.id==e[0]);if(!Q||!live(Q)){delete S.fl[Ke];return}(async()=>{mode='talk';ui();at40(e[1],e[2],e[3]);ST40.hush=0;await end(Q,e[4]);mode='map';ui();save();idle()})()}catch(x){}},700);
 /* ----- 사람 ----- 이야기를 맡기거나 끝내는 사람은 먼저 이야기부터 한다. 큰 이야기 → 작은 퀘스트 → 전에 하던 말과 일(화로, 만들기, 상점) */
 async function meet(n,Q){if(!Q)return false;const s=st0(Q);
  if(Q.ty=='talks'&&s==1){const k=Q.to.findIndex(q=>q[0]==n);if(k>=0&&!bit(Q,k)){await talk(Q.to[k][1]);rwd(Q.to[k][2]);snd('level');mark(k,Q);await back(Q);return true}}
  if(Q.who!=n)return false;
  if(s==0){await talk(Q.ask);if(Q.sd&&!AQ.on){log(Q.ask[Q.ask.length-1]);if(await choose(['도와준다','다음에 한다'])!=0)return!SV.test(n)&&n!=T.N[T.chief].n}setS(Q,1);setP(Q,0);snd('buy');upd();if(Q.ty!='waves'&&!(Q.ty=='hunter'&&H1(Q)==Q.who)&&st0(Q)!=2)return true}
  if(st0(Q)==2&&Q.back!==0){await end(Q);return true}
  if(Q.ty=='hunter'&&H1(Q)==Q.who){if(!AQ.on){log(Q.ask[Q.ask.length-1]);if(await choose(['겨룬다','준비하고 온다'])!=0)return true}await hunt(Q);return true}
  if(Q.ty=='waves'){if(s==1&&!AQ.on){log(Q.ask[Q.ask.length-1]);if(await choose(['막아 낸다','준비하고 온다'])!=0)return true}await waves(Q);return true}
  if(!Q.sd){const x=X0(),z=x&&st0(x);if(x&&(x.who==n&&z!=1||z==1&&x.ty=='talks'&&x.to.some((q,k)=>q[0]==n&&!bit(x,k))))return false} // 같은 사람이 작은 퀘스트도 가지고 있으면 하던 말을 되풀이하지 않고 그것을 꺼낸다
  await talk([Q.ask[Q.ask.length-1]]);return!SV.test(n)}
 // 하루 한 번 하는 일(E.days): {id, t 이름, d 한 줄, on() 오늘 할 수 있나, marks() 느낌표, plan() 할 일, meet(이름) 말을 걸었을 때, rw() 상}. 부족마다의 모듈에서 넣는다(v38_wind2.js)
 const dayMeet=async(n,go)=>{for(const d of E.days)if(d.on()&&(!go||d.busy())&&await d.meet(n))return true;return false}; // 하던 심부름은 다른 이야기보다 먼저 받아 준다
 E.pay=(r,k)=>{rwd({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[r[k%r.length]]});snd('level');upd()};
 const greet=async n=>await dayMeet(n,1)||await meet(n,Q0())||await meet(n,X0())||await dayMeet(n)||S.fl.tr==T.k&&!!Q0()&&n==T.N[T.chief].n&&!FAR40.shut()&&await boat(Q0());
 // 족장: 배는 열려 있지만 먼저 이 땅의 일을 부탁한다
 async function boat(Q){log(o.stay);const c=await choose(['이 땅의 일을 한다','돌바람 마을로 간다']);if(c==1)await trAsk(T);else toast(`「${Q.t}」 ${goal(Q)}`,2600);return true}
 // 땅에 나와 있는 사람 {k 사람, z 땅, at [x,y], ids 그 이야기를 하는 동안}
 for(const q of D.posts||[]){const n={x:q.at[0],y:q.at[1],n:T.P[q.k][0],p:{k:q.k,...T.doll},v34:'st_'+q.k+q.ids[0],hide:()=>{const Q=Q0();return!Q||!q.ids.includes(Q.id)},f:async()=>{if(!await greet(T.P[q.k][0])){const v=T.N[q.k];if(o.field&&o.field.test(q.k)&&v&&v.f0)return v.f0();await talk([Q0().ask[Q0().ask.length-1]])}}};MAPS[q.z].npcs.push(n);PO.push({...q,n})}
 // 땅에 나와 있는 짐승 {sp, n 이름, z, at, ids, ms 크기}. 말을 걸 수는 없다
 for(const q of D.beasts||[])MAPS[q.z].npcs.push({x:q.at[0],y:q.at[1],n:q.n,mon:q.sp,ms:q.ms||1,lh:56,v34:'st_b'+q.ids[0],hide:()=>{const Q=Q0();return!Q||!q.ids.includes(Q.id)||!!(q.st&&raw(Q)!=q.st)||!!(q.go&&gone)},f:async()=>{}}); // go: 장면에서 떠난다
 for(const n of new Set([T.N[T.chief].n,...[...L,...SD].flatMap(Q=>[Q.who,...(Q.to||[]).map(q=>q[0])])])){const p=npc(n);if(!p){if(!PO.some(q=>q.n.n==n))console.warn('이야기의 사람',n);continue}const f0=p.f;p.f0=f0;p.f=async function(){if(ST40.at()===E&&await greet(n))return;return f0.apply(this,arguments)}}
 /* ----- 자리마다의 물건과 짐승 ----- 그 이야기를 하는 동안에만 보인다. 발자국은 앞의 것을 본 뒤에 다음 것이 보인다 */
 const where=(Q,k,z,fr)=>D.pos&&D.pos[Q.id]&&D.pos[Q.id][k]||ST40.spot(z,fr),put=(z,Q,k,n)=>{MAPS[z].npcs.push(n);OB.push([Q,k,n])};
 for(const Q of[...L,...SD]){if(/spots|track|calm/.test(Q.ty))Q.at.forEach((a,k)=>{const p=where(Q,k,a[0],a[1]);if(!p){console.warn('이야기의 자리',Q.id,k);return}
   put(a[0],Q,k,{x:p[0],y:p[1],v34:`st_${Q.id}_${k}`,hide:()=>!(live(Q)&&raw(Q)==1&&!bit(Q,k)&&(Q.ty!='track'||cnt(Q)==k)),...(Q.ty=='calm'?{n:Q.on||'겁먹은 '+SP[a[2]].n,...(Q.see?{ob:'spot',hy:56}:{mon:a[2],ms:Q.ms||1.5,lh:70}),f:()=>calm(Q,k)}:{n:Q.on,ob:Q.ty=='track'?'trk39':Q.ob,hy:56,f:()=>spot(Q,k),...(Q.im?{ob:'st_img',k:`o_${T.p}_${Q.im[0]}`,w:Q.im[1]/T.Z[Q.im[0]][0]}:{})})})});
  if(Q.ty=='catch'&&Q.on){const p=where(Q,0,Q.z,Q.fr);if(p)put(Q.z,Q,0,{x:p[0],y:p[1],n:Q.on,ob:'spot',hy:56,v34:`st_${Q.id}_0`,hide:()=>!(live(Q)&&raw(Q)==2),f:()=>end(Q)})}
  if(Q.ty=='boss'||Q.ty=='open'){const p=where(Q,0,Q.z,Q.fr);if(p){at0[Q.id]=[Q.z,...p];put(Q.z,Q,0,{x:p[0],y:p[1],v34:`st_${Q.id}_0`,hide:()=>!(live(Q)&&raw(Q)==1)||!!gone||!!fx.lie,...(Q.ty=='boss'?{n:Q.b.n,mon:Q.b.sp,ms:Q.b.ms||2.2,lh:86,f:()=>boss(Q)}:{n:Q.on,ob:'spot',hy:56,f:()=>clearWay(Q)})})}}
  // 나와 있는 사람들. 첫째가 상대이고 나머지는 곁에 선다
  const C=D.cast&&D.cast[Q.id];if(C){const p=where(Q,0,Q.z,Q.fr);if(!p){console.warn('이야기의 자리',Q.id);continue}at0[Q.id]=[Q.z,...p];C.forEach(([k,dx,dy],c)=>{const P=T.P[k],n={x:p[0]+dx,y:p[1]+dy,n:(HS(Q)[c]||{}).n||P[0],p:{k,...T.doll},v34:`st_${Q.id}_c${c}`,hide:()=>!(live(Q)&&raw(Q)==1)||c<Math.max(1,HS(Q).length)&&!!gone,f:c>=Math.max(1,HS(Q).length)?()=>talk([Q.ask[Q.ask.length-1]]):()=>hunt(Q)};if(c)MAPS[Q.z].npcs.push(n);else put(Q.z,Q,0,n)})}}
 // 재료를 모으는 동안에는 자기 땅에서 이길 때마다 모자란 재료가 하나는 나온다
 {const d0=dropRoll;dropRoll=function(f){const g=d0(f);if(ST40.at()===E)for(const Q of[Q0(),X0()])if(Q&&Q.ty=='mat'&&raw(Q)==1){const R=mats(Q).filter(q=>q[1]<q[2]).sort((a,b)=>a[1]/a[2]-b[1]/b[2]);if(R.length&&!Object.keys(Q.need).some(k=>g[k])){const k=R[0][0];g[k]=1;S.mat[k]=matN(k)+1}}return g}}
 /* 정해진 짐승 이기기나 포획(catch): 그 땅에서 이긴 전투마다 그 짐승의 수를 센다. 그동안 그 짐승이 더 자주 나온다. 다 채우면 fr 자리로 */
 const hunting=()=>ST40.at()===E&&[Q0(),X0()].find(Q=>Q&&Q.ty=='catch'&&raw(Q)==1&&S.map==Q.z)||null;
 {const w0=wild;wild=function(M){const f=w0(M),Q=hunting();if(!Q||!f.length||f.some(u=>u.id==Q.sp)||Math.random()<.2)return f;const n=mk(Q.sp,f[0].lv);n.w=1;n.t=f[0].t;n.hp=st(n).mhp;f[0]=n;return f}}
 {const b0=battle;battle=async function(f,b,o){const Q=o&&o.id?null:hunting(),n=Q&&Array.isArray(f)?f.filter(u=>u.id==Q.sp).length:0,r=await b0.apply(this,arguments);if(n&&r=='win'&&live(Q)&&raw(Q)==1){setP(Q,prg(Q)+n);if(prg(Q)>=Q.n)setS(Q,2);upd();setTimeout(()=>{if(live(Q)&&mode=='map')toast(raw(Q)==2?Q.on?`이제 ${Q.on}${j(Q.on,'을','를')} 살펴보자.`:`${short(Q.who)}에게 돌아가자.`:`${SP[Q.sp].n} ${cnt(Q)}/${Q.n}`,2400)},900)}return r}}
 /* ----- 오늘의 손님 ----- 하루 한 번, 화로 곁의 짐승 하나를 달랜다. 차례대로 돌아온다. 저장 S.fl[f2g] 만난 날, f2gn 만난 수 */
 const G=D.guest,gN=()=>(S.fl[Kg+'n']|0)%G.list.length,gOn=()=>!!G&&i()>=G.from&&S.fl[Kg]!=today();
 if(G){const n=E.guest={x:G.at[1],y:G.at[2],n:'오늘의 손님',get mon(){return G.list[gN()][0]},ms:1.15,lh:62,v34:'st_guest',hide:()=>!gOn(),f:async()=>{const q=G.list[gN()],r=G.rw[gN()%G.rw.length];const L=E.gone&&E.gone()||E.out('fr_keeper')?G.alt:[G.hi,G.bye];await talk([L[0]]);if(!await soothe(q))return;await talk([L[1]]);S.fl[Kg]=today();S.fl[Kg+'n']=(S.fl[Kg+'n']|0)+1;rwd({sh:G.sh*Math.max(8,S.hero.lv),item:[r],xp:Math.round(need(S.hero.lv)*G.xp)});snd('level');upd()}};MAPS[G.at[0]].npcs.push(n)}
 /* ----- 할 일 ----- */
 const near=L=>L.map(n=>[S.map==frM(n)?Math.hypot(n.x-S.x,n.y-S.y):999,n]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])[0]||null,frM=n=>T.maps.find(m=>MAPS[m].npcs.includes(n));
 const planOf=Q=>{const s=st0(Q),txt=`「${Q.t}」 ${goal(Q)}`,o={txt,gt:txt},who=k=>({...o,to:giver(Q),mk:[[Q.who,k]]});if(s==0)return{...who('new'),...(/waves|hunter/.test(Q.ty)?{boss:1}:{})};if(s==2&&Q.back!==0)return who('ready');if(Q.ty=='waves')return{...who('new'),boss:1};
  if(Q.ty=='hunter'&&H1(Q)==Q.who)return{...who('new'),boss:1};
  if(Q.ty=='talks'){const R=Q.to.filter((q,k)=>!bit(Q,k)).map(q=>q[0]);return{...o,to:near(R.map(n=>posted(n)||npc(n))),mk:R.map(n=>[n,'ready'])}}
  if(Q.ty=='catch'&&s==1)return{...o,mk:[],hunt:Q.z};if(Q.ty=='mat')return{...o,mk:[],hunt:D.hz&&D.hz[Q.id]||T.z2};
  return{...o,mk:[],...(/hunter|boss/.test(Q.ty)?{boss:1}:{}),to:near(OB.filter(([q,k,n])=>q==Q&&!n.hide()).map(q=>q[2]))}};
 E.plan=()=>{const Q=Q0();return Q?planOf(Q):null};
 // 작은 퀘스트와 손님: 느낌표, 퀘스트 창의 「부탁」, 하나만 자동으로 하기
 E.mk=m=>{const Q=X0();if(Q){const s=st0(Q);if(s!=1)for(const[n,k]of planOf(Q).mk)if(!m.has(n))m.set(n,k);if(s==1&&Q.ty=='talks')for(const[n,k]of planOf(Q).mk)if(!m.has(n))m.set(n,k)}if(gOn())m.set('오늘의 손님','new');for(const d of E.days)if(d.on())for(const[n,k]of d.marks())if(!m.has(n))m.set(n,k)};
 E.jobs=()=>{const Q=X0(),L=[];if(Q)L.push({k:'k_'+Q.id,t:`${short(Q.who)}: ${Q.t}${raw(Q)==1?prog(Q):''}`,Q,plan:()=>planOf(Q)});if(gOn())L.push({k:'k_guest',t:`${E.gone&&E.gone()||E.out('fr_keeper')?'모루':'온이'}: 오늘의 손님`,plan:()=>({to:E.guest,txt:'화로 곁의 손님 달래기'})});for(const d of E.days)if(d.on())L.push({k:'k_'+d.id,t:d.t,D:d,plan:d.plan});return L};
 // 길 위의 이야기(D.road): 그 이야기를 맡은 뒤 그 땅에 처음 들어서면 함께 다니는 사람들이 한마디씩 한다. 한 번씩만. 저장 S.fl[f2r] 비트
 if(D.road){const Kr=K+'r',by=D.roadBy||[];setInterval(()=>{try{if(ST40.at()!==E||busy||mode!='map'||B||pending||!$('win').hidden||!$('menu').hidden||S.fl[Ke])return;const Q=Q0(),k=D.road.findIndex(r=>Q&&r[0]==Q.id&&r[1]==S.map);if(k<0||raw(Q)!=1||(S.fl[Kr]|0)>>k&1||performance.now()-(E.inAt||0)<900)return;if(mv){/* 걷던 칸까지 다 간 뒤에 */path=[];dest=null;held=null;AQ.nx=performance.now()+900;return}S.fl[Kr]=(S.fl[Kr]|0)|1<<k;save();(async()=>{busy=1;path=[];dest=null;held=null;/* 막 말을 걸러 가던 길이면 그것도 그만둔다. 두 말이 겹치면 이야기가 멈췄다(버그 48) */mode='talk';ui();const M=MAPS[S.map];by.filter(q=>(!q[3]||i()>L.findIndex(z=>z.id==q[3]))&&(!q[4]||D.road[k][2].some(l=>l.startsWith(q[4]+':')))/* 다섯째 칸: 그 사람이 말할 때만 */).forEach(([p,dx,dy])=>{const o=M.npcs.find(n=>n.p&&n.p.k==p&&!(n.hide&&n.hide()));if(o){if(Math.hypot(o.x-S.x,o.y-S.y)>=9){MV.push([o,o.x,o.y]);o.x=S.x+dx;o.y=S.y+dy}return}const n={x:S.x+dx,y:S.y+dy,n:'',p:{k:p,...T.doll},hide:()=>false,f(){}};extNeed('h_'+p);M.npcs.push(n);PR.push([M,n])});try{await talk(D.road[k][2])}finally{busy=0;clear()}mode='map';ui();idle()})()}catch(x){}},400);let m0='';setInterval(()=>{if(S&&S.map!=m0){m0=S.map;E.inAt=performance.now()}},150)}
 E.out=k=>{const Q=Q0();return!!Q&&(PO.some(q=>q.k==k&&q.ids.includes(Q.id))||raw(Q)==1&&!!(D.cast&&D.cast[Q.id]||[]).some(q=>q[0]==k))};
 return E};
{const m0=marks;marks=function(){const o=m0(),E=ST40.at();if(E)E.mk(o);return o}}
{const j0=aqJobs;aqJobs=function(){const L=j0(),E=ST40.at();return E?[...E.jobs(),...L]:L}}
{const w0=qwJob;qwJob=function(q){const o=w0(q),E=ST40.at();if(!E||q.k.slice(0,2)!='k_')return o;if(q.D){o.d=q.D.d;o.g=q.D.plan().txt;o.r=q.D.rw()}else if(q.Q){o.d=qwSay(q.Q.ask);o.g=E.goal(q.Q);o.r=E.rw(q.Q)}else{o.d='하루 한 번 화로 곁에 짐승이 찾아온다.';o.g='달래 주기'}return o}}
// 재료 모으러 가기: 자기 땅에 있을 때는 그 땅에서 구한다. 거기 없으면 배를 타지 않고 어디서 나는지 알려 준다
// 바람의 w16 을 마친 저장은 소수 자리(31.6)에 서 있을 수 있다. 켤 때 칸에 맞춘다
{const b0=boot;boot=function(){const r=b0.apply(this,arguments);if(S&&(S.x%1||S.y%1)){S.x=S.fx=Math.round(S.x);S.y=S.fy=Math.round(S.y);save()}return r}}
// 자동으로 하던 작은 퀘스트의 사람이 땅에 나가 있으면 「끝냈다」가 아니라 누가 없는지 알려 준다
{const p0=aqPlan;aqPlan=function(){const r=p0.apply(this,arguments),j=AQ.job,E=ST40.at();if(!r||!r.stop||!E||!j||j.slice(0,2)!='k_')return r;const Q=E.SD.find(q=>'k_'+q.id==j),x=(S.fl[E.K+'x']||{});if(!Q||x[Q.id]==3)return r;const off=n=>{if(E.posted(n))return false;const p=Object.values(E.T.N).find(z=>z&&z.n==n);return!!(p&&p.hide&&p.hide())},n=[Q.who,...(Q.to||[]).map(t=>t[0])].find(off);return n?{stop:`지금은 ${n.split(' ').pop()} 없이 할 수 없다. 마을에 돌아오면 이어서 한다.`}:r}}
if(typeof aqMat=='function'){const m0=aqMat;aqMat=function(m,txt){const E=ST40.at();if(!E)return m0.apply(this,arguments);const T=E.T,c=T.maps.includes(S.map)?S.map:T.vm,Q=[c],D=[];for(const k of Q){const A=MAPS[k].enc;if(A&&A.lv[0]<=S.hero.lv+2){const w=A.t.reduce((a,e)=>a+e[1],0),p=A.t.reduce((a,e)=>a+e[1]/w*((DROP[e[0]]||[]).filter(d=>d[0]==m).reduce((x,d)=>x+d[1],0)),0)+mtRate(k,m);if(p>0)D.push([p,k])}for(const e of MAPS[k].exits)if(T.maps.includes(e.to)&&!Q.includes(e.to)&&!(e.lk&&!e.lk()))Q.push(e.to)}D.sort((a,b)=>b[0]-a[0]);return D.length?{hunt:D[0][1],txt}:{stop:`${MAT[m].n}${j(MAT[m].n,'은','는')} 이 땅에서 나지 않는다. ${matWhere(m)}`}}}
// 돌바람에 아직 못 가는 동안 지난 부족에 놀러 왔으면, 다음 할 일은 이야기가 남은 부족으로 돌아가는 것
ST40.next=E=>{const X=ST40.A.find(X=>X!==E&&X.may()&&(X.Q()||X.leave&&(X.leave()||{}).hunt));if(!X)return null;const txt=`배를 타고 ${X.T.vil}로 가기`;return{to:X.T.N[X.T.chief],txt,gt:txt,sail:X.T.id,mk:[]}};
{const p0=FR39.plan;FR39.plan=()=>{const E=ST40.at();return E&&(E.plan()||E.leave&&E.leave()||FAR40.shut()&&ST40.next(E))||p0()}}
// 퀘스트 창의 「이야기」
{const q0=qwMain;qwMain=function(){const E=ST40.at(),Q=E&&E.Q();if(!Q)return q0();return{t:Q.t,d:Q.d,g:E.goal(Q),r:E.rw(Q),c:`${E.T.nm} ${Q.c}장`,n:`${E.i()+1}/${E.D.list.length}`}}}
/* ----- 불의 부족 ----- */
// 불메: 도감과 야생에 나오지 않는 이야기 속의 큰 곰
Object.defineProperty(SP,'bulme',{enumerable:false,value:{...SP.ppulpung_f,n:'불메',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'bulme',{enumerable:false,value:[]});
if(TR39.f&&window.FS40){const E=ST40.mk({k:'f',D:FS40,p:'f2',stay:'화롱: 배는 열어 두었단다. 하지만 이 땅의 일부터 살펴 주겠니?'});
 // 첫 불 지키기를 처음 하는 사람에게만 알린다
 E.op.f11=()=>{if(!S.fl.fg)LRN39.show({h:'새로 할 수 있는 일',ic:()=>uiIco('mat_cinder','',74),t:'첫 불 지키기',d:'하루 한 번, 온이에게 말을 건다'})};
 E.op.f13=()=>LRN39.show({h:'새로 할 수 있는 일',ic:()=>petMini(FS40.guest.list[0][0],true,84),t:'오늘의 손님',d:'하루 한 번, 화로 곁의 짐승을 달랜다'});
 // 탑승서: 명성을 보지 않고 초급을 준다. 새 게임은 그때까지 「조련사를 찾아가 보자」 알림도 띄우지 않는다
 ST40.ride=E.op.f21=()=>{if(!RD38||licS().g>0)return;const r=licS();r.g=1;r.t=1;save();LRN39.show({h:'받았다!',ic:()=>uiIco(UISK.icon_ride?'icon_ride':'mark_mount','',74),t:RD38.tiers[0].n,d:`이제 ${RD38.tiers[0].d}를 탈 수 있다`})};
 // 강화를 해 볼 재료
 ST40.enhGive=E.enhGive=()=>{if(!LRN39.on()||S.fl.f2o)return;S.fl.f2o=1;rwd({sh:300,mat:[['ore',2]]})};E.op.f24=E.enhGive;
 {const l0=licReady;licReady=function(){return ST40.at()&&LRN39.on()?false:l0()}}
 // 온이는 이야기를 마치면 함께 떠난다. 그 뒤로 첫 불 지키기와 손님은 모루가 맡는다(v38_fire.js)
 E.gone=()=>ST40.did('f','f3b');TR39.f.N.fr_keeper.hide=()=>!!(S&&S.fl)&&(E.gone()||E.out('fr_keeper')||!!ST40.fg&&(ST40.did('fg','g38')||ST40.fg.out('fr_keeper')));
 // 숯콩이: 온이의 어깨에 앉은 파이어콩박쥐. 큰 이야기를 하는 동안 늘 함께 있다
 {const p0=person;person=function(c,x,y,dir,t,p,...r){p0(c,x,y,dir,t,p,...r);if(c===g&&!B&&p&&(p.k=='fr_oni'||p.k=='fr_keeper'&&!!ST40.at()&&ST40.at().T.k=='f')&&!(E.Q()&&E.Q().id=='f38'&&E.st(E.Q())<2)){if(!CUST0.kongbat_f){extNeed('kongbat_f');return}mon(c,'kongbat_f',x+E.bat[0],y+E.bat[1],E.bat[2],-1,t,false,true)}}};E.bat=[12,-43,.34]}
}
