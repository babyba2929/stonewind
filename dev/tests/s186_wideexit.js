// 넓은 출입구: 조이스틱으로 한 칸 옆을 지나도 들어가진다. 막 도착한 문으로 바로 되돌아가지 않는다. 눌러서 지나가는 길은 안 들어간다. 잠긴 문은 한 번만 알린다. 집 문은 앞을 지나도 안 들어간다
module.exports=async(ev,p,W)=>{const bad=[],put=(m,x,y)=>ev(([m,x,y])=>{winShut();if(pending)pending.children[0].click();mode='map';S.map=m;S.x=S.fx=x;S.y=S.fy=y;mv=null;path=[];dest=null;JD=null;held=null;S.safe=999;WX39.ex=null;ui()},[m,x,y]),st=()=>ev(()=>[S.map,S.x,S.y,mode,!!pending]);
 const joy=async(d,ms)=>{await ev(d=>{JD=J8.find(q=>q[0]==d[0]&&q[1]==d[1])||d},d);const t0=Date.now(),L=[];while(Date.now()-t0<ms){await ev(()=>{S.safe=999});const s=await st();L.push(s);if(s[0]!=L[0][0])break;await W(60)}await ev(()=>{JD=null});await W(300);return st()};
 await ev(()=>{winShut();window.GDOFF=1;S.fl={tr:'f',f0:6,gd:{},st0:'neukdae_f',hc:'hero',mu38:1};S.q=0;S.hero.lv=8;S.pets=[mk('neukdae_f',8)];MAPS.fr_ash.enc.r=0});
 // 잿빛 들의 불씨골 입구 (3,18): 한 칸 옆 줄을 따라 지나간다
 for(const[nm,x,y,d]of[['옆줄 위',7,17,[-1,0]],['옆줄 아래',7,19,[-1,0]],['세로로',4,22,[0,-1]],['정면',7,18,[-1,0]]]){await put('fr_ash',x,y);const s=await joy(d,3500);console.log(nm,s.join());if(s[0]!='fr_vil')bad.push(nm+' 안 들어감')}
 await W(500);const v=await st();const s2=await joy([-1,0],500);console.log('도착',v.join(),'→ 조금 걸음',s2.join());if(s2[0]!='fr_vil')bad.push('도착하자마자 되돌아감');
 await put('fr_ash',10,18);const t=await ev(()=>{const r=route(3,21,0,500);path=r;dest={x:3,y:21};return r.length});await W(4500);let s=await st();console.log('눌러서 지나가기',t,s.join());if(s[0]!='fr_ash')bad.push('지나가다 들어감');
 await put('fr_ash',10,18);await ev(()=>{path=route(4,17,0,500);dest={x:4,y:17}});await W(3500);s=await st();console.log('둘레를 눌러 걷기',s.join());if(s[0]!='fr_vil')bad.push('둘레를 눌러도 안 들어감');
 // 잠긴 문
 await ev(()=>{S.fl.f0=3});await put('fr_ash',32,20);s=await joy([1,0],2500);console.log('잠긴 문',s.join(),await ev(()=>$('dlg').textContent.slice(0,40)));if(s[0]!='fr_ash')bad.push('잠긴 문으로 들어감');await ev(()=>{if(pending)pending.children[0].click()});await W(600);s=await st();if(s[4])bad.push('잠긴 문이 되풀이해서 알린다');await ev(()=>{S.fl.f0=6});
 // 촌장 집 문 앞을 가로로 지나간다
 const h=await ev(()=>{const e=LANDX.find(e=>e.to=='b_chief');return[e.x,e.y]});for(const[nm,dx,dy,d]of[['집 앞 지나가기',-4,1,[1,0]],['집 앞 지나가기 세로',1,4,[0,-1]]]){await ev(()=>{S.q=3;S.fl.tr=0});await put('village',h[0]+dx,h[1]+dy);s=await joy(d,1500);console.log(nm,h.join(),s.join());if(/^b_/.test(s[0]))bad.push(nm+' 들어가 버림')}
 await ev(()=>{S.fl.tr='f'});await put('fr_ash',7,18);await W(900);await p.screenshot({path:'/tmp/sw/ex_a.png'});await put('fr_vil',30,30);await W(1500);await p.screenshot({path:'/tmp/sw/ex_b.png'});console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
