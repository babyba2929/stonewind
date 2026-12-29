/* ---------- v3.4 대륙 콘텐츠: 사람, 상자, 채집, 숨은 곳, 보스, 2·3장, 지역 부탁, 사냥 의뢰, 신수 시련 (2026-12-25) ----------
 사람과 물체는 대륙의 사람 목록(LNPC)과 굴의 npcs 에 넣는다. 물체는 ob 칸을 가진 항목이고 obDraw 가 코드로 그린다 (전용 그림은 그래픽 요청서 참고).
 자리는 거점(WD.hubs) 근처나 지역 칸 목록에서 정해진 차례로 고르므로 열 때마다 같다. 대륙 자료(data/world.js)가 없으면 이 구획은 아무것도 넣지 않는다.
 저장: S.ch 2·3장 단계, S.fl 깃발(c_ 상자, h_ 숨은 곳, cr 갈라진 땅, st_ 돌비석, tk_ 증표, bw_ 보스를 이긴 횟수 …), S.sq 지역 부탁, S.hq 사냥 의뢰, S.ga 채집 자리가 다시 자라는 걸음 */
const W34={npc:{},ob:[],ok:!!LAND},ZEL={grass:'땅',lake:'물',south:'바람',coast:'물',jungle:'땅',volcano:'불',dry:'바람',highland:'바람',cave:'불',sandcave:'땅',windcave:'바람'};
const R34=LAND?landReach():null;
// 대륙에서 (x,y) 가까이의 빈 풀밭 칸. 길(4)과 문, 다른 사람 옆은 피한다
function spot(x,y,r0=0,r1=10){for(let r=r0;r<=r1;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const X=x+dx,Y=y+dy,t=LAND.m[Y]?.[X];if((t!==0&&t!==2)||!R34[Y*LAND.w+X])continue;
  if(LNPC.some(n=>Math.max(Math.abs(n.x-X),Math.abs(n.y-Y))<2)||LANDX.some(e=>Math.max(Math.abs(e.x-X),Math.abs(e.y-Y))<3))continue;return[X,Y]}return null}
const hubAt=k=>{const h=WD.hubs[k];return h?[h.x,h.y]:wpt(WD.start)};
// 지역 칸 목록의 몇 분의 몇 자리 (0~1)
function zspot(z,fr){const C=zcells(z);if(!C.length)return null;const i=Math.min(C.length/2-1,Math.floor(C.length/2*fr))*2;return spot(C[i],C[i+1],0,8)}
// 굴 안에서 (x,y) 가까이의 걸어서 닿는 빈 칸
function cspot(M,x,y){const w=M.m[0].length,h=M.m.length,ok=(a,b)=>{const t=M.m[b]?.[a];return t===0||t===2||t===4},seen=new Set,q=[[M.exits[0].x,M.exits[0].y]];seen.add(q[0][1]*w+q[0][0]);for(let i=0;i<q.length;i++){const[a,b]=q[i];for(const[dx,dy]of D8){const X=a+dx,Y=b+dy,k=Y*w+X;if(X<0||Y<0||X>=w||Y>=h||seen.has(k)||!ok(X,Y))continue;seen.add(k);q.push([X,Y])}}
 let best=null,bd=1e9;for(const[a,b]of q){if(M.exits.some(e=>Math.max(Math.abs(e.x-a),Math.abs(e.y-b))<2)||M.npcs.some(n=>Math.max(Math.abs(n.x-a),Math.abs(n.y-b))<2))continue;const d=Math.hypot(a-x,b-y);if(d<bd){bd=d;best=[a,b]}}return best}
const PALS={smith:{k:'guard',skin:'#b97b55',fur:'#5a4a42',spot:'#e0d2b8',hair:'#2a1a12'},inn:{k:'healer',skin:'#eab890',fur:'#c2573a',spot:'#f7eeda',hair:'#6a3a1e'},guide:{k:'hunter',skin:'#d39a70',fur:'#4f8f4a',spot:'#f7eeda',hair:'#3a2418'},
 oldsea:{k:'elder',skin:'#d9a57c',fur:'#2f6f9a',spot:'#f7eeda',hair:'#e8e8e8'},scout:{k:'hunter',skin:'#c98f66',fur:'#b98a3a',spot:'#f7eeda',hair:'#2b1a10'},trader:{k:'shop',skin:'#c98f66',fur:'#8a5a9a',spot:'#f7eeda',hair:'#3a2418'},
 teller:{k:'healer',skin:'#f0c8a8',fur:'#7fa8d8',spot:'#ffffff',hair:'#d8d8e8'},hunterN:{k:'guard',skin:'#e0b090',fur:'#dfe6f0',spot:'#8a96a8',hair:'#3a3a48'},fisher:{k:'hunter',skin:'#c98f66',fur:'#3f7fa8',spot:'#f7eeda',hair:'#2b1a10'},
 herb:{k:'trainer',skin:'#d9a57c',fur:'#3f8a3a',spot:'#f7eeda',hair:'#2f4a1e'},light:{k:'guard',skin:'#c98f66',fur:'#3a5a8a',spot:'#f7eeda',hair:'#888'},miner:{k:'stall',skin:'#a87050',fur:'#3a3030',spot:'#c8b8a0',hair:'#1a1210'}};
function addNpc34(key,name,pal,at,f,hide){if(!W34.ok||!at)return null;const n={x:at[0],y:at[1],n:name,p:PALS[pal],f,v34:key};if(hide)n.hide=hide;LNPC.push(n);W34.npc[key]=n;return n}
function addOb(key,kind,name,at,f,o={}){if(!at)return null;const n={x:at[0],y:at[1],n:name,ob:kind,f,v34:key,...o};(o.M?o.M.npcs:LNPC).push(n);W34.npc[key]=n;W34.ob.push(n);return n}

/* ----- 물체 그리기 (임시: 코드로 그린 모양) ----- */
function obDraw(c,n,x,y,tm){const k=n.ob,col=n.c||'#ffd98a',tw=.5+.5*Math.sin(tm/260+n.x);c.save();c.lineWidth=1.5;c.strokeStyle='#2b1a10';
 const sh=()=>{c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y+3,17,7,0,0,7);c.fill()};
 if(k=='chest'){sh();c.fillStyle='#8a5526';c.fillRect(x-13,y-14,26,16);c.strokeRect(x-13,y-14,26,16);c.fillStyle='#a86a2e';c.beginPath();c.moveTo(x-14,y-14);c.quadraticCurveTo(x,y-28,x+14,y-14);c.closePath();c.fill();c.stroke();c.fillStyle='#ffd24d';c.fillRect(x-2.5,y-17,5,7);c.strokeRect(x-2.5,y-17,5,7)}
 else if(k=='node'){sh();for(const[dx,dy,s]of[[-8,-3,7],[5,-5,9],[-1,-10,8]]){c.fillStyle=col;c.beginPath();c.moveTo(x+dx,y+dy-s);c.lineTo(x+dx+s*.6,y+dy);c.lineTo(x+dx,y+dy+s*.5);c.lineTo(x+dx-s*.6,y+dy);c.closePath();c.fill();c.stroke()}c.fillStyle=`rgba(255,255,255,${.3+.6*tw})`;c.beginPath();c.arc(x+5,y-12,2.2,0,7);c.fill()}
 else if(k=='crack'){c.strokeStyle=`rgba(150,90,220,${.5+.4*tw})`;c.lineWidth=5;c.beginPath();c.moveTo(x-18,y-2);c.lineTo(x-7,y-7);c.lineTo(x-1,y);c.lineTo(x+8,y-6);c.lineTo(x+18,y+1);c.stroke();c.strokeStyle='#1a0f18';c.lineWidth=2.2;c.stroke()}
 else if(k=='spot'){c.fillStyle=`rgba(255,240,170,${.35+.6*tw})`;c.beginPath();for(let i=0;i<8;i++){const r=i%2?4:11,a=i*Math.PI/4+tm/900;c.lineTo(x+Math.cos(a)*r,y-10+Math.sin(a)*r)}c.closePath();c.fill()}
 else{sh();const big=k=='mural'||k=='shrine',w=big?20:11,h=big?42:36;c.fillStyle=k=='mural'?'#7a6a58':'#8d8a84';c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-h+8);c.quadraticCurveTo(x,y-h-8,x+w,y-h+8);c.lineTo(x+w,y);c.closePath();c.fill();c.stroke();
  const cs=k=='mural'?['#8fd68a','#7fc4ff','#ff7d6e','#ffe066']:[col];cs.forEach((q,i)=>{c.fillStyle=q;c.globalAlpha=.55+.45*tw;c.beginPath();c.arc(x+(cs.length>1?(i-1.5)*9:0),y-h/2-2,cs.length>1?3.4:6,0,7);c.fill()});c.globalAlpha=1;
  if(k=='shrine'){c.strokeStyle=col;c.lineWidth=2;c.globalAlpha=.4+.5*tw;c.beginPath();c.ellipse(x,y+2,27,11,0,0,7);c.stroke();c.globalAlpha=1}}
 c.restore();if(k!='node'&&k!='spot'&&k!='crack')label(c,n.n,x,y-(k=='chest'?34:56))}

