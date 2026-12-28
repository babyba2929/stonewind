/* ---------- v3.8 펫 탑승서 ----------
   탑승서가 있어야 펫을 탈 수 있다. 세 등급(V38.ride.tiers): 초급 레오와 라키오, 중급 혼과 라노, 고급 사신수. 표에 없는 펫은 타지 못하고 전투에만 나간다.
   탑승서는 펫을 주지 않는다. 직접 포획해야 한다. 조건(need)을 모두 갖추면 마을의 조련사가 준다. 탑승서 창에서 펫을 누르면 나오는 곳이 보인다.
   - 탈 수 있는 모습이 있는지는 예전처럼 canRide 가, 탑승서까지 있는지는 rideOK 가 본다
   - 저장: S.fl.rl {g 받은 등급(0~3), t 알려 준 등급, p 선물 펫을 고른 등급}. 전부터 하던 저장은 지금까지 한 일로 명성이 정해져 있어 조련사를 한 번 만나면 차례로 받는다
   - V38.ride 를 지우면 예전처럼 탑승서 없이 탄다 */
const RD38=window.V38&&V38.ride,LIC38={};if(RD38)RD38.tiers.forEach((t,i)=>{if(Array.isArray(t.pets))for(const id of t.pets)LIC38[id]=i+1});
function licOf(id){return RD38?LIC38[id]||9:0}
if(RD38){const c0=canRide;canRide=function(id,q){return(!!LIC38[id]||licOld(id))&&c0(id,q)}}
// 예전 등급표로 받은 탑승서: 그때 탈 수 있던 펫은 계속 탄다. 이 판이 나오기 전의 저장이면 받은 등급을 old 에 적어 둔다
function licOld(id){const o=RD38&&RD38.old&&RD38.old[id];return!!(o&&S&&S.fl&&S.fl.rl&&(S.fl.rl.old|0)>=o)}
// 그 펫이 나오는 곳 [지역 이름표들], 레벨이 낮은 곳부터
const licZone=id=>Object.keys(MAPS).filter(z=>MAPS[z].enc&&!MAPS[z].hg&&!MAPS[z].base38&&MAPS[z].enc.t.some(e=>e[0]==id)).sort((a,b)=>MAPS[a].enc.lv[0]-MAPS[b].enc.lv[0]);
function licS(){const F=S.fl||(S.fl={}),r=F.rl||(F.rl={g:0,v:2});if(r.v!=2){r.v=2;r.old=r.g|0}return r}
function rideOK(id){return canRide(id)&&(!RD38||licS().g>=licOf(id)||licOld(id))}
const licNm=i=>RD38.tiers[i-1].n;
// 등급의 조건 {t 글, ok}
function licCond(i){const N=RD38.tiers[i].need||{},o=[],n=x=>x.toLocaleString('en-US'),add=(t,v,g)=>o.push({t:t+(v<g?` (지금 ${n(v)})`:''),ok:v>=g});
 if(N.lv)add(`Lv ${N.lv}`,rebN()&&S.fl.rb.mx>S.hero.lv&&i<2?S.fl.rb.mx:S.hero.lv,N.lv);if(N.q)o.push({t:'촌장의 밀림 퀘스트 끝내기',ok:S.q>=N.q});const q=FM38&&FM38.ranks[N.rank];if(q)add(`부족 명성 ${n(q.at)}`,fame(),q.at);
 if(N.tok)add(`사신수 ${N.tok}마리 이기기`,tokN(),N.tok);if(N.rb)add(`환생 ${N.rb}번`,rebN(),N.rb);if(N.duel){const m=S.fl.dl&&S.fl.dl.m|0;o.push({t:`결투장 ${N.duel}위`+(m&&m<=N.duel?'':m?` (최고 ${m}위)`:''),ok:!!m&&m<=N.duel})}return o}
