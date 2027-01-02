/* ---------- 강화와 제작을 가방과 캐릭터 창에서 바로 ---------- (01-02 사용자, 추가할 일 0-108)
   가방의 재료 → 「강화하기」(강화석), 「만들 수 있는 것」(그 재료가 드는 것만 모은 제작 창). 장비 → 「장착」 옆의 「강화」. 탭마다 목록 아래에 「제작」.
   craftWin(사람, 탭, o): o.mat 그 재료로 만들 수 있는 것만, o.g [종류, 장비] 강화할 것(끼지 않은 것도), o.sel 먼저 골라 둘 것.
   닫으면 열었던 창으로 돌아온다. 들판으로 나가는 단추(재료 모으러 가기)를 누르면 'go' 를 돌려주고, 그때는 부른 창도 함께 닫는다.
   배우지 않은 것은 단추가 없다: 제작 LRN39.open('craft'), 강화 LRN39.noEnh() */
const mkOn=()=>!window.LRN39||LRN39.open('craft'),enOn=t=>mkOn()&&(t==null||t!='acc'&&!!EK39[t])&&!(window.LRN39&&LRN39.noEnh&&LRN39.noEnh());
// 강화에 드는 것: 스톤, 강화석, 지금 몇 번
const enhCost=(t,k)=>{const e=enhN(EK39[t]+k),X=V37.enh||{};return{sh:(e<5?120:X.sh||240)*(e+1)*gGr(t,k),ore:V38.ore.enh[Math.min(e,V38.ore.enh.length-1)],e}};
// 「강화」 단추에 적을 말. ok 0: 모자란다(흐리게. 눌러서 무엇이 얼마나 드는지 보고 모으러 갈 수 있다), -1: 끝까지 했다
const enhSt=(t,k)=>{const q=enhCost(t,k),o=q.ore-matN('ore');return q.e>=ENHMAX?{t:'최대 강화',ok:-1}:o>0?{t:`강화석 ${o}개 모자람`,ok:0}:S.sh<q.sh?{t:`${(q.sh-S.sh).toLocaleString('en-US')}스톤 모자람`,ok:0}:{t:'강화',ok:1}};
function enhBtn(t,k,go){const s=enhSt(t,k),b=btn(s.t,go,s.ok<0);b.classList.add('en108');if(!s.ok)b.classList.add('lo');b.setAttribute('aria-label',s.ok>0?`${gName(t,k)} 강화`:s.t);return b}
/* ----- 재료의 쓰임 ----- */
// 제작 창의 제목: 「두꺼운 가죽으로 만들기」. ㄹ 받침과 받침 없는 말은 「로」
const mkBy=m=>{const n=MAT[m].n,c=(n.charCodeAt(n.length-1)-44032)%28;return n+(c==0||c==8?'로':'으로')+' 만들기'};
// 그 재료가 드는 것 (지금 볼 수 있는 것만)
const matUse=m=>[...(V34.craft||[]).filter(r=>r.need[m]&&!(r.need.hmark&&S.hero.lv<HGLV)&&GXO(r.out[0])&&GT[r.out[0]]&&GT[r.out[0]][r.out[1]]),...(window.RG40&&RG40.bar()?RG40.L.filter(r=>r.make&&r.make.need[m]).map(r=>({out:['ring',r.k],need:r.make.need,sh:r.make.sh})):[])];
const mkOwn=r=>r.out[0]!='ring'&&r.out[0]!='item'&&gOwn(r.out[0],r.out[1]),mkLv=([t,k])=>t=='ring'||t=='item'?S.hero.lv:GT[t][k].lv||0;
// 만들 수 있는 것 → 지금 낀 것보다 좋은 것 → 레벨이 낮은 것. 가진 것은 맨 뒤
const mkSort=L=>{const up=([t,k])=>t=='ring'||t=='item'||crPow(t,k)>(t=='acc'?S.hero.acc?crPow('acc',S.hero.acc):0:(GT[t][S.hero[t]]||{v:0}).v),w=r=>mkOwn(r)?9:(crOK(r)?0:2)+(up(r.out)?0:1);return L.map(r=>[w(r),mkLv(r.out),r]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])};
// 나오는 땅: 지금 있는 부족의 땅에 있으면 그곳부터, 없으면 레벨이 낮은 두 곳 (제작 창의 글과 같다)
function matZones(m){const Z=[...new Set([...W34.ob.filter(n=>n.ob=='node'&&n.m==m).map(n=>n.z),...Object.keys(MAPS).filter(z=>MAPS[z].enc&&!MAPS[z].hg&&!MAPS[z].base38&&mtDrop(z,m).length)])].filter(z=>MAPS[z]&&MAPS[z].enc).sort((a,b)=>MAPS[a].enc.lv[0]-MAPS[b].enc.lv[0]),op=Z.filter(aqOpen),E=window.ST40&&ST40.at(),near=E?op.filter(z=>E.T.maps.includes(z)):[],go=near.length?mkWalk(E.T):null,nw=go?near.filter(z=>go.has(z)):[];return(nw.length?nw:near.length?near:op.length?op:Z).slice(0,2)}
// 지금 걸어서 갈 수 있는 그 부족의 땅 (잠긴 문 너머는 뺀다)
function mkWalk(T){const Q=[T.vm];for(const k of Q)for(const e of(MAPS[k]&&MAPS[k].exits)||[])if(T.maps.includes(e.to)&&!Q.includes(e.to)&&!(e.lk&&!e.lk()))Q.push(e.to);return new Set(Q)}
// 모으는 중인 재료: 「재료 모으러 가기」를 눌러 둔 것과 지금 하는 퀘스트
function matWant(){const o={},r=S.fl.crf&&(S.fl.crf[0]=='ring'?window.RG40&&RG40.BY[S.fl.crf[1]]&&RG40.BY[S.fl.crf[1]].make:(V34.craft||[]).find(r=>r.out[0]==S.fl.crf[0]&&r.out[1]==S.fl.crf[1]));if(r)Object.assign(o,r.need);try{const E=ST40.at(),Q=E&&E.Q();if(Q&&Q.ty=='mat'&&E.st(Q)==1)Object.assign(o,Q.need)}catch(e){}return Object.keys(o).filter(m=>MAT[m])}
// 그 재료를 주는 짐승의 얼굴 (셋까지). 귀한 재료는 땅마다 가장 드문 짐승이 맨 앞
function matFace(m){const F=[];if(!MATW[m]&&m!='ore')for(const z of matZones(m))for(const k of mtDrop(z,m))if(!F.some(q=>SP[q].n==SP[k].n))F.push(k);return F.slice(0,3).map(k=>{const c=petMini(k,true,40);c.title=SP[k].n;c.setAttribute('role','img');c.setAttribute('aria-label',SP[k].n);return c})}
// 재료 칸의 설명: 나오는 곳은 짐승의 얼굴과 땅 이름, 쓰는 곳은 장비의 그림
function matInfo(m){const d=mkEl('div',null,'mi108'),row=(t,ic,tx)=>{const r=mkEl('div',null,'mr'),f=mkEl('div',null,'fc');r.append(mkEl('small',t));for(const i of ic)f.append(i);r.append(f);if(!ic.length)f.remove();if(tx)r.append(mkEl('b',tx));d.append(r)},Z=MATW[m]||m=='ore'?[]:matZones(m),F=matFace(m);
 const node=Z.some(z=>W34.ob.some(n=>n.ob=='node'&&n.m==m&&n.z==z));row('나오는 곳',F,m=='ore'?'어느 짐승이든 가끔':matWhere(m)+(node&&!F.length?'에서 캔다':''));
 const U=mkSort(matUse(m)).filter(r=>!mkOwn(r)||r.out[0]=='ring').slice(0,4),ic=U.map(r=>r.out[0]=='ring'?RG40.ic(r.out[1],38):icoOf(r.out[0],r.out[1],38));
 if(m=='ore')row('쓰는 곳',['wep','arm'].filter(t=>S.hero[t]&&S.hero[t]!='none').map(t=>icoOf(t,S.hero[t],38)),'장비 강화');else if(U.length)row('쓰는 곳',ic,U.length==1?(t=>t[0]=='ring'?RG40.BY[t[1]].n:GT[t[0]][t[1]].n)(U[0].out):'');else row('쓰는 곳',[],matUse(m).length?'드는 장비를 모두 가졌다':'마을 사람의 부탁');return d}
{const e=mkEl('style');e.textContent=`#win .mk108{display:grid}#win .mk108 button{min-height:40px;font-size:16px;padding:2px 10px}#win .b38 .l:has(>.mk108){grid-template-rows:auto minmax(0,1fr) auto;gap:6px}#win.look .mk108,#win.look .rc .sc>.go{display:none}
#win .tabs .mt108{display:grid;place-items:center}#win .tabs .mt108 .uic{width:28px;height:28px}#win .en108.lo{opacity:.62;font-size:14px!important;line-height:1.15;word-break:keep-all}#win .gc40 .a.a3{grid-auto-flow:row;grid-template-columns:1fr 1fr}#win .gc40 .a.a3>:nth-child(3){grid-column:1/-1}#win .mi108{display:grid;gap:7px}#win .mi108 .mr{display:grid;gap:3px;padding:6px 9px 7px;border-radius:9px;background:rgba(0,0,0,.26);border:1px solid rgba(201,162,94,.4)}#win .mi108 small{font-size:12.5px;color:#e0cda4}#win .mi108 .fc{display:flex;gap:7px;align-items:center;min-height:38px}#win .mi108 b{font:400 15px/1.25 'Jua',sans-serif;color:#fff;word-break:keep-all}
@media(max-height:380px){#win .mk108 button{min-height:34px;font-size:15px}#win .mi108{gap:4px}#win .mi108 .mr{grid-template-columns:auto minmax(0,1fr);align-items:center;padding:2px 7px 3px;gap:0 8px}#win .mi108 .mr b{grid-column:1/-1;font-size:14px}#win .mi108 .mr small+b{grid-column:2}#win .mi108 .fc{min-height:32px;gap:5px}#win .mi108 .fc canvas,#win .mi108 .fc .uic{width:32px!important;height:32px!important}}`;document.head.append(e)}
