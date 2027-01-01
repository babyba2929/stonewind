// 반지 여러 개, 팔기, 어렵게 얻기 (추가할 일 0-51, 0-52, 0-53). 화면 /tmp/sw/rn_*.png (VW=740 VH=342 로도 본다)
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/rn_${n}.png`}),G={wep:'moonblade',arm:'galeplate',acc:'steamshell',hat:'fur',shoe:'fur'};
 const C=async(q,re)=>{const r=await ev(([q,re])=>{const b=[...$('win').querySelectorAll(q)].find(b=>!re||new RegExp(re).test(b.innerText));if(!b)return'없다';if(b.disabled)return'흐림';b.click();return 1},[q,re]);await W(110);return r},T=q=>ev(q=>{const e=$('win').querySelector(q);return e?e.innerText.replace(/\s+/g,' ').trim():null},q);
 await L.start(ev,W,{i:3,lv:14,...G,map:['fr_vil',21,23]});await ev(()=>{S.rings=['heal','smash'];delete S.ringx;delete S.fl.rgs;S.hero.rg=['heal','smash'];S.sh=20000;S.mat.ore=40;idle()});await W(400);
 // 상점: 가진 것도 산다
 await ev(()=>{STO40.t='';sys(storeWin)});await W(300);await C('.tabs button','^반지');await sh('buy');ck('상점에 「가지고 있다」가 없다',!/가지고 있다/.test(await ev(()=>$('win').innerText)));ck('가진 수 1',/가진 수 1/.test(await T('.i38.on')),await T('.i38.on'));
 ck('또 산다',await C('.ac button','사기')==1);ck('수가 둘, 종류는 그대로',await ev(()=>RG40.cnt('smash')==2&&S.rings.length==2&&S.sh==17000),await ev(()=>[S.rings,S.ringx,S.sh]));
 const x=await ev(()=>{const a=$('win').querySelector('.xbtn').getBoundingClientRect(),b=$('win').querySelector('.dt38').getBoundingClientRect();return[Math.round(a.left),Math.round(a.bottom),Math.round(b.right),Math.round(b.top)]});ck('닫기가 오른쪽 칸에 걸치지 않는다',x[1]<=x[3]||x[0]>=x[2],x);
 // 팔기
 await C('.tabs button','^팔기');await sh('sell');const s0=await ev(()=>[...$('win').querySelectorAll('.i38')].map(e=>e.innerText.replace(/\s+/g,' ')));ck('팔기 탭에는 가진 반지만',s0.length==2&&/장착 중/.test(s0[0])&&/×2/.test(s0[1])&&/1,200/.test(s0[1]),s0);
 await C('.i38','강타');ck('남는 것을 판다',await C('.ac button','팔기')==1&&await ev(()=>RG40.cnt('smash')==1&&S.sh==18200),await ev(()=>[S.rings,S.ringx,S.sh]));await C('.i38','강타');ck('낀 하나는 못 판다',await C('.ac button','팔 수')=='흐림');
 await ev(()=>{RG40.off('smash')});await C('.tabs button','^소모품|^재료');await C('.tabs button','^팔기');await C('.i38','강타');await C('.ac button','팔기');await sh('last');ck('마지막 하나는 묻는다',/마지막 하나/.test(await T('.dt38'))&&await ev(()=>RG40.has('smash')));await C('.ac button','취소');ck('취소하면 그대로',await ev(()=>RG40.has('smash')));await C('.i38','강타');await C('.ac button','팔기');await C('.ac button','^판다');ck('팔린다',await ev(()=>!RG40.has('smash')&&S.sh==19400),await ev(()=>S.sh));
 await ev(()=>{$('win').querySelector('.xbtn').click()});await W(700);await ev(()=>idle());await W(300);ck('판 반지가 도로 생기지 않는다',await ev(()=>!RG40.has('smash')));
 const pr=await ev(()=>Object.fromEntries(RG40.L.map(r=>[r.k,RG40.price(r.k)])));ck('파는 값',pr.heal<=500&&pr.smash==1200&&pr.sweep==2400&&['mirror','sleep','stone','healall'].every(k=>pr[k]==2000),pr);
 // 마을 상점
 await ev(()=>{S.ringx={heal:2};S.rings=['heal','sweep'];S.hero.rg=['heal',null];sys(()=>shop34(Object.keys(V34.shop)[0]))});await W(300);await C('.tabs button','^팔기');const v0=await ev(()=>[...$('win').querySelectorAll('.i38,.slot')].map(e=>e.innerText.replace(/\s+/g,' ')).filter(t=>/반지/.test(t)));ck('마을 상점의 팔기에도 반지',v0.length==2,v0);await C('.i38,.slot','회복 반지');await sh('vil');const m0=await ev(()=>S.sh);await C('.ac button','^팔기');ck('마을에서 판다',await ev(()=>RG40.cnt('heal')==2)&&await ev(()=>S.sh)>m0);await C('.i38,.slot','휩쓸기');await C('.ac button','^팔기');ck('마을에서도 마지막은 묻는다',await ev(()=>RG40.has('sweep')));await C('.ac button','^팔기');ck('한 번 더 누르면 판다',await ev(()=>!RG40.has('sweep')));await ev(()=>{$('win').querySelector('.xbtn').click()});await W(300);
 // 제작, 가방, 반지 창
 await ev(()=>{sys(craftWin)});await W(300);await C('.tabs button','^반지');await C('.i38','회복');await sh('craft');const c=await T('.dt38');ck('회복도 또 만든다',/강화석/.test(c)&&/만들기 \(200\)/.test(c)&&/가진 수 2/.test(c),c);await C('.ac button','만들기');await W(2900);ck('만들면 수가 는다',await ev(()=>RG40.cnt('heal')==3),await ev(()=>S.ringx));ck('바로 장착했다고 하지 않는다',!/바로 장착/.test(await T('.dt38')));await ev(()=>{$('win').querySelector('.xbtn').click()});await W(300);
 await ev(()=>{sys(()=>bagWin('ring'))});await W(300);await sh('bag');ck('가방에 ×3',/×3/.test(await T('.i38')));await ev(()=>{$('win').querySelector('.xbtn').click()});await W(300);
 ck('두 칸에 같은 것은 못 낀다',await ev(()=>{RG40.put('heal',1);return S.hero.rg.filter(k=>k=='heal').length==1}));
 // 저절로 주는 것은 회복과 강타뿐
 ck('저절로 주는 것',await ev(()=>{const f=S.fl.rgs;delete S.fl.rgs;S.hero.lv=60;const q=RG40.due();S.fl.rgs=f;return q.every(k=>k=='heal'||k=='smash')&&q.length==2}));
 // 이야기의 상에 반지가 남지 않았다
 const st=await ev(()=>{const o=[];for(const k in ST40)if(ST40[k]&&ST40[k].L)for(const q of ST40[k].L){if(q.rw&&q.rw.ring)o.push(k+q.id);if(q.rs&&!(q.rw&&q.rw.mat))o.push(k+q.id+'말')}return o});ck('이야기의 상에 반지가 없다',!st.length,st);
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
