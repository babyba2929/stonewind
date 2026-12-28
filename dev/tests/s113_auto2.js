// 자동 사냥용/포획용: 단추, 창, 1레벨 포획, 다른 상대 먼저 치기
module.exports=async(ev,p,W)=>{await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.hea=1;S.fl.eas=1;S.pets=[mk('leaf',12)];S.act=0;S.q=2;S.ao={sk:1,herb:1,tame:0,bt:0};S.hero.lv=12;S.map='grass';healAll();S.bs=1});
 await p.evaluate(()=>0);const btn=()=>p.evaluate(()=>{const r=document.getElementById('auto').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,document.getElementById('auto').textContent]});
 const go=(ids,lv)=>ev(([ids,lv])=>{window.__r=0;S.safe=0;const f=ids.map((k,i)=>mk(k,lv[i]));window.__f=f;(async()=>{__r=await battle(f,false,{noenc:1})})()},[ids,lv]);
 const end=async()=>{for(let i=0;i<160&&!(await ev(()=>__r&&!B));i++){await W(250);await ev(()=>{const x=document.querySelector('#win button');if(x&&!$('win').hidden&&!document.querySelector('.au2'))x.click()})}};
 // 전투 중에 단추를 눌러 고르기
 await go(['pond','ppul','leaf'],[1,9,8]);for(let i=0;i<50&&!(await ev(()=>!!pending));i++)await W(200);
 let b=await btn();await p.mouse.click(b[0],b[1]);await W(500);await p.screenshot({path:'/tmp/sw/au_pick.png'});console.log('창',await p.evaluate(()=>[...document.querySelectorAll('.au2 button')].map(b=>b.textContent).join(' | ')));
 await ev(()=>{window.__L=[];const h=autoHero,q=autoPet;autoHero=al=>{const a=h(al);__L.push('주인공 '+a.t+' '+(a.tg&&a.tg.id||''));return a};autoPet=(x,al)=>{const a=q(x,al);__L.push('펫 '+a.t+' '+(a.tg&&a.tg.id||''));return a}});
 await ev(()=>{window.__m=capRate;});await p.evaluate(()=>document.querySelectorAll('.au2 button')[1].click());await W(900);console.log('단추',(await btn())[2]);await p.screenshot({path:'/tmp/sw/au_on.png'});
 await end();console.log(await ev(()=>__L.join(' / ')));console.log('결과',await ev(()=>__r+' 펫 '+S.pets.map(q=>q.id+q.lv)));
 // 사냥용: 1레벨도 그냥 친다
 await ev(()=>{__L.length=0;S.ao.cap=0;healAll()});await go(['pond','ppul'],[1,3]);await end();console.log('사냥용',await ev(()=>__L.join(' / ')+' → '+__r+' 펫 '+S.pets.length));
 // 포획용 + 다섯 마리
 await ev(()=>{__L.length=0;S.ao.cap=1;while(S.pets.length<5)S.pets.push(mk('leaf',5));healAll()});await go(['pond'],[1]);await end();console.log('가득',await ev(()=>__L.join(' / ')+' → '+__r+' 펫 '+S.pets.length));
 // 지도에서 단추
 await ev(()=>{S.ao.bt=0;S.pets.length=2;ui()});await W(500);b=await btn();console.log('지도 단추',b[2],await ev(()=>S.map+' '+mode+' '+!!MAPS[S.map].enc));await p.mouse.click(b[0],b[1]);await W(500);await p.screenshot({path:'/tmp/sw/au_map.png'});await p.evaluate(()=>document.querySelectorAll('.au2 button')[0]?.click());await W(700);console.log('지도 고른 뒤',(await btn())[2],await ev(()=>AUTO.on+' '+S.ao.cap+' '+mode));await p.mouse.click(b[0],b[1]);await W(300);console.log('다시 누르면',(await btn())[2])};
