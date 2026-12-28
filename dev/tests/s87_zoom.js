// 화면 확대·축소: 두 손가락 벌리기와 오므리기, 휠, 기억하기, 설정 창
module.exports=async(ev,p,W)=>{await ev(()=>{S.fl.mu38=1;S.safe=999});await W(300);const c=await p.context().newCDPSession(p),z=()=>ev(()=>[ZM.toFixed(3),UI.z,path.length,mode]);
 const pinch=async(a,b)=>{const pt=d=>[{x:466-d,y:215,id:1},{x:466+d,y:215,id:2}];await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[pt(a)[0]]});await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(a)});for(let i=1;i<=8;i++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(a+(b-a)*i/8)});await W(16)}await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await W(200)};
 console.log('처음',await z());await pinch(60,120);console.log('벌림',await z());await p.screenshot({path:'/tmp/sw/zm_a.png'});await pinch(150,40);console.log('오므림',await z());await W(900);await p.screenshot({path:'/tmp/sw/zm_b.png'});
 // 한 손가락은 그대로 걷기
 await p.touchscreen.tap(600,260);await W(120);console.log('한 손가락',await z());await W(1500);
 await ev(()=>{path=[];dest=null;later(()=>sys(zoomWin))});await W(400);await p.screenshot({path:'/tmp/sw/zm_c.png'});console.log(await ev(()=>localStorage.getItem('stonewind-ui')))};
