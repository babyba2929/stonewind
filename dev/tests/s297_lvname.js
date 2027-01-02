// 레벨 먼저, 그다음 이름(0-124): 들판에 내려놓은 펫과 겹치는 이름표, 창들. 화면 /tmp/sw/ln_*.png
module.exports=async(ev,p,W)=>{const R=[],ok=(t,v,x='')=>{R.push(!!v);console.log((v?'좋음 ':'!! ')+t+(x!==''?' '+(typeof x=='string'?x:JSON.stringify(x)):''))},sh=n=>p.screenshot({path:`/tmp/sw/ln_${n}.png`});
 await ev(()=>{winShut();window.GDOFF=1;S.intro=true;S.q=9;S.fl.tr='f';Object.assign(S.fl,{hcs:1,hea:1,mu38:1,gl2:1,b82:0,eas:1,an:1,crt:1,rlg:1});S.fl.ad=today();S.hero.ea=[0,0,10,0];S.hero.lv=45;S.hero.a=[40,48,40,5];S.pets=['cheongryong','lion_gold','neukdae_f','dino_blue','fang'].map((k,i)=>mk(k,40+i));S.pets[0].fgt=1;S.act=1;S.inv={herb:5};S.box=['emberhorn','apricot_pig'].map(k=>mk(k,30));S.hero.hp=st(S.hero).mhp-30;S.pets.forEach(q=>q.hp=st(q).mhp);
  S.fl.cr={ps:CRD.list.map((_,i)=>i).slice(0,4).map(i=>[i,0,999,0,99]),d:Math.floor(Date.now()/864e5)};S.map='fr_ash';S.x=S.fx=16;S.y=S.fy=17;mv=null;path=[];dest=null;S.safe=9999;mode='map';hud();ui();idle();
  // 내려놓은 펫 여섯을 가까이
  S.fl.dp=null;dpSync(1);for(const k of['gold_frill','fang','emberhorn','dino_red','ruby_frill','lion_red']){const m=mk(k,100);S.pets.push(m);petDrop(m)}});
 await W(2500);const T=await ev(()=>DP39.o.map(([,n])=>n.n));ok('내려놓은 펫: 레벨 먼저',T.length&&T.every(t=>/^Lv100 \S/.test(t)),T);await sh('field');
 // 겹치는 이름표가 없나: 몇 장면을 잰다
 const C=[];for(let i=0;i<8;i++){await W(500);C.push(await ev(()=>{const r=NM24.r,z=lbZ();let n=0;for(let i=0;i<r.length;i++)for(let j=0;j<i;j++)if(Math.abs(r[i][0]-r[j][0])<(r[i][2]+r[j][2])/2&&Math.abs(r[i][1]-r[j][1])<13*z)n++;return[r.length,n]}))}ok('이름끼리 겹치지 않는다',C.every(c=>!c[1]),C);await sh('field2');
 const win=async(n,f)=>{await ev(f);await W(900);await sh(n);await ev(()=>{winShut()});await W(200)};
 await win('pet',()=>{sys(petMenu)});await win('hero',()=>{charWin()});
 await ev(()=>{mode='map';window.__r=null;battle(['fang','lion_gold'].map(k=>{const m=mk(k,45);m.w=1;m.hp=st(m).mhp;return m}),false,{soft:1}).then(r=>window.__r=r)});for(let i=0;i<80;i++){if(await ev(()=>pending&&[...pending.children].some(b=>/^교체/.test(b.dataset.n||b.textContent))))break;await W(100)}
 await ev(()=>{[...pending.children].find(b=>/^교체/.test(b.dataset.n||b.textContent)).click()});await W(600);await sh('swap');const X=await ev(()=>[...$('btns').children].map(b=>b.childNodes[0].textContent));ok('교체: 레벨 먼저',X.slice(0,-1).every(t=>/^Lv\d+ \S/.test(t)),X);
 console.log(R.every(v=>v)?'모두 좋음':'나쁨')};
