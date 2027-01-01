// 아이폰 소리(할 일 0-25). 진짜 아이폰은 없으니 흉내로 본다: audioSession, interrupted, 멈춘 시계, 껐다 켠 설정
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)};
 await ev(()=>{window.__as40={type:'auto'};Object.defineProperty(navigator,'audioSession',{configurable:true,get:()=>__as40})});
 ck('처음부터 켜져 있다',await ev(()=>SO.m&&SO.s));await ev(()=>{if(AC){AC.close();AC=null}});await p.touchscreen.tap(420,200);await ev(()=>audio());await W(900);
 ck('종류를 playback 으로',await ev(()=>__as40.type=='playback'),await ev(()=>__as40.type));const t0=await ev(()=>AC.currentTime);await W(500);ck('소리가 켜지고 시계가 간다',await ev(t=>AC.state=='running'&&AC.currentTime>t,t0));
 ck('둘 다 끄면 놓아준다',await ev(()=>{SO.m=SO.s=false;setSnd();return __as40.type=='ambient'}));ck('끈 것은 저장된다',await ev(()=>/"m":false/.test(localStorage.getItem('stonewind-sound'))));ck('꺼 둔 사람은 바꾸지 않는다',await ev(()=>{__as40.type='auto';sndKind();return __as40.type=='auto'}));ck('다시 켜면 playback',await ev(()=>{SO.m=SO.s=true;setSnd();return __as40.type=='playback'}));
 // 전화가 온 뒤: interrupted
 const r=await ev(async()=>{const A=AC;let n=0;AC={state:'interrupted',currentTime:1,resume(){n++;this.state='running';return Promise.resolve()},suspend(){return Promise.resolve()}};audio();const k=n;AC=A;return k});ck('interrupted 면 다시 켠다',r==1,r);
 // 시계가 멈춘 채 running: 껐다 켜고, 그래도 안 되면 새로
 await W(900);const q=await ev(async()=>{const A=AC,L=[];AC={state:'running',currentTime:5,resume(){L.push('r');return Promise.resolve()},suspend(){L.push('s');return Promise.resolve()},close(){L.push('c');return Promise.resolve()}};const F=AC,w=ms=>new Promise(r=>setTimeout(r,ms));audio();await w(900);audio();await w(900);const d=IOS40.dead;audio();await w(300);const o=[L.join(''),d,AC!==F&&AC&&AC.state];A.close();return o});ck('멈춘 시계: 껐다 켜고 그래도 안 되면 새로 만든다',q[0]=='src'&&q[1]==1&&!!q[2],q);
 await p.touchscreen.tap(420,200);await W(900);const t1=await ev(()=>AC.currentTime);await W(500);ck('새로 만든 뒤에도 음악 시계가 간다',await ev(t=>AC.state=='running'&&AC.currentTime>t,t1));ck('이 기능이 없는 폰',await ev(()=>{Object.defineProperty(navigator,'audioSession',{configurable:true,get:()=>undefined});sndKind();audio();return true}));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
