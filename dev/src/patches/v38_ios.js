/* ---------- 아이폰에서 소리 나기 ---------- (2027-01-01 사용자, 할 일 0-25. 진짜 아이폰으로 해 보지는 못했다)
   - 아이폰은 무음 스위치가 켜져 있으면 Web Audio 를 막는다(기본 종류가 ambient). 소리를 켜 둔 사람만 종류를 playback 으로 바꾼다. 이 기능이 없는 폰에서는 아무 일도 없다
   - 전화, 알람, 화면 잠금 뒤에는 상태가 suspended 가 아니라 interrupted 가 된다. running 이 아니면 누를 때마다 다시 켠다
   - running 인데 시계가 멈춰 있으면 껐다 켜고, 그래도 멈춰 있으면 다음에 누를 때 새로 만든다 */
function sndKind(){try{const q=navigator.audioSession;if(!q)return;const t=SO.m||SO.s?'playback':'ambient';if(t=='playback'||q.type=='playback')q.type=t}catch(e){}}
const IOS40=window.IOS40={dead:0,n:0};
{const a0=audio;let busy=0;
 const look=()=>{if(busy)return;const A=AC,t=A.currentTime;busy=1;setTimeout(()=>{busy=0;if(A!==AC||document.hidden||A.state!='running'||A.currentTime>t){if(A===AC&&A.currentTime>t)IOS40.n=0;return}
   if(IOS40.n++){IOS40.dead=1;return}A.suspend().then(()=>A.resume()).catch(()=>{})},700)};
 const again=()=>{IOS40.dead=IOS40.n=0;const o=AC;for(const k in TRK.S){const T=TRK.S[k];if(T.src){T.off=0;T.left=-1e9;T.src=null;T.g=null}}AC=null;bgmNow='';try{o.close().catch(()=>{})}catch(e){}a0()};
 audio=function(){if(!AC)return a0();if(document.hidden)return;if(IOS40.dead)return again();if(AC.state!='running')try{AC.resume().catch(()=>{})}catch(e){}look()};
 // 아이폰은 손을 뗄 때 소리를 켤 수 있게 해 준다. 어디를 누르든 깨운다
 let t=0;for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,()=>{if(!AC||AC.state=='running'&&performance.now()-t<4000)return;t=performance.now();audio()},{capture:true,passive:true})}
