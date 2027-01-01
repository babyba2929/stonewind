/* ---------- 자동 전투 ----------
   전투 화면의 「자동 전투」 하나뿐이다. 켜 두면 다음 전투에도 이어지고 공격만 한다. 예전의 포획용 자동(S.ao.cap)과 자동 이동(S.ao.mv)은 없앴다
   1레벨 짐승이 나오면 바로 치지 않는다: 안내를 띄우고 V38.lv1.wait 초 기다린다. 그동안 화면을 누르면 이번 전투는 직접 하고(다음 전투부터 다시 자동), 안 누르면 다시 공격한다. 퀘스트 자동 진행도 같다. 설정에서 끄면(S.ao.nw1) 기다리지 않고 바로 공격한다 */
{const h0=autoHero;autoHero=function(al){const a=h0(al),q=petSpare();return a&&(a.t=='run'||a.t=='item'||a.t=='skill'&&a.sk&&a.sk.heal)||!q?a:{t:'out',to:q}}}
// 지도에는 자동 단추가 없다. 돌아다니며 사냥하는 자동 이동은 뺐다(켜려고 하면 아무 일도 하지 않는다). 켜진 채 저장된 것도 끈다
{const u0=autoUI;autoUI=function(){u0();if(!B)$('auto').hidden=true}}
{const a0=autoSet;autoSet=function(v,why){if(!v)return a0(v,why)}}
{const f0=fixHunt;fixHunt=function(){f0();AUTO.on=false;S.ao.mv=0}}
autoMenu=async function(){for(;;){const o=S.ao,L=[25,35,50,65];log('자동 전투\n전투 화면의 「자동 전투」를 켜면 알아서 공격한다. 다음 전투에도 이어진다.');
 const i=await choose([`자동 전투 ${o.bt?'끄기':'켜기'}`,`약초 ${o.herb?'쓰지 않기':'알아서 쓰기'}`,`회복 기준 바꾸기 (${o.hp||35}%)`,'닫기']);if(i==3||i<0)return;
 if(i==0)o.bt=o.bt?0:1;else if(i==1)o.herb=o.herb?0:1;else o.hp=L[(L.indexOf(o.hp||35)+1)%L.length];save()}};
{const s=mkEl('style');s.textContent=`#lv138{position:absolute;left:50%;top:calc(var(--st) + 46px);transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:10px;padding:6px 16px 6px 8px;border-radius:14px;background:rgba(43,24,12,.93);border:2px solid #ffd257;color:#fff3d8;pointer-events:none;white-space:nowrap}#lv138 b{display:block;font:400 18px/1.25 'Jua',sans-serif;color:#ffe066}#lv138 span{font-size:14px}#lv138 i{font:400 30px/1 'Jua',sans-serif;color:#ffe066;min-width:22px;text-align:center}`;document.head.append(s)}
const LV1W=window.V38&&V38.lv1||{rate:{1:.05},wait:3.5};
function lv1Wait(f){const b=B;let left=LV1W.wait*1000,l=0,done=0;b.man=1;b.lv1=1;ui();snd('level');$('lv138')&&$('lv138').remove();
 const d=mkEl('div'),x=mkEl('div'),n=mkEl('i');d.id='lv138';d.setAttribute('role','status');x.append(mkEl('b',`1레벨 ${SP[f.id].n} 발견!`),mkEl('span','포획하려면 화면을 누르세요'));d.append(petMini(f.id,true,46),x,n);stage.append(d);
 const end=go=>{if(done)return;done=1;clearInterval(iv);removeEventListener('pointerdown',tap,true);removeEventListener('keydown',tap,true);d.remove();if(go&&B==b&&b.man){b.man=0;ui();autoKick()}},
 tap=e=>{if(window.LK38||e.target&&e.target.closest&&e.target.closest('#lkb38'))return;end(0)},
 // 명령을 고를 수 있게 된 때부터 센다
 iv=setInterval(()=>{if(B!=b||!b.man)return end(0);const t=performance.now();if(!pending||document.hidden){l=0;return}if(l)left-=t-l;l=t;n.textContent=Math.max(1,Math.ceil(left/1000));if(left<=0)end(1)},100);
 n.textContent=Math.ceil(left/1000);addEventListener('pointerdown',tap,true);addEventListener('keydown',tap,true)}
{const a0=autoMeet;autoMeet=async function(foes,boss){const f=!boss&&!B.test&&!S.ao.nw1&&autoOn()&&!fzOn()&&S.pets.length<5&&!foes.some(f=>f.shy)&&foes.filter(f=>f.lv==1).sort((a,b)=>rar(b.id)-rar(a.id))[0];if(f)return lv1Wait(f);return a0(foes,boss)}}

/* ---------- 1레벨 짐승 ---------- 포획용이라 드물게만 나온다. 굴, 신전, 사냥터에는 안 나온다(2레벨부터). 귀한 펫일수록 더 드물다 (V38.lv1.rate: 희귀도마다 한 마리가 1레벨일 확률). 다만 그 땅에서 2% 아래로 나오는 종은 1레벨일 때가 많다(12-30, 두 번 어렵지 않게)
   지역이나 밤 짐승의 표가 정한 레벨 위에 마지막으로 정한다 */
