// 불의 부족 2장 나머지(f27~f2b): 쓰러진 나무 치우기, 가면을 벗는 가람, 세 무리와 다시 데워지는 샘, 큰 개골이, 가람과 1대1. 사이에 사냥터(f23 뒤)·강화(f24 뒤)·결투장(f2b 뒤)을 배운다. N=8 이면 싸움만 여덟 번씩 돌려 이기는 비율. 화면은 /tmp/sw/gr_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/gr_${n}.png`}),N=+process.env.N||0,done=()=>ev(()=>{for(const k of['evt','tm','hg','enh','duel'])S.fl.gd[k]=1;S.fl.mo.event=S.fl.mo.ground=S.fl.mo.duel=1;S.fl.tmo=1;idle()});
 const gear={17:{wep:'fangblade',arm:'drakemail',acc:'warmcharm'},19:{wep:'fangblade',arm:'drakemail',acc:'warmcharm'},20:{wep:'fangblade',arm:'drakemail',acc:'steamshell'}};
 if(N){for(const[id,i,lv]of[['f28',12,17],['f2a',14,19],['f2b',15,20]]){await L.start(ev,W,{i,lv,...gear[lv],hat:'horn'});await done();await L.rate(ev,p,W,id,N)}return}
 // 배우기 셋
 await L.start(ev,W,{i:8,lv:12,wep:'blade'});await ev(()=>{S.fl.gd.evt=S.fl.gd.tm=1;S.fl.mo.event=1;S.fl.tmo=1;idle()});ck('강화 탭은 아직 없다',await ev(()=>!crTabs().some(t=>t[0]=='enh')));
 let r=await L.auto(ev,p,W,{until:'S.fl.gd.hg&&S.map!="hg"&&frAt()&&mode=="map"&&!B',stuck:120,gd:async g=>{await sh('hg_'+g.replace(/[ !]/g,''))}});ck('f23 뒤: 사냥터를 배우고 돌아온다',!r.stuck,await ev(()=>S.map));
 await ev(()=>{S.fl.f2=9;S.fl.f2s=0;S.fl.f2p=0;S.mat.ore=2;S.sh=900;save();idle();aqUI()});r=await L.auto(ev,p,W,{until:'S.fl.gd.enh&&mode=="map"&&$("win").hidden',gd:async g=>{await sh('en_'+g.replace(/[ !]/g,''))}});ck('f24 뒤: 강화를 배운다',!r.stuck&&await ev(()=>Object.values(S.enh).some(v=>v>0)));
 // 이야기
 await L.start(ev,W,{i:11,lv:16,wep:'fangblade',arm:'scale',acc:'warmcharm',hat:'horn',map:['fr_wood',30,19]});await done();await ev(()=>{delete S.fl.gd.duel;delete S.fl.mo.duel});const seen={};let k=0;
 r=await L.auto(ev,p,W,{until:'S.fl.f2>=16&&S.fl.gd.duel&&mode=="map"&&!B&&$("win").hidden',stuck:150,see:async s=>{const t=s.q.slice(0,3)+s.s+(s.dlg?s.dlg.slice(0,8):'');if(s.dlg&&!seen[t]){seen[t]=1;await sh('s'+String(++k).padStart(2,'0'))}},gd:async g=>{await sh('du_'+g.replace(/[ !]/g,''))}});
 ck('자동으로 f2b 까지, 결투장까지 배운다',!r.stuck&&await ev(()=>S.fl.f2>=16&&!!S.fl.gd.duel));console.log('  다시 누름',r.tap);ck('상으로 받은 장비',await ev(()=>S.eq.arm.includes('drakemail')&&S.accs.includes('steamshell')&&S.eq.wep.includes('sunspear')));
 ck('다음 땅의 문은 아직 잠겨 있다',await ev(()=>!MAPS.fr_spring.exits[1].lk()));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