/* ----- 보스 표 -----  sp 그림을 빌리는 종, lv, t 능력치 배수, bz 화면 크기, bp 패턴(v34_battle.js 의 설명 참고), first 처음 이겼을 때 보상, again [확률, 보상] */
const BOSS={
 sand:{n:'모래울음',sp:'dino_brown',lv:20,rec:'Lv18~21',where:'모래굴 가장 안쪽',t:{hp:3.4,atk:1.45},bz:2.4,intro:'모래 속에서 거대한 모래울음이 솟구쳤다!',hint:'모래 폭풍으로 모두의 공격력을 깎고, HP가 반 아래면 등껍질을 굳힌다. 수 속성이 잘 듣는다.',
  bp:{sk:[{kind:'atk',w:2},{n:'모래 폭풍',kind:'all',m:.9,fx:'weak',w:2},{n:'땅 뒤집기',kind:'one',m:1.9,w:2},{n:'모래 뿌리기',kind:'one',m:1.1,fx:'stun',w:1}],phase:[{hp:.5,msg:'모래울음이 등껍질을 단단히 굳혔다! 방어가 올랐다.',fx:'wall',t:5}]},
  first:{sh:600,mat:[['e_earth',2],['sandglass',4]],gear:[['arm','sandplate']]},again:[.25,{mat:[['e_earth',1],['sandglass',2]],sh:200}]},
 wind:{n:'바람지기',sp:'silverhorn',lv:26,rec:'Lv24~27',where:'바람굴 벽화 앞',t:{hp:6.5,atk:1.25},bz:2.4,intro:'벽화 앞을 지키던 바람지기가 뿔을 낮추고 달려든다!',hint:'졸음 바람으로 재우고, 숨을 들이마신 다음 차례에 큰 돌진을 한다. 그 차례에는 방어하자. 화 속성이 잘 듣는다.',
  bp:{sk:[{kind:'atk',w:2},{n:'졸음 바람',kind:'all',m:.7,fx:'sleep',w:2},{n:'폭풍 돌진',kind:'one',m:2.3,charge:'숨을 크게 들이마신다… 다음 차례에 큰 공격이 온다!',w:2},{n:'뿔 치받기',kind:'one',m:1.5,fx:'brk',w:1}],phase:[{hp:.4,msg:'바람지기가 바람을 둘러 상처를 다스린다!',heal:.15}]},
  first:{sh:900,mat:[['e_wind',2],['windstone',4]],gear:[['wep','moonblade']]},again:[.25,{mat:[['e_wind',1],['windstone',2]],sh:300,gear:[['arm','galeplate']]}]},
 lord:{n:'타오름',sp:'lord',lv:17,rec:'Lv16~20',where:'붉은 산 동굴 가장 안쪽 (다시 깨어난 타오름)',t:{hp:1.4,atk:1.05},intro:'잠들었던 타오름이 다시 눈을 떴다!',hint:'불기둥으로 모두를 태우고 꼬리로 방어를 무너뜨린다. HP가 반 아래면 날뛴다. 수 속성이 잘 듣는다.',
  bp:{sk:[{kind:'atk',w:2},{n:'불기둥',kind:'all',m:1.05,w:3},{n:'꼬리 후려치기',kind:'one',m:1.7,fx:'brk',w:2}],phase:[{hp:.5,msg:'타오름의 몸에서 불길이 치솟는다! 공격이 거세졌다.',fx:'up',t:6}]},
  first:{sh:700,mat:[['e_fire',2],['cinder',5]],gear:[['acc','embercharm']]},again:[.3,{mat:[['e_fire',1],['ore',3]],sh:250}]},
 hyeonmu:{n:'현무',sp:'hyeonmu',lv:30,rec:'Lv28 이상',where:'안개 밀림 깊은 곳의 지의 제단',t:{hp:4.4,atk:1.1},bz:2,cap:1,intro:'땅이 울리더니 지의 신수 현무가 모습을 드러냈다!',hint:'매우 단단하다. 독과 방어 감소로 오래 싸운다. 풍 속성이 잘 듣는다.',
  bp:{acts:1,sk:[{kind:'atk',w:1},{n:'천근 지울림',kind:'all',m:1.05,w:2},{n:'뱀꼬리 물기',kind:'one',m:1.5,fx:'poison',w:2},{n:'현무의 수호',kind:'buff',fx:'wall',w:1}],phase:[{hp:.5,msg:'현무가 등껍질 속으로 몸을 움츠렸다. 방어가 크게 올랐다!',fx:'wall',t:6}]},
  first:{sh:1500,mat:[['core',1],['e_earth',2]],gear:[['acc','tk_hyeonmu']]},again:[.5,{mat:[['core',1]],sh:500}]},
 baekho:{n:'백호',sp:'baekho',lv:31,rec:'Lv29 이상',where:'남쪽 곶의 수의 제단',t:{hp:4,atk:.58},bz:1.9,cap:1,intro:'물안개가 걷히고 수의 신수 백호가 포효한다!',hint:'빠르고 한 차례에 두 번 움직인다. 공격력 감소를 걸어 버틴다. 지 속성이 잘 듣는다.',
  bp:{acts:2,sk:[{kind:'atk',w:2},{n:'서릿발 발톱',kind:'one',m:1.4,fx:'weak',w:2},{n:'백호의 포효',kind:'all',m:.85,w:2}],phase:[{hp:.35,msg:'백호의 눈빛이 날카로워졌다. 공격이 거세진다!',fx:'up',t:5}]},
  first:{sh:1500,mat:[['core',1],['e_water',2]],gear:[['acc','tk_baekho']]},again:[.5,{mat:[['core',1]],sh:500}]},
 jujak:{n:'주작',sp:'jujak',lv:32,rec:'Lv30 이상',where:'붉은 산 동굴 안쪽의 화의 제단',t:{hp:4.4,atk:.6},bz:1.9,cap:1,intro:'불티가 휘날리며 화의 신수 주작이 날개를 펼쳤다!',hint:'불길로 모두를 태우고 방어를 녹인다. HP가 적어지면 한 번 되살아난다. 수 속성이 잘 듣는다.',
  bp:{acts:1,sk:[{kind:'atk',w:1},{n:'홍염 날갯짓',kind:'all',m:1.15,fx:'brk',w:3},{n:'주작 낙하',kind:'one',m:2.4,charge:'하늘 높이 날아올랐다… 다음 차례에 내리꽂는다!',w:2}],phase:[{hp:.25,msg:'주작이 불길 속에서 다시 일어선다! HP가 회복되었다.',heal:.3}]},
  first:{sh:1500,mat:[['core',1],['e_fire',2]],gear:[['acc','tk_jujak']]},again:[.5,{mat:[['core',1]],sh:500}]},
 cheongryong:{n:'청룡',sp:'cheongryong',lv:33,rec:'Lv31 이상',where:'북쪽 고원 끝의 풍의 제단',t:{hp:3.8,atk:.55},bz:2,cap:1,intro:'구름이 갈라지고 풍의 신수 청룡이 내려왔다!',hint:'가장 빠르다. 잠들게 하는 바람과 연속 공격을 쓴다. 화 속성이 잘 듣는다.',
  bp:{acts:2,sk:[{kind:'atk',w:2},{n:'회오리 꼬리',kind:'one',m:1.35,w:2},{n:'청룡의 뇌우',kind:'all',m:.95,fx:'stun',w:1},{n:'잠재우는 바람',kind:'one',m:.8,fx:'sleep',w:1}],phase:[{hp:.4,msg:'청룡이 구름을 휘감았다. 공격이 거세진다!',fx:'up',t:5}]},
  first:{sh:1500,mat:[['core',1],['e_wind',2]],gear:[['acc','tk_cheongryong']]},again:[.5,{mat:[['core',1]],sh:500}]}};
