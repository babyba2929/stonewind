// 새 게임: 시작 화면(캐릭터 → 원소 → 능력치) → 촌장의 성년식(첫 펫) → 첫 사냥 → 열매 도둑 → 대장장이 → 대왕 퐁당이 → 촌장 → 밀림 → 촌장. 자동 진행으로 돌리며 레벨과 전투 수를 적는다
module.exports=async(ev,p,W)=>{const shot=n=>p.screenshot({path:`/tmp/sw/f_${n}.png`}),pk=+(process.env.PK||0),t0=Date.now(),T=()=>((Date.now()-t0)/1000|0)+'초';await ev(()=>{window.HERO_OFF=0;S=fresh();save();boot()});
 const step=()=>p.evaluate(i=>{const w=document.getElementById('win'),t=!w.hidden&&w.querySelector('h2')?w.querySelector('h2').textContent:'',h=document.getElementById('nw38');if(h){const g=[...h.querySelectorAll('.ft button')].pop(),c=h.querySelector('.elc'),q=(L=>L[Math.random()*L.length|0])([...h.querySelectorAll('button[aria-label$="올리기"]')].filter(b=>!b.disabled));if(h.dataset.go){if(g.disabled&&c)h.querySelectorAll('.elc')[+(window.EL0||0)].click();else if(g.disabled&&q)q.click();else g.click()}return'시작 화면'}
  if(w.querySelector('.gotb')){w.querySelector('.gotb button').click();return'받았다'}if(!w.hidden&&w.querySelector('.st4')){w.querySelectorAll('.st4 button')[i].click();return'첫펫'}
  if(t=='처음 능력치'){const b=[...w.querySelectorAll('button')];(b.find(x=>/시작|정하기|완료|확인/.test(x.textContent)&&!x.disabled)||b.find(x=>x.textContent=='알아서 나누기')).click();return t}
  if(t){const b=[...w.querySelectorAll('button')],ok=b.find(x=>/정하기|확인|시작|완료|좋아/.test(x.textContent)&&!x.disabled),g=b.find(x=>/\+/.test(x.textContent));if(ok)ok.click();else if(g)g.click();return t}return''},pk);
 for(let i=0;i<90;i++){await W(250);await step();if(await ev(()=>mode=='map'&&$('win').hidden&&S.hero.ea&&S.hero.a.some(v=>v)&&!document.getElementById('nw38')))break}
 console.log('시작',await ev(()=>JSON.stringify({펫:S.pets.length,무기:S.hero.wep,레벨:S.hero.lv,목표:goal()})));
 await ev(()=>{S.bs=3;window.__nb=0;window.__lo=0;const b0=battle;battle=async(...a)=>{const r=await b0(...a);__nb++;if(r=='lose')__lo++;return r}});let last='';
 for(let i=0;i<2200;i++){await W(200);const r=await step();if(r=='첫펫'){await W(300);await shot('st')}const s=await ev(()=>{if(pending&&!B)pending.children[0].click();if(!AQ.on&&mode=='map'&&!B&&!pending&&$('win').hidden)aqStart();return[S.q,E1(),S.fl.thf|0,S.hero.lv].join()});
  if(s!=last){last=s;console.log(T(),'q,단계,도둑,Lv',s,await ev(()=>`전투 ${__nb} 짐 ${__lo} | ${goal()} | ${S.hero.wep} ${S.hero.arm} ${S.hero.acc||''} 스톤 ${S.sh} | `+S.pets.map(q=>q.id+q.lv)));if(/^1,[123]/.test(s)){await W(500);await shot('s'+s.replace(/,/g,'_'))}}
  if(+s[0]>=3)break;if(Date.now()-t0>+(process.env.MAX||400)*1000){console.log('멈춤',await ev(()=>JSON.stringify([mode,!!B,AQ.txt,S.x,S.y,S.map,S.kills])));break}}
 await shot('end')};
