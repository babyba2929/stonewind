// 알은 없앴다 (v38_noegg.js)
function eggOK(){return false}
/* ---------- 스톤 지급 ---------- 한 번만. 새로 시작한 저장에는 주지 않는다. S.fl.gs[이름] */
const GS38={d1227:20000};
{const b0=boot;boot=function(){const old=S.intro;const r=b0.apply(this,arguments);let n=0;const G=S.fl.gs||(S.fl.gs={});for(const k in GS38)if(!G[k]){G[k]=1;if(old)n+=GS38[k]}
 S.sh+=n;save();if(n){hud();setTimeout(()=>toast([n?`스톤 ${n.toLocaleString('en-US')}을 받았다!`:''].filter(Boolean).join('\\n'),4000),1600)}return r}}
/* ---------- 펫 지급 ---------- 한 번만, 1레벨로. 하던 저장에만 준다. 자리가 없으면 보관소, 보관소도 차면 「이벤트 → 펫 선물」에 맡긴다(rwd). S.fl.gp[이름]
   신수 넷은 사용자가 시험해 보려고 직접 달라고 한 것이다. 얻는 규칙(환생 뒤 포획)과 탑승서 조건은 그대로다 */
const GP38={d1227s:['hyeonmu','baekho','jujak','cheongryong']};
{const b0=boot;boot=function(){const old=S.intro,r=b0.apply(this,arguments),G=S.fl.gp||(S.fl.gp={}),L=[];for(const k in GP38)if(!G[k]){G[k]=1;if(old)for(const id of GP38[k])if(SP[id])L.push([id,1])}
 if(L.length){const b0=S.box.length;rwd({pet:L});save();hud();const nb=S.box.length-b0;let n=0;
  const show=()=>{if(S.busy||B||!$('win').hidden||!$('dlg').hidden){if(n++<120)setTimeout(show,1000);return}const shut=()=>{winShut();hud();if(nb)toast(`자리가 없는 ${nb}마리는 펫 보관소로 갔다`,3500)},w=winOpen('펫 선물',false,shut),d=mkEl('div'),c=rwCells({pet:L},72,1),x=btn('확인',()=>{snd('tap');shut()});
   d.className='gp38';d.style.cssText='display:grid;justify-items:center;gap:16px;padding:10px 0 6px';c.style.justifyContent='center';d.append(c,x);w.append(d);snd('level');x.focus({preventScroll:true})};setTimeout(show,2200)}else save();return r}}
