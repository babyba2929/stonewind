// 이벤트 창: 탭마다 그림이 나오는지, 받으면 큰 그림이 뜨는지, 스톤이 그림으로 바뀌는지
module.exports=async(ev,p,W)=>{const T=process.env.TAG||'',shot=n=>p.screenshot({path:`/tmp/sw/ev_${T}${n}.png`});
 await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.c3tip=S.fl.n4tip=S.fl.c4tip=1;S.q=6;S.ch=12;S.bw=300;S.sh=12345;S.fl.an=3;S.fl.ad=1;S.hero.lv=16;S.fl.lg5=1;S.fl.wl='dino_blue';S.fl.es_crest=1;S.pets=[mk('lion_green',30)];healAll();hud();S.safe=9999;idle()});await W(800);await shot('map');
 for(const k of['d','e','a','g','c']){await ev(k=>{sys(()=>eventWin(k))},k);await W(700);await shot(k);if(k=='a'){await ev(()=>{[...document.querySelectorAll('#win .ad button')][0].click()});await W(700);await shot('a2');await ev(()=>document.querySelector('#win .gotb button').click());await W(300);await shot('a3')}await ev(()=>document.querySelector('#win .xbtn').click());await W(300)}
 await ev(()=>{rwd({sh:300,mat:[['ore',3]],item:[['herb',2]],pet:[['lion_red',1]]})});await W(500);await shot('got');await W(300);
 await ev(()=>{const n=MAPS[S.map].npcs.find(n=>/상인/.test(n.n));sys(()=>n.f())});await W(700);await shot('shop');console.log(await ev(()=>document.querySelectorAll('img.stic').length))};
