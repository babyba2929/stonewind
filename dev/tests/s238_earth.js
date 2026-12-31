// 땅의 부족 손님 이야기(e11~): 바람의 이야기를 끝낸 저장이 자동으로 배를 타고 뿌리터에 와서 made 까지. 손님이 아닌 저장(땅에서 태어남)은 그대로인지. FROM=몇째부터 LV=레벨 TO=몇째까지, N=8 ID=e28,e36 이면 그 싸움만 여덟 번씩. 화면은 /tmp/sw/e1_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const E=process.env,bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/e1_${n}.png`}),N=+E.N||0,FR=+E.FROM||0,LV=+E.LV||45,GR=v=>v>=59?{wep:'skyspear',arm:'starmail',acc:'starring',hat:'fossil',shoe:'fossil'}:v>=56?{wep:'staraxe',arm:'starmail',acc:'fossilfang',hat:'fossil',shoe:'fossil'}:v>=54?{wep:'staraxe',arm:'fossilmail',acc:'fossilfang',hat:'fossil',shoe:'fossil'}:v>=51?{wep:'fossilblade',arm:'fossilmail',acc:'aurorafeather',hat:'fossil',shoe:'fossil'}:{wep:'fossilblade',arm:'auroramail',acc:'aurorafeather',hat:'fur',shoe:'fur'},G=GR(LV);
 if(N){for(const id of(E.ID||'').split(',')){const i=await ev(id=>ES40.list.findIndex(q=>q.id==id),id),lv=await ev(i=>ES40.list[i].lv,i);await L.start(ev,W,{k:'e',i,lv:+E.LV||lv,...GR(+E.LV||lv)});await L.rate(ev,p,W,id,N)}return}
 if(!FR){await L.start(ev,W,{k:'e',i:0,lv:LV,...G});ck('자료의 물건이 모두 있다',await ev(()=>[...ES40.list,...ES40.side].flatMap(q=>[...(q.rw.gear||[]),...(q.to||[]).flatMap(t=>t[2].gear||[])]).every(([t,k])=>GT[t]&&GT[t][k])));ck('손님에게는 짐승이 45~48',await ev(()=>MAPS.ea_hill.enc.lv.join()=='45,48'));
  await ev(()=>{S.fl.tr='e'});ck('땅에서 태어난 저장은 그대로',await ev(()=>MAPS.ea_hill.enc.lv.join()=='1,3'&&TR39.e.N.fr_oni.hide()&&TR39.e.N.ea_dodam.hide()&&!ST40.e.Q()&&MAPS.ea_hill.exits.find(e=>e.to=='ea_vale').lk()!==false));
  await L.start(ev,W,{k:'a',i:21,lv:LV,...G});await ev(()=>{S.fl.w2=99;idle();aqUI()});ck('다음 할 일은 배',await ev(()=>/뿌리터로/.test(goal())),await ev(()=>goal()))}
 else await L.start(ev,W,{k:'e',i:FR,lv:LV,...G});
 const seen={};let k=0;const M=Math.min(+E.TO||99,await ev(()=>ES40.list.findIndex(q=>q.id==ES40.made)+1));
 const r=await L.auto(ev,p,W,{until:`S.fl.e2>=${M}&&mode=="map"`,stuck:200,see:async s=>{const t=s.q.slice(0,3)+s.s+(s.dlg?s.dlg.slice(0,9):'');if(s.dlg&&!seen[t]){seen[t]=1;await sh('s'+String(++k).padStart(3,'0')+'_'+s.q.slice(0,3))}}});
 ck('자동으로 끝까지',!r.stuck);ck('퀘스트 칸을 한두 번만 눌렀다',r.tap<=2,r.tap);const b=r.filter(q=>q[2]=='win'||q[2]=='lose');console.log('  싸움',b.length,'짐',b.filter(q=>q[2]=='lose').length);await ev(()=>{if(AQ.on)aqStop()});await W(1500);await sh('end');
 console.log('  ',JSON.stringify(await ev(()=>({lv:S.hero.lv,땅:S.map,장비:[S.hero.wep,S.hero.arm],할일:goal(),느낌표:[...marks()].join(' ')}))));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
