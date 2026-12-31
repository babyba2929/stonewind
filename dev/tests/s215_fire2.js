// 불의 부족 큰 이야기 1장: 화롱에게 알린 뒤 자동으로 f15 까지. 누르는 것은 퀘스트 칸 한 번. 화면은 /tmp/sw/f2_*.png. K=3 이면 세 배로 빠르게
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/f2_${n}.png`});
 await L.start(ev,W);await sh('0');const seen={};
 const r=await L.auto(ev,p,W,{until:'S.fl.f2>=5&&mode=="map"',see:async s=>{const k=s.q.slice(0,3)+s.s;if(/^f1/.test(k)&&!seen[k]&&s.dlg){seen[k]=1;await sh(k)}}});
 ck('자동으로 f15 까지',!r.stuck);ck('퀘스트 칸을 한 번만 눌렀다',r.tap<=1,r.tap);const b=r.filter(q=>q[2]=='win'||q[2]=='lose');ck('진 적 없음',!b.some(q=>q[2]=='lose'),b.length+'번 싸움');
 await W(600);if(!await ev(()=>!!ST40.f.Q()))ck('끝에서 알리고 멈춘다',await ev(()=>!AQ.on)&&r.concat(await ev(()=>__b)).some(q=>q[0]=='멈춤'&&/곧 이어진다/.test(q[1])));await sh('end');
 ck('불의 땅에 있는 동안 마을 이동을 먼저 열지 않는다',!await ev(()=>!!(S.fl.mo||{}).fly));
 // 자리: 모두 걸어서 닿는다
 const far=await ev(()=>ST40.f.OB.filter(([x,k,n])=>{if(x.id=='f35')return 0;const m=Object.keys(MAPS).find(m=>MAPS[m].npcs.includes(n)),M=MAPS[m],e=M.exits[0],m0=S.map,x0=S.x,y0=S.y;S.map=m;S.x=e.x;S.y=e.y;const r=aqPath(M,n.x,n.y,1);S.map=m0;S.x=x0;S.y=y0;return!r}).map(q=>q[2].v34));ck('자리마다 걸어서 닿는다',!far.length,far.join());
 // 손으로: 느낌표, 화살표, 퀘스트 창, 족장의 배
 await L.start(ev,W,{i:1,lv:8});const look=()=>ev(()=>({느낌표:[...marks()].join(' '),화살표:(g=>g?g.n||'문 '+g.to:'없음')(landGuide()),목표:goal()}));let a=await look();console.log(JSON.stringify(a));ck('맡길 사람에게 느낌표와 화살표',/꼬마 불티,new/.test(a.느낌표)&&a.화살표=='꼬마 불티');
 await ev(()=>{sys(questWin)});await W(500);await sh('q');await ev(()=>winShut());await ev(()=>{if(pending)pending.children[0].click();mode='map';ui();idle()});await ev(()=>{S.fl.f2x={fs1:3};talkTo(TR39.f.N.fr_elder)});await W(500);await sh('boat');ck('족장이 배와 이 땅의 일을 함께 묻는다',await ev(()=>pending&&pending.children.length==2));await ev(()=>pending.children[0].click());await W(400);
 await ev(()=>{S.fl.f2=3;S.fl.f2s=1;S.fl.f2p=1;idle()});a=await look();ck('다른 땅에 있으면 문을 가리킨다',a.화살표=='문 fr_ash',JSON.stringify(a));await ev(()=>{S.map='fr_ash';S.x=S.fx=12;S.y=S.fy=15;idle()});a=await look();ck('그 땅에서는 발자국을',a.화살표=='사람의 발자국',JSON.stringify(a));
 // 달래기를 틀리면 다시 고른다
 await ev(()=>{S.map='fr_vil';S.fl.f2=2;S.fl.f2s=1;S.fl.f2p=0;S.x=S.fx=20;S.y=S.fy=22;idle();talkTo(ST40.f.OB.find(q=>q[2].v34=='st_f13_0')[2])});await W(500);await sh('calm');await ev(()=>pending.children[0].click());await W(400);ck('틀리면 그대로',await ev(()=>S.fl.f2p==0&&S.fl.f2s==1));for(let i=0;i<8;i++){await ev(()=>{if(pending)pending.children[0].click()});await W(150)}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
