/* 땅 조각 하나에 그릴 것의 목록. 무늬는 이름('@이름')으로, 색은 그대로 적는다. 하늘마루의 절벽(cliff)만 워커에서 못 그린다 */
function landOps(ci,cj){const X0=ci*LCW,Y0=cj*LCH,TX=(wx,wy)=>(wx/32+wy/16)/2,TY=(wx,wy)=>(wy/16-wx/32)/2,a0=Math.floor(TX(X0,Y0))-4,a1=Math.ceil(TX(X0+LCW,Y0+LCH))+4,b0=Math.floor(TY(X0+LCW,Y0))-4,b1=Math.ceil(TY(X0,Y0+LCH))+4;
 // 조각에 걸치는 칸을 바닥 종류별로 모은다
 const by={},land=[],ops=[];for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const wx=(i-j)*32-X0,wy=(i+j)*16-Y0;if(wx<-150||wx>LCW+150||wy<-90||wy>LCH+90)continue;const f=lfl(i,j);(by[f]||(by[f]=[])).push(i,j);if(f!='s')land.push(i,j)}
 const sky4=isC4(b1),cold=isC2(b0),L=(C,soft,hard,p,al)=>ops.push(['l',C,soft,hard,p,al||1]);let cliff=null;
 if(by.s){ops.push(['f',sky4&&IM.cloudsea?'@cloudsea':'@sea']);if(sky4){cliff=by.s;ops.push(['c'])}}
 if(by.s&&land.length)L(land,sky4?1.2:cold?2:2.6,null,sky4?'#ffffff':cold?'#cfe9f8':IM.shallow?'@shallow':'#9be4ee',sky4?.5:cold?.72:.6); // 바닷가의 얕은 물빛
 for(const[f,k,soft]of LLAY)if(by[f])L(by[f],soft,.03,'@'+k);
 if(by.O){L(by.O,1.35,null,'rgb(94,80,64)',.62);L(by.O,.84,0,'@hotspring')}
 if(by.w){L(by.w,1.2,null,sky4?'rgb(120,130,190)':cold?'rgb(96,140,186)':'rgb(60,40,20)',.45);L(by.w,.8,0,sky4&&IM.skylake?'@skylake':'@water')}
 if(by.l){L(by.l,1.2,null,'rgb(40,18,8)',.6);L(by.l,.8,0,'@lava')}
 if(by.B){L(by.B,0,.03,IM.plank?'@plank':'#a87a45');ops.push(['b',by.B])}
 return{X0,Y0,a0,a1,b0,b1,ops,cliff}}
// 목록대로 그린다. 워커에서도 이 글을 그대로 쓰므로 바깥의 이름은 인자 E 로만 받는다: x 그릴 곳, z 덧그릴 판, scr 그 판, blob 번진 점, pat(이름) 무늬, lh, LCW LCH LQ LOV, cliff
function landPaint(D,E){const{x,z,scr,blob,pat,lh,LCW,LCH,LQ,LOV}=E,{X0,Y0,a0,a1,b0,b1}=D,W0=Math.round((LCW+LOV)*LQ),H0=Math.round((LCH+LOV)*LQ),tr=q=>q.setTransform(32*LQ,16*LQ,-32*LQ,16*LQ,-X0*LQ,-Y0*LQ),full=q=>q.fillRect(a0-1,b0-1,a1-a0+3,b1-b0+3),col=(q,p)=>p[0]=='@'?pat(q,p.slice(1)):p;
 for(const o of D.ops){if(o[0]=='f'){tr(x);x.fillStyle=col(x,o[1]);full(x);continue}if(o[0]=='c'){E.cliff(x);continue}
  if(o[0]=='b'){tr(x);const C=o[1];for(let n=0;n<C.length;n+=2){const i=C[n],j=C[n+1];x.fillStyle='rgba(60,36,18,.5)';for(let q=0;q<4;q++)x.fillRect(i-.5+q*.25,j-.5,.035,1);x.fillStyle='rgba(255,236,190,.22)';x.fillRect(i-.5,j-.5,1,.06)}continue}
  const[,C,soft,hard,p,al]=o;z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.clearRect(0,0,W0,H0);tr(z);
  for(let n=0;n<C.length;n+=2){const i=C[n],j=C[n+1];if(hard!=null){z.fillStyle='#000';z.fillRect(i-.5-hard,j-.5-hard,1+2*hard,1+2*hard)}
   if(soft){const jx=i+(lh(i,j,1)-.5)*.3,jy=j+(lh(i,j,2)-.5)*.3;z.drawImage(blob,jx-soft,jy-soft,2*soft,2*soft)}}
  z.globalCompositeOperation='source-in';z.fillStyle=col(z,p);full(z);x.setTransform(1,0,0,1,0,0);x.globalAlpha=al;x.drawImage(scr,0,0);x.globalAlpha=1}}
function landBlob(b){const q=b.getContext('2d'),gr=q.createRadialGradient(24,24,0,24,24,24);gr.addColorStop(0,'#000');gr.addColorStop(.6,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,48,48);return b}
// 이 자리에서 바로 만든다 (워커를 못 쓰는 브라우저, 지도 굽기, 하늘마루의 절벽)
function landChunk(ci,cj,D){D=D||landOps(ci,cj);const W0=Math.round((LCW+LOV)*LQ),H0=Math.round((LCH+LOV)*LQ),c=document.createElement('canvas');c.width=W0;c.height=H0;const x=c.getContext('2d');
 if(!LSCR){LSCR=document.createElement('canvas');LSCR.width=W0;LSCR.height=H0;LBLOB=document.createElement('canvas');LBLOB.width=LBLOB.height=48;landBlob(LBLOB)}
 landPaint(D,{x,z:LSCR.getContext('2d'),scr:LSCR,blob:LBLOB,pat:landPat,lh,LCW,LCH,LQ,LOV,cliff:q=>{q.setTransform(32*LQ,16*LQ,-32*LQ,16*LQ,-D.X0*LQ,-D.Y0*LQ);skyCliff(q,D.cliff,D.X0,D.Y0)}});return c}
