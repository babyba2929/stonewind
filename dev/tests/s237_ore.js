// 강화석(14-1): 어느 짐승이든 이기면 가끔, 강화에는 강화석만, 이름 여섯. 화면 /tmp/sw/ore_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x===''?'':JSON.stringify(x));if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/ore_${n}.png`});
 await L.start(ev,W,{i:20,lv:30,wep:'moonblade',arm:'galeplate',acc:'steamshell',hat:'fur',shoe:'fur'});await ev(()=>{S.fl.f2=99;S.sh=90000;S.mat.ore=12;S.enh={};S.enh.w_moonblade=5;S.enh.a_galeplate=0;RG40.fix(1);idle()});await W(2500);
 const nm=await ev(()=>['ore','e_earth','e_water','e_fire','e_wind','starstone'].map(k=>MAT[k].n));ck('이름',nm.join()=='강화석,땅의 진화석,물의 진화석,불의 진화석,바람의 진화석,별 조각',nm);
 const miss=await ev(()=>Object.keys(MAPS).filter(z=>MAPS[z].enc&&MAPS[z].enc.t.some(e=>!(DROP[e[0]]||[]).some(d=>d[0]=='ore'&&d[1]>=V38.ore.p))));ck('모든 땅의 짐승이 준다',!miss.length,miss);
 const n=await ev(()=>{S.mat.ore=0;const f=[mk('mungsil_a',5)];let c=0;for(let i=0;i<4000;i++)c+=dropRoll(f).ore||0;S.mat.ore=12;return c/4000});ck('한 마리에 하나쯤 열 번에 한 번',n>.07&&n<.13,n);
 await ev(()=>{sys(()=>craftWin('','enh'))});await W(350);await sh('enh');const t=await ev(()=>$('win').querySelector('.dt38').innerText.replace(/\s+/g,' '));ck('+6 에는 강화석 11개만',/강화석 12 \/ 11/.test(t)&&!/별 조각|별쇠돌/.test(t)&&/어디서든 짐승을 이기면/.test(t),t);await ev(()=>[...$('win').querySelectorAll('.ac button')].find(b=>/^강화/.test(b.textContent)).click());await W(1600);ck('강화된다',await ev(()=>S.enh.w_moonblade==6&&S.mat.ore==1));const t2=await ev(()=>$('win').querySelector('.dt38').innerText.replace(/\s+/g,' '));await sh('enh2');ck('모자라면 모으러',/1 \/ 15/.test(t2)&&/재료 모으러/.test(t2),t2);
 await ev(()=>$('win').querySelector('.xbtn').click());await W(200);const pl=await ev(()=>{const r=aqMat('ore','강화석 모으기');return[r.hunt||(r.to&&r.to.n),r.stop||'']});ck('자동으로 모으면 이 땅에서 사냥',!pl[1]&&/^fr_/.test(pl[0]),pl);
 const all=await ev(()=>[1,2,3,4,5,6,7,8,9,10].map((_,i)=>V38.ore.enh[i]).reduce((a,b)=>a+b,0));console.log('  +10 까지 모두',all);
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
