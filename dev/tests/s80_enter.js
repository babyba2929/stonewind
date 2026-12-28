// 싸움에 들어가는 장면: 단계마다 멈춰 놓고 찍고, 실제로 한 번 들어갔다 나오며 순서와 시간을 잰다. 그림은 /tmp/sw/enc_*.png
module.exports=async(ev,p,W)=>{
 const out=process.env.OUT||'/tmp/sw/enc_';
 await ev(()=>{const at=wpt(WD.start);S.pets=S.pets.length?S.pets:[mk('lion_green',12)];S.pets[0].fgt=1;S.hero.lv=Math.max(12,S.hero.lv);S.ao.bt=0;AUTO.on=false;const f=landNear(at[0]+40,at[1]+6);S.x=S.fx=f[0];S.y=S.fy=f[1];S.map=zkey(S.x,S.y);S.safe=99;cam.m=null;idle()});await W(500);
 // 1) 단계별 정지 그림
 const kinds=process.env.KIND?[process.env.KIND]:['wild','boss','shy'];
 for(const kind of kinds)for(const[ph,k,n]of[['shock',.25,'1'],['shock',.95,'2'],['slash',.3,'3'],['slash',.62,'4'],['hold',.6,'5'],['open',.4,'6'],['open',.72,'7']]){
  await ev(([kind,ph,k])=>{const E=ENC38;cancelAnimationFrame(E.raf);E.raf=1;encSize();E.kind=kind;E.fast=false;E.z=Math.max(.8,Math.min(1.35,E.h/430))*(kind=='boss'?1.35:1);E.x=(HP37.x+cam.x)*ZM*E.w/W;E.y=(HP37.y+cam.y)*ZM*E.h/H-22;E.up=58;E.txt=kind=='boss'?'태산등':'';E.ph=ph;E.d=1000;E.t0=now()-k*1000;encDraw();
   const z=ph=='shock'?1+.13*k*.7:ph=='slash'?1.1:1;cv.style.transformOrigin=`${E.x}px ${E.y}px`;cv.style.transform=`scale(${z})`},[kind,ph,k]);
  await p.screenshot({path:`${out}${kind}_${n}.png`})}
 await ev(()=>{const E=ENC38;E.raf=0;E.ph='';ENCV.hidden=true;cv.style.transform=''});
 // 2) 실제로 들어갔다 나오기
 const r=await ev(async()=>{const L=[],t0=performance.now(),T=()=>Math.round(performance.now()-t0);let last='';const iv=setInterval(()=>{const s=[mode,B?'B':'-',ENC38.ph||'.',ENCV.hidden?'':'덮음'].join(' ');if(s!=last){L.push(T()+': '+s);last=s}},8);
  const f=mk('ppul',3);f.w=1;f.hp=1;const q=battle([f]);let sync=[mode,!!B];
  for(let i=0;i<400&&!(pending&&B);i++)await new Promise(r=>setTimeout(r,20));L.push(T()+': 명령 고르기 뜸');S.ao.bt=1;autoKick();const res=await q;L.push(T()+': 끝 '+res+' '+mode);await new Promise(r=>setTimeout(r,500));clearInterval(iv);S.ao.bt=0;return{sync,L}});
 console.log(JSON.stringify(r,null,1));
 // 3) 음악: 마주친 순간부터 마을 밖 음악이 멈추는지
 const m=await ev(async()=>{const L=[];const f=mk('ppul',3);f.w=1;const st=st0=>L.push([st0,TRK.hush,TRK.cur]);trkTick(bgm37(MAPS[S.map].bgm||S.map));st('지도');const q=battle([f]);await new Promise(r=>setTimeout(r,200));trkTick(bgm37(MAPS[S.map].bgm||S.map));st('마주침');for(let i=0;i<400&&!(pending&&B);i++)await new Promise(r=>setTimeout(r,20));trkTick('battle');st('싸움');foesDie();S.ao.bt=1;autoKick();await q;S.ao.bt=0;function foesDie(){f.hp=1}return L}).catch(e=>String(e).slice(0,200));
 console.log(JSON.stringify(m));
};
