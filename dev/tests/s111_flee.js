// 도망 모션, 도망 턴의 펫 명령창, 전투 뒤 그림 되돌리기
module.exports=async(ev,p,W)=>{
 await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.fl.crt=1;S.fl.hea=1;S.fl.eas=1;if(!S.pets.length){const a=mk('leaf',8),b=mk('pond',6);S.pets.push(a,b)};S.act=0;S.ao.bt=0;healAll();go2=0});
 const menu=()=>ev(()=>pending?[...pending.children].map(b=>b.textContent.trim()).join('/'):'');
 const run=async(rnd,tag)=>{await ev(()=>{S.safe=0;window.__r=0;const f=wild(MAPS.grass);sys(async()=>{__r=await battle(f,false,{noenc:1})})});
  for(let i=0;i<60&&!(await menu()).includes('도망');i++)await W(200);
  await W(1500);await p.screenshot({path:`/tmp/sw/flee_${tag}_0.png`});
  await ev(r=>{window.__mr=Math.random;Math.random=()=>r;[...pending.children].find(b=>b.textContent.includes('도망')).click()},rnd);await W(420);await p.screenshot({path:`/tmp/sw/flee_${tag}.png`});
  const seen=[];for(let i=0;i<30;i++){await W(200);const m=await menu();if(m)seen.push(m);if(m.includes('도망')||await ev(()=>__r))break}
  await ev(()=>Math.random=__mr);console.log(tag,'결과',await ev(()=>__r),'그 뒤 창',JSON.stringify([...new Set(seen)]));
  if(tag=='fail'){await ev(()=>{Math.random=()=>0;[...pending.children].find(b=>b.textContent.includes('도망')).click()});for(let i=0;i<30&&!(await ev(()=>__r));i++)await W(200);await ev(()=>Math.random=__mr)}
  for(let i=0;i<20;i++){await W(200);if(await ev(()=>mode=='map'&&!B))break}};
 await run(.1,'ok');await run(.99,'fail');
 const st=()=>ev(()=>{let n=0,f=0,mb=0;for(const k in LZ)if(k[1]!='_'&&CUST0[k]){n++;mb+=lzMB(CUST0[k]);if(!CUST0[k].lite)f++}return`짐승 ${n} 온전 ${f} ${mb.toFixed(0)}MB`});
 await ev(async()=>{const ids=Object.keys(LZ).filter(k=>k[1]!='_').slice(0,6);for(const k of ids){await extNeed(k);await extFull(k)}});
 console.log('전투 그림 6종 받은 직후',await st());await W(16000);console.log('지도에서 16초 뒤',await st());
 await ev(async()=>{for(const k in LZ)if(k[1]!='_'&&CUST0[k]&&CUST0[k].lite){await extFull(k);break}});console.log('다시 온전하게',await st())};
