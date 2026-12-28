/* ---------- v3.8 부족 명성 ----------
   숫자 하나(명성)와 등급 여섯(V38.fame.ranks). 싸움에서 이기고, 부탁과 의뢰를 들어주고, 보스를 물리치고, 줄거리를 나아가면 오른다. 줄어들지 않는다.
   명성은 따로 쌓아 두지 않고 저장에 이미 있는 기록(이긴 싸움, 끝낸 부탁, 보스 …)으로 그때그때 계산한다. 그래서 전부터 하던 저장도 지금까지 한 만큼 명성을 갖고 시작한다.
   등급이 오르면 조련사가 탑승서를 내주고(v38_ride.js), 등급마다 선물을 한 번씩 받는다. 보는 곳: 「목표와 부탁」 창의 「부족 명성」, 화면 아래 스톤 옆
   저장: S.fl.fm {r 알려 준 등급, g {등급 번호: 1} 받은 선물, v 마지막으로 본 명성} */
const FM38=window.V38&&V38.fame||null;
// [하는 일, 지금까지 한 횟수, 한 번에 오르는 명성]
function fameList(){const P=FM38.pt,cnt=(o,f)=>Object.values(o||{}).filter(f).length;return[
 ['싸움에서 이기기',S.bw|0,P.win],
 ['사람들의 부탁 들어주기',cnt(S.side,v=>v&&v.s==2)+cnt(S.sq,v=>v==2)+Object.values(S.rq&&S.rq.d||{}).reduce((a,b)=>a+(b|0),0),P.ask],
 ['사냥꾼의 의뢰 끝내기',S.fl.hqn|0,P.hunt],
 ['새로운 보스와 우두머리 물리치기',(S.boss?1:0)+Object.keys(BOSS).filter(k=>k!='lord'&&bwN(k)>0).length+Object.keys(S.fl.cb||{}).length+Object.values(S.fl.hg||{}).filter(v=>v&&v.b>0).length,P.boss],
 ['거대 보스 쓰러뜨리기',Object.values(S.fl.gk||{}).reduce((a,q)=>a+Object.values(q||{}).reduce((x,y)=>x+(y|0),0),0),P.giant],
 ['오늘의 할 일 모두 끝내기',S.fl.dqn|0,P.day],
 ['이야기 나아가기',(S.q|0)+(S.ch|0)+(S.fl.n4|0),P.story]]}
