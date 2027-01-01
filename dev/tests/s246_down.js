// 체력이 0 이면 나가떨어진다: 다섯 주인공(방어구 셋), 파티원, 결투 상대, 탄 채로. 화면은 /tmp/sw/dn_*.png. 지는 데 걸리는 시간도 본다
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const E=process.env,bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/dn_${n}.png`});await L.start(ev,W,{k:'f',i:10,lv:20,wep:'fangblade',arm:'drakemail'});
 const end=()=>ev(async()=>{S.hero.hp=1;for(let i=0;i<300&&B;i++){if(resShut)resShut(1);if(B){B.foes.forEach(f=>f.hp=0);S.hero.hp=Math.max(1,S.hero.hp);const b=pending&&[...pending.children].find(b=>/도망|공격|다음/.test(b.textContent));if(b)b.click()}await new Promise(r=>setTimeout(r,60))}mode='map';ui();idle()});
 const A=[['hero','hide'],['hero2','bone'],['hero3','drakemail'],['hero4','sunmail'],['hero5','galeplate']];
 for(const[h,arm]of A){if(E.ONLY&&!E.ONLY.includes(h))continue;await ev(async([h,arm])=>{await heroSet(h);if(!S.eq.arm.includes(arm))S.eq.arm.push(arm);S.hero.arm=arm;healAll();S.ao.bt=0;wearMe()},[h,arm]);await W(2500);await ev(()=>{wearMe();battle([mk('dodomong_f',3)],false,{id:'t_'+Math.random(),test:1,soft:1})});await W(3500);ck(h+' 그림이 왔다',await ev(()=>DN40.has(S.hero)),await ev(()=>PAL.k));await ev(()=>{S.hero.hp=0});for(const[n,t]of[['1',90],['2',230],['3',700]]){await W(t);await sh(h+'_'+n)}await end();await W(600)}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
