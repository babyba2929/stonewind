// 배우기의 초대: 시험용을 끈 채 뽑기가 가장 나쁠 때도 들어오는지, 배운 뒤에는 거절도 하는지
module.exports=async(ev,p,W)=>{console.log('스위치',await ev(()=>CRD.test));await ev(()=>{window.HERO_OFF=1;S=fresh();save();boot()});await W(1500);for(let i=0;i<12;i++){await ev(()=>{if(pending)pending.children[0].click()});await W(120)}
 await ev(()=>{const F=S.fl;F.gl=F.gl2=1;F.tr='w';F.f0=5;F.st0=1;F.gdq=1;S.hero.lv=5;S.pets=[mk(TR39.w.pet,5)];S.pets[0].fgt=1;F.gd={aq:1};const L=GD39.L2;for(let i=0;i<5;i++)for(const k of L['f'+i]||[])F.gd[k]=1;F.hs39=2;F.gdk=1;S.tips={move:1,mark:1,wild:1,fight:1,tame:1,pet:1,level:1,low:1,skill:1,ride:1,auto:1};save();FR39.go('wa_vil',18,23,'물너울',null)});await W(4500);
 console.log('배우는 것',await ev(()=>(GD39.cur()||{}).k),'꼭 받기',await ev(()=>LRN39.sure()));
 const near=()=>ev(()=>{const a=CRW.act.find(a=>!CRW.inP(a.i)&&Math.abs(CRW.lvOf(a.i)-S.hero.lv)<=4);return a?a.i:-1});let i=-1;for(let k=0;k<20&&i<0;k++){i=await near();await W(500)}
 await ev(i=>{window.__R=Math.random;Math.random=()=>.0001+0;hunterWin(i)},i);await W(700);console.log('창',await ev(()=>$('win').textContent.replace(/\s+/g,' ').slice(0,260)));await p.screenshot({path:'/tmp/sw/pt1.png'});
 await ev(()=>{Math.random=()=>.9999;[...$('win').querySelectorAll('button')].find(b=>/초대/.test(b.textContent)).click()});await W(600);await ev(()=>{Math.random=__R});await W(3000);
 console.log('들어온 수',await ev(()=>CRW.ps().length),'다음',await ev(()=>(GD39.cur()||{}).k+' '+LRN39.sure()));
 console.log('배운 뒤 받아 줄 확률',await ev(()=>{const a=CRW.act.find(a=>!CRW.inP(a.i)&&Math.abs(CRW.lvOf(a.i)-S.hero.lv)<=4);return a?CRW.odds(a.i):'없음'}))}
