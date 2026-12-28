/* ---------- v3.4 바탕: 저장 옮기기, 희귀도, 경험치, 지역 경고 (2026-12-25) ----------
 apply22_v34.py 가 「시작」 구획 바로 앞에 끼워 넣는다. 기존 함수는 지우지 않고 감싸거나(boot, battle, stepTo, resultWin …) 바꿔 단다.
 표로 고칠 수 있는 값은 game/data/v34_data.js (window.V34) 에 있다. 그 파일이 없어도 게임은 돈다. */
const V34=window.V34&&typeof window.V34=='object'?window.V34:{},LVMAX=50;
const SACRED=(V34.sacred||['hyeonmu','baekho','jujak','cheongryong']).filter(k=>SP[k]);
// 희귀도 1 일반 2 고급 3 희귀 4 영웅 5 전설 6 신수. 표(V34.rarity)에 없으면 Lv1 능력치의 힘으로 정한다 (balance.js 머리말의 등급 기준)
const RARN=['','일반','고급','희귀','영웅','전설','신수'],RARC=['','#d9d2c0','#8fd68a','#7fc4ff','#d59bff','#ffc14d','#ff7d6e'];
const spPow=s=>s.hp*.35+s.atk+s.def*.9+s.spd*.6;
function rar(id){const s=SP[id];if(!s)return 1;const t=V34.rarity&&V34.rarity[id];if(t)return t;if(SACRED.includes(id))return 6;if(id=='lord')return 5;const p=spPow(s);return p<28?1:p<32.5?2:p<36?3:p<40?4:5}
// 저장에 새 칸을 채운다 (예전 저장은 그대로 열린다). sn 만난 종, zw 경고를 본 지역, eq 가진 장비, enh 강화, box 맡긴 펫,
// ch 2·3장 진행, fl 깃발(상자, 단서, 보스 …), sq 지역 부탁, hq 사냥 부탁, bs 싸움 빠르기
function fix34(){const d={sn:{},zw:{},eq:{wep:[],arm:[]},enh:{},box:[],ch:0,fl:{},sq:{},hq:null,bs:1,v34:1};
 for(const k in d)if(S[k]==null||typeof S[k]!=typeof d[k])S[k]=d[k];
 if(!Array.isArray(S.eq.wep))S.eq.wep=[];if(!Array.isArray(S.eq.arm))S.eq.arm=[];if(!Array.isArray(S.box))S.box=[];
 if(!S.eq.wep.includes(S.hero.wep))S.eq.wep.push(S.hero.wep);if(!S.eq.arm.includes(S.hero.arm))S.eq.arm.push(S.hero.arm);
 if(!WEP[S.hero.wep])S.hero.wep='club';if(!ARM[S.hero.arm])S.hero.arm='none';
 for(const k in S.dex)S.sn[k]=1;for(const p of[...S.pets,...S.box]){S.sn[p.id]=1;S.dex[p.id]=1;if(typeof p.bd!='number')p.bd=0}
 S.box=S.box.filter(p=>p&&SP[p.id]);if(S.ao.hp==null)S.ao.hp=35;if(typeof S.bs!='number'||!(S.bs>=1&&S.bs<=3))S.bs=1}
{const b0=boot;boot=function(){fix34();b0();if(typeof post34=='function')post34()}}

/* ----- 경험치: 싸움에 나선 모두가 받는다 -----
 예전에는 쓰러뜨린 쪽만 받아 펫이 나루보다 훨씬 늦게 자랐다. 이제 물리친 짐승의 경험치를 나루와 싸움에 나선 펫(탄 펫 포함)이 그대로 받고,
 쉬고 있던 펫은 절반을 받는다. 상대보다 레벨이 많이 높으면 덜 받고 낮으면 더 받는다. 나루보다 레벨이 낮은 펫은 따라붙도록 더 받는다. */
const xpAdj=(u,fl)=>Math.max(.3,Math.min(1.6,1+.1*(fl-u.lv)));
xpShare=function(){const h=S.hero,fs=B.foes.filter(f=>!f.cap),tot=fs.reduce((s,f)=>s+foeXp(f),0),fl=fs.length?fs.reduce((s,f)=>s+f.lv,0)/fs.length:h.lv,kx=B.kx||new Map(),out=[[h,Math.max(1,Math.round(tot*xpAdj(h,fl)))]];
 for(const p of S.pets){const inb=B.pets.includes(p)||p==B.rp||kx.has(p),up=Math.min(1.8,1+.08*Math.max(0,h.lv-p.lv));let x=tot*xpAdj(p,fl)*up*(inb?1:.5)*(1+(p.bd||0)/500);if(p.hp<=0&&!inb)x=0;x=Math.round(x);if(x>0)out.push([p,x])}return out};

