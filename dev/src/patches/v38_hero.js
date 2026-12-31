/* ---------- v3.8 주인공 고르기 ----------
   처음 시작할 때 다섯 주인공(V38.heroes) 가운데 하나를 고른다 (화면은 v38_new.js). 한 번 고르면 바꿀 수 없다. 모습과 이름만 다르고 능력은 같다.
   - 그림은 ext/characters/hero2~hero5 (resource-pack.json 에 "lazy":"hero" 로 적혀 있다). 켤 때 모두 받지 않고 고른 주인공 것만 받는다 (받는 일은 v38_fast.js). 그림이 없으면 이 화면은 나오지 않고 예전처럼 나루로 시작한다
   - 이야기 글의 「나루」는 보여 줄 때 고른 이름으로 바꾼다 (hnm). 다섯 이름은 모두 받침이 없어 조사가 그대로 맞는다
   저장: S.fl.nm 사용자가 정한 이름, S.fl.hc 고른 주인공 (없으면 나루), S.fl.hcs 고르는 화면을 본 적 있음 */
const HR38=window.V38&&V38.heroes||null;
// 사용자가 정한 이름은 받침이 있을 수 있어 뒤에 붙는 말도 맞춘다(나루야 → 민준아). 「나루터」「바람 나루」는 이름이 아니다. 이름에 「나루」가 들어 있어도 두 번 바뀌지 않게 이름 자리는 건너뛴다
const HNJ=[['야','아'],['가','이'],['는','은'],['를','을'],['와','과'],['로','으로'],['라','이라'],['랑','이랑'],['구먼','이구먼'],['였','이었']];
function hnm(t){const n=window.HN38;if(!n||n=='나루'||typeof t!='string'||!t.includes('나루'))return t;
 const f=x=>x.replace(/(바람 )?나루(?!터|말)(구먼|야|가|는|를|와|로|라|랑|였)?/g,(m,w,p)=>{if(w)return m;if(!p)return n;const q=HNJ.find(a=>a[0]==p);return n+j(n,q[1],q[0])});return n.includes('나루')?t.split(n).map(f).join(n):f(t)}
// 이름: 처음에 사용자가 정한다(8자까지, 12-31). 비워 두면 고른 캐릭터의 이름. 저장 S.fl.nm
const heroNmOk=v=>[...String(v||'').replace(/[\x00-\x1f<>:{}`"'\\]/g,'').replace(/\s+/g,' ').trim()].slice(0,8).join('').trim(),heroNm=()=>S.fl&&S.fl.nm||(HR38?HR38[heroNow()].n:'나루');
function heroNmSet(v){v=heroNmOk(v);if(v)S.fl.nm=v;else delete S.fl.nm;window.HN38=heroNm()}

/* ----- 주인공 ----- */
for(const k in HR38||{})if(k!='hero'){NPC0[k]=HR38[k].n;REFH['h_'+k]=refH('h_hero');for(const n in AT)if(n.startsWith('h_hero_'))AT['h_'+k+n.slice(6)]=AT[n]}
const heroHas=()=>!!HR38&&Object.keys(HR38).some(k=>k!='hero'&&((LZ&&LZ['h_'+k])||CUST0['h_'+k])),heroNow=()=>HR38&&HR38[S.fl&&S.fl.hc]?S.fl.hc:'hero',heroImg=k=>`${EXTD}characters/${k}/portrait.webp`;
async function heroSet(k){if(!HR38)return;if(!HR38[k])k='hero';if(k=='hero')delete S.fl.hc;else S.fl.hc=k;window.HN38=heroNm();if(k!='hero'&&!CUST0['h_'+k])await extNeed('h_'+k);extFull('h_'+k); /* 고르는 화면에서 받은 가벼운 그림이면 온전한 것으로 */if(heroNow()!=k)return;PAL.k=k=='hero'||CUST0['h_'+k]?k:'hero';actKey='';save();hud()}
// 고르는 화면은 v38_new.js 의 newGo. 아직 고른 적 없는 하던 저장은 캐릭터만 고른다
async function heroPick(){mode='talk';ui();await newGo(['hero','nm'],Promise.race([EXT.mp,extGo(),new Promise(r=>setTimeout(r,6000))]));mode='map';ui();hud()}
// 새 게임: 필드로 나가기 전에 캐릭터, 원소, 능력치를 모두 고른다
async function heroFirst(){if(window.HERO_OFF)return;const h=S.hero;h.n20=1;h.n0=ST20.n;h.a=[0,0,0,0];h.pts=ST20.n;delete h.ea;h.hp=st(h).mhp;mode='talk';ui();await newGo(['hero','nm','el','st'],Promise.race([EXT.mp,extGo(),new Promise(r=>setTimeout(r,6000))]));mode='map';ui();hud()}
{const b0=boot;boot=function(){if(S.fl)window.HN38=heroNm();if(HR38&&S.fl&&S.fl.hc&&HR38[S.fl.hc]){if(CUST0['h_'+S.fl.hc])PAL.k=S.fl.hc;else heroSet(S.fl.hc)}const r=b0();
 // 아직 고른 적이 없는 저장(고르다가 끈 새 게임도)에는 한 번 보여 준다
 if(HR38&&S.intro&&S.fl&&!S.fl.hcs&&!window.HERO_OFF){let n=0;const go=()=>{if(S.fl.hcs||n++>200)return;if(!heroHas()||mode!='map'||pending||B||!$('win').hidden||mv||AUTO.on||(window.AQ&&AQ.on))return setTimeout(go,700);sys(()=>S.bw>0||S.hero.lv>1||S.pets.length||S.q>0?heroPick():heroFirst())};setTimeout(go,1200)}return r}}