BOSS.hyeonmu.bp.every={n:4,kind:'heal',m:.08};
for(const k in BOSS)if(!SP[BOSS[k].sp])delete BOSS[k];
const bwN=id=>S.fl['bw_'+id]|0,tokN=()=>SACRED.filter(k=>S.fl['tk_'+k]).length;
async function bossFight(id){const D=BOSS[id],w=bwN(id),b=mk(D.sp,Math.min(LVMAX,D.lv+Math.min(6,w*2)));b.g=[1,1,1,1];b.t=D.t;b.name=D.n;b.hp=st(b).mhp;S.fl['bs_'+id]=1;let won=false;
 const cap=!!(D.cap&&w>0);await battle([b],true,{id,intro:D.intro,bp:D.bp,bz:D.bz,cap,nocap:D.cap?'신수는 증표를 얻은 뒤의 재도전에서만 길들일 수 있다.':'이 상대는 길들일 수 없다.',onWin:async()=>{won=true}});
 if(!won)return false;if(b.cap){await talk([`${D.n}${j(D.n,'이','가')} 나루를 주인으로 받아들였다!`,'신수를 동료로 맞이했다. 「도감」에 기록되었다.']);save();return true}
 S.fl['bw_'+id]=w+1;let t='';if(!w){t=rwd(D.first);if(D.cap)S.fl['tk_'+id]=1}else if(Math.random()<D.again[0])t=rwd(D.again[1]);
 await talk([w?`${D.n}${j(D.n,'을','를')} 다시 물리쳤다. (${w+1}번째)`:`${D.n}${j(D.n,'을','를')} 물리쳤다!`,t?`얻은 것: ${t}`:'이번에는 따로 얻은 것이 없다.',...(D.cap&&!w?[`${D.n}의 증표를 얻었다. 이제 다시 도전하면 싸움 중에 「포획」으로 길들일 수 있다. HP를 많이 깎고, 재우거나 독을 걸면 더 잘 된다.`]:[])]);
 if(typeof chHook=='function')await chHook('boss',id);save();return true}
async function bossTalk34(id){const D=BOSS[id],w=bwN(id);await talk([w?`${D.n}${j(D.n,'이','가')} 다시 기운을 차리고 있다. (물리친 횟수 ${w})`:`${D.where}. 거대한 기척이 느껴진다.`,`권장 ${D.rec}${w?` · 지금 상대 Lv${Math.min(LVMAX,D.lv+Math.min(6,w*2))}`:''}\n${S.fl['bs_'+id]?D.hint:'아직 싸워 보지 않아 어떤 상대인지 모른다.'}`]);
 const i=await choose([w?'다시 도전한다':'싸운다','물러난다']);if(i==0)await bossFight(id)}

/* ----- 줄거리 2장 「대륙의 이상 현상」, 3장 「고대 신수의 전설」 -----
 S.ch: 0 타오름 뒤(촌장) 1 물마루 2 해안 짐승 8마리 3 가온 4 갈라진 땅 셋 5 모래울음 6 가온에게 7 촌장(2장 끝) 8 설미 9 바람지기와 벽화 10 돌비석 넷 11 신수 시련 12 끝 */
const CRK=['cr1','cr2','cr3'],STN=[['st_e','jungle','지','#8fd68a'],['st_w','lake','수','#7fc4ff'],['st_f','volcano','화','#ff7d6e'],['st_a','highland','풍','#ffe066']];
const chN=a=>a.filter(k=>S.fl[k]).length;
function chGoal(){const c=S.ch;return c<=0?'촌장에게 가 보자. 대륙에 이상한 일이 생겼다고 한다.':c==1?'[2장] 동쪽 해안 마을의 물마루 어른을 찾아가자.':c==2?`[2장] 동쪽 해안에서 사나워진 짐승을 물리치자. (${Math.min(8,S.fl.ck|0)}/8) 다 하면 물마루 어른에게.`:c==3?'[2장] 남쪽 마른 들 야영지의 조사꾼 가온을 찾아가자.':
 c==4?`[2장] 마른 들의 갈라진 땅을 조사하자. (${chN(CRK)}/3) 다 하면 가온에게.`:c==5?'[2장] 마른 들 남쪽 모래굴 가장 안쪽에서 울음소리의 주인을 찾자. (권장 Lv18~21)':c==6?'[2장] 야영지의 가온에게 알리자.':c==7?'[2장] 돌바람 마을의 촌장에게 돌아가자.':
 c==8?'[3장] 북쪽 고원의 이야기꾼 설미를 찾아가자. (권장 Lv18 이상)':c==9?(S.fl.bw_wind?'[3장] 바람굴 안쪽의 옛 벽화를 살펴보자.':'[3장] 바람굴 안쪽의 벽화를 찾자. 바람지기가 지키고 있다. (권장 Lv24~27)'):c==10?`[3장] 네 속성의 돌비석을 찾자. (${chN(STN.map(s=>s[0]))}/4) 밀림(지), 호숫가(수), 붉은 산(화), 고원(풍). 다 찾으면 설미에게.`:
 c==11?(tokN()>=SACRED.length?'[3장] 네 신수의 증표를 모두 얻었다. 촌장에게 돌아가자.':`[3장] 네 신수의 제단에서 시련을 치르자. (증표 ${tokN()}/${SACRED.length}) 권장 Lv28 이상`):'대륙에 평화가 돌아왔다. 신수를 길들이고 도감을 채워 보자.'}
{const g0=goal;goal=function(){return S.q>=4&&window.V34W?chGoal():g0()}}
// 다음에 갈 곳 (노란 화살표)
function chTarget(){const c=S.ch,N=W34.npc,eld=LNPC.find(p=>p.n=='촌장');if(c<=0||c==7||(c==11&&tokN()>=SACRED.length))return eld;if(c==1)return N.oldsea;if(c==2)return(S.fl.ck|0)>=8?N.oldsea:zonePt('coast');if(c==3||c==6)return N.scout;
 if(c==4)return CRK.map(k=>N[k]).find(n=>n&&!S.fl[n.v34])||N.scout;if(c==5)return N.b_sand;if(c==8)return N.teller;if(c==9)return S.fl.bw_wind?N.mural:N.b_wind;if(c==10)return STN.map(s=>N[s[0]]).find(n=>n&&!S.fl[n.v34])||N.teller;return null}
{const l0=landGuide;landGuide=function(){if(S.q<4||!window.V34W)return l0();const M=MAPS[S.map],t=chTarget();if(!t)return null;const cv=Object.keys(MAPS).find(k=>!MAPS[k].land&&MAPS[k].npcs.includes(t));
 if(!M.land)return cv==S.map?t:M.exits[0]||null;return cv?LANDX.find(e=>e.to==cv)||null:t}}
