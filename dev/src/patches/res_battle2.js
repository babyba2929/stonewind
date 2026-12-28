/* ---------- 전투 진형 (2026-12-24) ----------
 양 팀 모두 앞줄 5칸 + 뒷줄 5칸, 최대 10 대 10. 적은 왼쪽 위에서 남동쪽을, 아군은 오른쪽 아래에서 북서쪽을 본다.
 줄은 자리만 정한다 (앞줄, 뒷줄에 따른 공격 범위나 피해 차이는 없다).
 칸 번호는 0~4 이고 가운데(2)부터 2,1,3,0,4 순서로 채운다.
 아군: 사람은 뒷줄, 그 사람의 펫은 같은 칸의 앞줄. 혼자 싸울 때 두 번째 펫은 앞줄의 다음 빈 칸.
 B.pets 는 주인공의 펫(최대 B.pmax 마리), B.ex 는 함께 싸우는 다른 사람 [{u:사람, pet:펫}] (지금은 진형 시험 전투에서만 쓴다. 통신 기능은 없다).
 적: 지역 자료 MAPS[지역].enc.rows 에 적힌 줄 규칙 가운데 하나를 싸움마다 고른다.
   front 앞줄부터(넘치면 뒷줄), back 뒷줄부터(넘치면 앞줄), mixed 앞뒤로 나눠서. 마릿수와 종은 예전 규칙 그대로다. */
const BORD=[2,1,3,0,4],BSX=74,BSY=27,HS=1.25;
const bSlot=(team,row,col)=>{const k=col-2,o=(team?1:-1)*(92+row*66);return{x:360+o+k*BSX,y:250+o*.42-k*BSY}};
const bRows=boss=>boss?'front':pick(MAPS[S.map].enc?.rows||['front']);
function bForm(n,fm){const nf=fm=='back'?Math.max(0,n-5):fm=='mixed'?Math.ceil(n/2):Math.min(n,5),a=[];for(let i=0;i<n;i++)a.push(i<nf?[0,BORD[i%5]]:[1,BORD[(i-nf)%5]]);return a}
const bExU=()=>B.ex.flatMap(p=>p.pet?[p.u,p.pet]:[p.u]),bAl=()=>[S.hero,...B.pets,...bExU()].filter(u=>u.hp>0);
function place(){const fm=bForm(B.foes.length,B.fm);B.foes.forEach((f,i)=>{const b=bx(f),p=bSlot(0,fm[i][0],fm[i][1]);b.x=p.x;b.y=p.y;b.row=fm[i][0];b.col=fm[i][1]});
 const used=[new Set,new Set],put=(u,row,col)=>{const b=bx(u),p=bSlot(1,row,col);b.x=p.x;b.y=p.y;b.row=row;b.col=col;used[row].add(col)},free=row=>BORD.find(c=>!used[row].has(c));
 const pl=[{u:S.hero,pets:B.pets},...B.ex.map(e=>({u:e.u,pets:e.pet?[e.pet]:[]}))];
 pl.forEach((p,i)=>{const c=BORD[i%5];put(p.u,1,c);if(p.pets[0])put(p.pets[0],0,c)});
 pl.forEach(p=>p.pets.slice(1).forEach(q=>{let c=free(0);if(c!=null)return put(q,0,c);c=free(1);put(q,1,c==null?2:c)}));
 bFit()}
