// 투구와 신발 칸: 빈칸으로 보이고, 물건이 생기면 장착·해제·강화·판매·저장이 된다. 물건은 검사 안에서만 임시로 만든다. 예전 저장(칸이 없는)도 열린다
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v)=>{console.log(v?'  좋음':'  나쁨',n);if(!v)bad.push(n)},shot=n=>p.screenshot({path:`/tmp/sw/sl_${n}.png`}),K=process.env.TAG||'';
 await ev(()=>{winShut();window.GDOFF=1;S.fl.tr='f';S.fl.f0=9;S.q=3;S.sh=9999;S.hero.lv=12;S.hero.ea=[0,0,10,0];S.eq.wep=['axe','spear'];S.hero.wep='spear';S.eq.arm=['none','hide','bone'];S.hero.arm='bone';S.accs=['fern'];S.hero.acc='fern';S.fl.ttl='k50';S.pets=[mk('neukdae_f',8)];if(pending)pending.children[0].click();mode='map';S.hero.hp=st(S.hero).mhp});await W(500);
 ck('물건이 없을 때 제작 탭에 안 보인다',await ev(()=>crTabs().length==5));
 const s0=await ev(()=>JSON.stringify(st(S.hero)));await ev(()=>{charWin('st')});await W(800);await shot(K+'char0');
 ck('캐릭터 창에 다섯 칸',await ev(()=>[...document.querySelectorAll('#win .eq1')].map(b=>b.getAttribute('aria-label').split(' ')[0]).join()=='무기,장신구,투구,방어구,신발'));
 ck('원소 줄이 작은 표시로',await ev(()=>{const e=document.querySelector('#win .lc .ea1');return e.closest('.nmr')&&e.getBoundingClientRect().height<34}));
 await ev(()=>{[...document.querySelectorAll('#win .tabs button')].find(b=>b.textContent=='장비').click()});await W(300);await shot(K+'char1');
 await ev(()=>{document.querySelectorAll('#win .eq1')[2].click()});await W(500);await shot(K+'bag0');ck('빈칸을 누르면 가방의 투구 탭',await ev(()=>document.querySelector('#win .tabs button.on').textContent=='투구'&&/아직 가진 투구가 없다/.test($('win').textContent)));
 ck('탭 글자가 안 잘린다',await ev(()=>[...document.querySelectorAll('#win .tabs button')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.getBoundingClientRect().height<56)));await ev(()=>winShut());await W(200);
 // 임시 물건
 await ev(()=>{GT.hat.t1={n:'시험 투구',v:5,h:20,lv:5,g:2,p:300};GT.hat.t2={n:'시험 투구 둘',v:3,lv:5,g:2,p:200};GT.shoe.t1={n:'시험 신발',v:3,d2:2,lv:5,g:2,p:300};V34.craft.push({out:['hat','t2'],need:{horn:1},sh:10});S.mat.horn=5;S.mat.ore=50;gearGet('hat','t1');gearGet('shoe','t1');gearOn('hat','t1');gearOn('shoe','t1')});
 const d=await ev(a=>{const b=st(S.hero);a=JSON.parse(a);return[b.mhp-a.mhp,b.atk-a.atk,b.def-a.def,b.spd-a.spd].join()},s0);ck('능력치 체력 20 방어력 7 순발력 3: '+d,d=='20,0,7,3');
 await ev(()=>{mode='map';charWin('st')});await W(600);await shot(K+'char2');await ev(()=>winShut());mode='';await ev(()=>{mode='map';sys(()=>bagWin('hat'))});await W(500);await shot(K+'bag1');
 ck('해제',await ev(()=>{[...document.querySelectorAll('#win .ac button')].find(b=>b.textContent=='해제').click();return S.hero.hat==null&&st(S.hero).def}));ck('다시 장착',await ev(()=>{[...document.querySelectorAll('#win .ac button')].find(b=>b.textContent=='장착').click();return S.hero.hat=='t1'}));
 await ev(()=>{winShut();mode='map';CR38.t='enh';sys(()=>craftWin('','enh'))});await W(400);await ev(()=>{[...document.querySelectorAll('#win .i38')].find(b=>/시험 투구/.test(b.textContent)).click()});await W(200);await ev(()=>{[...document.querySelectorAll('#win .ac button')].find(b=>/^강화/.test(b.textContent)).click()});await W(200);await shot(K+'enh');ck('강화하면 방어력이 1 오른다',await ev(()=>S.enh.h_t1==1&&gName('hat','t1')=='시험 투구 +1'&&GV39('hat','t1')==6));
 ck('제작 탭이 생긴다',await ev(()=>crTabs().some(t=>t[0]=='hat')));await ev(()=>{winShut();mode='map';sys(()=>craftWin('','hat'))});await W(300);await ev(()=>{const b=[...document.querySelectorAll('#win .mr38')].find(b=>/모두 보기/.test(b.textContent));if(b)b.click()});await W(200);await ev(()=>{const b=[...document.querySelectorAll('#win .ac button')].find(b=>/^만들기/.test(b.textContent));if(b)b.click()});await W(200);ck('만들기',await ev(()=>S.eq.hat.includes('t2')&&S.hero.hat=='t1'));
 ck('약한 것 팔기',await ev(()=>{const n=junk38().filter(q=>q[0]=='hat').map(q=>q[1]).join();junkSell();return n=='t2'&&!S.eq.hat.includes('t2')&&S.eq.hat.includes('t1')}));
 ck('저장하고 다시 열기',await ev(()=>{const o=JSON.parse(JSON.stringify(S));S=o;fix34();return S.hero.hat=='t1'&&S.eq.shoe.includes('t1')&&S.enh.h_t1==1}));
 ck('칸이 없는 예전 저장',await ev(()=>{delete S.hero.hat;delete S.hero.shoe;delete S.eq.hat;delete S.eq.shoe;fix34();eqSync();return S.hero.hat===null&&Array.isArray(S.eq.hat)&&st(S.hero).def>0}));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
