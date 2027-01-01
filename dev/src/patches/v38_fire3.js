/* ---------- 불의 부족: 손님의 큰 이야기 (2027-01-01) ----------
   물, 땅, 바람에서 태어나 앞 부족의 이야기를 모두 마친 저장이 배로 불씨골에 오면 g11 부터 이어진다(ST40.came('f')). 불에서 태어난 저장에는 나오지 않는다. 엔진은 v38_fire2.js 의 ST40, 글과 상은 data/v38_fire3.js, 새 땅은 v38_arena.js, 설명은 dev/docs/기획_불손님.md
   이야기는 ST40.fg 로 부른다(ST40.f 는 태어난 사람의 이야기). 저장: S.fl.g2 몇째 이야기, g2s, g2p, g2x, g2r, g2g (불의 f2… 와 같은 뜻)
   글은 하나이고 시작한 원소마다 함께 온 친구의 줄과 떠나는 장면만 다르다(ST40.fgD). 레벨과 상은 v38_guest.js 의 ST40.vary 가 바꾼다 */
if(TR39.f&&TR39.f.tool&&window.FG40&&ST40.f){
const T=TR39.f,{put,man}=T.tool,V=MAPS.fr_vil,RI=MAPS.fr_ring,SPR=MAPS.fr_spring,guest=()=>ST40.came('f'),did=id=>ST40.did('fg',id),on=()=>guest()&&!!ST40.fg,out=k=>ST40.fg.out(k),fx=()=>ST40.fg?ST40.fg.fx:{},qid=()=>{const q=on()&&ST40.fg.Q();return q?q.id:''},PALK={윤슬:'wa_yunseul',도담:'ea_dodam',산들:'ai_sandeul'},PALS={w:['윤슬'],e:['도담','윤슬'],a:['산들','도담','윤슬']},pals=()=>PALS[S&&S.fl&&S.fl.tr]||[];
T.fig={...T.fig,byeori:'ai_byeori'};
/* ----- 시작한 원소의 글 ----- 그 친구가 없으면 * 줄을 빼고, 떠나는 장면을 g38 뒤에 붙인다 */
ST40.fgD=t=>{const D=JSON.parse(JSON.stringify(FG40)),P=PALS[t],star=v=>Array.isArray(v)?v.filter(x=>typeof x!='string'||x[0]!='*'||P.includes(x.slice(1,x.indexOf(':')))).map(x=>typeof x=='string'?x.replace(/^\*/,''):star(x)):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,star(x)])):v,Z={g15:'fr_ring',g25:'fr_wood',g38:'fr_vil'};
 D.road=D.road.filter(r=>!r[3]||r[3].every(p=>P.includes(p))).map(r=>[r[0],r[1],star(r[2])]);const q=D.list.find(q=>q.id=='g38');q.after.push(...D.bye[t].l);q.op=D.bye[t].op;D.list=D.list.map(star);D.side=D.side.map(star);
 for(const id in D.scene)D.scene[id]=D.scene[id].flatMap(o=>o[1]=='pals'?P.map((p,i)=>Z[id]=='fr_vil'?[o[0],'mv',PALK[p],...o[2][i]]/* 마을에 서 있던 친구가 온다. 새로 세우면 둘이 된다 */:[o[0],'man',PALK[p],0,0,[Z[id],...o[2][i]]]):[o]);D.pals=P;return D};
/* ----- 덩실이 ----- 도감과 야생에 나오지 않는 이야기 속의 커다란 두꺼비. 포획할 수 없다
   그림 이름: deong:n 우스운 모습(0 인사 1 붉은 잎을 얹고 옆걸음 2 앞발을 귀처럼 세우고 돌기 3 까치발 4 물그릇 당기기 5 진흙에 발 찍기 6 한 발 들기 7 온천에 턱 담그기), deong:12 주저앉기, deong:13 볼을 부풀리고 분해하기, deong@n 여덟 방향(0 sw 1 s 2 se 3 e 4 w 5 nw 6 n 7 ne)
   그림은 ext/pets/deongsil/play, stand.webp 와 react.png. 쓸 때 받는다. 싸움(g37)에서만 pets/deongsil 의 그림을 쓴다 */
