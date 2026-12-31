// 바람의 부족 손님 이야기 1장(w11~w16): 불의 이야기를 끝낸 저장이 자동으로 배를 타고 바람재에 와서 끝까지. 손님이 아닌 저장(바람에서 태어남)은 그대로인지. N=8 이면 싸움만 여덟 번씩. 화면은 /tmp/sw/w1_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/w1_${n}.png`}),N=+process.env.N||0,G={wep:'galespear',arm:'drakemail',acc:'steamshell',hat:'horn',shoe:'horn'};
 if(N){for(const[id,i,lv]of[['w16',5,34]]){await L.start(ev,W,{k:'a',i,lv,...G,arm:'galeplate'});await L.rate(ev,p,W,id,N)}return}
 // 바람에서 태어난 저장: 짐승은 1~3레벨, 온이와 산들은 없다
 await L.start(ev,W,{k:'a',i:0,lv:30,...G});ck('손님에게는 짐승이 30~33',await ev(()=>MAPS.ai_hill.enc.lv.join()=='30,33'&&MAPS.ai_hill.enc.t.some(e=>e[0]=='sutneogul_a')));
 await ev(()=>{S.fl.tr='a'});ck('바람에서 태어난 저장은 그대로',await ev(()=>MAPS.ai_hill.enc.lv.join()=='1,3'&&TR39.a.N.fr_oni.hide()&&TR39.a.N.ai_sandeul.hide()&&!ST40.a.Q()&&!(MAPS.ai_hill.exits.find(e=>e.to=='ai_cliff').lk()===false)));
 // 불의 이야기를 막 끝냈다: 배 → 바람재 → w16 까지
 await L.start(ev,W,{i:27,lv:30,...G});await ev(()=>{for(const k of['evt','tm','hg','enh','duel'])S.fl.gd[k]=1;S.fl.mo.event=S.fl.mo.ground=S.fl.mo.duel=1;S.fl.tmo=1;idle()});ck('다음 할 일은 배',await ev(()=>/바람재로/.test(goal())),await ev(()=>goal()));
 const seen={};let k=0,pic={};const M=await ev(()=>WS40.list.findIndex(q=>q.id==WS40.made)+1);
 const r=await L.auto(ev,p,W,{until:`S.fl.w2>=${Math.min(M,6)}&&mode=="map"`,stuck:200,see:async s=>{const t=s.q.slice(0,3)+s.s+(s.dlg?s.dlg.slice(0,9):'');if(s.dlg&&!seen[t]){seen[t]=1;await sh('s'+String(++k).padStart(2,'0'))}const b=await ev(()=>B&&B.foes.length>3?[B.round,!!B.won]:0);if(b){const q=b[1]?'끝':b[0]%4;if(!pic[q]){pic[q]=1;await sh('b_'+q)}}}});
 ck('자동으로 끝까지',!r.stuck);ck('퀘스트 칸을 한두 번만 눌렀다',r.tap<=2,r.tap);const b=r.filter(q=>q[2]=='win'||q[2]=='lose');console.log('  싸움',b.length,'짐',b.filter(q=>q[2]=='lose').length);await ev(()=>{if(AQ.on)aqStop()});await W(1500);await sh('end');
 console.log('  ',JSON.stringify(await ev(()=>({lv:S.hero.lv,땅:S.map,장비:[S.hero.wep,S.hero.arm],할일:goal(),느낌표:[...marks()].join(' ')}))));
 await ev(async()=>{mode='talk';await FR39.go('ai_vil',22,18,'',null);mode='map';ui()});await W(1600);await sh('vil');
 await ev(async()=>{mode='talk';await FR39.go('ai_hill',32,21,'',null);mode='map';ui();S.safe=1e6});await W(1600);await sh('fence');
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
