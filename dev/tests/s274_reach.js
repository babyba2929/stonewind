// 돌바람의 줄거리와 부탁이 가리키는 곳에 모두 걸어서 닿는가(0-66). 퀘스트 단계를 하나씩 바꿔 가며 마을에서 길을 찾는다. 땅 여덟에 서 있는 저장을 실제로 연다
module.exports=async(ev,p,W)=>{await W(3000);const bad=[],ck=(n,v,x='')=>{console.log(v?'좋음':'나쁨',n,x);if(!v)bad.push(n)};
 const r=await ev(()=>{const o=[],b=[];S.hero.lv=130;S.pets=[mk('mungsil_e',130)];S.pets[0].fgt=1;healAll();S.intro=true;S.fl.tr='';window.GDOFF=1;const from=()=>{S.map='village';S.x=S.fx=106;S.y=S.fy=167};
  const see=(tag,q)=>{if(!q||q.stop){o.push(tag+': 멈춤 '+(q&&q.stop||''));return}from();let t=null,n='';if(q.hunt){const z=q.hunt;if(MAPS[z].land){const P=zonePt(z);t=[P.x,P.y];n=MAPS[z].n}else{const e=LANDX.find(e=>e.to==z);t=e&&landNear(e.x,e.y+1);n=MAPS[z].n}}else if(q.to){const m=aqMap(q.to);if(m){const e=LANDX.find(e=>e.to==m)||LANDX.find(e=>e.to==(MAPS[m].base38||m));if(!e){o.push(tag+': 굴 안 '+m);return}t=landNear(e.x,e.y+1)}else t=[q.to.x,q.to.y];n=q.to.n}else if(q.cell){t=q.cell;n='자리'}if(!t){o.push(tag+': ?'+JSON.stringify(Object.keys(q)));return}
   if(t[1]>=256){o.push(tag+': 다른 대륙');return}const ph=aqPath(MAPS.village,t[0],t[1],!!q.to);if(!ph)b.push(tag+' '+n+' '+t);else o.push(tag+' '+n+' '+ph.length)};
  for(let q=0;q<=6;q++)for(const st of q==3?[0,1]:[0]){S.q=q;S.boss=st;S.kills=q==2?0:6;S.ch=0;try{see('q'+q+(st?'b':''),aqMain())}catch(e){b.push('q'+q+' '+e)}}
  S.q=6;for(let c=0;c<=24;c++){S.ch=c;try{see('ch'+c,aqMain())}catch(e){b.push('ch'+c+' '+e)}}
  S.ch=20;try{for(const q of aqJobs())try{see('부탁 '+q.k,q.plan())}catch(e){b.push(q.k+' '+e)}}catch(e){b.push('부탁 '+e)}return{o,b}});
 console.log(r.o.join(' | '));ck('가리키는 곳에 모두 닿는다',!r.b.length,r.b.join(' | '));
 // 사람마다, 네 부족을 마친 80레벨이 처음 내리는 곳
 const s=await ev(()=>{const from=[106,167],o=[];S.map='village';S.x=106;S.y=167;S.q=9;for(const n of LNPC.filter(n=>n.y<256)){const q=aqPath(MAPS.village,n.x,n.y,true);if(!q)o.push(n.n||n.ob)}return o});ck('마을에서 사람과 물건 하나하나까지',!s.length,s.join());
 // 진짜로 저장하고 다시 열기
 for(const[z,x,y]of[['grass',30,150],['lake',104,104],['south',190,212],['coast',200,138],['jungle',168,36],['highland',44,62],['volcano',20,106],['dry',92,230],['village',136,140],['물건 위',68,175]]){await ev(([x,y])=>{const k=zkey(x,y);B=null;mode='map';S.q=9;S.map=MAPS[k]?k:'village';S.x=S.fx=x;S.y=S.fy=y;S.wv=1;save();localStorage.setItem('__k',localStorage.getItem('stonewind-tribe-save-1'))},[x,y]);const q=await ev(()=>{const v=JSON.parse(localStorage.getItem('stonewind-tribe-save-1'));return[v.map,v.x,v.y]});await ev(()=>{S=window.__S=JSON.parse(localStorage.getItem('__k'));return boot()}).catch(()=>{});await W(500);const a=await ev(()=>[S.map,S.x,S.y,lwalk(S.x,S.y),[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>lwalk(S.x+a,S.y+b)).length]);ck('저장 열기 '+z,a[3]&&a[4]>0,JSON.stringify([q,a]))}
 console.log(bad.length?'나쁨: '+bad.join(' | '):'모두 좋음')}