Object.defineProperty(SP,'deongsil',{enumerable:false,value:{...SP.gaegol_f,n:'덩실이',z:1.25,cap:0,solo:1,boss36:1,f:{}}});Object.defineProperty(PSK,'deongsil',{enumerable:false,value:[]});
const DE={},deIm=f=>{const q=DE[f]||(DE[f]={im:null,p:null,t:0});if(!q.im&&!q.p&&performance.now()-q.t>4000)q.p=uiImg(EXTD+'pets/deongsil/'+f).then(im=>{q.im=im;q.t=performance.now();q.p=null});return q.im},
 de=(c,id,x,y,s=1)=>{const[,,pv,,dv]=/^deong(:(\d+))?(@(\d))?(sil)?$/.exec(id)||[],p=pv!=null?+pv:dv!=null?+dv:2,im=deIm(pv==null?'stand.webp':p>=10?'react.png':'play.webp'),w=s>1.6?330:330*s;if(!im)return;c.save();if(!(pv!=null&&p==7)){c.fillStyle='rgba(40,18,14,.26)';el(c,x,y+1,w*.33,w*.09)}c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,p%10%4*384,((p%10)>>2)*384,384,384,x-w/2,y+4-w*.91,w,w);c.restore()};
{const m0=mon;mon=function(c,id,x,y,s,...r){if(typeof id=='string'&&id.startsWith('deong')&&!(B&&id=='deongsil'))return de(c,id,x,y,s);if(id=='deongsil'&&c===g&&B&&B.foes&&B.foes[0]&&B.foes[0].pl40)c.globalAlpha=1;return m0.apply(this,arguments)}}
{const m0=msg;msg=function(t,...r){if(typeof t=='string'&&B&&B.foes&&B.foes[0]&&B.foes[0].id=='deongsil')t=t.replace('덩실이가 쓰러졌다.','덩실이가 제 배에 걸려 털썩 주저앉았다!');return m0.call(this,t,...r)}}
const at=(z,x,y,id,ms,see)=>MAPS[z].npcs.push({x,y,n:'',ob:'de40',get f40(){return typeof id=='function'?id():id},ms,v34:'fr_de'+z+Math.round(x)+Math.round(y),hide:()=>!see(),f(){}}),turn=(L,ms=6000)=>L[Math.floor(Date.now()/ms)%L.length];
T.ob=T.ob||{};T.ob.de40=(c,n,x,y)=>de(c,n.f40,x,y+4,n.ms);
{const F=fx,q=qid,sp=ST40.spot('fr_spring',.7)||[34,16];at('fr_ring',40.2,21.8,()=>F().leaf?'deong:1':'deong@2',.9,()=>!!F().deong);
 at('fr_spring',sp[0]+2.8,sp[1]-1.8,()=>'deong:2',.94,()=>!!F().spin&&q()=='g31');at('fr_spring',38,7,'deong:7',.9,()=>on()&&did('g26')&&!did('g37')&&q()!='g31'&&q()!='g37');
 at('fr_ring',39.6,23,()=>F().toe?'deong:5':F().tip?'deong:3':F().spin?'deong:2':F().pull?'deong:4':F().push?'deong:13':'deong:12',1,()=>!!F().sit);
 at('fr_ring',40.6,22.6,()=>F().hand?'deong:6':turn(['deong@2','deong:3','deong:6','deong:1']),1,()=>on()&&did('g37')&&!F().sit);
 MAPS.fr_ring.npcs.push({x:38.8,y:23.8,n:'',mon:'neurit_f',ms:1,lh:50,v34:'fr_slow',hide:()=>!(on()&&did('g38')),f(){}})}
/* ----- 함께 온 친구와 재 가면 셋 ----- 이야기에서 다른 자리에 나와 있으면 여기에는 없다. 다 끝나면(g38) 함께 떠난다 */
{const L=[['wa_yunseul',24,23,'윤슬',()=>['윤슬: 여기는 물이 다 따뜻해. 물콩이가 안 나오려고 해.']],['ea_dodam',16,26,'도담',()=>['도담: …돌이 따뜻해. 콩굴이가 안 일어나.']],['ai_sandeul',26,18,'산들',()=>['산들: 김은 위로만 가네. 나도 따라가 보고 싶다!']]];for(const[k,x,y,nm,say]of L){const n=man(V,k,x,y,async()=>{await talk(say())});n.hide=()=>!on()||!pals().includes(nm)||did('g38')||out(k)}
 const R=[['ai_byeori',29,13,()=>['벼리: 진 자리는 그냥 둬. 나도 좀 보게.']],['fr_garam',23,7,()=>['가람: 저 숯, 하나만 있으면 되는데.']],['fr_maru',22,6,()=>['마루: 이번에는 이겨서 얻을 거다.']]];for(const[k,x,y,say]of R){const n=man(RI,k,x,y,async()=>{await talk(say())});n.hide=()=>!on()||!did('g13')||did('g38')||out(k)}
 RI.npcs.push({x:20.6,y:5.6,n:'',mon:'neukdae_f',ms:1.785,lh:60,v34:'fr_ingl',hide:()=>T.N.fr_maru.hide(),f(){}})}
