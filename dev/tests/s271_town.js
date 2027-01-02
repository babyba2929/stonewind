// 넓힌 마을(0-64): 문 셋 → 광장 → 구역 셋, 집마다 드나드는 문, 사람과 문의 자리, 저장이 막힌 칸에 걸렸을 때, 나루
module.exports=async(ev,p,W)=>{await W(3000);const ok=(n,v,x='')=>console.log(v?'좋음':'나쁨',n,x);
 const a=await ev(()=>{S.q=9;S.map='village';const C=VL38.c,far=(x0,y0,x1,y1)=>{S.x=x0;S.y=y0;const q=aqPath(MAPS.village,x1,y1);return q?q.length:0},H=WD.hubs,pl=[C[0]+2,C[1]+5],o={};
  for(const k of['gate_n','gate_e','gate_w']){const h=landNear(H[k].x,H[k].y);o[k]=far(h[0],h[1],...pl)}for(const[k,x,y]of[['시장',74,178],['목장 안',134,139],['수련장',137,153],['나루 끝',126,123]])o[k]=far(...pl,...landNear(x,y));
  const d={};for(const k in VB38){const b=VB38[k].d;d[k]=far(...pl,b[0],b[1]+1)}const npc=LNPC.filter(n=>n.y<256&&zkey(n.x,n.y)=='village').filter(n=>![...Array(49)].some((_,i)=>lwalk(n.x-3+i%7,n.y-3+(i/7|0)))).map(n=>n.n);
  let iso=0;const R=landReach();for(let y=110;y<210;y++)for(let x=55;x<155;x++)if(zkey(x,y)=='village'&&lwalk(x,y)&&!R[y*LAND.w+x])iso++;
  return{o,d,npc,iso,no:TN64.no,n:TN64.n,st:[['촌장',-12,-16],['상인',6,-16],['약초꾼',-25,5],['노점 주인',13,-7],['조련사',-12,24]].filter(([n,u,v])=>{const q=LNPC.find(p=>p.n==n);return!q||q.x-q.y+58!=u||q.x+q.y-266!=v}).map(q=>q[0])}});
 ok('문 셋에서 광장, 광장에서 구역 셋과 나루',Object.values(a.o).every(Boolean),JSON.stringify(a.o));ok('집마다 문 앞까지',Object.values(a.d).every(Boolean),JSON.stringify(a.d));ok('사람 곁에 설 수 있다',!a.npc.length,a.npc.join());ok('사람 자리 그대로',!a.st.length,a.st.join());ok('마을의 외딴 칸 0',!a.iso,a.iso);console.log('놓은 것',a.n,'못 놓은 것',JSON.stringify(a.no));
 // 집에 들어갔다 나오기
 for(const k of['chief','hospital','store','bank','home']){const r=await ev(async k=>{const id=k=='home'?'b_home':'b_'+k,e=LANDX.find(e=>e.to==id);if(!e)return null;const M=MAPS[id],x=M.exits[0];return[lwalk(x.tx,x.ty),x.to,zkey(x.tx,x.ty)]},k);ok('들고 나기 '+k,r&&r[0]&&r[2]=='village',JSON.stringify(r))}
 // 막힌 칸에 서 있던 저장
 const s=await ev(()=>{const o=[];for(const[K]of W5C.at){const x=K&255,y=K>>8;if(LAND.m[y][x]!==22)continue;const q=landNear(x,y);o.push(lwalk(...q)&&Math.hypot(q[0]-x,q[1]-y)<8)}return[o.length,o.every(Boolean)]});ok('물건이 놓인 칸의 저장은 곁으로 옮겨진다',s[1],s[0])}
