// 타격감: 등장, 치명타, 쓰러짐, 보스 착지, 레벨업 빛 기둥, 날리는 잎. 그림으로 본다 (캔버스만)
const fs=require('fs');module.exports=async(ev,p,W)=>{const cap=(n,u)=>fs.writeFileSync(`/tmp/sw/ju_${n}.jpg`,Buffer.from(u.split(',')[1],'base64'));
 await ev(()=>{S.fl.mu38=1;S.fl.hcs=1;S.fl.rlg=1;S.q=6;S.bw=99;S.pets=[mk('lion_green',40)];S.pets[0].fgt=1;S.hero.lv=40;S.fl.tof=0;setHour37(12);healAll();hud()});await W(400);
 // 그리는 시각을 손으로 넘겨 가며 찍는다
 const seq=async(tag,ids,boss,ts)=>{await ev(([ids,boss])=>{window.__rb=Math.random;const F=ids.map(k=>{const f=mk(k,30);f.w=1;f.g=[1,1,1,1];f.hp=st(f).mhp;return f});window.__p=battle(F,boss)},[ids,boss]);await W(1200);for(const t of ts)cap(tag+t,await ev(t=>{B.jt=undefined;B.jl=0;const n=performance.now();drawBattle(n);drawBattle(n+t);return cv.toDataURL('image/jpeg',.85)},t))};
 await seq('in',['fang','leaf','ember'],false,[60,200,330]);
 const hit=async(tag,o,t)=>{cap(tag,await ev(([o,t])=>{B.jt=-9999;const u=B.foes[0],n=performance.now();B.fx=[];B.ft=[];JU.P.length=0;const T=n;B.fx.push({u,t0:T,el:o.el||0,by:B.pets[0],cr:o.cr,ko:o.ko});if(o.ko){u.hp=0;bx(u).dt=T}B.ft.push({u,t:'-'+(o.cr?148:62),t0:T,c:'#fff'});bx(u).fl=T;bx(u).rx=-16;drawBattle(T+1);JU.stop=0;drawBattle(T+t);return cv.toDataURL('image/jpeg',.85)},[o,t]))};
 await hit('hit',{},70);await hit('crit',{cr:true},110);await hit('fire',{el:'불',cr:false},130);await hit('ko',{ko:true},620);
 cap('us',await ev(()=>{B.jt=-9999;const u=S.hero,n=performance.now();B.fx=[{u,t0:n,el:0,by:B.foes[1]}];B.ft=[{u,t:'-35',t0:n,c:'#fff'}];drawBattle(n+1);JU.stop=0;drawBattle(n+120);return cv.toDataURL('image/jpeg',.85)}));
 console.log('등장',await ev(()=>JSON.stringify([jIn(B.foes[1],B.jt+5000)])))};
