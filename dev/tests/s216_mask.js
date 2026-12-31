// 불의 부족 1장 끝: 재 가면과 1대1(f15), 끝나는 장면(자루, 돌그릇, 떠나기), 이벤트 창과 「사냥꾼 파티와 겨루기」 배우기. N=8 이면 1대1만 여덟 번 돌려 이긴 비율을 잰다. 화면은 /tmp/sw/mk_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/mk_${n}.png`}),N=+process.env.N||0;
 if(N){await L.start(ev,W,{i:4,lv:10});await L.rate(ev,p,W,'f15',N);await L.start(ev,W,{i:4,lv:9});await L.rate(ev,p,W,'f15',N);await L.start(ev,W,{i:0,lv:7});await L.rate(ev,p,W,'f11',N);return}
 await L.start(ev,W,{i:4,lv:10});const seen={};let k=0;
 const r=await L.auto(ev,p,W,{until:'S.fl.f2>=5&&S.fl.gd.tm&&!B&&mode=="map"&&$("win").hidden',see:async s=>{if(s.map=='fr_ash'&&s.dlg){const t=s.dlg.slice(0,9);if(!seen[t]){seen[t]=1;await sh('t'+String(++k).padStart(2,'0'))}}const b=await ev(()=>B&&B.title!=0&&B.foes.some(u=>u.hk)?[B.foes.map(u=>u.hp),(u=>{const b=bx(u),k=b.at?now()-b.at:-1;return u.hp<=0?'무릎':k>=130&&k<330?'들기':k>=330&&k<560?'치기':'서기'})(B.foes[1])]:null);if(b&&!seen[b[1]]){seen[b[1]]=1;await sh('b_'+b[1])}},gd:async g=>{await sh('g_'+g.replace(/[ !]/g,''))}});
 ck('자동으로 재 가면을 만나 이긴다',!r.stuck&&await ev(()=>S.fl.f2>=5));ck('이벤트 메뉴가 열린다',await ev(()=>!!S.fl.mo.event));ck('겨루기까지 배운다',await ev(()=>!!S.fl.gd.evt&&!!S.fl.gd.tm));ck('장비를 받는다',await ev(()=>S.eq.wep.includes('blade')));
 await W(800);await sh('end');console.log(await ev(()=>JSON.stringify({lv:S.hero.lv,목표:goal(),메뉴:MENU38.filter(m=>!m.on||m.on()).map(m=>m.t)})));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
