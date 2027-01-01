/* ---------- 스톤으로 사는 상점 ---------- (2027-01-01, 할 일 0-15. 사용자: 「스톤으로 살 수 있는 상점으로 오픈해 놓게」)
   메뉴의 「상점」. 어디서나 연다. 파는 것과 값은 data/v38_shop.js, 반지의 값은 data/v38_ring.js 의 buy
   새 게임에서는 장인의 가르침을 마친 뒤에 열리고, 약초 하나를 사 보는 배우기(shp)가 붙는다 (v38_learn.js). 하던 저장에는 바로 보인다
   이미 가진 것도 또 살 수 있다. 「팔기」 탭에는 반지만 나온다(01-02, 추가할 일 0-51, 0-52). 마을 상점의 팔기에도 반지가 나온다
   마을 상인, 장터, 펫 기술 상점은 그대로다. 저장: S.fl.shp 한 번이라도 샀다 */
const STO40={t:''};
{const i0=icoOf;icoOf=function(T,k,z=36){return T=='ring'&&window.RG40?RG40.ic(k,z):i0(T,k,z)}} // 마을 상점의 팔기에서도 반지 그림
UIT.menu_shop=['c',96,96]; // 메뉴 그림: 있으면 이것을 쓴다
function storeWin(){const D=window.SHOP40;if(!D)return Promise.resolve();dlgOff();return new Promise(res=>{const n0=v=>v.toLocaleString('en-US'),TB=D.tabs.filter(t=>!t.ring||window.RG40&&RG40.bar()&&RG40.L.some(r=>r.buy));if(window.RG40&&RG40.bar())TB.push({k:'sell',n:'팔기'});let tab=TB.some(t=>t.k==STO40.t)?STO40.t:TB[0].k,sel=null,note='',ask=0;const shut=()=>{winShut();save();hud();res()};
 const list=()=>{const T=TB.find(t=>t.k==tab);if(tab=='sell')return RG40.L.filter(r=>RG40.has(r.k)).map(r=>({T:'ring',sell:1,k:r.k,n:r.n,p:RG40.price(r.k),c:RG40.cnt(r.k),sp:RG40.spare(r.k),d:[RG40.txt(r.k),`기력 ${r.c} 소모`]}));if(T.ring)return RG40.L.filter(r=>r.buy).map(r=>({T:'ring',k:r.k,n:r.n,p:r.buy,c:RG40.cnt(r.k),d:[RG40.txt(r.k),`기력 ${r.c} 소모`]}));
  return T.L.map(([t,k,p,d])=>{const o=(t=='item'?ITEM:MAT)[k];return o&&{T:t,k,n:o.n,p:p||o.p,c:t=='item'?S.inv[k]||0:matN(k),d:[d||o.d]}}).filter(e=>e&&e.p>0)};
 const ic=(e,z)=>e.T=='ring'?RG40.ic(e.k,z):icoOf(e.T,e.k,z);
 const buy=(e,n)=>{if(S.sh<e.p*n)return;S.sh-=e.p*n;const w0=e.T=='ring'&&RG40.worn(e.k);if(e.T=='ring')RG40.give(e.k);else if(e.T=='item')S.inv[e.k]=(S.inv[e.k]||0)+n;else S.mat[e.k]=matN(e.k)+n;S.fl.shp=1;snd('buy');note=e.T=='ring'?`${e.n}${j(e.n,'을','를')} 샀다.${!w0&&RG40.worn(e.k)?' 바로 장착했다.':''}`:`${e.n} ${n}개를 샀다.`;save();hud();draw()};
 const sell=e=>{if(e.sp<1)return;if(e.c==1&&!ask){ask=1;draw();return}ask=0;const v=RG40.sell(e.k);if(!v)return;snd('buy');note=`${e.n}${j(e.n,'을','를')} ${n0(v)}스톤에 팔았다.`;save();hud();draw()};
 const draw=()=>{STO40.t=tab;const L=list();if(!L.some(e=>e.k==sel))sel=(L[0]||{}).k;const cur=L.find(e=>e.k==sel),{gr,R}=shopFrame('상점',shut,TB.map(t=>[t.k,t.n]),tab,k=>{tab=k;sel=null;note='';ask=0;draw()});
  for(const e of L){const b=mkEl('button',null,'i38'+(e.k==sel?' on':'')+((e.sell?e.sp<1:S.sh<e.p)?' no':'')),x=mkEl('div');b.type='button';x.append(mkEl('b',e.n+(e.sell&&e.c>1?` ×${e.c}`:'')),mkEl('small',e.sell&&e.sp<1?'장착 중':n0(e.p)+'스톤'));if(!e.sell&&e.T=='ring'&&e.c)x.append(mkEl('small','가진 수 '+e.c,'hv40'));b.append(ic(e,42),x);b.setAttribute('aria-label',`${e.n} ${n0(e.p)}스톤`);b.onclick=()=>{if(sel!=e.k)snd('tap');sel=e.k;note='';ask=0;draw()};gr.append(b)}
  const B1=mkEl('div',null,'sc'),ac=mkEl('div',null,'ac');R.append(B1,ac);if(!cur){if(tab=='sell')gr.append(mkEl('p','팔 반지가 없다.','note'));return void ac.append(btn('닫기',shut))}
  const hd=mkEl('div',null,'hd'),t=mkEl('div');t.append(mkEl('b',cur.n),mkEl('small',cur.T=='ring'?cur.d[1]+(cur.c?` · 가진 수 ${cur.c}`:''):`가진 수 ${cur.c}개`));hd.append(ic(cur,62),t);B1.append(hd,mkEl('p',cur.d[0]));if(note)B1.append(mkEl('p',note,'say'));
  if(cur.sell){if(ask){B1.append(mkEl('p','마지막 하나다. 정말 팔까?','say'));ac.append(btn('판다',()=>sell(cur)),btn('취소',()=>{ask=0;snd('tap');draw()}))}else ac.append(btn(cur.sp<1?'장착 중이라 팔 수 없다':`팔기 (${n0(cur.p)}스톤)`,()=>sell(cur),cur.sp<1))}else if(cur.T=='ring')ac.append(btn(`사기 (${n0(cur.p)}스톤)`,()=>buy(cur,1),S.sh<cur.p));else for(const n of D.n){const b=btn('',()=>buy(cur,n),S.sh<cur.p*n);b.className='by40';b.append(mkEl('span',n+'개'),mkEl('small',n0(cur.p*n)+'스톤'));ac.append(b)}};draw()})}
MENU38.push({id:'shop',o:36,t:'상점',ic:'stone',f:()=>sys(storeWin)});
{const e=mkEl('style');e.textContent=`#win .dt38 .ac .by40{display:grid;align-content:center;justify-items:center;gap:1px;line-height:1.15}#win .by40 small{font-size:12.5px;opacity:.9}#win .i38 small.hv40{display:block;color:#b6f28a}`;document.head.append(e)}
