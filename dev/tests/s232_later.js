// 불의 이야기에서 열리는 배우기(이벤트, 겨루기, 사냥터, 강화, 결투장)를 자동 진행으로: 창이 저절로 열리지 않고 손가락을 기다리는지. s209_watch 를 이어서 쓴다. FROM=4 (f15), TO=16
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const E=process.env,F=+E.FROM||4;await L.start(ev,W,{i:F,lv:+E.LV||13,wep:'spear',arm:'hide',acc:'fern'});await ev(()=>{for(const k of['evt','tm','hg','enh','duel','fly'])delete S.fl.gd[k];S.fl.mo={craft:1,chat:1};delete S.fl.tmo;delete S.fl.hgw;delete S.fl.f2o;S.enh={};delete S.fl.dl;save();idle();aqStart()});
 Object.assign(E,{CONT:'1',AQM:'1',BOOST:'1',MAX:E.MAX||'1500',HUM:E.HUM||'300',TAG:'lt',UNTIL:`S.fl.f2>=${+E.TO||16}&&(!GD39.now()||S.fl.gd.duel)&&mode=="map"&&!B`});await require('./s209_watch.js')(ev,p,W)};
