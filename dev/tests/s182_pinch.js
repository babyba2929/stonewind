// 자동 진행이나 걷는 중에 두 손가락으로 확대·축소해도 계속 간다. 한 손가락으로 누르면 전처럼 멈추고 그리로 간다
module.exports=async(ev,p,W)=>{const c=await p.context().newCDPSession(p),bad=[],T=(type,L)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:L.map(([x,y,id])=>({x,y,id}))});
 const pinch=async(A,B,a,b)=>{const at=k=>[[A[0]+a[0]*k,A[1]+a[1]*k,1],[B[0]+b[0]*k,B[1]+b[1]*k,2]];await T('touchStart',[at(0)[0]]);await W(60);await T('touchStart',at(0));for(let i=1;i<=10;i++){await T('touchMove',at(i/10));await W(25)}await T('touchEnd',[at(1)[0]]);await W(40);await T('touchEnd',[])};
 const st=()=>ev(()=>({on:!!AQ.on,x:S.x,y:S.y,p:path.length,z:+(ZM/ZM0).toFixed(2),m:S.map,mode,b:!!B}));
 const go=async()=>{await ev(()=>{winShut();menuShut();window.__s=window.__s||[S.x,S.y];mv=null;S.x=S.fx=__s[0];S.y=S.fy=__s[1];MAPS[S.map].enc&&(MAPS[S.map].enc.r=0);S.safe=9999;zoomSet(1);aqStart()});for(let i=0;i<40;i++){await W(100);const q=await st();if(q.on&&q.p>3)return q}return st()};
 const chk=async(nm,f,on)=>{const a=await go();await f();const b=await st();await W(700);const d=await st();await ev(()=>{aqStop();path=[];dest=null});await W(350);const mv=Math.hypot(d.x-b.x,d.y-b.y)>.5||d.m!=b.m;console.log(nm,'배율',a.z,'→',b.z,'자동',b.on,'움직임',mv,'길',a.p,'→',d.p);if(!a.on)bad.push(nm+': 시작이 안 됨');if(b.on!=on)bad.push(nm+': 자동 '+b.on);if(on&&!mv)bad.push(nm+': 멈춤');if(on&&a.z==b.z)bad.push(nm+': 배율 그대로');return[a,b,d]};
 await chk('벌리기',()=>pinch([400,200],[460,200],[-90,0],[90,0]),true);
 await chk('오므리기',()=>pinch([300,200],[560,200],[90,0],[-90,0]),true);
 const J=await ev(()=>{const r=JOY.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});
 await chk('조이스틱 위에서 벌리기',()=>pinch([J[0]+20,J[1]-10],[430,200],[-15,20],[120,-40]),true);
 await chk('한 손가락으로 누르기',async()=>{await T('touchStart',[[520,250,1]]);await W(60);await T('touchEnd',[]);await W(60)},false);
 await chk('조이스틱 밀기',async()=>{await T('touchStart',[[J[0],J[1],1]]);await W(30);await T('touchMove',[[J[0]+40,J[1],1]]);await W(200);await T('touchEnd',[]);await W(60)},false);
 // 누른 자리로 걷는 중에 확대
 await go();await ev(()=>{aqStop();path=[];dest=null;zoomSet(1)});await W(500);const s0=await st();await T('touchStart',[[600,120,1]]);await W(60);await T('touchEnd',[]);await W(250);const a=await st();await pinch([400,200],[460,200],[-90,0],[90,0]);const b=await st();console.log('누른 곳으로 걷는 중 벌리기 길',a.p,'→',b.p,'배율',b.z);if(a.p>5&&!b.p)bad.push('걷던 길이 끊겼다');
 // 서 있을 때 두 손가락은 걷지 않는다
 await ev(()=>{path=[];dest=null});await W(500);const e=await st();await pinch([400,200],[460,200],[-60,0],[60,0]);await W(400);const f=await st();console.log('서 있을 때',e.x,e.y,'→',f.x,f.y);if(Math.hypot(e.x-f.x,e.y-f.y)>1.5)bad.push('서 있다가 걸었다');
 console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
