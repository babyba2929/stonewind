// 12-31 폰에서 말한 것: 캐릭터 창을 닫은 뒤의 결과 창 글자, 기술 고르기의 설명, 능력치 손가락, 두 창의 크기. 화면은 /tmp/sw/n_*.png (폰과 같게 보려면 VW=859 VH=396 DPR=3)
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/n_${n}.png`});
 await ev(()=>{window.GDOFF=1;S.fl.mu38=1;S.hero.ea=[0,10,0,0];S.pets=[mk('neukdae_w',9),mk('jogaesudal_w',8)];S.pets.forEach(q=>{q.hp=st(q).mhp;q.ls=Object.keys(SKL).filter(k=>!SKL[k].auto).slice(0,3)});S.hero.lv=17;S.hero.pts=3;eqSync();S.eq.wep=['club'];S.eq.arm=['none','hide'];S.hero.wep='club';S.hero.arm='hide';S.hero.hp=60;S.q=1;save();hud();charWin('st')});
 await W(1100);await sh('char');const r=await ev(()=>{const r=$('win').getBoundingClientRect();return[r.width/innerWidth,r.height/innerHeight].map(v=>+v.toFixed(2))});ck('캐릭터 창이 화면의 0.9 아래',r[0]<.92&&r[1]<.92,r);
 await ev(()=>$('win').querySelector('.xbtn').click());await W(200);await ev(()=>{sys(()=>petWin(0))});await W(1100);await sh('pet');await ev(()=>$('win').querySelector('.xbtn').click());await W(200);
 await ev(()=>{resultWin({foes:[],xp:55,sh:0,got:{bone:1},herb:0,ups:[],xs:[['나루',55,S.hero],['아쿠아늑돌이',56,S.pets[0]]]})});await W(300);await sh('result');
 ck('결과 창에 돌판 꾸밈이 없다',await ev(()=>!$('win').hidden&&!!$('win').querySelector('.rs38')&&!$('win').classList.contains('wall')));await ev(()=>resShut&&resShut(1));await W(200);
 await ev(()=>{S.ao.bt=0;autoSet(0);window.__r=battle([mk('dotoram_w',5),mk('gaegol_w',5)],0)});for(let i=0;i<40&&!await ev(()=>B&&pending&&!!pending.children.length);i++)await W(150);
 const cmd=re=>ev(re=>{const b=pending&&[...pending.children].find(b=>new RegExp(re).test(b.textContent)&&!b.disabled);if(b)b.click();return!!b},re);
 await cmd('^기술');await W(300);await sh('skill');const t=await ev(()=>[...$('btns').children].map(b=>b.textContent));ck('주인공 기술마다 설명',t.length>2&&t.slice(0,-1).every(s=>/피해|회복|공격력|방어력/.test(s)),t.join(' / '));
 ck('기술 칸이 화면 안',await ev(()=>{const r=$('btns').getBoundingClientRect();return r.top>=0&&r.right<=innerWidth+1&&r.bottom<innerHeight*.62}));
 await cmd('뒤로');await W(200);await cmd('^방어');await W(500);for(let i=0;i<20&&!await ev(()=>B&&pending&&B.cur&&!B.cur.hero);i++)await W(100);await cmd('^기술');await W(300);await sh('pskill');const q=await ev(()=>[...$('btns').children].map(b=>b.textContent));ck('펫 기술마다 설명',q.length>1&&q.slice(0,-1).every(s=>s.length>8),q.join(' / '));
 console.log(bad.length?'나쁨 '+bad.join(', '):'모두 좋음')}
