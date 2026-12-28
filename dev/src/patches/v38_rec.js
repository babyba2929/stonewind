/* ---------- 화면 속도 기록 ---------- 폰에서 느려지는지 숫자로 보려고 지도에서 걷는 동안의 속도를 적어 둔다 (저장하지 않는다). 설정 창 맨 아래에 한 줄로 나온다
   a 켜고 처음 20초, z 가장 최근 20초: 초당 장 수 / 한 장을 그리는 데 걸린 시간(ms) / 50ms 넘게 멈춘 비율(%) */
const RC38={l:0,n:0,s:0,j:0,b:0,a:null,z:null,k:0};
{const f0=frameGo;frameGo=function(tm){const t=performance.now(),on=mode=='map'&&!B&&!!mv&&!document.hidden;f0(tm);const R=RC38,e=performance.now();if(on&&R.l&&tm-R.l<1000){const d=tm-R.l;R.n++;R.s+=d;R.j+=e-t;if(d>50)R.b++;if(R.s>2e4){const o=[Math.round(R.n*1000/R.s),+(R.j/R.n).toFixed(1),+(100*R.b/R.n).toFixed(1)];if(!R.a)R.a=o;R.z=o;R.n=R.s=R.j=R.b=0}}R.l=on?tm:0}}
{const b0=battle;battle=function(){RC38.k++;return b0.apply(this,arguments)}}
const recTxt=()=>{const R=RC38,f=o=>o?`${o[0]}장 ${o[1]}ms ${o[2]}%`:'–';let m=0;try{for(const k in CUST0)m+=lzMB(CUST0[k])}catch(e){}return`속도 처음 ${f(R.a)} · 지금 ${f(R.z)} · 전투 ${R.k} · 그림 ${Math.round(m+PCS+LCHUNK.size*.29)}MB · ${cv.width}×${cv.height}${LW38.off?' · 땅 직접':''}`};
{const w0=winOpen;winOpen=function(t){const w=w0.apply(this,arguments);if(t=='설정')queueMicrotask(()=>{if(w.hidden||w.querySelector('.rec38'))return;const p=mkEl('p',recTxt(),'note rec38');p.style.cssText='font-size:12px;opacity:.75;margin:8px 0 0;text-align:center';w.append(p);try{navigator.storage.estimate().then(e=>{p.textContent+=` · 저장 ${Math.round(e.usage/1048576)}MB`}).catch(()=>{})}catch(e){}});return w}}