async function chHook(ev,id){if(ev=='boss'&&id=='sand'&&S.ch==5){S.ch=6;await talk(['모래울음이 잠잠해지자 굴 깊은 곳의 울림도 멎었다.','바닥에는 네 가지 빛깔의 무늬가 새겨진 돌 조각이 흩어져 있다. 가온에게 알리자.'])}
 if(ev=='boss'&&id=='wind'&&S.ch==9)await talk(['바람지기가 길을 내주었다. 뒤쪽 벽에 오래된 그림이 보인다.']);idle()}
async function elder34(e0){if(S.q<4)return e0();const c=S.ch;
 if(c<=0){await talk(['촌장: 나루야, 타오름은 잠들었지만 걱정거리가 생겼구나.','촌장: 남쪽 마른 들은 땅이 갈라지고, 동쪽 바다에서는 고기가 사라졌다는 소식이야. 대륙 곳곳이 앓고 있어.','촌장: 먼저 동쪽 해안 마을의 물마루 어른을 찾아가 보거라. 호숫가 길을 따라 동쪽으로 가면 된다.','[2장] 대륙의 이상 현상이 시작되었다.']);S.ch=1}
 else if(c==7){const t=rwd({sh:800,gear:[['wep','sunspear']],item:[['elixir',2]]});await talk(['촌장: 모래굴에서 네 빛깔의 돌 조각이 나왔다고? …옛 노래에 나오는 그것이로구나.','촌장: "지는 거북, 수는 범, 화는 새, 풍은 용. 넷이 깨어나면 대륙이 숨을 고른다."','촌장: 네 신수의 이야기는 북쪽 고원의 이야기꾼 설미가 가장 잘 안단다. 고원은 추우니 단단히 채비하고 가거라.',`얻은 것: ${t}`,'[2장 끝] [3장] 고대 신수의 전설이 시작되었다.']);S.ch=8}
 else if(c==11&&tokN()>=SACRED.length){const t=rwd({sh:3000,mat:[['core',2]],item:[['elixir',5]]});await talk(['촌장: 네 신수가 모두 너를 인정했구나! 갈라진 땅이 아물고 바다에 고기가 돌아왔단다.','촌장: 나루야, 너는 이제 돌바람 부족만이 아니라 대륙의 지킴이다.',`얻은 것: ${t}`,'[3장 끝] 이제 신수에게 다시 도전해 길들이고, 대장장이에게 전설 장비를 맡겨 보자.']);S.ch=12}
 else await talk([c>=12?'촌장: 대륙의 지킴이 나루야, 오늘도 벗들과 좋은 하루 보내거라.':'촌장: '+chGoal().replace(/^\[\d장\] /,'')]);
 save();idle()}

/* ----- 지역 부탁 (한 번씩) -----  S.sq[키]: 1 맡음, 2 끝냄 */
const SQ={
 lake:{who:'낚시꾼 여울',t:'매끈한 비늘 5개',ask:['여울: 낚싯바늘에 달 반짝이를 만들려는데 매끈한 비늘이 모자라.','여울: 다섯 개만 구해 줄래? 물가 짐승들이 잘 떨어뜨려.'],end:['여울: 이거면 큰 놈도 낚겠어! 고마워.'],prog:()=>[Math.min(5,matN('scale')),5],pay(){S.mat.scale=matN('scale')-5},rw:{sh:150,item:[['honey',2]]}},
 bridge:{who:'약초꾼 덩굴손',t:'호박 조각 3개',ask:['덩굴손: 밀림 나무에 맺히는 호박 조각이 약재로 좋은데, 요즘 짐승이 사나워 캐러 못 가.','덩굴손: 밀림의 반짝이는 자리에서 세 조각만 캐다 줘.'],end:['덩굴손: 빛깔이 곱구나. 이 씨앗은 땅의 기운이 서린 귀한 거야.'],prog:()=>[Math.min(3,matN('amber')),3],pay(){S.mat.amber=matN('amber')-3},rw:{mat:[['e_earth',1]],item:[['antidote',3]]}},
 south:{who:'등대지기 파도목',t:'남쪽 곶에서 싸움 6번 이기기',ask:['파도목: 곶의 짐승들이 등대 터까지 올라와 불을 못 피우고 있네.','파도목: 여섯 번만 쫓아 주게. 그러면 내가 아끼는 방울을 주지.'],end:['파도목: 덕분에 오늘 밤은 불을 피우겠어. 이 방울 소리를 들으면 짐승이 순해진다네.'],prog:()=>[Math.min(6,S.fl.sw|0),6],rw:{gear:[['acc','tamebell']]}},
 volcano:{who:'광부 숯검댕',t:'단단한 광석 5개',ask:['숯검댕: 곡괭이가 부러져서 광석을 못 캐고 있어.','숯검댕: 붉은 산 바위에서 단단한 광석 다섯 개만 캐다 주면 값을 잘 쳐 주지.'],end:['숯검댕: 좋은 광석이야! 약속한 값이다. 이 심지도 가져가.'],prog:()=>[Math.min(5,matN('ore')),5],pay(){S.mat.ore=matN('ore')-5},rw:{sh:300,mat:[['e_fire',1]]}},
 port:{who:'어부',t:'무지개 조개 4개',ask:['어부: 고기는 안 잡히고, 아이들 목걸이 만들 조개도 떨어졌어.','어부: 바닷가의 반짝이는 자리에서 무지개 조개 네 개만 주워다 줄래?'],end:['어부: 아이들이 좋아하겠구나. 바다가 준 이슬을 나눠 주마.'],prog:()=>[Math.min(4,matN('shell')),4],pay(){S.mat.shell=matN('shell')-4},rw:{sh:200,mat:[['e_water',1]]}},
 dry:{who:'떠돌이 상인 모래발',t:'모래 수정 4개',ask:['모래발: 마른 들의 모래 수정은 바다 건너에서 값을 잘 쳐 줘.','모래발: 네 개만 구해 오면 좋은 물건으로 바꿔 주지.'],end:['모래발: 흠잡을 데 없는 수정이군. 자, 약속한 물건이야.'],prog:()=>[Math.min(4,matN('sandglass')),4],pay(){S.mat.sandglass=matN('sandglass')-4},rw:{item:[['elixir',2]],mat:[['e_wind',1]]}},
 high:{who:'고원 사냥꾼 눈매',t:'서리 결정 5개',ask:['눈매: 고원의 얼음에서 나는 서리 결정으로 덫을 만들어.','눈매: 다섯 개만 캐다 주면 넉넉히 사례하지.'],end:['눈매: 좋아, 이만하면 겨울을 나겠어.'],prog:()=>[Math.min(5,matN('frost')),5],pay(){S.mat.frost=matN('frost')-5},rw:{sh:800,item:[['honey',3]]}}};
const sqOf=k=>S.sq[k]|0,sqReady=k=>{const[a,b]=SQ[k].prog();return a>=b};
// 말을 걸었을 때: 부탁을 맡기거나 끝낸다. 무언가 했으면 true
async function sqTalk(k){const q=SQ[k],s=sqOf(k);if(s==2)return false;if(!s){S.sq[k]=1;if(k=='south')S.fl.sw=0;snd('buy');await talk([...q.ask,`부탁을 맡았다: ${q.t}`]);save();return true}
 if(!sqReady(k)){const[a,b]=q.prog();await talk([`${q.who.split(' ').pop()}: 아직이구나. ${q.t} (${a}/${b})`]);return true}
 if(q.pay)q.pay();S.sq[k]=2;const t=rwd(q.rw);snd('level');await talk([...q.end,`얻은 것: ${t}`]);save();hud();return true}

