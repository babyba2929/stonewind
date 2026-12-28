// 자동 전투: 차례마다 맨 위 적부터 치고, 그 적이 쓰러지면 남은 쪽은 아무나 치는지. 혼자·파티, 들판·동굴·레벨업 사냥터. 차례를 / 로 나눠 친 적의 번호(1 이 맨 위)를 적는다
module.exports=async(ev,p,W)=>{await ev(()=>{for(const k in{mu38:1,hcs:1,rlg:1,crt:1,hea:1,eas:1})S.fl[k]=1;S.fl.st0='x';S.fl.rl={g:3,t:3,p:3};S.q=9;S.ch=3;S.hero.lv=21;S.hero.a=[15,20,12,13];S.pets=[mk('lion_gold',20),mk('jujak',20)];S.pets.forEach(p=>p.mn=1);S.act=0;S.pets[1].fgt=1;S.ride=true;S.safe=1e6;healAll();const x=document.querySelector('#win .xbtn');x&&x.click();const q=landNear(81,95);S.map='highland';S.x=S.fx=q[0];S.y=S.fy=q[1];idle();S.bs=3;
 window.LG=[];const top=()=>{const L=B.foes.filter(f=>f.hp>0&&!f.cap);return L.slice().sort((a,b)=>(bx(a).row-bx(b).row)||bx(a).y-bx(b).y)[0]},no=t=>B.foes.slice().sort((a,b)=>(bx(a).row-bx(b).row)||bx(a).y-bx(b).y).indexOf(t)+1;
 if(typeof hit=='function'){const h0=hit;hit=function(u,t,m,l){if(B&&B.foes.includes(t)&&!B.foes.includes(u))LG.push([no(t),t==B.tp?1:0,1,l=='반격'?l:'',B.round,B.tp&&B.tp.hp>0?1:0]);return h0.apply(this,arguments)}}
 if(typeof gang=='function'){const g0=gang;gang=function(L,t){if(B&&B.foes.includes(t))LG.push([no(t),t==B.tp?1:0,L.length,'',B.round,B.tp&&B.tp.hp>0?1:0]);return g0.apply(this,arguments)}}});
const run=async(nm,party,ids,lv,opt)=>{await ev(n=>{const L=[...CRD.list.keys()].filter(i=>Math.abs(CRW.lvOf(i)-21)<=6).slice(0,n);S.fl.cr={ps:L.map(i=>[i,0,400]),d:Math.floor(Date.now()/864e5)};LG=[];healAll()},party);await W(1200);
 await ev(([ids,lv,opt])=>{window.__r=0;S.ao.bt=1;battle(ids.map(k=>mk(k,lv)),false,Object.assign({id:'tt',soft:1},opt)).then(r=>__r=r)},[ids,lv,opt]);for(let i=0;i<1200;i++){await W(100);if(await ev(()=>{if(resShut)resShut();if(pending&&!B&&pending.children[0])pending.children[0].click();return !!__r}))break}
 console.log(nm,await ev(()=>(()=>{let r=0,o='';for(const q of LG){if(q[4]!=r){o+=(r?' / ':'');r=q[4]}else o+=' ';o+=q[0]+(q[2]>1?'('+q[2]+'명)':'')+(q[3]?'['+q[3]+']':'')}const bad=LG.filter(q=>q[5]&&!q[1]&&!q[3]).length;return`결과 ${__r} · 맨 위 적이 살아 있는데 다른 적을 친 것 ${bad}번 · ${o}`})()))};
await run('혼자 들판 3마리',0,['fang','rock','dusk'],19,{area:'highland'});
await run('5인 들판 5마리',4,['fang','rock','dusk','brook','fang'],19,{area:'highland'});
await run('5인 동굴 5마리',4,['rock','coal','ember','rock','coal'],22,{area:'windcave'});
await run('5인 사냥터 8마리',4,['fang','rock','dusk','brook','fang','rock','dusk','brook'],20,{area:'highland',pack:1})}