function fame(){if(!FM38||!S||!S.fl)return 0;return fameList().reduce((a,q)=>a+q[1]*q[2],0)}
function fameRank(v=fame()){let r=0;if(FM38)FM38.ranks.forEach((q,i)=>{if(v>=q.at)r=i});return r}
const fmS=()=>S.fl.fm&&typeof S.fl.fm=='object'?S.fl.fm:(S.fl.fm={r:-1,g:{},v:0}),fameName=(r=fameRank())=>FM38?FM38.ranks[r].n:'';
const fameGift=()=>FM38?FM38.ranks.map((q,i)=>i).filter(i=>i&&FM38.ranks[i].rw&&i<=fameRank()&&!fmS().g[i]):[];
// 물건값: 정해진 등급부터 싸게 산다
const famePrice=p=>FM38&&FM38.sale&&fameRank()>=FM38.sale.rank?Math.max(p>0?1:0,Math.round(p*(1-FM38.sale.off))):p;
if(FM38){const s=mkEl('style');s.textContent=`#win .fmh{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;margin-bottom:8px}#win .fmh>b{font:400 22px/1.2 'Jua',sans-serif;color:#ffe066}#win .fmh .gauge{height:20px}#win .fmh .gauge b{font-size:12.5px}
#win .fmr{display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:6px;margin:0 0 9px}#win .fmr>div{display:grid;gap:2px;align-content:start;justify-items:center;text-align:center;padding:6px 5px;border-radius:7px;background:rgba(0,0,0,.24);border:1px solid rgba(201,162,94,.45);font-size:12.5px;line-height:1.35}
#win .fmr .on{border-color:#ffd66b;background:rgba(120,84,24,.45)}#win .fmr .no{opacity:.62}#win .fmr b{font:400 14.5px/1.25 'Jua',sans-serif}#win .fmr button{min-height:32px;padding:2px 12px;font-size:13px}
#win .fml{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:3px 12px;font-size:14px}#win .fml span:nth-child(3n){text-align:right;color:#ffe066}#win .fml span:nth-child(3n+2){text-align:right;opacity:.85}`;document.head.append(s)}
// 「목표와 부탁」 창의 「부족 명성」 탭
function fameTab(box,draw){const v=fame(),r=fameRank(v),R=FM38.ranks,nx=R[r+1],h=mkEl('div',null,'fmh'),g=mkEl('div',null,'fmr'),l=mkEl('div',null,'fml');
 h.append(mkEl('b',R[r].n),gaugeEl(nx?(v-R[r].at)/(nx.at-R[r].at):1,nx?`명성 ${v.toLocaleString('en-US')} · 다음 등급까지 ${(nx.at-v).toLocaleString('en-US')}`:`명성 ${v.toLocaleString('en-US')} · 가장 높은 등급`,1));box.append(h);
 R.forEach((q,i)=>{if(!i)return;const on=i<=r,got=fmS().g[i],c=mkEl('div',null,on?'on':'no');c.append(mkEl('b',q.n),mkEl('span',`명성 ${q.at.toLocaleString('en-US')}`),mkEl('span',q.d));if(q.rw){if(on&&!got){const b=btn('선물 받기',()=>{if(!rwOk(q.rw)){toast('펫을 둘 자리가 없다. 조련사에게 맡긴 뒤 다시 받자.');return}fmS().g[i]=1;const t=rwd(q.rw);snd('level');toast('부족의 선물: '+t,3600);save();hud();draw()});b.className='go';c.append(b)}else c.append(mkEl('small',on?'선물 받음':'선물 '+rw35Txt(q.rw)))}g.append(c)});box.append(g);
 for(const[n,c,p]of fameList())l.append(mkEl('span',n),mkEl('span',c?`${c.toLocaleString('en-US')}번`:''),mkEl('span','+'+p));box.append(mkEl('p','명성을 올리는 방법 (한 번에 오르는 명성)','note'),l)}
function fameOpen(){window.QTAB='f';return questWin().finally(()=>{window.QTAB=''})}
// 등급이 오르면 알려 준다. 처음 한 번은 지금까지 한 일로 정해진 등급을 알려 준다. 부탁이나 보스로 크게 올랐을 때는 얼마나 올랐는지 짧게 보여 준다
function fameTick(){if(!FM38||!S||!S.fl||mode!='map'||pending||B)return;const q=fmS(),v=fame(),r=fameRank(v),was=q.v|0;q.v=v;if(q.r<0){q.r=r;if(r>0)setTimeout(()=>toast(`부족 명성이 생겼다! 지금까지 한 일로 명성 ${v}, 「${fameName(r)}」이다.\n목표와 부탁 창의 「부족 명성」에서 선물을 받자.`,5200),2600);return}
 if(r>q.r){q.r=r;snd('level');const T=RD38&&licReady()?`\n조련사에게서 「${licNm(licS().g+1)}」를 받을 수 있다!`:'';if(T)licS().t=licS().g+1;setTimeout(()=>toast(`부족 명성이 올랐다! 이제 「${fameName(r)}」이다.${T}`,4600),500);save()}
 else if(was&&v-was>=10)setTimeout(()=>toast(`부족 명성 +${v-was} (${v.toLocaleString('en-US')})`,2200),1500)}
{const i0=idle;idle=function(){i0();try{fameTick()}catch(e){}}}
{const h0=hud;hud=function(){h0();try{if(FM38)$('sh').textContent+=` · 명성 ${fame().toLocaleString('en-US')}`}catch(e){}}}