/* ----- 지역 이름과 권장 레벨 ----- */
const zLv=k=>{const M=MAPS[k];return M&&M.enc?`권장 Lv${M.enc.lv[0]}~${M.enc.lv[1]}`:''};
// 높은 레벨 지역에 처음 들어설 때 한 번 묻는다. 「들어간다」를 고르면 그 지역은 다시 묻지 않는다
async function zoneAsk(z){const M=MAPS[z];mode='talk';ui();log(`이 앞은 ${M.n} (${zLv(z)}).\n지금 나루는 Lv${S.hero.lv}이라 짐승들이 훨씬 세다. 들어갈까?`);const i=await choose(['돌아간다','들어간다']);if(i==1){S.zw[z]=1;save()}mode='map';idle()}
const zHigh=z=>!!(z&&MAPS[z]&&MAPS[z].enc&&!S.zw[z]&&MAPS[z].enc.lv[0]>S.hero.lv+3);
{const s0=stepTo;stepTo=function(x,y,tm){const M=MAPS[S.map];if(M.land&&!B){const z=zkey(x,y);if(z&&z!=S.map&&zkey(S.x,S.y)!=z&&zHigh(z)&&!zlock(x,y)&&okT(M,x,y)){path=[];held=null;JD=null;dest=null;if(AUTO.on)autoSet(0,'레벨이 높은 지역 앞이라 자동 이동을 멈췄다.');zoneAsk(z);return}}return s0(x,y,tm)}}
// 자동 이동: 레벨이 높은 이웃 지역 가까이(3칸)로는 가지 않는다
function zEdge(x,y){for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const z=zkey(x+a,y+b);if(z&&z!=S.map&&MAPS[z]&&MAPS[z].enc&&MAPS[z].enc.lv[0]>S.hero.lv+3)return true}return false}

/* ----- 화면: 낮은 화면에서 창이 잘리지 않게 ----- */
{const st1=document.createElement('style');st1.textContent=`
#win .plist{max-height:calc(var(--H) - 84px);overflow:auto}
@media (max-height:440px){#win{padding-top:6px;padding-bottom:6px}#win h2{margin-bottom:5px;padding-top:2px;padding-bottom:2px;font-size:16px}#win .acts{margin-top:4px}#win p.note{margin:3px 0}}
.v34row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.v34grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));grid-auto-rows:76px;gap:6px;max-height:calc(var(--H) - 150px);overflow:auto;padding:2px}
.v34cell{position:relative;border:2px solid #6b4a30;border-radius:8px;background:rgba(40,24,14,.55);padding:3px 2px 2px;text-align:center;font-size:11px;line-height:1.2;color:inherit;height:76px;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:2px}.v34cell span{white-space:nowrap}
.v34cell.on{outline:3px solid #ffd98a}.v34cell.un{opacity:.55}.v34cell canvas{width:48px;height:48px;display:block;margin:0 auto}.v34cell i{position:absolute;right:3px;top:2px;font-style:normal;font-size:10px}
.v34tag{display:inline-block;border-radius:5px;padding:0 6px;font-size:12px;line-height:18px;color:#221;font-weight:700}
.v34list{display:grid;gap:5px;max-height:calc(var(--H) - 130px);overflow:auto}.v34list button{text-align:left}
.v34cmp{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:2px 8px;font-size:14px}.v34up{color:#2c8a2c;font-weight:700}.v34dn{color:#b3402a;font-weight:700}
`;document.head.append(st1)}
const tagEl=(t,c)=>{const e=mkEl('span',t,'v34tag');e.style.background=c||'#d9d2c0';return e};
// 작은 펫 그림 (도감, 보관소). known 이 거짓이면 검은 그림자로 그린다
function petMini(id,known=true,px=48){const c=mkEl('canvas'),x=c.getContext('2d');c.width=c.height=96;x.scale(2,2);try{mon(x,id,24,40,.72/Math.max(1,SP[id].z),1,0,false,true)}catch(e){}
 if(!known){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#1a120c';x.fillRect(0,0,96,96)}c.style.width=c.style.height=px+'px';return c}
