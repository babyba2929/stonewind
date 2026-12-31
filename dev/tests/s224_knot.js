// 바람의 부족 손님 이야기 2장(w21~w27): 메아리 벼랑, 매듭골, 휘파람 굴의 바람구멍. 자동으로 끝까지. N=8 이면 싸움만 여덟 번씩. 화면은 /tmp/sw/w2_*.png
const L=require('./story_lib.js');
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)},sh=n=>p.screenshot({path:`/tmp/sw/w2_${n}.png`}),N=+process.env.N||0,G={wep:'moonblade',arm:'galeplate',acc:'steamshell',hat:'horn',shoe:'fur'};
 if(N){await L.start(ev,W,{k:'a',i:9,lv:36,...G});await L.rate(ev,p,W,'w24',N);return}
 await L.start(ev,W,{k:'a',i:6,lv:34,...G,shoe:'horn'});
 // 땅: 문과 이야기의 자리에 모두 걸어서 닿는다
 for(const m of['ai_cliff','ai_knot','ai_cave'])ck(m+' 문과 자리에 모두 닿는다',await ev(m=>{const M=MAPS[m],h=M.m.length,w=M.m[0].length,ok=(a,b)=>{const t=M.m[b]?.[a];return t===0||t===2||t===4},s=M.exits[0],D=new Set([s.y*w+s.x]),q=[[s.x,s.y]];for(const[x,y]of q)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h||D.has(Y*w+X)||!ok(X,Y))continue;D.add(Y*w+X);q.push([X,Y])}const near=(x,y)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(([a,b])=>D.has((Math.round(y)+b)*w+Math.round(x)+a)),L=[...M.exits.map(e=>[e.x,e.y]),...M.npcs.filter(n=>/^st_/.test(n.v34||'')).map(n=>[n.x,n.y])].filter(q=>!near(...q));return L.length?JSON.stringify(L):true},m)===true);
 ck('매듭골은 아직 막혀 있다',await ev(()=>!MAPS.ai_cliff.exits.find(e=>e.to=='ai_knot').lk()&&!TR39.a.open('ai_knot')));
 const seen={};let k=0;const M=await ev(()=>WS40.list.findIndex(q=>q.id=='w27')+1);
 const r=await L.auto(ev,p,W,{until:`S.fl.w2>=${M}&&mode=="map"`,stuck:260,see:async s=>{const t=s.q.slice(0,3)+s.s+(s.dlg?s.dlg.slice(0,9):'');if(s.dlg&&!seen[t]){seen[t]=1;await sh('s'+String(++k).padStart(2,'0'))}}});
 ck('자동으로 끝까지',!r.stuck);ck('퀘스트 칸을 한 번만 눌렀다',r.tap<=1,r.tap);const b=r.filter(q=>q[2]=='win'||q[2]=='lose');console.log('  싸움',b.length,'짐',b.filter(q=>q[2]=='lose').length);await ev(()=>{if(AQ.on)aqStop()});
 console.log('  ',JSON.stringify(await ev(()=>({lv:S.hero.lv,땅:S.map,장비:[S.hero.wep,S.hero.arm,S.hero.hat,S.hero.shoe],할일:goal()}))));
 console.log(bad.length?'나쁨: '+bad.join(' / '):'모두 좋음')};
