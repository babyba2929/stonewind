// 들판을 걷다가 스톤이 늘지 않는다(추가할 일 0-54). 줍기를 늘 일어나게 해 놓고 땅마다 걷고 타고 걸어 스톤과 나온 글을 적는다
module.exports=async(ev,p,W)=>{let bad=[];const ck=(n,o,x='')=>{console.log(' ',o?'좋음':'나쁨',n,x);if(!o)bad.push(n)};
 await ev(()=>{window.GDOFF=1;window.ENC_OFF=1;S.fl.mu38=1;S.safe=1e9;window.__t=[];const t0=toast;toast=(s,...a)=>{__t.push(String(s));return t0(s,...a)};V35.findRate=1});
 for(const m of['grass','jungle','coast','fr_hill','ea_hill','ai_hill','wa_beach'])for(const ride of[0,1]){const r=await ev(([m,ride])=>{if(!MAPS[m]||!MAPS[m].enc)return null;S.map=m;S.ride=!!ride&&S.pets.length>0;S.fl.trk=1;__t.length=0;const a=S.sh,h=S.inv.herb|0;let hm=0;for(let i=0;i<400;i++)gather();return[S.sh-a,(S.inv.herb|0)-h,[...new Set(__t.map(x=>x.replace(/\d+/g,'N')))].join(' / ')]},[m,ride]);if(r)ck(`${m}${ride?' 타고':''}`,r[0]===0&&!/스톤/.test(r[2])&&r[1]>40&&r[1]<140,JSON.stringify(r))}
 console.log(bad.length?'나쁨: '+bad.join(', '):'모두 좋음')};
