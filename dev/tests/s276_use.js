// 상대가 노리는 쪽(0-97)과 물건 이어 쓰기(0-98. v38_use.js). 화면 /tmp/sw/use_*.png
module.exports=async(ev,p,W)=>{await W(3000);const R=[],ok=(t,v,x='')=>{R.push(v);console.log((v?'좋음 ':'!! ')+t+(x!==''?' '+(typeof x=='string'?x:JSON.stringify(x)):''))},sh=n=>p.screenshot({path:`/tmp/sw/use_${n}.png`});
 // 노리는 몫: 일곱이 서 있을 때, 둘일 때
 const q=await ev(()=>{const f=n=>{const L=[...Array(n)].map((_,i)=>({hp:100+i*10,i}));let c=0;for(let k=0;k<20000;k++)if(foeTg(L).i==0)c++;return c/200};return[f(7),f(2)]});ok('일곱일 때 27%, 둘일 때 57%',Math.abs(q[0]-27.1)<2&&Math.abs(q[1]-57.5)<2,q);
 await ev(async()=>{window.GDOFF=1;S.intro=true;S.q=9;S.fl.hcs=S.fl.hea=S.fl.mu38=S.fl.gl2=1;S.fl.b82=0;S.hero.lv=30;S.hero.a=[40,30,20,5];S.pets=['mungsil_e','neukdae_f','lion_gold','dolmari_a','bamtol_f'].map(k=>mk(k,30)).filter(Boolean);S.pets[1].fgt=1;S.act=2;S.ride=false;healAll();S.hero.hp=20;S.pets[0].hp=30;S.inv={herb:38,honey:3,elixir:2,big:1,meat:2};save();hud();mode='map';ui();bagWin('bag')});await W(700);
 const use=n=>ev(n=>{const w=$('win'),i=[...w.querySelectorAll('.i38')].find(b=>b.textContent.startsWith(n));if(!i)return 0;i.click();[...w.querySelectorAll('.ac button')].find(b=>b.textContent=='사용').click();return 1},n),st0=()=>ev(()=>({n:$('win').querySelector('.uh98 em')?.textContent,h:$('win').querySelector('h2').textContent,hp:[S.hero.hp,...S.pets.map(p=>p.hp)],g:[...$('win').querySelectorAll('.g38 .go')].map(e=>e.textContent)})),hit=(i,k=1)=>ev(([i,k])=>{const b=$('win').querySelectorAll('.ug98 .g38')[i];for(let n=0;n<k;n++)b.click()},[i,k]);
 await use('약초');await W(500);await sh('a');let s=await st0();ok('창 제목과 남은 수',s.h=='누구에게 사용할까?'&&s.n=='38개',s);
 await hit(0);await W(160);await sh('b');s=await st0();ok('창이 그대로, 체력이 찬다',s.hp[0]==60&&s.n=='37개',s);
 await hit(0,10);await W(120);s=await st0();const m=await ev(()=>st(S.hero).mhp);ok('가득 차면 더 눌러도 줄지 않는다',s.hp[0]==m&&s.g[0]=='체력 가득'&&+s.n.slice(0,-1)==37-Math.ceil((m-60)/40),[m,s.n]);
 const n0=s.n;await hit(2,5);s=await st0();ok('가득 찬 펫은 안 눌린다',s.n==n0);await hit(1,3);await W(250);await sh('c');
 await ev(()=>{const b=[...$('win').querySelectorAll('button')].find(b=>b.textContent=='뒤로');b.click()});await W(200);ok('뒤로는 가방',await ev(()=>/^가방/.test($('win').querySelector('h2').textContent)));
 await ev(()=>{S.pets[0].hp=10;S.pets[3].hp=10;});await use('큰 약초');await W(200);await hit(1);await W(200);s=await st0();ok('하나 남은 것을 쓰면 「다 썼다」, 창은 그대로',s.n=='0개'&&s.g[4]=='다 썼다'&&s.g[0]=='체력 가득',s.g);await sh('d');
 await ev(()=>{[...$('win').querySelectorAll('button')].find(b=>b.textContent=='뒤로').click()});
 // 탄 채로
 await ev(()=>{licS().g=3;S.ride=true;S.act=2;S.pets[2].hp=20;S.hero.hp=40;hud()});await use('약초');await W(200);await hit(0);await W(150);s=await st0();ok('탄 채로 나를 고르면 탄 펫도 찬다',s.hp[0]>40&&s.hp[3]>20,s.hp);await sh('e');
 await ev(()=>{[...$('win').querySelectorAll('button')].find(b=>b.textContent=='뒤로').click()});const mt=await ev(()=>ITEM.meat&&ITEM.meat.n);if(mt){await use(mt);await W(150);await hit(1);await W(150);await sh('f');ok('먹이',await ev(()=>S.inv.meat==1),mt);await ev(()=>{[...$('win').querySelectorAll('button')].find(b=>b.textContent=='뒤로').click()})}
 const over=await ev(()=>{const w=$('win');return w.scrollWidth-w.clientWidth});await ev(()=>$('win').querySelector('.xbtn').click());
 // 전투의 아이템 창
 await ev(()=>{S.ao.bt=0;S.hero.hp=60;const f=[mk('fang',20)];f[0].w=1;f[0].hp=st(f[0]).mhp;battle(f,false,{})});for(let i=0;i<40&&!await ev(()=>!!pending&&[...pending.children].some(b=>/^아이템/.test(b.textContent)));i++)await W(200);await ev(()=>[...pending.children].find(b=>/^아이템/.test(b.textContent)).click());await W(300);await ev(()=>[...pending.children].find(b=>/^약초/.test(b.textContent)).click());await W(350);await sh('g');ok('전투: 위에 그림과 남은 수, 단추 차례 그대로',await ev(()=>!!$('btns').querySelector('.uh98 em')&&/^(나루|[가-힣]+)/.test(pending.children[0].textContent)&&!pending.children[0].classList.contains('uh98')),await ev(()=>$('btns').querySelector('.uh98').textContent));
 await ev(()=>{pending.children[0].click()});await W(900);ok('골라서 쓰인다',await ev(()=>S.inv.herb)<38,await ev(()=>S.inv.herb));
 console.log(R.every(Boolean)?'모두 좋음':'안 되는 것이 있다')};
