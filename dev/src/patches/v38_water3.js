/* ---------- 물의 부족: 태어난 사람의 큰 이야기 (8~30레벨, 2027-01-01) ----------
   물의 원소로 시작해 고향의 첫 이야기(S.fl.f0 9)를 마친 저장에서 m11 부터 이어진다. 손님으로 온 저장(v38_water2.js)에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_water3.js, 새 땅은 v38_isle.js, 설명은 dev/docs/기획_물고향.md
   이야기 하나는 ST40.wh 로 부른다(ST40.w 는 손님의 이야기). 저장: S.fl.m2 몇째 이야기, m2s, m2p, m2x, m2r, m2g (불의 f2… 와 같은 뜻) */
if(TR39.w&&TR39.w.tool&&window.SH40&&ST40.w){
const T=TR39.w,{put}=T.tool,V=MAPS.wa_vil,BE=MAPS.wa_beach,IL=MAPS.wa_isle,{K}=landKit(T,'m2'),did=id=>ST40.did('wh',id),on=()=>!!(S&&S.fl&&S.fl.tr=='w'&&(S.fl.f0|0)>=9&&ST40.wh),out=k=>ST40.wh.out(k),fx=()=>ST40.wh?ST40.wh.fx:{},qid=()=>{const q=on()&&ST40.wh.Q();return q?q.id:''},rw=()=>S.fl.m2s|0,hd=(M,f)=>{M.fr[M.fr.length-1].hd=()=>!f()};
T.fig.garam_m='fr_garam_m';
/* ----- 옆섬이 ----- 도감과 야생에 나오지 않는 이야기 속의 커다란 소라게. 등에 작은 섬을 졌다. 포획할 수 없다
   그림 이름: yeop:n 우스운 모습(0 섬인 척 1 모래 위의 두 눈 2 바구니 대 보기 3 배를 쓰고 걷기 4 잎지붕 들기 5 한쪽 눈 감기 6 두 눈 감기 7 헌 집에서 반쯤 나온 모습), yeop@n 헌 집의 여덟 방향(0 sw 1 s 2 se 3 e 4 w 5 nw 6 n 7 ne), yeop2@n 새 집. 뒤에 ^ 를 붙이면 등에 궤가 보인다
   그림은 ext/pets/yeopseom/play, old, new.webp. 쓸 때 받는다. 싸움(m3a)에서만 pets/yeopseom 의 그림을 쓴다 */
Object.defineProperty(SP,'yeopseom',{enumerable:false,value:{...SP.sorakong_w,n:'옆섬이',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'yeopseom',{enumerable:false,value:[]});
const YE={},yeIm=f=>{const q=YE[f]||(YE[f]={im:null,p:null,t:0});if(!q.im&&!q.p&&performance.now()-q.t>4000)q.p=uiImg(EXTD+'pets/yeopseom/'+f).then(im=>{q.im=im;q.t=performance.now();q.p=null});return q.im},
 ye=(c,id,x,y,s=1)=>{const[,n,,pv,,dv,,ch]=/^yeop(2)?(:(\d))?(@(\d))?(seom)?(\^)?$/.exec(id)||[],p=pv!=null?+pv:dv!=null?+dv:2,im=yeIm(n?'new.webp':pv!=null?'play.webp':'old.webp'),w=s>1.6?300:300*s;if(!im)return;
  c.save();if(p!=1||pv==null){c.fillStyle='rgba(30,40,40,.24)';el(c,x,y+1,w*.34,w*.09)}c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,p%4*384,(p>>2)*384,384,384,x-w/2,y+4-w*.91,w,w);c.restore();if(ch&&CUST.o_wa_wk_chest)A(c,'o_wa_wk_chest',x,y-w*.66,w*.24/T.Z.wk_chest[0])};
{const m0=mon;mon=function(c,id,x,y,s,...r){if(typeof id=='string'&&id.startsWith('yeop')&&!(B&&id=='yeopseom'))return ye(c,id,x,y,s);if(id=='yeopseom'&&c===g&&B&&B.foes&&B.foes[0]&&B.foes[0].pl40)c.globalAlpha=1;return m0.apply(this,arguments)}}
// 땅에 나와 있는 옆섬이. id 는 그때의 모습(함수도 된다), see 가 참일 때만 보인다. sl 은 옆으로 왔다 갔다 걷는 너비
const at=(z,x,y,id,ms,see,sl=0)=>MAPS[z].npcs.push({x,y,n:'',ob:'ye40',sl,get f40(){return typeof id=='function'?id():id},ms,v34:'wa_ye'+z+Math.round(x)+Math.round(y)+(''+id).length,hide:()=>!see(),f(){}}),turn=(L,ms=5000)=>L[Math.floor(Date.now()/ms)%L.length],
 roofUp=(c,x,y,w)=>{if(!CUST.o_wa_wk_roof)return;c.save();c.fillStyle='rgba(30,40,40,.22)';el(c,x,y+2,w*.4,w*.1);c.translate(x,y-w*.58);c.scale(1,-1);A(c,'o_wa_wk_roof',0,0,w/T.Z.wk_roof[0]);c.restore()}; // 바로 선 잎지붕 = 커다란 양산
T.ob=T.ob||{};T.ob.ye40=(c,n,x,y,tm)=>{const k=n.sl?Math.sin(tm/2400):0,X=x+(reduce?0:k*n.sl),I=n.f40;if(I=='roof')roofUp(c,X,y+6,170);else ye(c,I,X,y+4-(n.sl&&!reduce?Math.abs(Math.sin(tm/130))*2:0),n.ms)};
{const F=fx,q=qid,P=(z,f,dx,dy)=>{const p=ST40.spot(z,f)||[9,9];return[p[0]+dx,p[1]+dy]};
 // 모래벌과 산호 숲: 눈만 내놓고 보거나(m12), 배를 쓰고 달아나거나(m13), 양산을 들고 해를 피한다(m21)
 at('wa_beach',...P('wa_beach',.8,2.6,-1.6),'yeop:1',.62,()=>q()=='m12');at('wa_coral',...P('wa_coral',.12,2.8,-.6),'yeop:3',.9,()=>q()=='m13'&&!F().boat,90);at('wa_coral',12.6,16.2,'roof',1,()=>q()=='m21',34);
 // 징검모래섬: 섬인 척 서 있다. 볼 때마다 다른 섬에 있다(m25 뒤). 등에 올라선 뒤(m28)로는 숨지 않는다
 at('wa_isle',24.8,12.8,'yeop:0',.8,()=>q()=='m22');at('wa_isle',...P('wa_isle',.3,2.4,-1.8),'yeop:0',1,()=>q()=='m25');
 const roam=()=>on()&&did('m25')&&!did('m2b')&&!/^m2[89]$/.test(q())&&!F().tape,where=()=>Math.floor(Date.now()/90000)%3,look=()=>did('m28')?turn(['yeop@2','yeop:5','yeop@1']):'yeop:0';[[13,10.4],[19.8,24.6],[34.4,23.8]].forEach(([x,y],i)=>at('wa_isle',x,y,look,.92,()=>roam()&&where()==i&&!(i==2&&q()=='m26')));
 at('wa_isle',35.6,10,()=>'yeop@2',1.1,()=>!!F().walk);at('wa_isle',41.8,5.8,()=>F().peek?'yeop:2':turn(['yeop@1','yeop:5']),.95,()=>q()=='m29');
 at('wa_isle',42,6,()=>F().turn?'yeop@6^':'yeop@0',1,()=>!!F().tape&&!F().dive);
 // 물너울: 샘집을 재 본다(m39). 새 집으로 옮긴 뒤에는 물가에 있다
 at('wa_vil',23.4,17,()=>F().half?'yeop:7':turn(['yeop:5','yeop:6','yeop:5','yeop@1'],2600),1,()=>q()=='m39');at('wa_vil',23.4,17,'yeop:5',1,()=>q()=='m3a'&&!!F().lie&&!F().step);
 at('wa_vil',20.6,23,'yeop:7',1,()=>q()=='m3a'&&!!F().step&&!F().old);at('wa_vil',18.6,23,()=>F().round?'yeop2@6':'yeop2@1',1,()=>!!F().old);
 at('wa_vil',13.6,24.4,()=>turn(['yeop2@1','yeop2@2','yeop2@0']),.9,()=>/^m3[bc]$/.test(q())&&!F().bye);at('wa_vil',29.6,21,'yeop2@1',.9,()=>!!F().bye,120);
 // 다 끝난 뒤에는 가끔 모래벌을 옆으로 걷는다
 at('wa_beach',...P('wa_beach',.45,1.6,-2),'yeop2@1',.9,()=>on()&&did('m3c')&&Math.floor(Date.now()/60000)%2==0,110)}
/* ----- 마을과 땅의 물건 ----- */
{V.ks39=(V.ks39||[]).concat(K(['wk_mapa','wy_long','wk_oldshell','wk_chest','ws_boat2']));put(V,'wk_mapa',19.7,21,58,{oy:4});hd(V,()=>qid()=='m11');
 // 벗어 놓은 헌 집은 샘 곁에 작은 섬처럼 남는다(m3a 뒤로 늘). 꼭대기에 묻힌 궤(m3b). 새 집은 m38 뒤에 샘 왼쪽에 놓아둔다
 const old=()=>on()&&(did('m3a')||!!fx().old);put(V,'wk_oldshell',25.7,18.5,206,{oy:16});hd(V,old);put(V,'wk_chest',25.8,18.6,84,{oy:-104});hd(V,()=>qid()=='m3b'&&!fx().lid);for(const o of V.fr)if(/o_wa_(clam|weed)$/.test(o.k)&&Math.hypot(o.x-26.6,o.y-18.4)<1.6){const h0=o.hd;o.hd=()=>old()||!!(h0&&h0())}
 put(V,'wy_long',18.6,23.2,236,{oy:18});hd(V,()=>on()&&did('m38')&&!did('m3a')&&!fx().old);
 const b=ST40.spot('wa_beach',.8)||[30,12];BE.ks39=(BE.ks39||[]).concat(K(['wk_basket','wk_castle']));put(BE,'wk_basket',b[0]+1.1,b[1]+.9,64,{oy:6});hd(BE,()=>qid()=='m12'&&rw()==1);put(BE,'wk_castle',6.4,17.6,170,{r:.8,oy:14});hd(BE,()=>qid()=='m25');
 MAPS.wa_coral.ks39.push(...K(['wk_roof']));IL.ks39.push(...K(['wi_cairn','wy_big','ws_boat2','wk_chest']));
 put(IL,'wi_cairn',21.4,17.9,84,{oy:8});hd(IL,()=>!!fx().cairn&&!fx().uncairn);put(IL,'ws_boat2',38.6,11.8,150,{oy:14});hd(IL,()=>!!fx().oar||/^m34$|^m2[ab]$/.test(qid()));put(IL,'wy_big',43,9.4,150,{oy:12});hd(IL,()=>qid()=='m34'&&!fx().pushed)}
/* ----- 윤슬 ----- 손님의 이야기와 같은 사람이라 서 있는 자리를 함께 쓴다. 다툰 동안(m2b~m34)에는 마을에도 없다. 다 끝나면(m3c) 함께 떠난다. 땅에 나가 있는 사람은 마을에 없다 */
{const n=T.N.wa_yunseul,h0=n.hide,f0=n.f0||n.f;n.hide=()=>on()?did('m2b')&&!did('m34')||did('m3c')||out('wa_yunseul'):h0();n.f=async function(){if(!on())return f0.apply(this,arguments);await talk([did('m34')?'윤슬: 노는 둘 다 챙겼어. 어디로 갈까?':did('m14')?'윤슬: 배는 내가 몰게. 넌 앞에서 섬 찾아.':'윤슬: 뱃길은 나한테 물어봐. 웬만하면 다 알아.'])};
 for(const k of['wa_trader','wa_boatman','wa_kid','wa_keeper','wa_elder']){const p=T.N[k],h=p.hide;p.hide=()=>!!(h&&h())||on()&&out(k)}}
/* ----- 이야기 ----- */
const E=ST40.mk({k:'w',id:'wh',D:SH40,p:'m2',stay:'한바다: 배는 언제든 탈 수 있단다. 그 전에 이 땅의 일을 좀 도와주겠느냐?',svc:/뚝딱|망태|옹달/,field:/boatman|trader|keeper/,keep:()=>['h_wa_yunseul','jogaesudal_w',...(/^m3[89a]$/.test(qid())?['yeopseom']:[])]});
E.op.m21=()=>ST40.ride();E.op.m24=()=>ST40.enhGive();
// 이야기에서 쓰는 자리: 뚝딱의 집 앞, 윤슬이 서 있는 다리
E.pos.m14=['wa_vil',11,20];E.pos.m35=E.pos.m3c=['wa_vil',22,23];E.pos.m2b=['wa_isle',40,8];E.pos.m32=['wa_yard',14,15];
// 다 끝난 뒤의 말. 하루에 한 번만 먼저 하고, 그다음에는 하던 말과 일을 한다
{let sd={};for(const k of['wa_elder','wa_keeper','wa_boatman','wa_kid','wa_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('m3c')&&sd[k]!=today()&&!E.days.some(d=>d.on()&&(d.marks().some(m=>m[0]==n.n)||d.busy()))){sd[k]=today();await talk(SH40.later[n.n]);if(k=='wa_kid')return}return f0.apply(this,arguments)}}}
/* ----- 하루 한 번 ----- 이야기 동안은 옹달의 조개 목욕탕, 끝난 뒤(m3c)에는 망태의 오늘 장사. 둘이 함께 나오지 않는다 */
{const D=ST40.dayKit(E);D.soothe(SH40.bath,{id:'bath',at:['wa_vil',16,22],on:()=>on()&&did('m13')&&!did('m3c'),d:'하루 한 번 씻으러 온 짐승을 도와준다.',txt:'조개 목욕탕의 짐승 씻기기'});D.bed(SH40.bed,{id:'shop',hunt:'wa_yard',on:()=>on()&&did('m3c'),d:'하루 한 번 망태가 팔 물건을 함께 손질한다.'})}
/* ----- 옆섬이 막아서기(m3a) ----- 이기면 쓰러지지 않고 집게를 내린다(자료의 b.play, v38_earth3.js 의 petMove) */
{const m0=msg;msg=function(t,...r){if(typeof t=='string'&&B&&B.foes&&B.foes[0]&&B.foes[0].id=='yeopseom')t=t.replace('옆섬이가 쓰러졌다.','옆섬이가 큰 집게를 내렸다.');return m0.call(this,t,...r)}}
}