function licReady(){if(!RD38||!S||!S.hero)return false;const g=licS().g;return g<RD38.tiers.length&&licCond(g).every(c=>c.ok)}
const licWho=()=>['','조련사','조련사 눈결','조련사 버들'][contOf(contY())]||'조련사',licLast=w=>w.split(' ').pop();
function licLine(){return`${licWho()}: 「${licNm(licS().g+1)}」 받기 (받을 수 있다)`}
if(RD38){const s=mkEl('style');s.textContent=`#win .lic{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;align-items:stretch}
#win .licc{position:relative;display:grid;grid-template-rows:auto auto 1fr auto;gap:5px;align-content:start;padding:9px 9px 10px;border-radius:7px;color:#3a2412;background:linear-gradient(170deg,#f7e9c3,#e6cd96);border:2px solid #8a5f2e;box-shadow:inset 0 0 0 2px rgba(255,248,222,.75)}
#win .licc.no{filter:grayscale(.55) brightness(.8)}#win .licc h3{margin:0;font:400 18px/1.2 'Jua',sans-serif;color:#5a2e10;text-align:center;text-shadow:none}#win .licc .who{text-align:center;font-size:13.5px;line-height:1.35}
#win .licc .pp{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:1px;min-height:76px}#win .licc .pp .lp{all:unset;cursor:pointer;border-radius:8px;padding:1px;line-height:0}#win .licc .pp .lp.on{box-shadow:0 0 0 2px #c0301c}#win .licc .pp canvas{width:46px;height:46px}#win .licc ul{list-style:none;margin:0;padding:0;font-size:13px;line-height:1.5}#win .licc li.ok{color:#2c6a1e}#win .licc li:not(.ok){color:#8a3a1e}
#win .licc .stamp{position:absolute;right:7px;top:6px;padding:3px 8px 2px;border:3px solid #c0301c;border-radius:8px;color:#c0301c;font:400 15px/1.1 'Jua',sans-serif;transform:rotate(10deg);background:rgba(255,240,214,.82)}
#win .licc button{width:100%;min-height:38px}#a2.lock span{font-size:12px}`;document.head.append(s)}
// 탑승서 창. who: 앞에 있는 조련사 (없으면 멀리서 연 것이라 받기 대신 데려다주기)
function licWin(who){dlgOff();return new Promise(res=>{let note='',go=false,fnd=null;const shut=()=>{winShut();save();hud();res(go);if(go)setTimeout(()=>{if(mode!='map'||pending||B)return;if(go=='f')sys(fameOpen);else if(go=='g')sys(licGift);else aqStart(go=='z'?'licz':'lic38')},60)};
 const draw=()=>{const r=licS(),w=winOpen('펫 탑승서',1,shut),n=mkEl('p',note||(who?`${licLast(who)}: 부족이 믿는 사람에게만 짐승의 등을 내준단다. 조건을 채워 오면 탑승서를 줄게.`:licReady()?'탑승서를 받을 수 있다! 조련사에게 가자.':r.g>=RD38.tiers.length?'탑승서를 모두 받았다. 펫을 누르면 나오는 곳이 보인다.':'조건을 채우면 조련사가 탑승서를 준다. 펫은 직접 포획해야 한다. 펫을 누르면 나오는 곳이 보인다.'),'note'),L=mkEl('div',null,'lic');n.style.margin='0 46px 7px 0';n.setAttribute('role','status');if(note)n.style.color='#ffe066';w.append(n);
  if(fnd){const z=licZone(fnd),has=[...S.pets,...S.box].some(p=>p.id==fnd),q=z.find(k=>aqOpen(k)&&contOf(mapY(k))==contOf(contY())),t=mkEl('div',null,'pt38');t.append(petMini(fnd,true,40),mkEl('span',`${SP[fnd].n}: ${has?'데리고 있다. ':''}${SEAL38.has(fnd)?'환생한 뒤 신수에게 다시 도전하면 포획할 수 있다':z.length?z.slice(0,2).map(k=>`${MAPS[k].n} (Lv ${MAPS[k].enc.lv[0]}~${MAPS[k].enc.lv[1]})`).join(', ')+'에서 나온다':'신수를 이기면 만난다'}`));if(q)t.append(btn('가기',()=>{LICZ=q;go='z';shut()}));w.append(t);t.style.marginBottom='7px'}
  RD38.tiers.forEach((T,i)=>{const got=r.g>i,now=r.g==i,c=mkEl('div',null,'licc'+(got||now?'':' no')),pp=mkEl('div',null,'pp'),A=T.pets.filter(id=>SP[id]&&(canRide(id)||!CUST0[id]));
   for(const id of A){const m=mkEl('button');m.type='button';m.className='lp'+(fnd==id?' on':'');m.append(petMini(id,true,46));m.setAttribute('aria-label',SP[id].n+' 나오는 곳');m.onclick=()=>{snd('tap');fnd=id;draw()};pp.append(m)}c.append(mkEl('h3',T.n),mkEl('div',T.d,'who'),pp);
   if(got)c.append(mkEl('span','받음','stamp'),Object.assign(mkEl('div','탈 수 있다','who'),{style:'color:#2c6a1e'}));
   else{const u=mkEl('ul');if(!now)u.append(mkEl('li',`· ${licNm(i)}를 먼저 받기`));for(const q of licCond(i)){const l=mkEl('li',(q.ok?'✓ ':'· ')+q.t);if(q.ok)l.className='ok';u.append(l)}const f=mkEl('div');f.append(u);if(now&&who){const b=btn('받기',()=>{r.g=i+1;r.t=i+1;snd('level');save();hud();shut();setTimeout(()=>toast(`「${licNm(i+1)}」를 받았다! 이제 ${RD38.tiers[i].d}를 탈 수 있다.`,3600),200)},!licReady());if(licReady())b.className='go';f.append(b)}c.append(f)}
   L.append(c)});w.append(L);const ac=mkEl('div',null,'acts');ac.style.marginTop='9px';if(!who&&licReady()){const b=btn('조련사에게 가기 (자동)',()=>{go=true;shut()});b.className='go';ac.append(b)}if(licOwe()){const b=btn('선물 펫 고르기',()=>{go='g';shut()});b.className='go';ac.append(b)}if(!licReady()&&r.g<RD38.tiers.length&&FM38)ac.append(btn('명성 올리는 법',()=>{go='f';shut()}));ac.append(btn('닫기',shut));w.append(ac)};draw()})}