/* ----- 사냥 의뢰 (되풀이): 사냥꾼이 레벨에 맞는 짐승을 골라 준다 ----- */
async function hunt34(){const h=S.hq;if(h&&SP[h.id]){const n=Math.min(h.n,kc(h.id)-h.b);if(n<h.n){await talk([`사냥꾼: ${SP[h.id].n} ${h.n}마리 의뢰는 아직이군. (${n}/${h.n}) ${MAPS[h.z].n}에 가면 만날 수 있어.`]);const i=await choose(['계속한다','의뢰를 그만둔다']);if(i==1){S.hq=null;save()}return}
  S.hq=null;S.sh+=h.sh;S.inv.big=(S.inv.big||0)+1;S.fl.hqn=(S.fl.hqn|0)+1;snd('level');await talk([`사냥꾼: 솜씨가 좋군! 약속한 조개 ${h.sh}개와 큰 약초다. (끝낸 의뢰 ${S.fl.hqn}번)`]);save();hud();return}
 const zs=Object.keys(MAPS).filter(k=>MAPS[k].enc&&MAPS[k].enc.lv[0]<=S.hero.lv+1&&!(MAPS[k].need&&S.q<MAPS[k].need)).sort((a,b)=>MAPS[b].enc.lv[0]-MAPS[a].enc.lv[0]).slice(0,3),opts=zs.map(z=>{const e=MAPS[z].enc.t.slice().sort((a,b)=>b[1]-a[1])[ri(0,1)]||MAPS[z].enc.t[0];return{id:e[0],z,n:5,sh:60+MAPS[z].enc.lv[0]*22}});
 if(!opts.length){await talk(['사냥꾼: 아직 맡길 만한 의뢰가 없군.']);return}log('사냥꾼: 사냥 의뢰를 받아 볼 텐가? 다섯 마리를 물리치고 돌아오면 사례하지.\n'+opts.map(o=>`${MAPS[o.z].n}의 ${SP[o.id].n} ${o.n}마리 · 조개 ${o.sh}`).join('\n'));
 const i=await choose([...opts.map(o=>`${SP[o.id].n} (${MAPS[o.z].n})`),'다음에']);const o=opts[i];if(!o)return;S.hq={...o,b:kc(o.id)};snd('buy');await talk([`사냥 의뢰를 맡았다: ${MAPS[o.z].n}의 ${SP[o.id].n} ${o.n}마리`]);save();hud()}

/* ----- 상자, 채집, 숨은 곳 ----- */
async function chestOpen(n){S.fl[n.v34]=1;snd('level');const t=rwd(n.rw);await talk(['낡은 상자를 열었다!',`얻은 것: ${t}`]);save();hud()}
const nodeOn=n=>(S.ga[n.v34]||0)<=S.steps;
async function nodeTake(n){const c=ri(1,2),e=EST[ZEL[n.z]],bonus=e&&Math.random()<.07;S.ga[n.v34]=S.steps+140;S.mat[n.m]=matN(n.m)+c;if(bonus)S.mat[e]=matN(e)+1;snd('heal');toast(`${MAT[n.m].n} ×${c}${j(MAT[n.m].n,'을','를')} 캤다. (가진 수 ${matN(n.m)})`+(bonus?`\n${MAT[e].n}도 하나 나왔다!`:''),3000);save();mode='map';idle()}
async function hideFind(n){const first=!S.fl[n.v34];S.fl[n.v34]=1;const L=[...n.say];if(first&&n.rw)L.push(`얻은 것: ${rwd(n.rw)}`);if(n.heal){healAll();snd('heal');L.push('맑은 물을 마시자 나루와 동료들이 모두 기운을 되찾았다!')}else if(!first)L.push('전에 살펴본 곳이다.');await talk(L);save();hud()}
const exploreN=()=>Object.keys(S.seen||{}).length+Object.keys(S.fl).filter(k=>k.startsWith('c_')||k.startsWith('h_')).length;

/* ----- 희귀한 짐승: 가끔 그 지역에서 가장 귀한 종이 조금 높은 레벨로 나온다 ----- */
{const w0=wild;wild=function(M){const fs=w0(M),t=M.enc&&M.enc.t;if(t&&Math.random()<(M.cave?.07:.045)){const top=Math.max(...t.map(e=>rar(e[0]))),ids=t.filter(e=>rar(e[0])==top&&top>=3).map(e=>e[0]);if(ids.length){const f=mk(pick(ids),Math.min(LVMAX,M.enc.lv[1]+2));f.w=1;f.t=TOUGH[S.map];f.hp=st(f).mhp;f.rare=1;fs[0]=f;setTimeout(()=>toast('희귀한 짐승이 나타났다!',2200),300)}}return fs}}

/* ----- 싸움에서 이긴 뒤: 친밀도, 장비, 부탁과 줄거리의 수 세기. 사냥 결과 창에 줄을 더한다 ----- */
function winExtra(o){const ex=[],area=B?B.area:S.map,n=o.foes.filter(f=>!f.cap).length;if(B&&!B.test){const ps=[...B.pets,...bRp()].filter(p=>S.pets.includes(p));for(const p of ps)bondAdd(p,B.boss?3:1);if(ps.length)ex.push(['친밀도',ps.map(p=>`${nm(p)} ${p.bd||0}`).join(' · ')]);
  const g=gearDrop(area);if(g.length)ex.push(['장비',g.join(', ')]);if(S.ch==2&&area=='coast'){S.fl.ck=(S.fl.ck|0)+n;ex.push(['줄거리',`해안 짐승 ${Math.min(8,S.fl.ck)}/8`])}if(sqOf('south')==1&&area=='south')S.fl.sw=(S.fl.sw|0)+1;
  const h=S.hq;if(h&&SP[h.id]&&o.foes.some(f=>f.id==h.id&&!f.cap))ex.push(['사냥 의뢰',`${SP[h.id].n} ${Math.min(h.n,kc(h.id)-h.b)}/${h.n}`])}return ex}
{const r0=resultWin;resultWin=function(o){let ex=[];try{ex=winExtra(o)}catch(e){}const p=r0(o),dl=$('win').querySelector('dl');if(dl)for(const[a,b]of ex)dl.append(mkEl('dt',a),mkEl('dd',b));return p}}

