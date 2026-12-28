// 부족 명성과 펫 탑승서: 새 게임에서 못 타는지, 명성이 오르면 알려 주는지, 조련사에게 자동으로 가서 받기, 등급마다 탈 수 있는 펫, 명성 창, 예전 저장(OLD=1)
module.exports=async(ev,p,W)=>{const shot=n=>p.screenshot({path:`/tmp/sw/lic_${n}.png`}),wait=async(f,ms=20000)=>{const t=Date.now();while(Date.now()-t<ms){if(await ev(f))return true;await W(120)}return false};
 const J=async(t,f)=>console.log(t,JSON.stringify(await ev(f))),click=(re,sel='#win')=>ev(([re,sel])=>{const b=[...document.querySelectorAll(sel+' button')].find(b=>new RegExp(re).test(b.textContent)&&!b.disabled);if(b)b.click();return!!b},[re,sel]);
 if(process.env.OLD){await W(3200);await J('예전 저장',()=>({ride:S.ride,rl:S.fl.rl,fm:S.fl.fm,fame:fame(),rank:fameName(),list:fameList(),lv:S.hero.lv,ready:licReady(),toast:$('toast').hidden?'':$('toast').textContent,sh:$('sh').textContent}));await shot('old');return}
 await ev(()=>{S.pets=[mk('lion_green',6),mk('fang',6),mk('silverhorn',6),mk('ppul',6)];for(const q of S.pets)S.dex[q.id]=1;S.act=0;S.hero.lv=6;S.bw=20;S.q=1;const f=landNear(...wpt(WD.start));S.x=S.fx=f[0];S.y=S.fy=f[1];S.map=zkey(S.x,S.y);S.safe=999;S.fl.fm={r:0,g:{},v:0};idle()});await W(400);
 await J('명성 40',()=>({fame:fame(),rank:fameName(),btn:$('a2').textContent,ok:S.pets.map(q=>rideOK(q.id)),ready:licReady()}));
 await ev(()=>{sys(rideToggle)});await W(500);await shot('0far_no');await click('명성 올리는 법');await W(500);await shot('1fame');await click('닫기');await W(300);
 await ev(()=>{S.bw=31;idle()});await W(1000);await J('명성 51',()=>({fame:fame(),rank:fameName(),ready:licReady(),line:sideLines()[0],qi:$('qi').textContent,mark:[...marks()].filter(m=>/조련사/.test(m[0])),toast:$('toast').textContent}));await shot('2up');
 await ev(()=>{sys(rideToggle)});await W(400);await shot('3far_yes');await click('조련사에게 가기');
 console.log('조련사 앞 창',await wait(()=>!$('win').hidden&&[...$('win').querySelectorAll('button')].some(b=>b.textContent=='받기'&&!b.disabled),40000));await shot('4trainer');await click('^받기$');await W(300);await shot('5got');await click('^닫기$');await W(500);
 await J('받은 뒤',()=>({rl:licS(),mode,ok:S.pets.map(q=>q.id+':'+rideOK(q.id)),btn:$('a2').textContent}));
 await ev(()=>{sys(rideToggle)});await W(2600);await J('타기',()=>[S.ride,$('a2').textContent]);await ev(()=>{S.ride=false;S.bw=1200;idle()});await W(800);await shot('6rank');
 await ev(()=>{sys(fameOpen)});await W(400);await shot('7fame3');console.log('선물',await click('선물 받기'));await W(300);await J('선물 뒤',()=>({g:S.fl.fm.g,sh:S.sh,big:S.inv.big}));await click('닫기');await W(300);
 await ev(()=>{sys(async()=>{await licWin('조련사')})});await W(300);await click('^받기$');await W(200);await click('^받기$');await W(300);await shot('8all');await J('모두 받음',()=>({rl:licS(),ok:S.pets.map(q=>q.id+':'+rideOK(q.id))}))
};
