/* ---------- v3.7 후반 성장 ----------
   레벨 한도 60 (LVMAX, 값은 V37.lvmax), 장비 강화 한도 +10 (ENHMAX). +6 부터는 별 조각이 들고 한 번에 3씩 오른다. 나루의 새 기술 넷 (Lv34, 42, 50, 56).
   더 센 지역은 태고의 섬(v37_isle.js)에 있다. 저장하는 칸은 새로 생기지 않는다 (S.enh 의 수가 10까지 커질 뿐) */
if(Array.isArray(V37.skill))HSK.push(...V37.skill);
// 업적: 보상은 V35.ach, 칭호 효과는 V35.title 의 같은 이름
const NIGHT6=['glowtail','moonear','gloombeak','shadefang','starhorn','moonmane'];
if(V37.day)ACH.push(['ng6','밤눈이 밝은 사냥꾼','밤에만 나오는 짐승 6종을 모두 길들이기',()=>NIGHT6.filter(k=>S.dex[k]).length,6]);
if(GT37)ACH.push(['gb1','거인 사냥꾼','거대 보스를 처음 쓰러뜨리기',()=>GORD.some(k=>gkN(k)>0)?1:0,1],['gb3','세 거인을 넘은 자','거대 보스 셋을 모두 한 번씩 쓰러뜨리기',()=>GORD.filter(k=>gkN(k)>0).length,()=>GORD.length]);
if(C3)ACH.push(['c3a','태고의 보물','태고의 섬의 보물상자를 모두 열기',()=>obGot('chest',2),()=>obN('chest',2).length],['fb3','태고의 터줏대감 사냥꾼','태고의 섬의 필드 보스를 지역마다 한 번씩 물리치기',()=>(V37.fboss||[]).filter(z=>S.fl['fk_'+z]).length,()=>(V37.fboss||[]).length]);
ACH.push(['lv60','끝까지 자란 자','나루의 레벨을 '+LVMAX+'까지 올리기',()=>S.hero.lv,LVMAX],['en10','쇠를 다스리는 자','장비 하나를 +'+ENHMAX+'까지 강화하기',()=>Math.max(0,...Object.values(S.enh||{}).map(v=>v|0)),ENHMAX]);
/* ----- 가방의 「장비」 탭 ----- 지금 든 무기와 입은 옷을 맨 앞에, 그 뒤에 가진 무기, 옷, 장신구를 모두 (강화한 값과 착용 레벨까지) */
{const e=mkEl('style');e.textContent=`#win .slot.eqd{position:relative;box-shadow:inset 0 0 0 2px rgba(139,227,79,.75)}#win .slot.eqd em{position:absolute;left:3px;top:0;font-style:normal;font-size:12px;line-height:14px;color:#b6f28a;text-shadow:0 1px 2px #000}`;document.head.append(e)}
{const b0=bagList;bagList=function(tab){if(tab!='equip')return b0(tab);eqSync();const h=S.hero,L=b0(tab),row=(t,k)=>{const on=h[t]==k,lv=gLv(t,k);return{k:on?t:t+'_'+k,t,g:k,on:on?1:0,ic:UISK[t+'_'+k]?t+'_'+k:t=='wep'?'item_weapon':'item_armor',svg:PIC[t],n:gName(t,k),d:`${on?(t=='wep'?'들고 있는 무기':'입고 있는 옷'):t=='wep'?'무기':'옷'} [${GRN[gGr(t,k)]}] · ${gDesc(t,k)}${lv>h.lv?` · Lv${lv}부터`:''}`,sl:t=='wep'?'무기':'옷'}},own=t=>S.eq[t].filter(k=>GT[t][k]&&k!=h[t]&&!(t=='arm'&&k=='none')).sort((a,b)=>GT[t][b].v-GT[t][a].v);
 return[row('wep',h.wep),row('arm',h.arm),...own('wep').map(k=>row('wep',k)),...own('arm').map(k=>row('arm',k)),...L.slice(2).map(e=>ACC[e.a]&&ACC[e.a].need&&ACC[e.a].lv>h.lv?{...e,d:e.d+` · Lv${ACC[e.a].lv}부터`}:e)]}}
