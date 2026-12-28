import re
s=open('/tmp/w/v_resA.html',encoding='utf8').read()
R=lambda f:open('/tmp/w/'+f,encoding='utf8').read().rstrip('\n')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a))
    s=s.replace(a,b)
# 1 draw block
a=s.find('const DIRN=');b=s.find('const artErr=');assert 0<a<b
s=s[:a]+R('res_draw.js')+'\n\n'+s[b:]
# header comment
rep("/* ---------- 펫 그림 바꾸기 ----------","/* ---------- 리소스 관리 (개발자용) ----------\n 주인공, 마을 사람, 펫과 몬스터, 보스, 건물과 자연물의 그림을 게임 안에서 바꾼다.")
rep("CUST[종]={cv:그림 여섯 칸을 이어 붙인 캔버스, fr:[[x,y,w,h,발x,발y]..], map:칸마다 방향, o:{s:크기,dx,dy:발 위치,seat:앉는 높이}, H:몸 높이} */","CUST[리소스 키]={cv:칸을 이어 붙인 캔버스, fr:[[x,y,w,h,발x,발y]..], map:칸마다 방향, act:칸마다 동작, o:{s:크기,dx,dy:위치,seat:앉는 높이}, H:몸 높이,\n  flip:좌우 뒤집어 채우기, fps:{동작:초당 장수}, meta:{src,lic,note}, sp:{n,base,el} 새 펫일 때} */")
# 2 cutSheet
rep("async function cutSheet(file,lay){","async function cutSheet(file,lay,norm){")
rep("const[rows,cols]=lay.split('x').map(Number),lab","const[rows,cols]=lay.split('x').map(Number);if(!(rows>=1&&rows<=12&&cols>=1&&cols<=12))throw artErr('행과 열은 1부터 12까지로 정해 주자.');const lab")
rep("const H=Math.max(...box.filter(b=>b).map(b=>b.d-b.b+1)),T=Math.min(180,H),r=T/H,parts","const H=Math.max(...box.filter(b=>b).map(b=>b.d-b.b+1)),N0=norm&&norm[1][0]==im.width&&norm[1][1]==im.height?norm[0]:H,T=Math.min(180,N0),r=T/N0,parts")
rep("return{cv,fr,map:[...LAY[lay][1]],o:{s:1,dx:0,dy:0,seat:0},H:T,lay,miss}}","return{cv,fr,map:LAY[lay]?[...LAY[lay][1]]:fr.map((_,i)=>ROWD[(i/cols|0)%8]),act:fr.map(()=>'idle'),o:{s:1,dx:0,dy:0,seat:0},H:T,lay,miss,raw:N0,dim:[im.width,im.height],flip:true,fps:{},meta:{}}}")
# 3 store
a=s.find("const LK='stonewind-art-';");b=s.find('function artWin(');assert 0<a<b
s=s[:a]+R('res_store.js')+'\n\n'+s[b:]
# 4 win
a=s.find('function artWin(');b=s.find('/* ---------- 메뉴 ---------- */');assert 0<a<b
s=s[:a]+R('res_win.js')+'\n\n'+s[b:]
# artPack must keep raw/dim
rep("const artPack=q=>({fr:q.fr,map:q.map,act:q.act,o:q.o,H:q.H,sc:q.sc,lay:q.lay,","const artPack=q=>({fr:q.fr,map:q.map,act:q.act,o:q.o,H:q.H,raw:q.raw,dim:q.dim,lay:q.lay,")
rep("o:Object.assign({s:1,dx:0,dy:0,seat:0},v.o),H:v.H,sc:v.sc,lay:v.lay,","o:Object.assign({s:1,dx:0,dy:0,seat:0},v.o),H:v.H,raw:v.raw,dim:v.dim,lay:v.lay,")
rep("R('출력 크기','o' in q&&q.o,'s'","R('출력 크기',q.o,'s'")
rep("const sg=v=>(v>0?'+':'')+v,h=Math.round(refH(id)*q.o.s);","const sg=v=>(v>0?'+':'')+v;")
rep("c.onclick=e=>{const r=c.getBoundingClientRect(),vert=ROT(),u=vert?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width,v=vert?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height;","c.onclick=e=>{const[lx,ly,lw,lh]=local(e,c),u=lx/lw,v=ly/lh;")
# 5 settings and pet window: only in dev mode
rep("const i=await choose(['저장','소리','펫 그림 바꾸기','도움말','처음부터','닫기']);","const i=await choose(['저장','소리','도움말','처음부터','닫기']);")
rep("else if(i==1)await sndMenu();else if(i==2)await artWin();else if(i==3)await helpMenu();else if(i==4){","else if(i==1)await sndMenu();else if(i==2)await helpMenu();else if(i==3){")
rep("ac.append(b0,b1,b2);w.append(ac,b3)})}","ac.append(b0,b1,b2);w.append(ac);if(UI.dev)w.append(b3)})}")
# 6 hooks: A, person, mon in battle
rep("function A(c,n,x,y,k,flip){const a=AT[n],u=a[6];","function A(c,n,x,y,k,flip){const cq=n[0]=='o'&&CUST[n];if(cq){c.save();c.translate(x,y);if(flip)c.scale(-1,1);const ca=CA;CA=null;drawCust(c,cq,n,'sw',0,0,k);CA=ca;c.restore();return}const a=AT[n],u=a[6];")
rep("function person(c,x,y,dir,t,p,walk,s=1,sit,hd=1,ps,d8){const go=typeof walk=='number',pose=ps||(sit?'sit':'stand'),w=dir==1||(dir!=2&&hd<0)?'w':'e',q=`h_${p.k}_${pose}_`;",
"function person(c,x,y,dir,t,p,walk,s=1,sit,hd=1,ps,d8){const go=typeof walk=='number',pose=ps||(sit?'sit':'stand'),w=dir==1||(dir!=2&&hd<0)?'w':'e',q=`h_${p.k}_${pose}_`,cq=CUST['h_'+p.k];\n if(cq&&!(pose=='sit'&&!cq.act.some((a,i)=>cq.fr[i]&&cq.map[i]&&(a=='ride'||a=='sit')))){const ca=CA;CA=null;drawCust(c,cq,'h_'+p.k,d8||(dir==3?'n':'s')+w,x,y,s*.8,go&&!sit?walk:null,ps?'attack':sit?'ride':go?'walk':'idle',ps=='atk1'?0:ps=='atk2'?99:null);CA=ca;return}\n ")
rep("mon(g,u.id,0,0,sc,foe?1:-1,tm,fl&&!dd,false,!foe,0,run?bk/300:null);g.restore();","CA=dd?'death':bk>=240&&bk<500?(b.sk?'skill':'attack'):tm-b.fl<260?'hit':run?'run':null;CAT=dd?tm-b.dt:CA=='hit'?tm-b.fl:bk-240;mon(g,u.id,0,0,sc,foe?1:-1,tm,fl&&!dd,false,!foe,0,run?bk/300:null);CA=null;g.restore();")
rep("if(ha){b.at=now();","if(ha){b.at=now();b.sk=sk;")
# gait for people uses the man leg finder
rep("gait('c'+fi+at,q.cv,f,at,false,q.gc||(q.gc=new Map()))","gait('c'+fi+at,q.cv,f,at,id[0]=='h'&&id[1]=='_',q.gc||(q.gc=new Map()))")
# 7 boot guard
rep("function boot(){$('win').hidden=true;","function boot(){fixPets();$('win').hidden=true;")
# imported save must not be overwritten by an autosave before reload
rep("function save(){try{","function save(){if(noSave)return;try{")
# 8 dev access: tap the place chip five times, or open with #dev
rep("const MENU=[","let devTap=[];function devOn(v){UI.dev=v?1:0;saveUI();$('m9').hidden=!UI.dev;toast(UI.dev?'개발자 메뉴를 켰다. 오른쪽 위 메뉴에 \"개발자\"가 생겼다.':'개발자 메뉴를 껐다.',3600)}\n$('loc').addEventListener('pointerup',()=>{const t=performance.now();devTap=devTap.filter(x=>t-x<2500);devTap.push(t);if(devTap.length>=5){devTap=[];devOn(!UI.dev)}});\nasync function devMenu(){log('개발자 메뉴\\n그림 리소스를 올리고 바꾸는 곳이다. 일반 플레이에는 필요 없다.');const i=await choose(['리소스 관리','개발자 메뉴 숨기기','닫기']);if(i==0)await artWin();else if(i==1)devOn(0)}\nconst MENU=[")
rep("['설정',()=>sys(settings)]];","['설정',()=>sys(settings)],['개발자',()=>sys(devMenu)]];")
rep("function menuShut(){","if(/dev/.test(location.hash))UI.dev=1;$('m9').hidden=!UI.dev;\nfunction menuShut(){")
rep('<div id="art" role="dialog" aria-label="펫 그림 바꾸기" hidden></div>','<div id="art" role="dialog" aria-label="리소스 관리" hidden></div>')
# 9 css
rep("#art .cells{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}","#art .cells{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:10px 0}\n#art input[type=text],#art input:not([type]),#art input[type=number]{font:16px 'Gowun Dodum',sans-serif;min-height:44px;width:100%;border:2px solid #8f8a80;border-radius:6px;background:#fff;color:#1d150e;padding:2px 8px}\n#art .box{border:2px solid #b3ad9f;border-radius:8px;padding:8px 10px;margin:10px 0;background:#e4dfd2}#art .box[hidden],#art .rc[hidden],#art button[hidden]{display:none}#art h3{font:400 16px 'Jua',sans-serif;margin:0 0 8px}\n#art .two{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:start}#art .two3{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:0 10px}#art .rc{display:grid;grid-template-columns:1fr 1fr;gap:10px}#art .mini{display:grid;grid-template-columns:2em 1fr;align-items:center;gap:6px;margin-bottom:8px}\n#art .ck{display:flex;gap:10px;align-items:center;min-height:44px;margin:4px 0}#art .ck input{width:24px;height:24px;flex:none;accent-color:#17807a}#art .box>button,#art>button{width:100%;margin:6px 0}#art .note a{color:#0d5c58;font-weight:700}#art .cells canvas{cursor:crosshair}#menu button[hidden]{display:none}")
open('/mnt/project-files/game/index.html','w',encoding='utf8').write(s)
open('/tmp/w/v_resB.html','w',encoding='utf8').write(s)
print(len(s))
