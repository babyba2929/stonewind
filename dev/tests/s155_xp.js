// 경험치: 잡은 쪽이 가져가는지. 캐릭터와 펫의 순발력이 다를 때(따로 침)와 비슷할 때(다굴), 파티, 우두머리. 적마다 누가 쓰러뜨렸는지와 받은 경험치
module.exports=async(ev,p,W)=>{const ONLY=process.env.ONLY;await ev(()=>{for(const k in{mu38:1,hcs:1,rlg:1,crt:1,hea:1,eas:1})S.fl[k]=1;S.fl.st0='x';S.fl.rl={g:3,t:3,p:3};S.q=9;S.ch=3;S.pets=[mk('fang',20),mk('lion_gold',20)];S.pets.forEach(p=>p.mn=1);S.act=0;S.pets[0].fgt=1;S.ride=false;S.safe=1e6;const x=document.querySelector('#win .xbtn');x&&x.click();const q=landNear(81,95);S.map='highland';S.x=S.fx=q[0];S.y=S.fy=q[1];idle();
 window.KL=[];window.XT=0;window.XH=null;window.XS='';const b0=bKill;bKill=function(us,t){if(B&&B.foes.includes(t))KL.push(us.map(u=>u==S.hero?'나':S.pets.includes(u)?'펫':'파티원').join('+'));return b0.apply(this,arguments)};
 const x0=xpShare;xpShare=function(){const r=x0();window.XS=r.map(([u,x])=>(u==S.hero?'나':u==S.pets[1]&&S.ride?'탄 펫':'펫')+' '+x).join(' · ');window.XT=B.foes.reduce((s,f)=>s+foeXp({id:f.id,lv:f.lv}),0);window.XH=[r.find(q=>q[0]==S.hero)[1],(r.find(q=>q[0]==S.pets[0])||[0,0])[1]];return r}});
const run=async(nm,o)=>{if(ONLY&&!nm.includes(ONLY))return;const sum=[0,0,0];let last='';for(let r=0;r<(o.n||1);r++){await ev(o=>{S.hero.lv=20;S.hero.xp=0;S.hero.a=o.a;S.pets.forEach(p=>{p.lv=20;p.xp=0});S.ride=!!o.ride;S.pets[1].fgt=0;S.act=o.ride?1:0;S.pets[0].fgt=1;const L=[...CRD.list.keys()].filter(i=>Math.abs(CRW.lvOf(i)-20)<=6).slice(0,o.party||0);S.fl.cr={ps:L.map(i=>[i,0,400]),d:Math.floor(Date.now()/864e5)};KL=[];XS='';XT=0;XH=null;S.bs=3;healAll()},o);await W(500);
 await ev(o=>{window.__r=0;S.ao.bt=1;battle(o.ids.map(k=>mk(k,o.lv||19)),!!o.boss,Object.assign({id:'tt',soft:1,area:'highland'},o.boss?{onWin:async()=>{}}:{})).then(r=>__r=r)},o);for(let i=0;i<1200;i++){await W(100);if(await ev(()=>{if(resShut)resShut();if(pending&&!B&&pending.children[0])pending.children[0].click();return !!__r}))break}
 const q=await ev(()=>[__r,KL.join(', '),XS,XT,XH]);sum[0]+=q[3];sum[1]+=q[4]?q[4][0]:0;sum[2]+=q[4]?q[4][1]:0;last=`${q[0]} · 잡은 쪽: ${q[1]} · 받음: ${q[2]}`}
 console.log(nm,last,o.n>1?` | ${o.n}판 합: 적 경험치 ${sum[0]}, 나 ${sum[1]} (${(sum[1]/sum[0]*100).toFixed(0)}%), 펫 ${sum[2]} (${(sum[2]/sum[0]*100).toFixed(0)}%)`:'')};
const T=['rock','dusk','brook'];
await run('캐릭터가 느릴 때 3마리',{a:[40,20,0,0],ids:T,n:3});
await run('순발력이 비슷할 때 3마리',{a:[20,10,30,0],ids:T,n:3});
await run('탄 채로 3마리',{a:[20,10,20,10],ids:T,ride:1,n:2});
await run('5인 파티 5마리',{a:[20,10,30,0],ids:[...T,'rock','dusk'],party:4,n:3});
await run('우두머리',{a:[20,10,30,0],ids:['fang'],boss:1})}
