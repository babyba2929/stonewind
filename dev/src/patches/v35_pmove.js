/* ---------- v3.5 동작 그림이 없는 펫의 싸움 동작 ----------
   공격·맞기·쓰러짐 그림(attack.png, react.png)이 없는 종은 서 있는 그림 한 장을 움직여서 때리는 것처럼 보이게 한다. 그림 파일은 읽기만 하고 고치지 않는다.
   뒷발을 축으로 앞몸을 번쩍 들었다가(웅크리기) 앞으로 내리찍고(때리기) 눌렸다가 돌아온다. 맞으면 뒤로 젖혀지며 떨고, 쓰러지면 옆으로 넘어지고, 이기면 깡충거린다.
   그림이 있는 동작은 그 그림이 먼저다. face: 1 오른쪽 아래를 보는 적, -1 왼쪽 위를 보는 우리 편. 세기는 V35.petMove (0 이면 끈다) */
function petMove(c,u,b,bk,tm,face,sc,dd,win){const P=V35.petMove==null?1:V35.petMove;if(reduce||!P){if(dd){c.globalAlpha=1-dd;c.scale(1,1-dd*.45)}return}
 const id=u.id,q=CUST[id],k=sc*SP[id].z*1.1,f=q?frameOf(q,face<0?'nw':'se','idle',0)[0]:null,W=f?f[2]*refH(id)/q.H*q.o.s*k:46*k,A=P*Math.min(1,1.5/Math.max(1,sc*SP[id].z*.62)),has=a=>!!(window.PACT&&PACT(id,a)),ease=v=>v*v*(3-2*v);
 // 축(px)을 중심으로 돌린다. up: 앞몸이 들리는 쪽이 더하기
 const tip=(up,px=-face*W*.3)=>{c.translate(px,0);c.rotate(-face*up*A);c.translate(-px,0)};
 if(dd){const v=ease(Math.min(1,dd/.45));c.translate(0,-Math.sin(Math.min(1,dd/.45)*Math.PI)*7);tip(1.25*v/A,-face*W*.22);c.globalAlpha=dd<.6?1:Math.max(0,1-(dd-.6)/.4);return}
 if(bk>=0&&!has('attack')){
  if(bk<240){const v=bk/240;c.translate(0,-Math.abs(Math.sin(v*Math.PI*2))*7);tip(-.06+Math.sin(v*Math.PI*4)*.1,0)}
  else if(bk<330){const v=Math.sin((bk-240)/90*Math.PI/2);c.translate(-face*W*.05*v,0);tip(-.06+.54*v);c.scale(1-.05*v,1+.07*v)}
  else if(bk<400){const v=(bk-330)/70;c.translate(face*W*.26*v,-Math.sin(v*Math.PI)*8);tip(.48-.76*v*v);c.scale(1+.1*v,1-.05*v)}
  else if(bk<500){const v=(bk-400)/100,s=Math.sin(v*Math.PI*3)*(1-v);c.translate(face*W*.26*(1-v*.6)+s*3,0);tip(-.28*(1-v),face*W*.2);c.scale(1.12-.12*v,.88+.12*v)}
  else{const v=Math.min(1,(bk-500)/320);c.translate(face*W*.1*(1-v),-Math.abs(Math.sin(v*Math.PI*2))*5);tip(Math.sin(v*Math.PI*2)*.07,0)}return}
 if(bk<0&&!win&&tm-b.fl<380&&!has('hit')){const v=(tm-b.fl)/380,e=1-v;c.translate(-face*W*.07*e+Math.sin(v*Math.PI*7)*3.2*e,0);tip(.24*e*e);c.scale(1-.05*e,1+.03*e);return}
 if(win&&!has('victory')){const t=(tm-B.won)/230;c.translate(0,-Math.abs(Math.sin(t))*9);tip(Math.sin(t)*.08+.06,0)}}