/* ----- 사람과 물체 놓기 ----- */
if(W34.ok){const V=hubAt('start'),near=(k,dx,dy)=>{const h=hubAt(k);return spot(h[0]+dx,h[1]+dy,0,10)};
 // 돌바람 마을: 대장간, 여관, 길잡이. 기존 사람들에게 기능을 더한다
 addNpc34('smith','대장장이 무쇠','smith',spot(V[0]+7,V[1]+8,0,10),forge34);
 addNpc34('inn','여관 주인 다래','inn',spot(V[0]-8,V[1]+7,0,10),async()=>{for(;;){log(`다래: 어서 와요, 돌바람 여관이에요. 하룻밤 20조개. (가진 조개 ${S.sh})`);const i=await choose([{t:'쉬어 간다 (20조개)',dis:S.sh<20},'소문을 듣는다','나간다']);if(i==0){S.sh-=20;healAll();snd('heal');await talk(['푹 쉬었다. 나루와 동료들이 모두 기운을 되찾았다! (쓰러진 동료도 일어났다)']);save();hud()}
   else if(i==1)await talk(['다래: '+pick(['폭포 뒤쪽에 맑은 샘이 있대요. 마시면 기운이 난다나요.','모래굴 안쪽에서 밤마다 울음소리가 난대요.','상자는 길에서 조금 벗어난 풀밭에 많대요. 반짝이는 자리는 재료를 캘 수 있고요.','짐승을 재우거나 독을 걸면 길들이기가 쉬워진대요.','친밀도가 높은 펫은 경험치를 더 받는대요. 노점에서 먹이를 팔아요.','대장장이 무쇠 씨는 단단한 광석만 있으면 장비를 더 세게 두드려 준대요.','고원은 Lv18은 되어야 버틴대요. 눈매라는 사냥꾼이 장비를 판다던데요.'])]);else break}});
 addNpc34('guide','길잡이 바람이','guide',spot(V[0]+12,V[1]-2,0,10),async()=>{for(;;){log('바람이: 대륙 길이라면 나한테 물어봐!');const i=await choose(['지역과 권장 레벨','탐험 보상 받기','나간다']);
   if(i==0)await talk(['바람이: 마을 → 바람풀 초원(Lv1~3) → 물빛 호숫가(Lv3~5) → 남쪽 곶(Lv4~7), 안개 밀림(Lv4~6) → 동쪽 해안(Lv6~9)과 해안 마을.','바람이: 그다음은 붉은 산(Lv8~11)과 붉은 산 동굴(Lv10~13). 남쪽 마른 들(Lv12~16)에는 야영지가 있고 그 아래가 모래굴(Lv15~19).','바람이: 북쪽 고원(Lv18~23)과 바람굴(Lv22~27)이 가장 험해. 레벨이 모자란 지역에 들어서려 하면 내가 알려 준 대로 한 번 물어볼 거야.','바람이: 지도 창의 「세계」에서 지역마다 권장 레벨을 볼 수 있어.']);
   else if(i==1){const n=exploreN(),R=(V34.exploreReward||[]).filter(([k])=>!S.fl['ex'+k]);if(!R.length){await talk(['바람이: 줄 수 있는 보상은 다 줬어. 정말 대단한 발걸음이야!']);continue}const[k,r]=R[0];if(n<k){await talk([`바람이: 지금까지 찾은 곳이 ${n}군데구나. ${k}군데를 채우면 선물을 줄게. (거점, 상자, 숨은 곳을 센다)\n다음 선물: ${rwdTxt(r)}`]);continue}S.fl['ex'+k]=1;const t=rwd(r);snd('level');await talk([`바람이: ${n}군데나 다녔어? 약속한 선물이야!\n얻은 것: ${t}`]);save();hud()}else break}});
 const wrap=(name,f)=>{const n=LNPC.find(q=>q.n==name);if(n){const f0=n.f;n.f=()=>f(f0)}};
 wrap('촌장',elder34);wrap('상인',()=>shop34('village'));wrap('해안 상인',async()=>{await shop34('port')});
 wrap('노점 주인',async f0=>{await f0();if(mode!='talk')return;log('노점 주인: 잡화도 보고 갈래?');const i=await choose(['물건을 본다','다음에']);if(i==0)await shop34('stall')});
 wrap('조련사',async f0=>{await f0();if(mode!='talk')return;for(;;){log('조련사: 펫을 맡아 주거나 키우는 걸 도와줄 수 있어.');const i=await choose(['펫을 맡기거나 데려간다','펫 육성 (먹이, 진화)','다음에']);if(i==0)await boxWin();else if(i==1){await raiseWin(S.act);mode='talk';ui()}else break}});
 wrap('사냥꾼',async f0=>{await f0();if(mode!='talk')return;await hunt34()});
 wrap('어부',async f0=>{if(!await sqTalk('port'))await f0()});
 // 해안 마을, 야영지, 고원, 그 밖의 지역 사람들
 addNpc34('oldsea','물마루 어른','oldsea',near('port',-3,3),async()=>{const c=S.ch;if(S.q<4||c<1)return talk(['물마루 어른: 돌바람 마을에서 왔는가. 바다가 요즘 심상치 않다네.']);
  if(c==1){S.ch=2;S.fl.ck=0;await talk(['물마루 어른: 촌장이 보낸 아이로구나. 보다시피 그물이 비어 돌아온 지 오래일세.','물마루 어른: 바닷가 짐승들이 사나워져 고깃배를 띄울 수가 없어. 동쪽 해안에서 여덟 마리만 쫓아 주게.','[2장] 동쪽 해안의 짐승을 물리치자. (0/8)'])}
  else if(c==2){if((S.fl.ck|0)<8)return talk([`물마루 어른: 아직 바닷가가 시끄럽구먼. (${S.fl.ck|0}/8)`]);S.ch=3;const t=rwd({sh:400,gear:[['acc','shellcharm']]});await talk(['물마루 어른: 고맙네, 오랜만에 배를 띄우겠어.','물마루 어른: 그런데 짐승들이 왜 이리 날뛰는지 아는가? 남쪽 마른 들에서 땅이 갈라진 뒤부터라네.','물마루 어른: 마른 들 야영지에 가온이라는 조사꾼이 있네. 그 사람을 찾아가 보게.',`얻은 것: ${t}`])}
  else await talk(['물마루 어른: 바다가 잔잔해졌어. 자네 덕분일세.']);save();idle()});
 addNpc34('inn2','해안 여관 주인 소금이','inn',near('port',3,-3),async()=>{for(;;){log(`소금이: 바닷바람 맞으며 쉬어 가요. 하룻밤 20조개, 펫도 맡아 드려요. (가진 조개 ${S.sh})`);const i=await choose([{t:'쉬어 간다 (20조개)',dis:S.sh<20},'펫을 맡기거나 데려간다','나간다']);
   if(i==0){S.sh-=20;healAll();snd('heal');await talk(['파도 소리를 들으며 푹 쉬었다. 모두 기운을 되찾았다!']);save();hud()}else if(i==1)await boxWin('소금이');else break}});
 addNpc34('scout','조사꾼 가온','scout',near('dry',2,-2),async()=>{const c=S.ch;if(S.q<4||c<3)return talk(['가온: 여긴 마른 들 야영지야. 땅이 갈라진 까닭을 조사하고 있지. 위험하니 채비 없이 깊이 가지는 마.']);
  if(c==3){S.ch=4;await talk(['가온: 물마루 어른이 보냈다고? 마침 일손이 모자랐어.','가온: 마른 들 세 곳에 보랏빛으로 갈라진 땅이 있어. 가까이 가서 살펴보고 무엇이 보이는지 알려 줘.','[2장] 마른 들의 갈라진 땅 세 곳을 조사하자.'])}
  else if(c==4){if(chN(CRK)<3)return talk([`가온: 갈라진 땅은 세 곳이야. (${chN(CRK)}/3) 지도에 하늘색 점으로 보일 거야.`]);S.ch=5;await talk(['가온: 세 곳 모두 틈에서 울림이 올라온다고? 방향을 맞춰 보면… 남쪽 모래굴이야.','가온: 굴 가장 안쪽에 큰 놈이 자리를 잡은 게 틀림없어. Lv18은 넘겨서 가. 바람 원소의 벗이 있으면 좋고.','[2장] 모래굴 가장 안쪽으로 가자.'])}
  else if(c==5)await talk(['가온: 모래굴은 야영지 남쪽이야. 안쪽 끝까지 가 봐.']);
  else if(c==6){S.ch=7;const t=rwd({sh:500,mat:[['sandglass',3]],item:[['big',3]]});await talk(['가온: 모래울음을 잠재웠다고! 그리고 네 빛깔 돌 조각이라…','가온: 이건 내 공부로는 모르겠어. 돌바람 마을의 촌장이 옛 노래를 많이 아시지. 가져가 보여 드려.',`얻은 것: ${t}`])}
  else await talk(['가온: 땅의 울림이 멎었어. 이제 천천히 아물 거야.']);save();idle()});
 addNpc34('trader','떠돌이 상인 모래발','trader',near('dry',-3,2),async()=>{if(await sqTalk('dry'))return;await shop34('camp')});
 addNpc34('teller','이야기꾼 설미','teller',near('highland',2,2),async()=>{const c=S.ch;if(S.q<4||c<8)return talk(['설미: 고원의 바람은 옛이야기를 실어 온단다. 때가 되면 다시 오렴.']);
  if(c==8){S.ch=9;await talk(['설미: 네 빛깔 돌 조각… 신수의 표식이구나.','설미: 지의 현무, 수의 백호, 화의 주작, 풍의 청룡. 대륙이 앓을 때마다 넷이 깨어나 숨을 골랐다고 해.','설미: 바람굴 안쪽에 그때를 그린 벽화가 있어. 다만 바람지기가 지키고 있으니 Lv24는 넘겨서 가렴.','[3장] 바람굴 안쪽의 벽화를 찾자.'])}
  else if(c==9)await talk(['설미: 바람굴 입구는 고원 서쪽과 동쪽에 하나씩 있단다.']);
  else if(c==10){if(chN(STN.map(s=>s[0]))<4)return talk([`설미: 돌비석은 넷이야. 밀림에 지, 호숫가에 수, 붉은 산에 화, 이 고원에 풍. (${chN(STN.map(s=>s[0]))}/4)`]);S.ch=11;await talk(['설미: 네 돌비석이 모두 빛났구나. 이제 제단이 열렸을 거야.','설미: 현무는 안개 밀림 깊은 곳, 백호는 남쪽 곶, 주작은 붉은 산 동굴 안쪽, 청룡은 고원 끝에서 기다린단다.','설미: 시련을 이기면 증표를 준대. 증표를 얻고 다시 도전하면 신수가 벗이 되어 줄지도 몰라.','[3장] 네 신수의 시련에 도전하자. (권장 Lv28 이상)'])}
  else await talk(['설미: '+(c>=12?'대륙이 고르게 숨을 쉬는구나. 고맙다, 나루야.':'신수들은 서두르지 않는단다. 충분히 자란 뒤에 가렴.')]);save();idle()});
 addNpc34('hunterN','고원 사냥꾼 눈매','hunterN',near('highland',-3,-2),async()=>{if(await sqTalk('high'))return;log('눈매: 고원까지 왔으면 쉬어 가. 장비도 봐 두고.');const i=await choose(['장비와 도구를 본다','모닥불 곁에서 쉰다','나간다']);if(i==0)await shop34('high');else if(i==1){healAll();snd('heal');await talk(['모닥불 곁에서 몸을 녹였다. 모두 기운을 되찾았다!']);save();hud()}});
 addNpc34('fisher2','낚시꾼 여울','fisher',near('lake',3,3),async()=>{if(!await sqTalk('lake'))await talk(['여울: 덕분에 요즘은 손맛이 좋아. 호수 물가에는 뿔 달린 짐승이 가끔 나오니 조심해.'])});
 addNpc34('herb2','약초꾼 덩굴손','herb',near('bridge',-2,4),async()=>{if(!await sqTalk('bridge'))await talk(['덩굴손: 밀림 깊은 곳에는 오래된 제단이 있다는 이야기가 있어. 나는 무서워서 못 가 봤지만.'])});
 addNpc34('light','등대지기 파도목','light',near('southtip',-3,-3),async()=>{if(!await sqTalk('south'))await talk(['파도목: 곶 끝에 서면 물안개 속에서 흰 범을 봤다는 뱃사람이 많다네.'])});
 addNpc34('miner','광부 숯검댕','miner',near('volcave',5,3),async()=>{if(!await sqTalk('volcano'))await talk(['숯검댕: 굴 안쪽 벽은 아직도 따뜻해. 타오름 말고도 불의 기운이 하나 더 있는 것 같아.'])});
 // 갈라진 땅 셋 (2장), 돌비석 넷 (3장)
 [.2,.5,.8].forEach((fr,i)=>addOb(CRK[i],'crack','갈라진 땅',zspot('dry',fr),async function(){if(S.fl[this.v34])return talk(['이미 살펴본 틈이다.']);S.fl[this.v34]=1;await talk(['갈라진 틈에서 보랏빛 기운이 새어 나온다.',['땅속 깊은 곳에서 낮게 우는 소리가 들린다.','틈 아래로 모래가 남쪽을 향해 빨려 들어간다.','귀를 대자 굴이 울리듯 웅웅거리는 소리가 난다.'][i],`갈라진 땅을 조사했다. (${chN(CRK)}/3)`]);save();idle()},{hide:()=>S.ch<4||S.ch>6}));
 STN.forEach(([k,z,e,c],i)=>addOb(k,'stone',e+'의 돌비석',zspot(z,[.62,.3,.55,.45][i]),async function(){if(S.ch<10)return talk(['오래된 돌비석이다. 무늬가 닳아 알아볼 수 없다.']);if(S.fl[this.v34])return talk([`${e}의 돌비석이 은은하게 빛나고 있다.`]);S.fl[this.v34]=1;snd('level');
   await talk([`네 빛깔 돌 조각을 대자 돌비석에 ${e}의 무늬가 떠올랐다!`,['"지의 현무는 밀림 깊은 뿌리 아래 잠든다."','"수의 백호는 물안개 낀 남쪽 곶을 거닌다."','"화의 주작은 붉은 산의 가장 뜨거운 곳에 깃든다."','"풍의 청룡은 고원 끝 구름 위에서 내려온다."'][i],`돌비석을 찾았다. (${chN(STN.map(s=>s[0]))}/4)`]);save();idle()},{c,hide:()=>S.ch<9}));
 // 신수의 제단 (3장 11단계부터). 주작은 붉은 산 동굴 안에 둔다
 const SH={hyeonmu:zspot('jungle',.9),baekho:near('southtip',3,3),cheongryong:zspot('highland',.93)},SC={hyeonmu:'#8fd68a',baekho:'#7fc4ff',jujak:'#ff7d6e',cheongryong:'#ffe066'};
 for(const id of SACRED){if(!BOSS[id])continue;const o={c:SC[id],hide:()=>S.ch<11};let at=SH[id];if(id=='jujak'){const M=MAPS.cave,b=M.npcs[0];at=cspot(M,(b?b.x:8)-3,(b?b.y:6)+3);o.M=M}addOb('b_'+id,'shrine',`${ELN[SP[id].el]}의 제단`,at,()=>bossTalk34(id),o)}
 // 굴의 보스와 벽화. 타오름은 1장에서 물리친 뒤 같은 자리에서 다시 도전할 수 있다
 if(MAPS.cave&&BOSS.lord){const M=MAPS.cave,b=M.npcs.find(n=>n.mon=='lord');if(b){const n={x:b.x,y:b.y,n:'타오름',mon:'lord',hide:()=>!S.boss,f:()=>bossTalk34('lord'),v34:'b_lord'};M.npcs.push(n);W34.npc.b_lord=n}}
 if(MAPS.sandcave&&BOSS.sand){const M=MAPS.sandcave;M.npcs=[];const at=cspot(M,17,9);if(at){const n={x:at[0],y:at[1],n:'모래울음',mon:'dino_brown',ms:2.3,f:()=>bossTalk34('sand'),v34:'b_sand'};M.npcs.push(n);W34.npc.b_sand=n}}
 if(MAPS.windcave&&BOSS.wind){const M=MAPS.windcave;M.npcs=[];const at=cspot(M,13,6);if(at){const n={x:at[0],y:at[1],n:'바람지기',mon:'silverhorn',ms:2.3,f:()=>bossTalk34('wind'),v34:'b_wind'};M.npcs.push(n);W34.npc.b_wind=n}
  addOb('mural','mural','옛 벽화',cspot(M,13,10),async()=>{if(!S.fl.bw_wind)return talk(['바람지기가 벽화 앞을 막고 있다.']);if(S.ch==9){S.ch=10;snd('level');await talk(['벽화에는 네 짐승이 그려져 있다. 거북과 뱀, 흰 범, 붉은 새, 푸른 용.','그림 아래에 글이 새겨져 있다. "네 돌비석에 표식을 대면 제단이 열린다."','[3장] 네 속성의 돌비석을 찾자. 밀림(지), 호숫가(수), 붉은 산(화), 고원(풍).']);save();idle()}else await talk(['거북과 뱀, 흰 범, 붉은 새, 푸른 용이 그려진 옛 벽화다.'])},{M})}
 // 보물상자: 지역마다 둘, 굴마다 하나. 채집 자리: 지역마다 셋
 const CH={grass:[{sh:80,item:[['herb',3]]},{sh:60,item:[['lure',2]],mat:[['frond',3]]}],lake:[{sh:140,item:[['antidote',2]]},{sh:100,mat:[['shell',3]],item:[['meat',2]]}],south:[{sh:160,item:[['honey',1]]},{sh:120,mat:[['e_wind',1]]}],
  jungle:[{sh:180,mat:[['amber',3]]},{sh:150,item:[['big',2]],mat:[['e_earth',1]]}],coast:[{sh:240,item:[['feather',1]]},{sh:200,mat:[['shell',4],['e_water',1]]}],volcano:[{sh:320,mat:[['ore',4]]},{sh:260,item:[['elixir',1]],mat:[['e_fire',1]]}],
  dry:[{sh:450,mat:[['sandglass',3]]},{sh:380,item:[['elixir',1],['honey',2]]}],highland:[{sh:700,mat:[['frost',4]]},{sh:600,mat:[['e_wind',2]],item:[['elixir',2]]}]},FR=[.33,.71];
 for(const z in CH)CH[z].forEach((rw,i)=>addOb(`c_${z}${i}`,'chest','보물상자',zspot(z,FR[i]),function(){return chestOpen(this)},{rw,hide(){return!!S.fl[this.v34]}}));
 const CC={cave:[6,3,{sh:400,mat:[['ore',3],['e_fire',1]]}],sandcave:[10,10,{sh:600,mat:[['sandglass',4]],gear:[['arm','drakemail']]}],windcave:[21,4,{sh:900,mat:[['windstone',4],['frost',2]]}]};
 for(const z in CC)if(MAPS[z]){const M=MAPS[z];if(z!='cave'&&!M.npcs.length)M.npcs=[];addOb('c_'+z,'chest','보물상자',cspot(M,CC[z][0],CC[z][1]),function(){return chestOpen(this)},{M,rw:CC[z][2],hide(){return!!S.fl[this.v34]}})}
 const ND={grass:['frond','#8fd68a'],lake:['shell','#ffc6e8'],south:['shell','#ffc6e8'],coast:['shell','#ffc6e8'],jungle:['amber','#ffb347'],volcano:['ore','#b8b0a8'],dry:['sandglass','#ffe9a8'],highland:['frost','#bfe8ff']};
 for(const z in ND)[.12,.47,.83].forEach((fr,i)=>addOb(`g_${z}${i}`,'node','',zspot(z,fr),function(){return nodeTake(this)},{m:ND[z][0],c:ND[z][1],z,hide(){return!nodeOn(this)}}));
 const NC={cave:[['ore','#b8b0a8',4,10],['ore','#b8b0a8',9,2]],sandcave:[['sandglass','#ffe9a8',4,2],['ore','#b8b0a8',14,11]],windcave:[['windstone','#c8f4ff',4,10],['windstone','#c8f4ff',12,1],['frost','#bfe8ff',22,10]]};
 for(const z in NC)if(MAPS[z])NC[z].forEach(([m,c,x,y],i)=>addOb(`g_${z}${i}`,'node','',cspot(MAPS[z],x,y),function(){return nodeTake(this)},{M:MAPS[z],m,c,z,hide(){return!nodeOn(this)}}));
 // 숨은 곳 여덟 군데
 const HD=[['h_falls',near('falls',2,2),{heal:1,rw:{mat:[['e_water',1]]},say:['폭포 뒤쪽 바위틈에 맑은 샘이 숨어 있다.']}],['h_cairn',zspot('grass',.95),{rw:{sh:120,mat:[['flint',2]]},say:['풀숲에 옛 사냥꾼이 쌓은 돌무더기가 있다.','돌 사이에 누군가 남긴 꾸러미가 끼워져 있다.']}],
  ['h_wreck',zspot('coast',.97),{rw:{sh:400,mat:[['shell',3]]},say:['모래톱에 반쯤 묻힌 난파선이 있다.','썩은 궤짝 안에 아직 쓸 만한 것이 남아 있다.']}],['h_hollow',zspot('jungle',.05),{rw:{mat:[['amber',3],['e_earth',1]]},say:['아름드리나무 밑동에 사람이 들어갈 만한 구멍이 나 있다.','안쪽에 호박이 주렁주렁 맺혀 있다.']}],
  ['h_bones',zspot('dry',.03),{rw:{mat:[['bone',5],['sandglass',2]]},say:['마른 땅 위에 커다란 짐승의 뼈가 드러나 있다.','오래전 이 땅을 누비던 짐승의 무덤인 듯하다.']}],['h_ice',zspot('highland',.04),{rw:{mat:[['frost',4],['e_wind',1]]},say:['바위 그늘에 여름에도 녹지 않는 얼음 굴이 있다.']}],
  ['h_pool',zspot('volcano',.96),{rw:{mat:[['cinder',4],['e_fire',1]]},say:['식은 용암이 고여 검은 못을 이루고 있다.','가장자리에 아직 붉은 돌이 박혀 있다.']}],['h_tower',zspot('south',.96),{rw:{mat:[['shell',3]],item:[['lure',3]]},say:['곶 끝에 무너진 옛 등대 터가 있다.','바닥 돌 틈에 뱃사람들이 두고 간 물건이 있다.']}]];
 for(const[k,at,o]of HD)addOb(k,'spot','',at,function(){return hideFind(this)},o)}

