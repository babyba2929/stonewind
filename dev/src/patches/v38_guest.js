/* ---------- 손님 이야기를 시작한 원소에 맞추기 (할 일 48, 2027-01-01) ----------
   손님 이야기 넷(바람 WS40, 땅 ES40, 물 SS40, 불 FG40)은 저마다 한 길(불에서, 물에서 시작)에 맞춰 쓴 글이다. 다른 원소로 시작한 사람이 그 땅에 갈 수 있게 되면 ST40.mkGuest 가 ST40.vary(땅, 시작, 본래 자료)를 불러 그 사람의 것을 만든다
   바꾸는 것: 글과 함께 온 친구(data/v38_guest.js 의 GS40), 장면과 서 있는 자리(GV40), 레벨(그 땅에 가는 차례의 것: 30~45, 45~60, 60~80), 상과 경험치와 짐승의 세기(그 레벨대의 본바탕 이야기 BAND 의 같은 때 것)
   줄거리와 퀘스트 차례, 그 땅의 반지는 그대로다. 본래 자료는 고치지 않는다 */
if(window.GS40&&window.ST40&&ST40.mkGuest){
const LN={a:'wind',e:'earth',w:'water',f:'fire'},PK={온이:'fr_oni',산들:'ai_sandeul',도담:'ea_dodam',윤슬:'wa_yunseul'},HOST={a:'산들',e:'도담',w:'윤슬'},SPAN={a:[30,45],e:[45,60],w:[60,80],f:[30,45]},R=Math.round;
// 그 레벨대의 본바탕 이야기: 상, 경험치, 들의 짐승과 무리의 세기(wv 무리 셋)
const BAND={30:()=>({D:WS40,wv:[1.58,2]}),45:()=>({D:ES40,wv:[.98,.9]}),60:()=>({D:SS40,wv:[1.24,1.1]})};
const copy=v=>JSON.parse(JSON.stringify(v));
// r 의 [본래 줄, 새 줄] 로 바꾸기: 새 줄이 null 이면 빼고, 배열이면 여러 줄로
const sub=(v,a,b)=>Array.isArray(v)?v.flatMap(x=>x===a?b==null?[]:Array.isArray(b)?b:[b]:[sub(x,a,b)]):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x===a?b:sub(x,a,b)])):v;
const words=(Q,o)=>{let q=copy(Q);for(const[a,b]of o.r||[])q=sub(q,a,b);for(const k in o)if(k!='r'){if(o[k]==null)delete q[k];else q[k]=copy(o[k])}return q};
const lines=q=>[...(q.end||[]),...(q.after||[])];
// 장면의 줄 번호: 줄이 늘거나 빠진 만큼 민다. 통째로 바뀐 끝말은 GV40 의 scene 에 따로 적었다
const shift=(Q,o)=>{const M=new Map((o.r||[]).map(([a,b])=>[a,b==null?0:Array.isArray(b)?b.length:1])),at=[0];for(const l of lines(Q))at.push(at[at.length-1]+(M.has(l)?M.get(l):1));return n=>n<at.length?at[n]:n};
// 친구 곁의 빈 칸
const near=(z,x,y,use)=>{const M=MAPS[z],ok=(a,b)=>{const t=M.m[b]&&M.m[b][a];return(t===0||t===4||t===2)&&!use.some(u=>u[0]==z&&Math.hypot(u[1]-a,u[2]-b)<1.3)};for(const d of[1.5,2.2,3])for(const a of[2.4,3.6,1.2,4.8,0,6]){const u=Math.round(x+Math.cos(a)*d),v=Math.round(y+Math.sin(a)*d);if(ok(u,v)){use.push([z,u,v]);return[u,v]}}return[Math.round(x)-1,Math.round(y)+1]};
ST40.vary=(k,t,D0)=>{
 const G=GS40[LN[k]]&&GS40[LN[k]][t];if(!G)return D0;const V=GV40[k+t]||{},fire=k=='f',S0=fire?ST40.fgD(t):D0,D=copy(S0),pals=fire?D.pals:G.pals,had=fire?pals:D0.pals||[],gone=fire?[]:Object.keys(PK).filter(n=>n!=HOST[k]&&!pals.includes(n)).map(n=>PK[n]),more=fire?[]:pals.filter(n=>!had.includes(n)&&n!=HOST[k]),[b0,b1]=SPAN[k],[l0,l1]=G.lv,lv=x=>R(l0+(x-b0)/(b1-b0)*(l1-l0)),BD=BAND[l0](),B=BD.D;
 D.pals=pals;D.last=G.last?1:0;
 /* 글 */
 const take=(L,O)=>L.map(Q=>words(Q,O&&O[Q.id]||{}));D.list=take(D.list,G.q);D.side=take(D.side||[],G.side);if(G.road)D.road=copy(G.road);if(G.roadAdd)D.road=[...D.road,...copy(G.roadAdd)];
 /* 사람: 없는 친구는 빼고, 새로 온 친구는 곁에 세운다 */
 if(!fire){const use=[];for(const q of D.posts||[])for(const[id,a,b]of V.po||[])if(q.ids.includes(id)&&q.k==a)q.k=b;D.posts=[...(D.posts||[]).filter(q=>!gone.includes(q.k)),...copy(V.posts||[])];for(const q of D.posts)use.push([q.z,...q.at]);
  const lead=PK[had.find(n=>pals.includes(n))]||PK[HOST[k]];for(const n of more)for(const q of D.posts.filter(q=>q.k==lead))D.posts.push({k:PK[n],z:q.z,at:near(q.z,...q.at,use),ids:q.ids});
  for(const id in D.cast||{})D.cast[id]=D.cast[id].filter(q=>!gone.includes(q[0]));Object.assign(D.cast=D.cast||{},copy(V.cast||{}));
  const OFF={윤슬:[1.9,1.5],도담:[-2.1,1.7]};for(const Q of D0.list){const o=G.q[Q.id]||{},q=D.list.find(q=>q.id==Q.id),full=V.scene&&V.scene[Q.id];let C=full?copy(full):(D.scene[Q.id]||[]).map(a=>[shift(Q,o)(a[0]),...a.slice(1)]);const m=V.sc&&V.sc[Q.id];if(m)C=C.map(a=>m[a[2]]?[a[0],a[1],m[a[2]],...a.slice(3)]:a);C=C.filter(a=>!(/man|mv|off/.test(a[1])&&gone.includes(a[2])));C.push(...copy(V.add&&V.add[Q.id]||[]));
   lines(q).forEach((l,n)=>{for(const p of more)if(l.startsWith(p+':')&&!C.some(a=>a[2]==PK[p]&&a[0]<=n)&&!D.posts.some(q=>q.k==PK[p]&&q.ids.includes(Q.id))){C.push([n,'man',PK[p],...OFF[p]]);break}});if(C.length||D.scene[Q.id])D.scene[Q.id]=C.sort((a,b)=>a[0]-b[0])}
  const FREE=[[-1,1],[1,-1],[1,1],[-1,-1]];D.roadBy=(D.roadBy||[]).filter(q=>!gone.includes(q[0]));for(const n of more){const f=FREE.find(f=>!D.roadBy.some(q=>Math.hypot(q[1]-f[0],q[2]-f[1])<.9))||[2,0];D.roadBy.push([PK[n],...f])}D.roadBy.push(...copy(V.roadBy||[]))}
 else for(const id in V.add||{})D.scene[id]=[...(D.scene[id]||[]),...copy(V.add[id])].sort((a,b)=>a[0]-b[0]);
 /* 레벨 */
 const who=h=>{h.lv=lv(h.lv);if(h.plv)h.plv=lv(h.plv)};for(const Q of[...D.list,...D.side]){Q.lv=lv(Q.lv);for(const h of[].concat(Q.h||[],Q.with||[],Q.b||[]))who(h)}for(const z in D.maps)D.maps[z].lv=D.maps[z].lv.map(lv);for(const n of['gift','bed','tidy','boat','tide','path','duel'])if(D[n]&&D[n].lv)D[n].lv=lv(D[n].lv);if(G.last)D.end=80;
 /* 세기: 들의 짐승과 자리의 짐승은 그 레벨대의 것, 무리는 wv, 이름 있는 싸움은 mul 로 따로 맞춘다 */
 const tw=D.tw,tf=D.tf,x=(a,b,c)=>a.map((v,i)=>+(v/b[i]*c[i]).toFixed(3));D.tw=[...B.tw];D.tf=[...B.tf];for(const z in D.maps)if(D.maps[z].tw)D.maps[z].tw=x(D.maps[z].tw,tw,B.tw);for(const z in D.maps)if(V.tw&&V.tw[z])D.maps[z].tw=[...V.tw[z]];else if(G.last&&D.maps[z].lv[0]>=70)D.maps[z].tw=[...SS40.maps.wa_shoal.tw];/* 마지막 부족의 끝쪽 땅은 여울과 같게 */
 for(const Q of[...D.list,...D.side]){const m=V.mul&&V.mul[Q.id]||[1,1];if(Q.ty=='waves'){Q.hp=+(BD.wv[0]*m[0]).toFixed(2);Q.atk=+(BD.wv[1]*m[1]).toFixed(2)}for(const a of Q.at||[])if(a[3]&&a[3].hp)[a[3].hp,a[3].atk]=x([a[3].hp,a[3].atk],tf,B.tf);for(const a of Q.at||[])if(a[3]&&a[3].f&&V.mul&&V.mul[Q.id]){a[3].hp=+((a[3].hp||D.tf[0])*m[0]).toFixed(2);a[3].atk=+((a[3].atk||D.tf[1])*m[1]).toFixed(2)}for(const h of[].concat(Q.h||[],Q.b||[])){h.hp=+(h.hp*m[0]).toFixed(2);h.atk=+(h.atk*m[1]).toFixed(2)}}
 /* 경험치: 그 레벨대를 그 이야기의 퀘스트 수로 나눈다 */
 D.xp=+(B.xp*B.list.length/D.list.length).toFixed(3);
 /* 상: 물건은 본바탕 이야기의 같은 때 것(장비는 하나씩 한 번만), 스톤은 싸움이 더 많게 두고 그 레벨대의 값으로. 재료(반지를 만들 진화석)는 그 땅의 것 */
 const KP=x=>x[0]=='ore'||x[0].startsWith('e_'); // 반지를 만들 재료는 그 부족의 것 그대로, 장비를 만들 재료는 레벨대의 것 (0-77)
 const give=(L,M)=>{if(!L.length||!M.length)return;const n=L.length-1,m=M.length-1,mean=(A,i)=>{const s=A.slice(Math.max(0,i-2),i+3).map(q=>q.rw.sh||0);return s.reduce((a,b)=>a+b,0)/s.length},own=copy(L);L.forEach((Q,i)=>{const j=n?R(i/n*m):0,r=M[j].rw,o=own[i].rw;Q.rw={sh:R((o.sh||0)*mean(M,j)/Math.max(1,mean(own,i))/50)*50,...(r.item?{item:copy(r.item)}:{}),...(o.mat&&o.mat.some(KP)?{mat:copy(o.mat.filter(KP))}:{})}});M.forEach((q,j)=>{for(const[k,c]of(q.rw.mat||[]).filter(x=>!KP(x))){const r=L[m?R(j/m*n):0].rw,A=r.mat||(r.mat=[]),h=A.find(x=>x[0]==k);if(h)h[1]+=c;else A.push([k,c])}});M.forEach((q,j)=>{if(q.rw.gear){const r=L[m?R(j/m*n):0].rw;(r.gear=r.gear||[]).push(...copy(q.rw.gear))}});for(const Q of L)if(!Q.rw.item&&!Q.rw.gear&&!Q.rw.mat&&Q.ty!='talks')Q.rw.item=[['big',3]]};give(D.list,B.list);give(D.side,B.side);
 for(const Q of[...D.list,...D.side||[]])if(Q.end&&!(Q.rw.gear||[]).some(g=>g[0]=='arm'))Q.end=Q.end.map(t=>typeof t=='string'?t.replace('이 옷은 선물이야','이건 선물이야'):t); // 옷을 주지 않는 차례에서는 옷이라고 말하지 않는다 (0-77)
 return D};
// 그 땅의 짐승에게 지는 원소일 때(마지막 부족) 져서 한 줄 알려 준다. 이기는 펫을 앞세우고 있으면 말하지 않는다
{const N={e:'땅',w:'물',f:'불',a:'바람'},EI={e:0,w:1,f:2,a:3},BEAT={e:'a',w:'e',f:'w',a:'f'};ST40.weak=k=>()=>{const h=S.hero.ea,lose={e:'w',w:'f',f:'a',a:'e'}[k],c=BEAT[k],p=typeof activePet=='function'&&activePet();if(!(h&&h[EI[lose]]>0)||!(ST40.foes||[]).some(q=>q.endsWith('_'+k)||SP[q]&&(eaOf(q)||[])[EI[k]]>=5)||p&&p.id.endsWith('_'+c))return'';return`${N[k]}은 ${N[lose]}을 이긴다. ${N[c]} 펫을 앞세워 보자.`}}
}
