/* ---------- 땅의 부족: 태어난 사람의 큰 이야기 (8~30레벨, 2027-01-01) ----------
   땅의 원소로 시작해 고향의 첫 이야기(S.fl.f0 9)를 마친 저장에서 d11 부터 이어진다. 손님으로 온 저장(v38_earth2.js)에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_earth3.js, 새 땅은 v38_band.js, 설명은 dev/docs/기획_땅고향.md
   이야기 하나는 ST40.eh 로 부른다(ST40.e 는 손님의 이야기). 저장: S.fl.d2 몇째 이야기, d2s, d2p, d2x, d2r, d2g (불의 f2… 와 같은 뜻) */
if(TR39.e&&TR39.e.tool&&window.EH40&&ST40.e){
const T=TR39.e,{put}=T.tool,V=MAPS.ea_vil,{K}=landKit(T,'d2'),did=id=>ST40.did('eh',id),on=()=>!!(S&&S.fl&&S.fl.tr=='e'&&(S.fl.f0|0)>=9&&ST40.eh),out=k=>ST40.eh.out(k),fx=()=>ST40.eh?ST40.eh.fx:{},qid=()=>{const q=on()&&ST40.eh.Q();return q?q.id:''},rw=()=>S.fl.d2s|0;
/* ----- 한줌이 ----- 도감과 야생에 나오지 않는 이야기 속의 천산갑. 포획할 수 없다. 몸집이 셋이고 장이 넘어갈 때만 커진다
   그림 이름 hanjum1(손바닥), hanjum2(늑돌이), hanjum(집채). 뒤에 :n 우스운 모습 n(집채만 한 것은 10~17 이면 반응 그림의 n-10), @n 늑돌이만 한 것의 여덟 방향, +n 그만큼 위로, 맨 뒤의 ~ 는 왼쪽을 본다
   그림은 ext/pets/hanjum/one, two, two_play, play.webp 와 react.png. 쓸 때 받는다. 싸움(d3a)에서만 pets/hanjum 의 그림을 쓴다 */
for(const[k,z]of[['hanjum1',.5],['hanjum2',.9],['hanjum',1.25]]){Object.defineProperty(SP,k,{enumerable:false,value:{...SP.dolmari_e,n:'한줌이',z,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,k,{enumerable:false,value:[]})}
const HJ={},hjIm=f=>{const q=HJ[f]||(HJ[f]={im:null,p:null,t:0});if(!q.im&&!q.p&&performance.now()-q.t>4000)q.p=uiImg(EXTD+'pets/hanjum/'+f).then(im=>{q.im=im;q.t=performance.now();q.p=null});return q.im},
 hjPose=id=>id=='hanjum1'?(qid()=='d12'?fx().ok?2:1:3):id=='hanjum2'?4:qid()=='d39'?6:10,
 hj=(c,id,x,y,s=1)=>{const[,n,,pv,,dv,,up,fl]=/^hanjum(1|2)?(:(\d+))?(@(\d))?(\+(\d+))?(~)?$/.exec(id),d=dv!=null,p=pv!=null?+pv:d?+dv:hjPose('hanjum'+(n||'')),f=n==1?'one.webp':n==2?d?'two.webp':'two_play.webp':p>=10?'react.png':'play.webp',im=hjIm(f),w=(n==1?100:n==2?124:s>1.6?300:300*s)*(n?s:1),foot=n==1?.8:n==2?.88:.91;if(!im)return;
  c.save();c.fillStyle='rgba(40,26,8,.24)';if(!up)el(c,x,y+1,w*(n==1?.2:.32),w*(n==1?.06:.09));if(fl){c.translate(2*x,0);c.scale(-1,1)}c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,p%10%4*384,((p%10>>2)&1)*384,384,384,x-w/2,y+4-w*foot-(+up||0),w,w);c.restore()};
{const m0=mon;mon=function(c,id,x,y,s,...r){if(typeof id=='string'&&id.startsWith('hanjum')&&!(B&&id=='hanjum'))return hj(c,id,x,y,s);return m0.apply(this,arguments)}}
// 땅에 나와 있는 한줌이. id 는 그때의 모습(함수도 된다), see 가 참일 때만 보인다
const at=(z,x,y,id,ms,see)=>MAPS[z].npcs.push({x,y,n:'',ob:'hj40',get f40(){return typeof id=='function'?id():id},ms,v34:'ea_hj'+z+Math.round(x)+Math.round(y),hide:()=>!see(),f(){}}),turn=(L,ms=7000)=>L[Math.floor(Date.now()/ms)%L.length];
T.ob=T.ob||{};T.ob.hj40=(c,n,x,y)=>hj(c,n.f40,x,y+4,n.ms);
{const F=fx,q=qid,big=300;
 // 뿌리터: 도담 곁. 1장에는 손바닥만 하고, d15 뒤에는 늑돌이만 하다
 at('ea_vil',32.1,24.2,()=>F().yawn?'hanjum1:4':F().zz?'hanjum1:7':F().lick?'hanjum1:6':turn(['hanjum1:3','hanjum1:2','hanjum1:5']),1,()=>on()&&(did('d12')||!!F().h1)&&!did('d15')&&!F().grow&&!F().away&&!(q()=='d13'&&rw()));
 at('ea_vil',32.1,24.2,()=>turn(['hanjum2@0','hanjum2@2','hanjum2:7']),1,()=>on()&&(did('d15')||!!F().grow)&&!did('d26')&&!F().away&&!(q()=='d26'&&rw()==1)&&!(q()=='d25'&&rw()));
 // 겹빛벼랑: 도담을 따라 내려간다. d2b 뒤에는 집채만 하게 커져 굴 입구를 막고 엎드려 있다
 at('ea_band',10.4,8,()=>turn(['hanjum2@2','hanjum2@0']),1,()=>q()=='d28'&&!F().away);at('ea_band',17.6,14.6,'hanjum2@0',1,()=>q()=='d29'&&!F().away);at('ea_band',34.6,23.6,'hanjum2@2',1,()=>q()=='d2a'&&!F().away);
 at('ea_band',40.2,23.8,()=>F().curl?'hanjum2:4':F().ash?'hanjum2:7':'hanjum2:1',1,()=>q()=='d2b'&&!F().big);
 at('ea_band',41.6,23,()=>F().look||q()=='d32'&&!F().wrap||q()=='d33'?'hanjum:13':'hanjum:7',1,()=>on()&&(did('d2b')||!!F().big)&&!did('d33'));
 // 속별숲: 제 발로 내려와(d34) 조금씩 기운을 차린다
 at('ea_glow',8.6,9.2,'hanjum:13',1,()=>q()=='d34'&&!F().road);at('ea_glow',18.4,10.6,()=>q()=='d35'?F().eat?'hanjum:5':'hanjum:10':q()=='d36'?'hanjum:12':'hanjum:7',1,()=>on()&&(did('d34')||!!F().road)&&!did('d36')&&!F().rub);
 at('ea_glow',25.4,18,'hanjum:0',1,()=>!!F().rub);at('ea_glow',30.6,21.4,()=>F().push?'hanjum:11':'hanjum:6',1,()=>q()=='d37');at('ea_glow',39.4,24.4,()=>'hanjum:13',1,()=>q()=='d38');
 at('ea_glow',39.6,24,()=>F().sweep?'hanjum:2':F().dig?'hanjum:1':'hanjum:13',1,()=>!!F().low||!!F().dig);at('ea_glow',40,24.6,()=>F().near?'hanjum:5':turn(['hanjum:1','hanjum:2']),1,()=>q()=='d3b');
 // 배웅(d3c). 다 끝난 뒤에는 도토리 언덕에서 가끔 흙 위로 눈을 내밀고, 속별숲에서는 흙을 섞는다
 at('ea_vil',33.8,23,()=>F().paw?'hanjum:6~':'hanjum:5~',.86,()=>!!F().bye);
 const later=()=>on()&&did('d3c');at('ea_hill',26,24,'hanjum:4',.8,()=>later()&&Math.floor(Date.now()/60000)%2==0);at('ea_glow',39.6,24.4,()=>turn(['hanjum:1','hanjum:2','hanjum:6']),1,later)}
/* ----- 마을의 물건 ----- 매듭이 걸린 새 뿌리(d15), 새로 다진 길(d3c) */
V.ks39=(V.ks39||[]).concat(K(['ek_knot','ek_dish','ek_board','eg_fan']));put(V,'ek_knot',27.1,24.1,60,{oy:4});V.fr[V.fr.length-1].hd=()=>!(qid()=='d15'&&!fx().knot);
for(const[x,y]of[[31.6,26.6],[33.2,26]]){put(V,'eg_fan',x,y,110,{oy:10,dd:-1.6});V.fr[V.fr.length-1].hd=()=>!(on()&&(did('d3c')||!!fx().path))}
/* ----- 사람 ----- 도담은 손님의 이야기와 같은 사람이라 서 있는 자리만 다르다. 다 끝나면(d3c) 함께 떠난다. 땅에 나가 있는 사람은 마을에 없다 */
{const n=T.N.ea_dodam,h0=n.hide,f0=n.f,X0=n.x,Y0=n.y,mvd={};for(const[k,v0,v1]of[['x',X0,30],['y',Y0,24]])Object.defineProperty(n,k,{configurable:true,enumerable:true,get:()=>mvd[k]!=null?mvd[k]:on()?v1:v0,set:v=>{mvd[k]=v==v0||v==v1?null:v}});
 n.hide=()=>on()?!did('d11')||did('d3c')||out('ea_dodam')||/^d3[2-9ab]$|^d2[789]$/.test(qid()):h0();n.f=async function(){if(!on())return f0.apply(this,arguments);await talk([did('d2b')?'도담: …잘 자. 내일 또 놀자.':did('d12')?'도담: …한줌이. 또 컸어.':'도담: …이거. 따뜻해.'])};
 for(const k of['ea_smithw','ea_keeper','ea_trader','ea_elder','ea_kid']){const p=T.N[k],h=p.hide;p.hide=()=>!!(h&&h())||on()&&out(k)}}
/* ----- 이야기 ----- */
const E=ST40.mk({k:'e',id:'eh',D:EH40,p:'d2',stay:'아름: 굴길은 열려 있단다. 그 전에 이 땅의 일을 좀 도와주겠느냐?',svc:/옹이|광주리|새움/,field:/ea_(smithw|trader|keeper)/,keep:()=>['h_ea_dodam','ttangkko_e',...(/^d3[89a]$/.test(qid())?['hanjum']:[])]});
E.op.d21=()=>ST40.ride();E.op.d24=()=>ST40.enhGive();
// 이야기에서 쓰는 자리: 장인 옹이의 집 앞, 광주리의 좌판 앞
E.pos.d14=E.pos.d24=['ea_vil',25,18];E.pos.d21=['ea_vil',31,24];E.pos.d37=['ea_glow',27,22];E.pos.d3a=E.pos.d3a||['ea_glow',38,25];
// 다 끝난 뒤의 말. 하루에 한 번만 먼저 하고, 그다음에는 하던 말과 일을 한다
{let sd={};for(const k of['ea_elder','ea_keeper','ea_smithw','ea_kid','ea_trader']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('d3c')&&sd[k]!=today()&&!E.days.some(d=>d.on()&&(d.marks().some(m=>m[0]==n.n)||d.busy()))){sd[k]=today();await talk(EH40.later[n.n]);if(k=='ea_kid')return}return f0.apply(this,arguments)}}}
/* ----- 하루 한 번 ----- 이야기 동안은 광주리의 낮잠집, 끝난 뒤(d3c)에는 옹이의 발판 옮기기. 둘이 함께 나오지 않는다 */
{const D=ST40.dayKit(E);D.soothe(EH40.nap,{id:'nap',at:['ea_vil',23,31],on:()=>on()&&did('d13')&&!did('d3c'),d:'하루 한 번 자리를 못 잡은 짐승을 재워 준다.',txt:'낮잠 자리를 찾는 짐승 재우기'});D.bed(EH40.bed,{id:'deck',hunt:'ea_glow',on:()=>on()&&did('d3c'),d:'하루 한 번 굴속 발판을 나무에 맞게 옮긴다.'})}
/* ----- 밀기 놀이(d3a) ----- 전투는 그대로이고 보이는 것만 다르다: 우리와 한줌이 사이에 커다란 밀기 판이 서 있고 맞을 때마다 밀린다. 이기면 쓰러지지 않고 납작 엎드린다(자료의 b.play) */
const play=()=>B&&B.foes&&B.foes[0]&&B.foes[0].pl40?B.foes[0]:null;
{const m0=mon;mon=function(c,id,x,y,s,dir,t,white,...r){const P=id=='hanjum'&&c===g&&play();if(P)c.globalAlpha=1;const o=m0.apply(this,arguments);if(P&&!white){const u=play(),b=bx(u),k=`o_ea_ek_board2`,hit=b&&b.fl?Math.max(0,1-(now()-b.fl)/420):0;if(CUST[k])A(c,k,x+(u.hp>0?62:40)-hit*14,y+26-hit*7,176/T.Z.ek_board2[0]);else extNeed(k)}return o}}
{const p0=petMove;petMove=function(c,u,b,bk,tm,face,sc,dd,win){if(u&&u.pl40&&dd)return;return p0.apply(this,arguments)}}
{const m0=msg;msg=function(t,...r){if(play()&&typeof t=='string')t=t.replace('한줌이가 쓰러졌다.','판이 쭉 밀렸다! 한줌이가 납작 엎드렸다.');return m0.call(this,t,...r)}}
}
