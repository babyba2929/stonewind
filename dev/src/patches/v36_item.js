/* ---------- v3.6 특수템 (시험용) ----------
   고요의 목걸이(ACC.calm): 걸고 있으면 걸어 다닐 때 짐승이 덤비지 않는다 (arrive). 「자동 이동」과 자동 퀘스트의 사냥은 이쪽에서 싸움을 거는 것이라 그대로 된다. 보스와 도전도 그대로다.
   바람 뿔피리(ITEM.windhorn): 필드, 굴, 집 안 어디서든 불면 마을을 골라 간다. 가 보지 않은 마을도 된다. 써도 없어지지 않고 버릴 수 없다. 가지고 있으면 메뉴의 「마을 이동」도 어디서든 된다.
   게임을 열 때 없으면 넣어 준다. data/v36_data.js 의 special.give 를 false 로 바꾸면 더는 주지 않는다 (이미 받은 것은 남는다). 저장: S.accs 의 calm, S.inv.windhorn */
const calm36=()=>!!(ACC[S.hero.acc]||{}).calm,calmT=()=>calm36()?' · 고요':'';
GRN[5]='특수';GRC[5]='#ffb0dc';
// 뿔피리를 분다. 마을을 고르면 날아가고 true, 그만두면 false (가방과 메뉴에서 부른다)
async function horn36(k){const id=await flyPick(flyHere(),ITEM[k].n);if(!id)return false;save();mode='talk';ui();await flyTo(id);if(mode=='talk'){mode='map';idle()}return true}
function special36(old){const P=V36.special;if(!P||!P.give)return;const got=[];for(const k of P.acc||[])if(ACC[k]&&!S.accs.includes(k)){S.accs.push(k);got.push(ACC[k].n)}for(const k of P.item||[])if(ITEM[k]&&!(S.inv[k]>0)){S.inv[k]=1;got.push(ITEM[k].n)}
 if(got.length&&old){save();setTimeout(()=>toast(`특수템을 받았다: ${got.join(', ')}\n오른쪽 아래 「가방」에 들어 있다.`,7000),1100)}}
{const b0=boot;boot=function(){const old=S.intro,r=b0();special36(old);return r}}