// 콩굴이, 물콩이, 포롱이: 친구 곁에 붙어 다니는 작은 짐승
{const p0=person,W={ea_dodam:['ttangkko_e',-24,6,.5],wa_yunseul:['jogaesudal_w',26,8,.5],ai_sandeul:['dungji_a',-25,5,.5]};person=function(c,x,y,dir,t,p,...r){const q=c===g&&!B&&p&&W[p.k];if(q&&frAt()===T&&on()){if(!CUST0[q[0]])extNeed(q[0]);else mon(c,q[0],x+q[1],y+q[2],q[3],q[1]<0?1:-1,t)}return p0(c,x,y,dir,t,p,...r)}}
// 김돌마당에 나가 있는 사람은 마을에 없다
for(const k of['fr_elder','fr_smithman','fr_trader','fr_kid']){const p=T.N[k],h=p.hide;p.hide=()=>!!(h&&h())||on()&&out(k)}
/* ----- 이야기 ----- */
ST40.mkGuest({k:'f',D:ST40.fgD('w'),p:'g2',svc:/모루|보따리/,field:/smithman|trader/,keep:()=>['h_fr_keeper','kongbat_f',...pals().map(p=>'h_'+PALK[p]),...(/^g3[67]$/.test(qid())?['deongsil']:[])]},'w',(E,D)=>{const on=()=>guest()&&ST40.fg===E,npc=n=>Object.values(T.N).find(p=>p.n==n);
 E.pos.g14=['fr_ring',14,12];E.pos.g22=['fr_ring',20,16];E.pos.g27=['fr_ring',19,16];E.pos.g35=['fr_ring',20,16];E.pos.g38=['fr_ring',24,17];
 // 하루 한 번: 이야기 동안은 불티의 마지막 한입, 끝난 뒤(g38)에는 모루의 오늘의 짝꿍(2대2. 져도 그날은 다시 할 수 있다). 둘이 함께 나오지 않는다
 ST40.dayKit(E).bed(D.bed,{id:'bite',hunt:'fr_ash',on:()=>on()&&did('g12')&&!did(D.bed.till),d:'하루 한 번 맨 마지막에 먹을 것을 함께 만든다.'});
 const U=D.duel,PP={moru:['모루','dolmari_f','탕탕이'],botari:['보따리','sutneogul_f','덤이'],byeori:['벼리','bamtol_e','까끌이'],garam:['가람','sutneogul_f','잿발이']},no=()=>S.fl.g2gn|0,td=()=>U.list[no()%U.list.length],RW=[['meat',2],['big',1],['honey',1],['tonic',1]],one=(k,o)=>({n:PP[k][0],k,lv:S.hero.lv,pet:PP[k][1],pn:PP[k][2],plv:S.hero.lv,...o});
 E.days.push({id:'duel',busy:()=>false,t:'모루: '+U.n,d:'하루 한 번 김돌마당에서 짝을 지어 겨룬다.',on:()=>on()&&did(U.from)&&S.fl.g2g!=today(),marks:()=>[[U.who,'new']],plan:()=>({to:npc(U.who),txt:'모루에게 가기'}),rw:()=>({sh:6*Math.max(8,S.hero.lv),xp:Math.round(need(S.hero.lv)*.08),item:[RW[no()%RW.length]]}),
  meet:async n=>{if(n!=U.who)return false;const q=td(),nm=q[1].map(k=>PP[k][0]).join(', ');if(AQ.on)await talk([U.hi]);else{log(`${U.hi}\n내 짝은 ${PP[q[0]][0]}, 상대는 ${nm}.`);if(await choose(['겨룬다','다음에 한다'])!=0)return false}
   if(!await E.bout.hunter({z:'fr_ring',with:[one(q[0])],h:q[1].map(k=>one(k,{hp:1.2,atk:.95}))})){await talk(['졌다. 잃은 것은 없다. 숨을 고르고 다시 하자.']);return true}await talk([q[2],U.bye]);S.fl.g2g=today();S.fl.g2gn=no()+1;E.pay(RW,no());return true}})});
// 다 끝난 뒤의 말. 하루에 한 번만 먼저 하고, 그다음에는 하던 말과 일을 한다
{let sd={};for(const k of['fr_elder','fr_smithman','fr_trader','fr_kid']){const n=T.N[k],f0=n.f;n.f=async function(){if(on()&&did('g38')&&sd[k]!=today()&&!ST40.fg.days.some(d=>d.on()&&d.marks().some(m=>m[0]==n.n))){sd[k]=today();await talk(FG40.later[n.n]);if(k=='fr_kid')return}return f0.apply(this,arguments)}}}
}
