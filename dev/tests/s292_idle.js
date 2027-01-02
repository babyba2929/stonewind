// 기다리는 동안 살아 있는 펫(0-111. v38_idle.js). 화면 /tmp/sw/id_*.png, 모은 것은 /tmp/sw/id/ 에 차례대로 (SEC=30 이면 그만큼 찍는다)
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const fs=require('fs'),ok=(n,v)=>console.log((v?'좋음':'**나쁨**')+' '+n),till=async(f,ms=20000)=>{const t=Date.now();while(Date.now()-t<ms){if(await ev(f))return true;await W(60)}return false};
 await L.start(ev,W,{k:'f',i:15,lv:60,wep:'g80',arm:'g80',pets:[['mammoth_gold',60]]});await W(3000);
 const ids=(process.env.IDS||'mammoth,neukdae_f,brownboar,wyvern,apricot_pig').split(',');
 await ev(async ids=>{for(const i of ids)await extNeed(i);S.ao.bt=0;healAll();mode='talk';battle(ids.map(i=>mk(i,58)),false,{soft:1,nc:1,area:'fr_wood'})},ids);await till(()=>B&&B.jt);
 const A=await (async()=>{const o={};for(let i=0;i<25;i++){const s=await ev(()=>B.foes.map(f=>{const b=bx(f);return b.ig?b.ig.L.map(e=>e[0]).join(''):''}).join('|'));if(s.replace(/\|/g,''))o[s]=1;if(i==4)await p.screenshot({path:'/tmp/sw/id_meet.png'});await W(60)}return Object.keys(o)})();ok('처음에 차례로 소리친다 '+A.slice(0,3),A.some(s=>/r/.test(s)));
 await till(()=>!!pending);await W(600);
 // 기다리는 동안: 그림판이 늘 조금씩 달라진다, 몸짓은 한 번에 하나
 fs.rmSync('/tmp/sw/id',{recursive:true,force:true});fs.mkdirSync('/tmp/sw/id',{recursive:true});await ev(()=>{B.i11.nx=performance.now()+300;window.__L=[];window.__t=setInterval(()=>{const n=B?[...B.foes,...B.pets].filter(f=>bx(f).ig).length:0;__L.push(n)},50)});
 const sec=+process.env.SEC||12,n=Math.round(sec*7);for(let i=0;i<n;i++){await p.screenshot({path:`/tmp/sw/id/${String(i).padStart(3,'0')}.png`});await W(70);if(i%14==9)await ev(()=>{if(B.i11.nx-performance.now()>2500)B.i11.nx=performance.now()+600})}
 const M=await ev(()=>{clearInterval(__t);return[Math.max(...__L),__L.filter(v=>v).length,__L.length]});ok('몸짓은 한 번에 하나 '+JSON.stringify(M),M[0]==1&&M[1]>5);
 // 지친 모습, 짝이 쓰러짐
 await ev(()=>{B.foes[1].hp=Math.ceil(st(B.foes[1]).mhp*.2);B.foes[3].hp=Math.ceil(st(B.foes[3]).mhp*.2);S.pets[0].hp=Math.ceil(st(S.pets[0]).mhp*.2)});await W(500);await p.screenshot({path:'/tmp/sw/id_low.png'});
 await ev(()=>{B.i11.nx=performance.now()+9e3;for(const f of B.foes)bx(f).ig=null;const f=B.foes[4];f.hp=0;bx(f).dt=performance.now()});await W(330);await p.screenshot({path:'/tmp/sw/id_fell1.png'});const f1=await ev(()=>B.foes.filter(f=>f.hp>0&&bx(f).ig).length);await W(330);await p.screenshot({path:'/tmp/sw/id_fell2.png'});ok('곁의 짝이 움찔한다 '+f1,f1==1);
 // 움직이면 끊긴다
 const c=await ev(()=>{const u=B.foes[0],b=bx(u);IDL.M;b.ig={t0:performance.now(),L:[['r',0,3]]};b.at=performance.now();return new Promise(r=>setTimeout(()=>r(!b.ig),120))});ok('차례가 오면 몸짓이 끊긴다',c);
 await ev(()=>{for(const f of B.foes)f.hp=Math.min(f.hp,1);S.hero.a=[200,200,200,200];healAll();S.ao.bt=0;$('auto').click()});await till(()=>{if(resShut)resShut(1);return!B},60000)};
