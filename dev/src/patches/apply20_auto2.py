"""2026-12-24 사용자 요청 두 가지 (v3.2 뒤).
쓰는 법: python3 apply20_auto2.py <고치기 전 index.html> <고친 뒤 index.html>   (apply19_world_art.py 다음 단계)
1. 싸움에 나온 적마다 발밑 HP 막대 아래에 레벨(Lv)을 적는다. 보스는 예전처럼 이름표에 레벨이 있다.
2. 자동을 둘로 나눈다. 서로 따로 켜고 끄며, 둘 다 저장된다 (S.ao.mv, S.ao.bt).
   - 자동 이동 (AUTO.on, S.ao.mv): 이동 화면에서 「자동」 단추. 돌아다니며 싸움을 건다. 직접 움직이거나 HP가 낮으면 꺼진다.
   - 자동 전투 (S.ao.bt): 싸움 중에 「자동」 단추. 명령을 알아서 고른다. 자동 이동을 꺼도 그대로다.
   단추 자리는 그대로(오른쪽 아래)이고, 화면에 따라 글자가 「자동 이동」/「자동 전투」로 바뀐다."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# 1. 적 레벨
rep("BARS.push(()=>bBar(u,b,foe,s));", "BARS.push(()=>{bBar(u,b,foe,s);if(foe&&!B.boss&&u.hp>0)lvTag(u,b)});")
rep("function label(c,t,x,y){", "function lvTag(u,b){const t='Lv'+u.lv,y=b.y+28;g.font='bold 11px '+FONT;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(30,16,8,.85)';g.strokeText(t,b.x,y);g.fillStyle='#ffe9a8';g.fillText(t,b.x,y)}\nfunction label(c,t,x,y){")

# 2. 자동 나누기
rep("const autoOn=()=>AUTO.on&&!(B&&B.man);", "const autoOn=()=>!!S.ao.bt&&!(B&&B.man);")
rep("function autoUI(){const e=$('auto');e.hidden=!(B||(mode=='map'&&!pending));e.classList.toggle('run',AUTO.on);e.setAttribute('aria-pressed',AUTO.on?'true':'false');e.textContent=!AUTO.on?'자동':B&&B.man?'자동 멈춤':'자동 중'}",
    "function autoUI(){const e=$('auto'),on=B?!!S.ao.bt:AUTO.on;e.hidden=!(B||(mode=='map'&&!pending));e.classList.toggle('run',on);e.setAttribute('aria-pressed',on?'true':'false');e.textContent=B?(!on?'자동 전투':B.man?'자동 멈춤':'자동 전투 중'):on?'자동 이동 중':'자동 이동'}")
rep("AUTO.on=true;AUTO.go=0;AUTO.nx=0;", "AUTO.on=true;S.ao.mv=1;AUTO.go=0;AUTO.nx=0;")
rep("toast('자동 사냥을 시작한다.\\n「자동 중」을 누르거나 직접 움직이면 멈춘다.',3200);ui();", "toast('자동 이동을 시작한다. 돌아다니며 싸움을 건다.\\n「자동 이동 중」을 누르거나 직접 움직이면 멈춘다.'+(S.ao.bt?'':'\\n싸움은 직접 한다. 싸움 중에 「자동 전투」를 누르면 알아서 싸운다.'),3600);save();ui();")
rep("AUTO.on=false;AUTO.go=0;if(!B){path=[];dest=null}", "AUTO.on=false;S.ao.mv=0;save();AUTO.go=0;if(!B){path=[];dest=null}")
rep("toast((why||'자동 사냥을 멈췄다.')+t", "toast((why||'자동 이동을 멈췄다.')+t")
rep("function autoTap(){audio();snd('tap');if(AUTO.on&&B&&B.man){B.man=0;ui();toast('다시 알아서 싸운다.',1500);autoKick();return}autoSet(!AUTO.on)}",
    "function autoTap(){audio();snd('tap');if(B){if(S.ao.bt&&B.man){B.man=0;ui();toast('다시 알아서 싸운다.',1500);autoKick();return}S.ao.bt=S.ao.bt?0:1;B.man=0;save();ui();toast(S.ao.bt?'자동 전투를 켰다. 싸움을 알아서 한다.':'자동 전투를 껐다. 직접 명령한다.',1800);if(S.ao.bt)autoKick();return}autoSet(!AUTO.on)}")
rep("if(!AUTO.on||boss||!S.ao.tame", "if(!S.ao.bt||boss||!S.ao.tame")
rep("if(!Array.isArray(S.rq.a))S.rq.a=[];S.rq.p|=0;S.bw|=0}", "if(!Array.isArray(S.rq.a))S.rq.a=[];S.rq.p|=0;S.bw|=0;AUTO.on=!!(S.ao.mv&&MAPS[S.map]&&MAPS[S.map].enc);S.ao.mv=AUTO.on?1:0;S.ao.bt=S.ao.bt?1:0}")
rep("log('자동 사냥\\n켜 두면 싸움은 알아서 하고, 마을 밖에서는 가까운 곳을 돌아다니며 싸움을 건다. HP가 낮아지면 스스로 멈춘다.\\n'+`기술:",
    "log('자동 사냥\\n자동 이동은 마을 밖에서 돌아다니며 싸움을 걸고, 자동 전투는 싸움을 알아서 한다. 따로 켜고 끈다. HP가 낮아지면 자동 이동은 스스로 멈춘다.\\n'+`자동 전투: ${o.bt?'켬':'끔'} · 기술:")
rep("const i=await choose([{t:'자동 사냥 시작',dis:!MAPS[S.map].enc},`기술", "const i=await choose([{t:'자동 이동 시작',dis:!MAPS[S.map].enc},`자동 전투 ${o.bt?'끄기':'켜기'}`,`기술")
rep("if(i==4)return;if(i==0){mode='map';idle();autoSet(1);return}const k=['sk','herb','tame'][i-1];", "if(i==5)return;if(i==0){mode='map';idle();autoSet(1);return}const k=['bt','sk','herb','tame'][i-1];")

open(dst, 'w', encoding='utf8').write(s)
print('apply20_auto2 ok', len(s))