// 조련사들: 받을 것이 있으면 먼저 내주고, 메뉴에도 「펫 탑승서」가 있다
if(RD38&&window.LNPC!==null)for(const who of['조련사','조련사 눈결','조련사 버들']){const n=typeof LNPC!='undefined'&&LNPC.find(q=>q.n==who);if(!n)continue;const f0=n.f;n.f=async function(){if(AQ.on&&AQ.job=='lic38'){aqStop(`${who}에게 왔다.`);await licWin(who);return}if(licReady()){await talk([`${licLast(who)}: 마침 잘 왔어! 이제 「${licNm(licS().g+1)}」를 줘도 되겠는걸.`]);await licWin(who);return}return f0.apply(this,arguments)}}
let LICZ=null;{const j0=aqJobs;aqJobs=function(){const o=j0();if(AQ.on&&AQ.job=='licz'&&LICZ)o.push({k:'licz',t:'펫이 나오는 곳에 가기',plan:()=>({zone:LICZ,txt:`${MAPS[LICZ].n}에 가기`,stop:S.map==LICZ?`${MAPS[LICZ].n}에 왔다. 여기서 만날 수 있다!`:void 0})});if(licReady())o.unshift({k:'lic38',t:licLine(),plan:()=>{const p=aqNpc(licWho())||aqNpc('조련사');return p?{to:p,txt:'탑승서를 받으러 조련사에게 가기'}:{stop:'조련사를 찾지 못했다.'}}});return o}}
{const m0=marks;marks=function(){const o=m0();if(licReady())o.set(licWho(),'ready');return o}}
// 탑승 단추
{const t0=rideToggle;rideToggle=async function(){const p=activePet();if(RD38&&!S.ride&&p&&canRide(p.id)&&!rideOK(p.id)){await licWin('');return}return t0()}}
// 받을 수 있게 되면 한 번 알려 준다
{const i0=idle;idle=function(){i0();try{if(RD38&&mode=='map'&&licReady()&&S.pets.length&&fmS().r>=0&&(licS().t|0)<=licS().g){const r=licS();r.t=r.g+1;setTimeout(()=>toast(`「${licNm(r.g+1)}」를 받을 수 있다! 조련사를 찾아가 보자.\n(아래 가운데 줄을 누르면 데려다준다)`,4200),900)}}catch(e){}}}
{const b0=boot;boot=function(){const was=S.ride,p=S.pets[S.act]||S.pets[0],r=b0();if(RD38&&was&&p&&canRide(p.id)&&!rideOK(p.id)){S.ride=false;save();hud();const say=()=>{if(mode!='map'||pending||B)return setTimeout(say,1200);toast(`이제 펫을 타려면 「펫 탑승서」가 있어야 한다.\n${licReady()?'지금 받을 수 있다! 오른쪽의 「탑승서」 단추를 눌러 보자.':'오른쪽의 「탑승서」 단추를 누르면 조건을 볼 수 있다.'}`,6000)};licS().t=licS().g+1;setTimeout(say,8200)}return r}}