// 진형이 차지하는 범위. 화면 배율과 가운데는 이 범위가 다 보이게 정한다 (그림을 찌그러뜨리지 않고 전체를 같은 배율로 줄인다)
function bFit(){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const u of[...B.foes,S.hero,...B.pets,...bExU()]){const b=bx(u),z=u.hero?(u==S.hero&&B.rp?SP[B.rp.id].z*1.5:1.2):SP[u.id].z*(CUST[u.id]?.o.s||1)*(B.boss&&B.foes.includes(u)?2.1:1),hw=26+z*16,h=z*64+26;x0=Math.min(x0,b.x-hw-12);x1=Math.max(x1,b.x+hw+12);y0=Math.min(y0,b.y-h);y1=Math.max(y1,b.y+28)}B.box=[x0,y0,x1,y1]}
// 다른 사람과 그 펫의 차례 (시험 전투용 간단한 판단)
const exAct=(u,al)=>{if(!u.hero&&u.lv>=4&&Math.random()<.35){const ks=skills(u).filter(q=>u.lv>=q[2]&&!skd(q).h);if(ks.length){const k=pick(ks);return{u,t:'pskill',tg:k[1]=='all'?0:autoTg(u,al),k}}}return{u,t:'atk',tg:autoTg(u,al)}};
// 발밑 HP 막대. 양 팀 모두 한 줄이다 (틀 bar_frame_foe, 채움 bar_hp / bar_hp_mid / bar_hp_low). 그림이 없으면 예전처럼 네모로 그린다
function bBar(u,b,foe,s){const big=foe&&B.boss,bw=big?72:46,top=b.y+(big?16:9),x=b.x-bw/2,r=Math.max(0,Math.min(1,u.hp/s.mhp)),id=r>.5?'bar_hp':r>.25?'bar_hp_mid':'bar_hp_low',fq=UISK.bar_frame_foe;let bh=7;
 if(fq&&UISK[id]){const hp=fq.hp||[0,0,fq.w,fq.h],k=bw/fq.w,fx=x+hp[0]*k,fy=top+hp[1]*k,fw=hp[2]*k,fh=hp[3]*k;bh=fq.h*k;uiDraw(g,'bar_frame_foe',x,top,bw,bh);if(r>0){g.save();g.beginPath();g.rect(fx,fy,fw*r,fh);g.clip();uiDraw(g,id,fx,fy,fw,fh);g.restore()}}
 else{g.fillStyle='#2b1a10';g.fillRect(x-1,top-1,bw+2,7);g.fillStyle=r>.5?'#4fbf5a':r>.25?'#f0b429':'#e2452c';g.fillRect(x,top,bw*r,5)}
 if(!foe){const t=u.hp+' / '+s.mhp;g.font='bold 10px '+FONT;g.textAlign='center';g.lineWidth=3;g.strokeStyle='#2b1a10';g.fillStyle='#fff';g.strokeText(t,b.x,top+bh+10);g.fillText(t,b.x,top+bh+10)}
 if(s.el){const ex=x-10,ey=top+bh/2;if(!uiDraw(g,UIEL[s.el],ex-8,ey-8,16,16)){g.fillStyle=EL[s.el].c;g.strokeStyle='#2b1a10';g.lineWidth=1.5;g.beginPath();g.arc(ex,ey,8,0,7);g.fill();g.stroke();g.font='11px '+FONT;g.fillStyle='#fff';g.textAlign='center';g.fillText(s.el[0],ex,ey+4)}}}
// 발밑 고리: 지금 명령을 받는 쪽(초록), 고를 수 있는 상대(노랑)
function bRing(x,y,z,c){const rx=24+z*9;g.save();g.beginPath();g.ellipse(x,y+1,rx,rx*.46,0,0,7);g.globalAlpha=.22;g.fillStyle=c;g.fill();g.globalAlpha=.95;g.lineWidth=2.5;g.strokeStyle=c;g.stroke();g.restore()}
// 진형 시험 전투 (개발자 메뉴). 가상 인원과 적으로 자리 배치를 확인한다.
// 싸우기 전의 진행 저장(S)을 글자로 떠 두었다가 끝나면 그대로 되돌리고, 그동안은 저장하지 않으므로 실제 진행은 바뀌지 않는다
const EXP=[['가람','hunter','lion_green'],['다온','guard','dino_blue'],['미르','trainer','lion_tawny'],['새벽','healer','dino_yellow']];
async function formTest(){log('진형 시험 전투\n가상 인원으로 자리 배치를 확인한다. 진행 저장은 바뀌지 않는다.');
 const i=await choose(['10 대 10 (5명과 펫 5마리)','적 앞줄만 5마리','적 뒷줄만 5마리','앞뒤 섞어 7마리','닫기']);if(i<0||i>3)return;
 const keep=JSON.stringify(S),ns=noSave;noSave=true;let r;
 try{const area=MAPS[S.map].enc?S.map:'grass',ids=MAPS[area].enc.t.map(e=>e[0]),lv=Math.max(2,S.hero.lv),n=[10,5,5,7][i],foes=[];
  for(let k=0;k<n;k++){const f=mk(ids[k%ids.length],Math.max(2,lv-1+k%3));f.w=1;f.hp=st(f).mhp;foes.push(f)}
  S.ride=false;S.hero.hp=st(S.hero).mhp;S.pets.forEach(p=>p.hp=st(p).mhp);if(!S.pets.length){S.pets.push(mk(ids[0],lv));S.act=0}
  const pals={};for(const k in MAPS)for(const n of MAPS[k].npcs)if(n.p)pals[n.p.k]=n.p;
  const ex=i?[]:EXP.map(([name,pk,pid])=>{const u={hero:1,vp:1,name,lv,a:[1,1,1,1],wep:S.hero.wep,arm:S.hero.arm,acc:null,pal:pals[pk]||PAL};u.hp=st(u).mhp;return{u,pet:mk(SP[pid]?pid:ids[0],lv)}});
  r=await battle(foes,false,{test:1,ex,area,pets:i?2:1,rows:['front','front','back','mixed'][i]})}
 finally{S=JSON.parse(keep);noSave=ns;hud();idle()}
 toast('시험 전투를 마쳤다. 진행 저장은 그대로다.')}
