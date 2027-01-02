// v3.4 개발용 빠른 확인: work/game 을 열어 오류를 보고, 넘겨받은 조각(JS 파일)을 게임 안에서 돌린다.
// 쓰는 법: node t34.js <조각.js> [저장 JSON 파일]   조각은 async (ev,p,W)=>{...} 를 내보낸다
const {chromium}=require(__dirname+'/pw.js');const fs=require('fs');const U=process.env.U||'http://localhost:8790/';const KEY='stonewind-tribe-save-1';
(async()=>{const b=await chromium.launch();const cx=await b.newContext({viewport:{width:+(process.env.VW||932),height:+(process.env.VH||430)},isMobile:true,hasTouch:true,deviceScaleFactor:+(process.env.DPR||1)});const p=await cx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()=='error'&&!/fonts|ORB|Failed to load resource/.test(m.text()))errs.push('console: '+m.text().slice(0,300))});
if(!process.env.HERO)await p.addInitScript(()=>{window.HERO_OFF=1}); // 주인공 고르는 화면을 건너뛴다. HERO=1 이면 나온다
if(!process.env.ENC)await p.addInitScript(()=>{window.ENC_OFF=1}); // 싸움에 들어가는 장면을 건너뛴다 (예전 조각은 battle() 바로 뒤에 B 를 읽는다). ENC=1 이면 그대로 나온다
if(!process.env.NA)await p.addInitScript(()=>{window.NAOFF=1}); // 이벤트 싸움에서도 자동이 되게 한다(보스를 자동으로 싸우는 검사들). NA=1 이면 진짜 규칙(v38_noauto.js)
const K=+process.env.K||1;if(K>1)await p.addInitScript(K=>{const pn=performance.now.bind(performance),st=window.setTimeout.bind(window),ra=window.requestAnimationFrame.bind(window);performance.now=()=>pn()*K;window.setTimeout=(f,d,...a)=>st(f,(d||0)/K,...a);window.requestAnimationFrame=f=>ra(t=>f(performance.now()));delete window.AudioContext;window.AudioContext=undefined;window.webkitAudioContext=undefined},K);
// NODRAW=1: 그리지 않고 셈만 돌린다(싸움을 많이 잴 때. K=40 쯤과 함께). window.__draw(1) 로 다시 그린다
if(process.env.NODRAW)await p.addInitScript(()=>{const P=CanvasRenderingContext2D.prototype,M=['drawImage','fillRect','clearRect','fill','stroke','fillText','strokeText','strokeRect'],O={};let on=true;for(const m of M){O[m]=P[m];P[m]=function(...a){if(on)return O[m].apply(this,a)}}window.__draw=v=>{on=!!v}});
if(process.argv[3])await p.addInitScript(([k,v])=>{try{if(!sessionStorage.getItem('o1')){localStorage.setItem(k,v);sessionStorage.setItem('o1','1')}}catch(e){}},[KEY,fs.readFileSync(process.argv[3],'utf8')]);
await p.route(U+'index.html',async r=>{const res=await r.fetch();let h=await res.text();const at="window.claude?.hot?.snapshot?.(()=>S);";if(h.split(at).length!=2)throw new Error('hook');h=h.replace(at,"window.__e=(c,v)=>eval('('+c+')')(v);"+at);r.fulfill({response:res,body:h})});
await p.goto(U+'index.html');
try{await p.waitForFunction(()=>window.__e&&window.__e(()=>typeof IM=='object'&&!!IM.atlas&&S.wv===1&&$('log').textContent!='그림을 불러오는 중…'),null,{timeout:25000})}catch(e){console.log('BOOT FAIL',errs);await b.close();process.exit(1)}
await p.waitForTimeout(4500/K+300);
const ev=(f,v)=>p.evaluate(async([c,v])=>await window.__e(c,v),[f.toString(),v]);const W=ms=>p.waitForTimeout(ms);
await ev(()=>{S.tips={move:1,mark:1,wild:1,fight:1,tame:1,pet:1,level:1,low:1,skill:1,ride:1,auto:1};hideTip();S.intro=true});
for(let i=0;i<8;i++){await ev(()=>{if(pending&&pending.children.length==1)pending.children[0].click()});await W(80)}
try{await require(require('path').resolve(process.argv[2]))(ev,p,W)}catch(e){console.log('SNIPPET ERROR',String(e).slice(0,600))}
console.log('page errors',errs.length?errs:'none');await b.close()})();