/* ----- 탑승서 선물: 그 등급의 펫 하나를 고른다 (레벨 1) ----- */
const licOwe=()=>0; // 탑승서가 펫을 주던 것은 뺐다
function licGift(){dlgOff();return new Promise(res=>{const r=licS(),T=RD38.tiers[r.p|0];if(!T||!licOwe())return res();const ids=(T.gift||T.pets).filter(id=>SP[id]);let pk=null;const shut=()=>{winShut();save();hud();res()};
 const draw=()=>{const w=winOpen(`「${T.n}」 선물`,1,shut),G=mkEl('div');w.append(mkEl('p',petFree()<1?'펫을 둘 자리가 없다. 보관소를 비우고 다시 열어 보자.':'이제 바로 탈 수 있는 펫을 하나 고르자. (레벨 1)','note'));G.style.cssText=`display:grid;grid-template-columns:repeat(${ids.length},minmax(0,1fr));gap:9px`;
  for(const id of ids){const b=mkEl('button',null,'tt38'+(pk==id?' on':''));b.type='button';b.append(petPic(id,96),mkEl('b',SP[id].n),mkEl('span',[...S.pets,...S.box].some(p=>p.id==id)?'이미 데리고 있다':'탈 수 있다'));b.onclick=()=>{snd('tap');pk=id;draw()};G.append(b)}w.append(G);
  const a=mkEl('div',null,'acts');a.style.marginTop='10px';a.append(btn('다음에',shut),btn(pk?`${SP[pk].n} 받기`:'펫을 고르자',()=>{const g=petGive(pk,1);if(!g)return;r.p=(r.p|0)+1;snd('level');winShut();save();hud();res();const n=nm(g.m);setTimeout(()=>toast(`${n}${j(n,'을','를')} 받았다!${g.box?' (보관소로 갔다)':''}\n「펫」 창에서 「탑승」을 누르면 탈 수 있다.`,4200),200);if(licOwe())setTimeout(()=>{if(mode=='map'&&!pending&&!B)sys(licGift)},4600)},!pk||petFree()<1));w.append(a)};draw()})}
// 전에 탑승서를 받은 저장: 켜면 고르는 창이 한 번 뜬다. 「다음에」를 누르면 탑승서 창에서 다시 열 수 있다
{const b0=boot;boot=function(){const r=b0();if(RD38&&S.fl&&licOwe()&&!S.fl.rlg){let n=0;const go=()=>{if(S.fl.rlg||n++>200)return;if(mode!='map'||pending||B||!$('win').hidden||mv||!$('toast').hidden||document.getElementById('hs38')||AUTO.on||AQ.on)return setTimeout(go,900);S.fl.rlg=1;save();sys(licGift)};setTimeout(go,2600)}return r}}