const lv1Dun=M=>!!(M.cave||M.base38||M.hg||!M.land),
 // 그 땅에서 나올 비율. 밤에만 나오는 것은 밤 짐승의 표에서 본다
 lv1Sh=(M,id)=>{const f=T=>{const e=T&&T.find(e=>e[0]==id&&e[1]>0);return e?e[1]/T.reduce((a,x)=>a+x[1],0):null};return f(M.enc&&M.enc.t)??f((window.V37&&V37.night||{})[Object.keys(MAPS).find(z=>MAPS[z]===M)])??1},
 lv1P=(M,id)=>{if(lv1Dun(M))return 0;const r=LV1W.rate[rar(id)]||0;return LV1W.few&&lv1Sh(M,id)<LV1W.few?Math.max(r,LV1W.ranos.includes(id)?LV1W.rano:LV1W.up):r};
/* 한 무리의 레벨: 무리마다 기준 레벨 하나를 정하고 모두 그 ±1 안으로 맞춘다(15면 14~16). 지역의 레벨 범위도 넘지 않는다. 1레벨만 예외로 lv1P 의 확률로 섞인다
   기준은 이미 뽑힌 짐승의 레벨에서 고른다(초반에 약하게 낮춰 둔 것을 지키려고). 1레벨과 「희귀한 짐승」의 레벨은 기준으로 삼지 않는다 */
const lvPack=(M,fs)=>{const A=M.enc,up=M.hg?0:shift(S.map),lo=A.lv[0]+up,hi=A.lv[1]+up,C=fs.filter(f=>f.lv>1&&!f.rare).map(f=>f.lv);let L=C.length?pick(C):ri(lo,hi);if(!C.length&&S.hero.lv<=3)L=Math.min(L,S.hero.lv+1);L=Math.max(2,Math.min(LVMAX,L));const a=Math.max(2,Math.min(L,Math.max(L-1,lo))),b=Math.min(LVMAX,Math.max(L,Math.min(L+1,hi)));return[a,b]};
const lv1Fix=(M,fs)=>{const[a,b]=M.hg?[2,LVMAX]:lvPack(M,fs);fs.forEach((f,i)=>{const lv=!f.shy&&Math.random()<lv1P(M,f.id)?1:f.lv>=a&&f.lv<=b?f.lv:M.hg?2:ri(a,b);if(lv==f.lv)return;const n=f.shy?mkShy(f.id,lv):mk(f.id,lv);n.w=1;n.t=f.t;if(f.rare)n.rare=1;n.hp=st(n).mhp;fs[i]=n});return fs};
// 다른 규칙이 모두 끝난 뒤에 감싼다
setTimeout(()=>{for(const k of FZ38.maps)if(MAPS[k])MAPS[k].xp38=FZ38.xp;const w0=wild;wild=function(M){return fzOn()?fzFix(M,w0(M)):lv1Fix(M,w0(M))}},0);
/* 처음 사냥터 (V38.first): 1레벨이 흔하고 모두 약하다. 레벨은 내 레벨을 넘지 않는다(1레벨일 때만 2까지). 환생한 뒤에는 보통 규칙을 쓴다 */
const FZ38=window.V38&&V38.first||{maps:[]},fzOn=()=>FZ38.maps.includes(S.map)&&!S.fl.rb&&!(window.ST40&&ST40.guest())/* 손님으로 온 사람에게는 첫 사냥터가 아니다 */;
const fzFix=(M,fs)=>{const l=S.hero.lv,p=FZ38.one[Math.min(l,FZ38.one.length)-1],top=Math.max(2,Math.min(M.enc.lv[1],l));return fs.map(f=>{const lv=f.rare?Math.min(f.lv,l+1):Math.random()<p?1:ri(2,top),n=mk(f.id,lv);n.w=1;if(f.rare)n.rare=1;n.t={...(f.t||{}),hp:(f.t&&f.t.hp||1)*FZ38.hp,atk:(f.t&&f.t.atk||1)*FZ38.atk};n.hp=st(n).mhp;return n})};

/* ---------- 펫 꺼내기 ----------
   앞에 선 펫이 쓰러지면 저절로 바뀌지 않는다. 주인공이 자기 차례에 「펫」을 골라 다음 펫을 꺼낸다(자동 전투도 같다). B.out: {u 나오는 펫, t0} */
const petSpare=()=>!B||B.pets.length>=B.pmax||rest45()||FL45.GO.out.size/* 날아간 펫 대신 나설 펫은 저절로 정하지 않는다 (v38_fall.js) */?null:S.pets.find(p=>p.hp>0&&p!=B.rp&&!B.pets.includes(p))||null;
async function petOut(p){if(!p||p.hp<=0||B.pets.includes(p))return;B.pets.push(p);place();B.out={u:p,t0:now()};snd('catch');try{jDust(bx(S.hero),7,.8)}catch(e){}await msg(`${nm(p)}, 나와라!`,800);B.out=null}
{const j0=jIn;jIn=function(u,tm){const O=B&&B.out;if(!O||O.u!=u||reduce)return j0(u,tm);const k=Math.min(1,Math.max(0,(tm-O.t0)*(S.bs>1?S.bs:1)/430)),h=bx(S.hero),b=bx(u),v=1-k*k*(3-2*k);return k>=1?j0(u,tm):[(h.x-b.x)*v,(h.y-b.y)*v-Math.sin(k*Math.PI)*22,1,2,k*2,Math.min(1,k*3)]}}
