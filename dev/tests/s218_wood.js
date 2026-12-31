// 불의 부족 2장 앞 여섯(f21~f26)과 숯잎숲, 데운샘골. 자동으로 f26 까지 가는지, 새 땅의 자리와 문에 모두 닿는지, 짐승이 자료대로 나오는지, 화면 그리는 시간. 화면은 /tmp/sw/wd_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/wd_${n}.png`});
 await L.start(ev,W,{i:5,lv:11,wep:'blade',pets:[['neukdae_f',11],['bamtol_f',9]]});await ev(()=>{S.fl.gd.evt=1;S.fl.gd.tm=1;S.fl.gd.hg=1;S.fl.mo.event=1;S.fl.tmo=1;idle()});
 ck('숲은 아직 잠겨 있다',await ev(()=>!!MAPS.fr_ash.exits.find(e=>e.to=='fr_wood').lk&&!MAPS.fr_ash.exits.find(e=>e.to=='fr_wood').lk()));
 const seen={},r=await L.auto(ev,p,W,{until:'S.fl.f2>=11&&mode=="map"',stuck:120,see:async s=>{const k=s.q.slice(0,3)+s.s;if(/^f2/.test(k)&&!seen[k]&&(s.dlg||s.s==1&&s.map=='fr_wood')){seen[k]=1;await sh(k)}}});
 await ev(()=>{if(AQ.on)aqStop()});for(let k=0;k<100&&await ev(()=>!!B||mode!='map'||!!pending);k++){await ev(()=>{if(resShut)resShut(1);else if(pending&&!B)pending.children[0].click()});await W(200)}
 ck('자동으로 f26 까지',!r.stuck);ck('퀘스트 칸을 한 번만 눌렀다',r.tap<=1,r.tap);const b=r.filter(q=>q[2]=='win'||q[2]=='lose');console.log('  싸움',b.length,'짐',b.filter(q=>q[2]=='lose').length,'체력',b.map(q=>q[3]).join());ck('초급 탑승서',await ev(()=>licS().g==1));ck('목걸이를 받는다',await ev(()=>S.accs.includes('warmcharm')));
 for(const m of['fr_wood','fr_spring']){const q=await ev(m=>{const M=MAPS[m],e=M.exits[0],o=[S.map,S.x,S.y];S.map=m;S.x=e.x;S.y=e.y;const far=[...M.exits.slice(1),...M.npcs].filter(n=>!aqPath(M,n.x,n.y,n.to?0:1)).map(n=>n.n||n.to),C={};for(let i=0;i<600;i++)for(const u of wild(M))C[u.id]=(C[u.id]||0)+1;[S.map,S.x,S.y]=o;return{far,C,lv:M.enc.lv}},m);ck(m+' 문과 사람, 자리에 모두 닿는다',!q.far.length,q.far.join());console.log('  짐승',JSON.stringify(q.C),q.lv.join('~'))}
 // 화면 한 장 그리는 시간: 불씨 개울과 견준다
 const T={};for(const[m,x,y]of[['fr_creek',14,12],['fr_wood',20,13],['fr_spring',26,19]]){await ev(async([m,x,y])=>{mode='talk';await FR39.go(m,x,y,'',null);mode='map';ui();S.safe=1e6},[m,x,y]);await W(6000);T[m]=await ev(()=>{const t0=performance.now();for(let i=0;i<120;i++)drawMap(performance.now());return+((performance.now()-t0)/120).toFixed(2)})}console.log('  한 장 그리는 시간(ms)',JSON.stringify(T));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
