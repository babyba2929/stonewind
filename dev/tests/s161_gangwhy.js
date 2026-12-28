// 다굴이 왜 안 나오는지: 자리마다 나·내 펫·파티원·짐승의 순발력과, 한 사람 한 사람이 함께 칠 확률(짐승 빠르기 때문에 깎이는 몫을 따로)
module.exports=async(ev,p,W)=>{await ev(()=>{for(const k in{mu38:1,hcs:1})S.fl[k]=1;UI.cl=0});const o=await ev(()=>{const out=[];const avg=L=>L.reduce((a,b)=>a+b,0)/L.length;
 const caves=Object.keys(MAPS).filter(k=>MAPS[k].enc&&MAPS[k].enc.t&&!MAPS[k].land);const L=[...caves.map(k=>[k,Math.round((MAPS[k].enc.lv?avg(MAPS[k].enc.lv):20))]),['highland',20],['hg4',38],['hg8',78]].filter((v,i,a)=>a.findIndex(q=>q[0]==v[0])==i);
 for(const[k,lv]of L){const M=MAPS[k];if(!M||!M.enc||!M.enc.t)continue;const n=(lv-1)*3;
  const foe=[];for(let r=0;r<30;r++){const T=M.enc.t,tot=T.reduce((a,e)=>a+e[1],0);let x=Math.random()*tot,id=T[0][0];for(const e of T){x-=e[1];if(x<0){id=e[0];break}}const f=mk(id,lv);f.w=1;foe.push(st(f).spd)}
  // 다섯 마리 가운데 가장 빠른 것
  const top=avg(Array.from({length:40},()=>Math.max(...Array.from({length:5},()=>foe[Math.floor(Math.random()*30)]))));
  const row=[];for(const[nm,a3,ride,pet]of[['순발력 조금',.1,'lion_green','silverhorn'],['순발력 40%',.4,'lion_green','jujak']]){S.hero.lv=lv;S.hero.a=[Math.round(n*.25),Math.round(n*(.65-a3)),Math.round(n*.1),Math.round(n*a3)];S.pets=[mk(ride,lv),mk(pet,lv)];S.pets.forEach(p=>p.mn=1);S.act=0;S.ride=true;const h=st(S.hero).spd,q=st(S.pets[1]).spd,o1=gangOdds(h,q,top),o0=gangOdds(h,q,1);
   const P=[0,1,2,3,4,5].map(i=>[Math.round(h*pyRate(i,0)),Math.round(h*pyRate(i,1))]).flat(),pp=avg(P.map(v=>gangOdds(h,v,top))),pn=avg(P.map(v=>gangOdds(h,v,1)));row.push(`${nm}: 나 ${h} 펫 ${q} 파티원 ${Math.min(...P)}~${Math.max(...P)} | 내 펫 다굴 ${Math.round(o1*100)}% (짐승 빠르기 빼면 ${Math.round(o0*100)}%) 파티원 ${Math.round(pp*100)}% (빼면 ${Math.round(pn*100)}%)`)}
  out.push(`${k} ${M.n} Lv${lv} 짐승 ${Math.round(avg(foe))}, 가장 빠른 것 ${Math.round(top)} || ${row.join(' || ')}`)}return out});console.log(o.join('\n'))}
