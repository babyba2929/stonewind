// 고른 캐릭터의 입은 모습이 원래 그림으로 돌아가지 않는지, 전투에서 휘두르는지 (버그목록 1, 3번).
// 새 게임처럼 다섯 캐릭터를 모두 불러온 다음 하나를 고르고, 조개 모래벌에 서서 SEC 초 동안 그릴 때마다 모습을 적는다
module.exports=async(ev,p,W)=>{const SEC=+process.env.SEC||24,bad=[];
 for(const k of(process.env.H||'hero4').split(',')){
  await ev(async k=>{window.GDOFF=1;localStorage.clear();S=fresh();S.fl={hc:'hero',hcs:1,hea:1,mu38:1,rwy:1,g39h:1,g39s:1,rd1:1,tr:'w',f0:0};S.intro=true;S.seen={};S.hero.ea=[0,10,0,0];S.tips={move:1,wild:1,mark:1,low:1,pet:1,tame:1,fight:1,level:1,ride:1,skill:1};save();boot();winShut();if(pending)pending.children[0].click();
   for(const q of Object.keys(HR38))if(!CUST0['h_'+q]||q!='hero'&&!CUST0['h_'+q].lite){if(CUST0['h_'+q]&&q!='hero')lzDrop('h_'+q);await extNeed('h_'+q)}
   window.__lt0=!!CUST0['h_'+k].lite;if(k=='hero')delete S.fl.hc;else await heroSet(k);S.hero.lv=8;S.pets=[mk('neukdae_f',8)];S.pets[0].fgt=1;
   for(const[t,q]of[['wep','axe'],['arm','hide']]){S.eq[t][q]=1;S.hero[t]=q}S.hero.hp=st(S.hero).mhp;
   mode='talk';await FR39.go('wa_beach',10,18,'조개 모래벌',null);mode='map';ui()},k);await W(600);await ev(()=>winShut());
  await W(3000);await ev(()=>winShut());
  const r=await ev(async SEC=>{const o={앞서비운그림:window.__lt0,무기:S.hero.wep,옷:S.hero.arm,그림:0,원래모습:0,바뀜:[]};let last='',n=0;await new Promise(r=>{const t0=performance.now(),go=()=>{const k=PAL.k,l=k+(CUST0['h_'+heroNow()].lite?' 비운':' 온전');n++;if(!/^w38_/.test(k))o.원래모습++;if(l!=last){o.바뀜.push([Math.round((performance.now()-t0)/100)/10,l]);last=l}if(performance.now()-t0>SEC*1000)return r();requestAnimationFrame(go)};go()});o.그림=n;return o},SEC);
  r.사냥꾼=await ev(()=>CRW.act.length);console.log(k,JSON.stringify(r));if(r.원래모습)bad.push(k+' 원래 모습 '+r.원래모습);
  if(!process.env.NOB)for(const n of[1,2]){await ev(()=>{window.__fa={};window.__fo=window.__fo||frameOf;frameOf=(q,d,a,t)=>{const r=__fo(q,d,a,t);if(q===CUST0['h_'+PAL.k]&&B){const k=(a||'')+'→'+r[3]+(r[3]=='attack'?r[4]:'');__fa[k]=(__fa[k]||0)+1;__fa['모습 '+PAL.k]=1}return r};S.hero.hp=st(S.hero).mhp;S.pets[0].hp=st(S.pets[0]).mhp;S.ao.bt=1;AUTO.on=true;window.__r=0;battle([mk('dotoram_f',8),mk('dotoram_f',8)]).then(r=>window.__r=1)});
   let s=0;for(let i=0;i<200&&!await ev(()=>window.__r);i++){await W(100);if(!s&&await ev(()=>Object.keys(__fa).some(k=>/attack\d/.test(k)))){s=1;await p.screenshot({path:`/tmp/sw/wk_${k}_${n}.png`})}}const f=await ev(()=>__fa);console.log(' 전투',n,JSON.stringify(f));if(!Object.keys(f).some(k=>/attack\d/.test(k)))bad.push(k+' 전투 '+n+' 안 휘두름');await ev(()=>{winShut();AUTO.on=false});await W(1500)}}
 console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
