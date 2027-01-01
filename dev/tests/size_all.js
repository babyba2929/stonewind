// 화면 크기 열한 가지에서 지도, 창, 전투를 열어 밖으로 나간 단추를 찾고 /tmp/sw/sz 에 찍는다(2027-01-02, 할 일 0-28). 겹치거나 잘린 글은 찾지 못하니 눈으로 본다. LIMIT=420 bash dev/test.sh size_all, 크기는 V=667x375,1024x768
module.exports=async(ev,p,W)=>{const fs=require('fs');fs.mkdirSync('/tmp/sw/sz',{recursive:true});const L=require('./story_lib.js');
 await L.start(ev,W,{k:'f',i:3,lv:40,wep:'moonblade',arm:'galeplate',acc:'steamshell',hat:'fur',shoe:'fur',map:['fr_ash',20,20]});
 await ev(()=>{S.pets=['emberhorn','dubol','neukdae_f'].map(k=>mk(k,40));S.pets[0].fgt=1;S.pearls=S.pearls||0;save()});
 const V=(process.env.V||'568x320,640x360,667x375,740x342,844x390,932x430,882x740,1024x768,1280x800,390x844,360x740').split(',').map(s=>s.split('x').map(Number));
 const probe=()=>ev(()=>{const w=innerWidth,h=innerHeight,o=[];const vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(r.width<6||r.height<6||c.visibility=='hidden'||c.display=='none'||+c.opacity<.1)return 0;for(let q=e;q;q=q.parentElement){const s=getComputedStyle(q);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.1)return 0}return r};
  const scr=e=>{for(let q=e.parentElement;q&&q!=document.body;q=q.parentElement){const s=getComputedStyle(q);if(/auto|scroll/.test(s.overflowY+s.overflowX))return 1}return 0};
  for(const e of document.querySelectorAll('button,.xbtn,#goal')){const r=vis(e);if(!r||scr(e))continue;const d=Math.max(-r.left,-r.top,r.right-w,r.bottom-h);if(d>3)o.push((e.id||e.className||'')+'「'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,10)+'」밖 '+Math.round(d))}
  const win=$('win');if(!win.hidden){const r=win.getBoundingClientRect(),d=Math.max(-r.left,-r.top,r.right-w,r.bottom-h);if(d>3)o.push('창이 밖 '+Math.round(d))}
  return o.slice(0,6)});
 const shut=()=>ev(()=>{for(let i=0;i<4;i++){const x=$('win').querySelector('.xbtn');if(!$('win').hidden&&x)x.click()}if(typeof menuShut=='function')try{menuShut()}catch(e){}});
 const all=async(n,f)=>{for(const[w,h]of V){await p.setViewportSize({width:w,height:h});await W(350);if(f){await shut();await W(150);await ev(s=>{eval(s)}/* 바로 부르는 eval 이라야 지금 쓰는 창이 열린다. (0,eval) 은 바뀌기 전의 옛 창을 열었다(01-02) */,f);await W(650)}const o=await probe();await p.screenshot({path:`/tmp/sw/sz/${n}_${w}x${h}.png`});if(o.length)console.log(n,w+'x'+h,o.join(' | '))}if(f)await shut()};
 await W(1200);await all('map');
 for(const[n,f]of[['char','charWin()'],['pet','petWin(0)'],['quest','questWin()'],['dex','dexWin()'],['mapw','mapWin()']])try{await all(n,f)}catch(e){console.log(n,'못 엶',String(e).slice(0,120))}
 await p.setViewportSize({width:844,height:390});await W(300);
 await ev(()=>{S.ao.bt=0;const f=[0,1,2,3,4].map(()=>{const m=mk('mungsil_a',40);m.w=1;return m});battle(f,false,{})});
 for(let i=0;i<80;i++){await W(150);if(await ev(()=>!!(pending&&B&&[...pending.children].some(b=>/^공격/.test(b.textContent)))))break}
 await W(500);await all('bat')};
