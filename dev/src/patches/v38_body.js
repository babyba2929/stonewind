/* ---------- 내가 찍은 점수로만 오르는 몸, 낮춘 장비, 거기에 맞춘 짐승 ---------- (01-02 사용자, 추가할 일 0-82 와 0-76)
   몸: 처음 몸 + 찍은 점수 + 장비 + 환생 점수. 저절로 오르는 것은 체력뿐이다(레벨마다 V38.heroHp 3. 18:11 사용자, 0-105). 공격력, 방어력, 순발력(V38.heroGr)은 0. 펫과 짐승이 자라는 것은 그대로
   장비: V38.body.gear 한 표로 모든 장비를 낮춘다(켤 때 GT 의 값을 바꿔 쓴다. 자료 파일의 숫자는 예전 그대로 적는다). 약한 것이 센 것을 앞지르지 않고, 한 단계마다 5% 는 세지게. 강화 하나는 적어도 1
   싸움: 사람이 약해진 만큼을 그 레벨 「보통 사람」의 전과 지금을 견주어 메운다. 그래서 이기는 차례와 잃는 체력이 전과 비슷하다
     kh  짐승과 상대 펫의 체력과 방어력에 곱한다 (싸움에 들어올 때 BDF 에 적은 것만. 내 펫, 잡은 펫, 창에 보이는 것은 그대로)
     ka  짐승과 펫이 사람을 때릴 때의 공격력에 곱한다 (펫이 펫을 때리면 그대로)
     kr  보통 사람의 공격력이 전의 몇 배인가. 상대 사냥꾼이 내 펫을 때릴 때 이것으로 나눈다
     pk  펫이 싸우는 짐승을 때릴 때의 공격력에 곱한다. 펫은 그대로인데 사람만 약해져 펫이 거의 다 하게 되는 것을 덜어 준다 (내 몫 전 50% → 이것 없이 37% → 44% 쯤)
     sp  순발력을 견줄 때만 사람에게 더하는 수(레벨로 오르던 몫). 차례, 피하기, 급소, 다굴이 전과 같게. 창에는 진짜 순발력만 보인다
   표는 CALC=1 bash dev/test.sh s275_body 가 뽑아 준다. 장비 표나 배수를 바꾸면 다시 뽑아 data/v38_data.js 에 적는다 */
const BD45=V38.body,bdT=(T,l)=>{let a=T[0];for(const b of T){if(l<b[0])return a==b?b[1]:a[1]+(b[1]-a[1])*(l-a[0])/(b[0]-a[0]);a=b}return a[1]},bdO=new WeakMap; // bdO 장비의 예전 값
var BDF=new WeakSet; // 지금 싸우는 짐승 (st 가 이 파일보다 먼저 불릴 수 있어 var)
function bdHu(u){return!!(u&&(u.hero||u.id=='h38'||u.gh38))}
/* ---- 장비 ---- */
{const K=l=>bdT(BD45.gear,l||1),low=(L,k,up)=>{let o0=0,n0=0;for(const x of L.filter(x=>x[k]>0).sort((a,b)=>a[k]-b[k]||(a.lv|0)-(b.lv|0))){const o=x[k];let n=Math.max(1,Math.round(o*K(x.lv)));n=o==o0?n0:Math.max(n,up&&n0?Math.max(n0+1,Math.ceil(n0*1.05)):n0);o0=o;n0=n;x[k]=n}};
 for(const T of['wep','arm','hat','shoe','acc']){const L=[...new Set(Object.values(GT[T]||{}))];for(const x of L)bdO.set(x,{...x});low(L,'v',1);for(const k of['h','a','d2','s'])low(L,k,T=='hat')}
 for(const t of V35.sets||[]){const k=K((GT.wep[t.wep]||{}).lv);for(const b of[t.two,t.three])for(const q in b||{})b[q]=Math.max(1,Math.round(b[q]*k))}
 // 칭호: 작은 것은 그대로, 큰 것은 넘치는 만큼만 낮춘다
 for(const b of Object.values(V35.title||{}))for(const q in b){const f=q=='h'?30:5;if(b[q]>f)b[q]=f+Math.round((b[q]-f)*BD45.title)}}
