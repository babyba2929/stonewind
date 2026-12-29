/* ---------- 투구와 신발 얻기 (12-29) ----------
   칸과 능력치 계산은 apply26_v38.py 의 HAT, SHOE, g39. 표는 data/v38_data.js 의 hat, shoe, hsc
   - 초반에는 주지 않는다. 첫 투구는 타오름을 이긴 뒤 촌장에게(S.q 4), 첫 신발은 2장 해안 마을의 물마루 어른에게(S.ch 3). 이미 그 이야기를 지난 저장에는 한 번 넣어 준다. 저장: S.fl.g39h, g39s
   - 제작 탭, 추천, 장터에는 하나라도 얻은 뒤에만 나온다 (GXO) */
for(const t of['hat','shoe'])for(const k of['item_'+t,...Object.keys(GT[t]).map(k=>t+'_'+k)])UIT[k]=['c',96,96]; // 받을 수 있는 아이콘 이름
function GXO(t){return!GX39[t]||S.q>=4||!!(S.eq[t]&&S.eq[t].length)}
if(window.V38&&V38.hsc)for(const[t,k,need,sh]of V38.hsc)if(GT[t]&&GT[t][k]&&Object.keys(need).every(m=>MAT[m]))V34.craft.push({out:[t,k],need,sh});
{const L=[['g39h','hat','horn',()=>S.q>=4],['g39s','shoe','horn',()=>S.q>=4&&S.ch>=3]],
 ck=()=>{if(!S||!S.fl||mode!='map'||pending||B||window.BAKE38||!$('win').hidden)return;for(const[f,t,k,on]of L){if(S.fl[f]||!GT[t][k]||!on())continue;S.fl[f]=1;const nw=!gOwn(t,k);if(nw)rwd({gear:[[t,k]]});const n=GT[t][k].n;if(gearAuto(t,k))toast(`${n}${j(n,'을','를')} 장착했다. ${gDesc(t,k)}`,3200);save();hud();return}};
 const i0=idle;idle=function(){const r=i0.apply(this,arguments);setTimeout(ck,60);return r}}
