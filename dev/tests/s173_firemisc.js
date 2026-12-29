// 불의 부족: 지면 첫 불 곁으로, 첫 불 지키기(이김, 짐), 저장하고 다시 켜기, 다른 부족의 방문, 잠긴 길, 그림 비우기
module.exports=async(ev,p,W)=>{const R={};const mk0=(o)=>ev(o=>{localStorage.clear();S=fresh();S.fl={};S.intro=true;S.hero.ea=o.ea;Object.assign(S.fl,{hea:1,hcs:1,st0:'neukdae_f',...o.fl});S.seen=S.seen||{};S.q=o.q||0;S.map=o.map;S.x=S.fx=o.x;S.y=S.fy=o.y;S.hero.lv=o.lv;S.hero.a=[o.lv,o.lv*2,o.lv,0];if(o.lv>5){S.hero.wep=CRW.gear('wep',o.lv);S.hero.arm=CRW.gear('arm',o.lv)}const m=mk('neukdae_f',o.lv);m.fgt=1;S.pets=[m];S.act=0;S.bs=3;healAll();save();boot();winShut();S.ao.bt=1;S.ao.mv=0},o);
 const calm=()=>ev(()=>{const b=[...document.querySelectorAll('#win button')].find(b=>b.textContent=='확인');b&&b.click();if(pending&&(!B||pending.children.length==1))pending.children[0].click()});
 await mk0({ea:[0,0,10,0],fl:{tr:'f',f0:1},map:'fr_vil',x:18,y:23,lv:3});await ev(()=>FR39.load());await W(500);
 // 잠긴 길
 R.잠긴길=await ev(async()=>{S.map='fr_ash';S.x=S.fx=35;S.y=S.fy=21;mode='map';stepTo(36,21,performance.now());await new Promise(r=>setTimeout(r,400));const t=[S.map,S.x,mode,$('log')?$('log').textContent.slice(0,40):''];if(pending)pending.children[0].click();return t});await W(600);await calm();
 // 진다
 ev(()=>{mode='map';S.map='fr_ash';S.x=S.fx=10;S.y=S.fy=18;S.hero.hp=1;S.pets[0].hp=1;const f=mk('ppulpung_f',30);f.hp=st(f).mhp;battle([f])});for(let i=0;i<90;i++){await W(250);await calm();if(await ev(()=>!B&&mode=='map'&&S.map=='fr_vil'))break}R.진뒤=await ev(()=>[S.map,S.x,S.y,S.hero.hp,okT(MAPS.fr_vil,S.x,S.y)]);
 // 방문자와 첫 불 지키기
 await mk0({ea:[10,0,0,0],fl:{m1:0},q:3,map:'village',x:0,y:0,lv:30});await ev(()=>{const p=landHeal();S.x=S.fx=p[0];S.y=S.fy=p[1]});await W(2500);await calm();R.방문가능=await ev(()=>flyOpen('fire'));await ev(async()=>{mode='talk';await flyTo('fire');mode='map';ui()});await W(500);R.방문=await ev(()=>[S.map,S.x,S.y,goal(),[...marks()].join(),okT(MAPS.fr_vil,S.x,S.y)]);
 ev(()=>{window.__g=0;mode='talk';FR39.guard().then(()=>{__g=1;mode='map'})});for(let i=0;i<400;i++){await W(200);await calm();if(await ev(()=>__g))break}R.지키기=await ev(()=>[__g,S.fl.fg==today(),S.map,S.sh,matN('cinder'),S.hero.lv]);await W(500);await p.screenshot({path:'/tmp/sw/k0.png'});await calm();
 // 저장하고 다시 켜기
 await ev(()=>{S.map='fr_creek';S.x=S.fx=12;S.y=S.fy=12;save()});await p.reload();await W(6000);R.다시=await ev(()=>[S.map,S.x,S.y,MAPS[S.map].tx.join(),mode]);await p.screenshot({path:'/tmp/sw/k1.png'});
 // 돌바람으로 돌아가면 비워진다
 await ev(async()=>{winShut();mode='talk';await flyTo('start');mode='map';ui()});await W(1000);const c=()=>ev(()=>[S.map,Object.keys(CUST0).filter(k=>/_fr_/.test(k)).length,['fr_vil','fr_ash','fr_creek'].filter(k=>MAPS[k].bk).length]);R.떠난뒤=await c();await ev(()=>{LZU.n+=60});await W(9000);R.조금뒤=await c();console.log(JSON.stringify(R,null,1))}