// 강화가 더하는 힘
function bdE(x,e){return e?Math.max(e,Math.round(enhUp(e)*bdT(BD45.gear,x&&x.lv||1))):0}
/* ---- 싸움 ---- */
function bdFoes(L){for(const f of L){if(!f||bdHu(f)||BDF.has(f))continue;const a=st(f).mhp,k=f.hp/a;BDF.add(f);f.hp=f.hp>0?Math.max(1,Math.round(st(f).mhp*k)):f.hp}}
function bdH(u){return BDF&&BDF.has(u)?bdT(BD45.kh,u.lv):1}
// u 가 t 를 때릴 때 공격력에 곱하는 수
function bdA(u,t){const a=bdHu(u),b=bdHu(t);return b?a?1:bdT(BD45.ka,t.lv):a?BDF.has(t)?1:1/bdT(BD45.kr,u.lv):BDF.has(t)?bdT(BD45.pk,u.lv):1}
// 짐승이 「가장 약한 쪽」을 고를 때의 체력: 사람의 체력이 줄어 사람만 노리게 되지 않게
function bdHp(u){return bdHu(u)?u.hp/bdT(BD45.hp,u.lv):u.hp}
// 견줄 때의 순발력
function bdS(u){return st(u).spd+(bdHu(u)?Math.round(bdT(BD45.sp,u.lv)):0)}
{const b0=bSt;bSt=function(u){const s=b0(u);if(bdHu(u))s.spd+=Math.round(bdT(BD45.sp,u.lv));return s}}
/* ---- 점수 나누는 창 ---- */
// 그 레벨 짐승이 사람을 한 대 때리는 공격력 (셋의 평균)
const BDC=new Map,bdBite=l=>{if(!BDC.has(l)){const q=['mungsil_a','dolmari_a','fang'].filter(k=>SP[k]).map(k=>{let s=0;for(let i=0;i<6;i++)s+=st(mk(k,l)).atk;return s/6});BDC.set(l,q.reduce((a,b)=>a+b,0)/q.length*bdT(BD45.ka,l))}return BDC.get(l)};
// 세 대를 못 버티면 체력 줄이 살짝 붉다
const bdThin=s=>s.mhp<3*Math.max(1,bdBite(S.hero.lv)-s.def*.4);
// 누르고 있으면 점점 빨리 오르내린다 (점수가 백 점 넘게 모여 있으면 백 번 넘게 눌러야 하니까). 한 번 누르는 것은 그대로 하나. f(n) 은 n 만큼 바꾸고, 더 할 것이 없으면 false
let bdHold=null;const bdUp=()=>{if(bdHold){clearTimeout(bdHold.t);bdHold.off=1}};
function bdKeep(b,f){b.onclick=()=>{const d=bdHold&&bdHold.n;bdUp();bdHold=null;if(!d)f(1)};
 b.onpointerdown=()=>{if(b.disabled)return;bdUp();const H=bdHold={n:0,t:0},go=()=>{if(bdHold!=H||H.off)return;H.n++;if(f(H.n<12?1:H.n<30?3:10)===false)return bdUp();H.t=setTimeout(go,90)};H.t=setTimeout(go,420);for(const k of['touchend','touchcancel'])b.addEventListener(k,()=>setTimeout(bdUp,0),{once:true})}}
for(const t of['pointerup','pointercancel','blur'])addEventListener(t,bdUp);
/* ---- 레벨이 오르면 ---- 자동으로 다니는 동안 점수가 쌓이기만 하지 않게 다섯 레벨어치마다 한 줄. 대신 찍어 주지는 않는다(12-29 사용자) */
let bdN=0;{const i0=idle;idle=function(){const r=i0.apply(this,arguments);try{const n=S.hero.pts|0;if(n<bdN)bdN=n-n%15;if(n>=bdN+15){bdN=n-n%15;if((AQ.on||AUTO.on)&&!B)toast(`성장 점수 ${n}점이 남았다`,2600)}}catch(e){}return r}}
/* ---- 하던 저장: 한 번만 찍은 점수를 모두 다시 나누게 한다 ---- 셈이 바뀌었으니까. 「캐릭터」 창의 「다시 나누기」. 저장을 눌러야 바뀌므로 그대로 두고 다녀도 약해지지 않는다. 「전처럼」은 지금 나눈 그대로. 물려받은 환생 점수는 그대로
   S.fl.b82: 없음 아직 안 봤다, 1 다시 나눌 수 있다, 2 창을 한 번 열어 봤다(가리키지 않는다), 0 다 썼거나 새 게임 */