/* ----- 느낌표: 줄거리의 다음 사람, 지역 부탁 ----- */
{const m0=marks;marks=function(){const o=m0();if(!window.V34W)return o;if(S.q>=4){const t=chTarget();if(t&&t.n&&!t.ob&&!t.mon&&!o.has(t.n))o.set(t.n,'new')}for(const k in SQ){const s=sqOf(k),w=SQ[k].who;if(s==2||o.has(w))continue;if(!s)o.set(w,'new');else if(sqReady(k))o.set(w,'ready')}
 if(S.hq&&SP[S.hq.id]&&kc(S.hq.id)-S.hq.b>=S.hq.n&&!o.has('사냥꾼'))o.set('사냥꾼','ready');return o}}
// 목표 창과 아래 띠에 보일 부탁 줄
function q34Lines(){const L=[];for(const k in SQ)if(sqOf(k)==1){const[a,b]=SQ[k].prog();L.push(`${SQ[k].who}: ${SQ[k].t} (${a}/${b})${a>=b?' · 다 됐다':''}`)}const h=S.hq;if(h&&SP[h.id]){const n=Math.min(h.n,kc(h.id)-h.b);L.push(`사냥꾼: ${MAPS[h.z].n}의 ${SP[h.id].n} ${h.n}마리 (${n}/${h.n})${n>=h.n?' · 다 됐다':''}`)}return L}
function post34(){if(S.q>=4&&S.ch==0&&!S.fl.c2tip){S.fl.c2tip=1;setTimeout(()=>toast('새 이야기가 시작된다. 촌장을 찾아가 보자.',4000),1500)}}
window.V34W=1;