// ----- 걷는 그림이 있는 펫의 앞쪽 몸 ----- 서 있는 앞쪽 그림(ov)과 가장 잘 맞는 자리를 걷는 칸에서 찾아 그 모양대로 떼어 둔다
const ROV=new WeakMap();
function rideOvCut(cq,ov,w){const rd=f=>{const c=mkC(f[2],f[3]),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(f.cv||cq.cv,f.cv?0:f[0],f.cv?0:f[1],f[2],f[3],0,0,f[2],f[3]);return x.getImageData(0,0,c.width,c.height)},O=rd(ov),V=rd(w),a=O.data,b=V.data,ow=O.width,oh=O.height,ww=V.width,wh=V.height,bx=Math.round(w[4]-ov[4]),by=Math.round(w[5]-ov[5]),P=[];
 for(let y=0;y<oh;y+=3)for(let x=0;x<ow;x+=3){const i=(y*ow+x)*4;if(a[i+3]>200)P.push([x,y,a[i],a[i+1],a[i+2]])}if(P.length<20)return null;const cost=(dx,dy,st)=>{let s=0;for(let n=0;n<P.length;n+=st){const p=P[n],X=p[0]+bx+dx,Y=p[1]+by+dy;if(X<0||Y<0||X>=ww||Y>=wh){s+=260;continue}const i=(Y*ww+X)*4;s+=b[i+3]<200?260:Math.abs(b[i]-p[2])+Math.abs(b[i+1]-p[3])+Math.abs(b[i+2]-p[4])}return s};
 let B0=[1e18,0,0];for(let dy=-20;dy<=20;dy+=2)for(let dx=-26;dx<=26;dx+=2){const s=cost(dx,dy,3)*(1+.004*Math.hypot(dx,dy));if(s<B0[0])B0=[s,dx,dy]}const[,ex,ey]=B0;B0[0]=1e18;for(let dy=ey-1;dy<=ey+1;dy++)for(let dx=ex-1;dx<=ex+1;dx++){const s=cost(dx,dy,1);if(s<B0[0])B0=[s,dx,dy]}
 const mx=bx+B0[1],my=by+B0[2],R=3,x0=Math.max(0,mx-R),y0=Math.max(0,my-R),x1=Math.min(ww,mx+ow+R),y1=Math.min(wh,my+oh+R);if(x1-x0<4||y1-y0<4)return null;const I=new ImageData(x1-x0,y1-y0),D=I.data,on=(x,y)=>x>=0&&y>=0&&x<ow&&y<oh&&a[(y*ow+x)*4+3]>128;
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=(y*ww+x)*4;if(!b[i+3])continue;const u=x-mx,v=y-my;if(on(u,v)||on(u-R,v)||on(u+R,v)||on(u,v-R)||on(u,v+R)){const j=((y-y0)*(x1-x0)+x-x0)*4;D[j]=b[i];D[j+1]=b[i+1];D[j+2]=b[i+2];D[j+3]=b[i+3]}}
 const c=mkC(x1-x0,y1-y0);c.getContext('2d').putImageData(I,0,0);return{c,x:x0,y:y0}}
function rideOv(c,cq,ov,id,x,y,k,d,ph){const F=frameOf(cq,d,'walk',0);if(F[3]!='walk')return false;const T=frameOf(cq,d,'walk',Math.floor(((ph%1+1)%1)*F[2])),w=T[0];if(!w)return false;let v=ROV.get(w);if(v===void 0){try{v=rideOvCut(cq,ov,w)}catch(e){v=null}ROV.set(w,v)}if(!v)return false;const u=refH(id)/cq.H*cq.o.s*k;c.save();c.translate(x+cq.o.dx*k*.5,y+cq.o.dy*k*.5);c.scale(T[1]?-u:u,u);c.imageSmoothingEnabled=false;c.drawImage(v.c,v.x-w[4],v.y-w[5]);c.restore();return true}