const bdRe=()=>!!(S.fl&&S.fl.b82);
{const b0=boot;boot=function(){const nw=!S.intro,r=b0.apply(this,arguments),h=S.hero;if(S.fl&&S.fl.b82==null){const n=(h.a||[]).reduce((a,b)=>a+b,0),P=S.fl.rb&&S.fl.rb.ps;S.fl.b82=!nw&&n>0?1:0;
  // 전생의 나의 힘도 예전 셈으로 적혀 있다
  if(P&&P.s&&!P.b82){const q=P.lv;P.s=[P.s[0]*bdT(BD45.ka,q),P.s[1]*bdT(BD45.kr,q),P.s[2]*bdT(BD45.kr,q),Math.max(1,P.s[3]-bdT(BD45.sp,q))].map(Math.round);P.b82=1}
  h.hp=Math.min(h.hp,st(h).mhp);if(nw)S.fl.b105=1;else save()}
 // 체력이 레벨마다 3 오르게 된 뒤(0-105) 처음 켤 때: 지금 체력도 같은 비율로 차고, 이미 다시 나눈 사람에게도 기회를 한 번 더 준다
 if(S.fl&&!S.fl.b105){S.fl.b105=1;const m=st(h).mhp,o=m-(V38.heroHp||0)*(h.lv-1);if(h.hp>0&&o>0)h.hp=Math.max(1,Math.min(m,Math.round(h.hp/o*m)));if(!nw&&(h.a||[]).some(v=>v>0))S.fl.b82=1;save();hud()}
 if(bdRe())bdTell();return r}}
// 켜고 나서 지도가 조용해지면 한 줄 알리고 「캐릭터」 단추를 가리킨다. 눌러서 창을 열면 그친다
let bdTm=0;function bdTell(){clearInterval(bdTm);let said=0;const b=$('b0'),d=mkEl('i',null,'pt82');d.hidden=true;const f=document.querySelector('#gd39 svg');if(f)d.append(f.cloneNode(true));d.append(mkEl('b','점수 다시 나누기'));
 bdTm=setInterval(()=>{if(S.fl.b82!=1){clearInterval(bdTm);d.remove();return}const ok=mode=='map'&&!B&&!pending&&$('win').hidden&&$('menu').hidden&&!AQ.on&&!AUTO.on&&(document.getElementById('gd39')||{hidden:true}).hidden;if(ok&&!said&&$('toast').hidden){said=1;toast('체력은 레벨마다 3 씩 저절로 오른다.\n점수를 한 번 모두 다시 나눌 수 있다.',5200)}d.hidden=!ok;if(ok&&b&&d.parentNode!=b)b.append(d)},500)}
{const c0=charWin;charWin=function(t){const r=c0.apply(this,arguments);if(S.fl.b82==1&&!$('win').hidden){S.fl.b82=2;save()}return r}}
{const e=mkEl('style');e.textContent=`#win .st38.thin{background:rgba(190,60,40,.26);border-color:rgba(255,130,100,.55)}#win .re82 button{white-space:nowrap}
#b0 .pt82{position:absolute;inset:-4px;border-radius:13px;border:3px solid #ffd84a;box-shadow:0 0 12px 3px rgba(255,205,60,.7);pointer-events:none;animation:gd39r 1s ease-in-out infinite;z-index:5}#b0 .pt82[hidden]{display:none}#b0 .pt82 svg{position:absolute;left:50%;bottom:calc(100% - 9px);rotate:180deg;width:38px;height:38px;margin-left:-22px;animation:gd39f .8s ease-in-out infinite reverse}#b0 .pt82 b{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(100% + 32px);white-space:nowrap;font:400 14px/1 'Jua',sans-serif;color:#2b1a0c;background:#ffe27a;border-radius:9px;padding:6px 10px;box-shadow:0 2px 5px rgba(0,0,0,.45)}`;document.head.append(e)}
