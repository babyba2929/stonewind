/* ---------- 가진 스톤 ---------- 스톤을 쓰는 창은 모두 왼쪽 위에 지금 가진 스톤을 보여 준다(.st0). 값이 적힌 단추가 있으면 저절로 붙고, 이름으로 정한 창은 늘 붙는다 */
const CO38=/^(복권|펫 팔기|펫 기술 상점|펫 육성|장터|제작|장비|살림 꾸미기)/;
const coT=()=>`스톤 ${S.sh.toLocaleString('en-US')}`;
{const w0=winOpen;winOpen=function(t,wide,f){const T=String(t).replace(/ · 가진 스톤.*$/,''),w=w0(T,wide,f);queueMicrotask(()=>{if(w.hidden||w.querySelector('.st0,.bk38'))return;if(CO38.test(T)||[...w.querySelectorAll('button')].some(b=>b.querySelector('.sw')||/\d ?스톤|스톤 ?\d/.test(b.textContent))){const d=mkEl('div',coT(),'st0');d.dataset.n=S.sh;w.append(d);const h=w.querySelector('h2');if(h&&h.offsetLeft<100)h.style.margin=wide?'0 104px 9px':'0 50px 9px 92px'}});return w}}
{const h0=hud;hud=function(){const r=h0.apply(this,arguments),d=$('win').querySelector('.st0');if(d&&d.dataset.n&&+d.dataset.n!=S.sh){d.dataset.n=S.sh;d.textContent=coT()}return r}}
