"""2026-12-24 8방향 스프라이트와 종 등록부를 index.html 에 넣는다.
쓰는 법: python3 apply9_dir8.py <고치기 전 index.html> <고친 뒤 index.html>
같은 폴더의 res_species.js (종 등록부 코드, 읽기 편한 형태)를 함께 읽는다."""
import os, sys
src, dst = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(src, encoding='utf8').read()
R = lambda f: open(os.path.join(HERE, f), encoding='utf8').read().rstrip('\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a))
    s = s.replace(a, b)


# ---- 데이터 파일 두 개를 더 읽는다 (없어도 게임은 돈다)
rep('<script src="data/resources.js"></script>',
    '<script src="data/resources.js"></script>\n<script src="data/resources.ext.js"></script>\n<script src="data/species.js"></script>')

# ---- 기술: 종마다 첫 기술의 종류와 수치를 따로 정할 수 있다 (기존 종은 그대로)
rep("const skills=p=>[[SP[p.id].sk,'one',4],...PSK[p.id].map(([n,k],i)=>[n,k,[7,11][i]])];",
    "const skills=p=>{const s=SP[p.id];return[[s.sk,s.k1||'one',4,s.o1],...PSK[p.id].map(([n,k,o],i)=>[n,k,[7,11][i],o])]};")
# ---- 성장률: 종에 gr(성장률 배수)가 있으면 곱한다. 없으면 1이라 기존 종의 값은 같다
rep("const s=SP[u.id];return{mhp:Math.round(s.hp*(1+.2*l*u.g[0])*(u.w?.7:1)*(u.t?.hp||1)),mmp:6+2*l,atk:Math.round(s.atk*(1+.13*l*u.g[1])*(u.t?.atk||1)*(u.rage?RAGE:1)),def:Math.round(s.def*(1+.13*l*u.g[2])),spd:Math.round(s.spd*(1+.1*l*u.g[3])),el:s.el}}",
    "const s=SP[u.id],G=s.gr||GR1;return{mhp:Math.round(s.hp*(1+.2*l*u.g[0]*G[0])*(u.w?.7:1)*(u.t?.hp||1)),mmp:6+2*l,atk:Math.round(s.atk*(1+.13*l*u.g[1]*G[1])*(u.t?.atk||1)*(u.rage?RAGE:1)),def:Math.round(s.def*(1+.13*l*u.g[2]*G[2])),spd:Math.round(s.spd*(1+.1*l*u.g[3]*G[3])),el:s.el}}")
rep("/* ---------- 지도 ---------- */", R('res_species.js') + "\n\n/* ---------- 지도 ---------- */")
# ---- 저장: 등록이 사라진 종을 되돌릴 바탕 종을 적어 둔다 (예전 저장에는 빈 칸으로 채워진다)
rep("ga:{},steps:0,tips:{}});", "ga:{},steps:0,tips:{},fb:{}});")

# ---- 8방향 표준 배치: 2행 4열, SW S SE E / W NW N NE
rep("const LAY={'2x3':['2행 3열 (여섯 방향)',['sw','s','se','w','n','e']],",
    "const DIR8=['sw','s','se','e','w','nw','n','ne'];\nconst LAY={'2x4':['2행 4열 (여덟 방향)',DIR8],'2x3':['2행 3열 (여섯 방향)',['sw','s','se','w','n','e']],")

# ---- 배경 지우기: 투명, 분홍 말고도 한 가지 색으로 채운 배경을 지운다 (전에는 오류로 돌려보내던 그림만 해당)
rep(" let clear=0;for(let i=0;i<N;i++)if(p[i*4+3]<128)clear++;", " let clear=0,bgc='';for(let i=0;i<N;i++)if(p[i*4+3]<128)clear++;")
rep("  if(Math.min(R,B)-G<110)throw artErr('배경이 분홍색(#FF00FF)도 투명도 아니다. 배경을 분홍색 한 가지로 채운 그림을 골라 주자.');\n",
    "  if(Math.min(R,B)-G<110){// 분홍이 아닌 단색 배경. 진한 색(초록, 파랑 등)은 그림 안쪽의 같은 색까지, 흰색이나 회색은 가장자리와 이어진 곳만 지운다\n"
    "   if(Math.max(...cs.map(a=>a[a.length*.9|0]-a[a.length*.1|0]))>26)throw artErr('배경이 투명도 한 가지 색도 아니다. 투명 배경이나 분홍색(#FF00FF) 한 가지로 채운 그림을 골라 주자.');\n"
    "   const sat=Math.max(R,G,B)-Math.min(R,G,B)>90,T=sat?70:44,cl=new Uint8Array(N),st=[];bgc='#'+[R,G,B].map(v=>v.toString(16).padStart(2,'0')).join('');\n"
    "   for(let i=0;i<N;i++){cl[i]=Math.hypot(p[i*4]-R,p[i*4+1]-G,p[i*4+2]-B)<T?1:0;on[i]=sat&&cl[i]?0:1}\n"
    "   if(!sat){const push=i=>{if(cl[i]==1){cl[i]=2;st.push(i)}};for(let a=0;a<w;a++){push(a);push((h-1)*w+a)}for(let b=0;b<h;b++){push(b*w);push(b*w+w-1)}\n"
    "    while(st.length){const i=st.pop(),a=i%w;on[i]=0;if(a)push(i-1);if(a<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)}}\n"
    "   const cp=on.slice();for(let i=0;i<N;i++)if(cp[i]){const a=i%w;if((a&&!cp[i-1])||(a<w-1&&!cp[i+1])||(i>=w&&!cp[i-w])||(i<N-w&&!cp[i+w]))on[i]=0}}\n"
    "  else{\n")
rep("if(s>0){p[i*4]-=s;p[i*4+2]-=s}}}}\n // 이어진 덩어리를 찾아", "if(s>0){p[i*4]-=s;p[i*4+2]-=s}}}}}\n // 이어진 덩어리를 찾아")
# ---- 나눈 칸이 원래 그림의 어디였는지 돌려준다 (칸 기준 좌표로 적힌 발 기준점과 탑승 자리를 옮기는 데 쓴다)
rep("dim:[im.width,im.height],flip:true,fps:{},meta:{}}}",
    "dim:[im.width,im.height],flip:true,fps:{},meta:{},geo:box.map(b=>b&&[b.a,b.b]),cw:w/cols,ch:h/rows,kr:r,bg:bgc}}")

# ---- 패키지의 pet 칸으로 등록한 종은 저장된 정보로 다시 등록한다
rep("function addSpecies(id,sp){const b=SP[sp.base];",
    "function addSpecies(id,sp){if(sp.def){if(!SP[id]||SP[id].custom)specReg(id,sp.def,1);return true}const b=SP[sp.base];")
rep("for(const f of['index.html','data/resources.js',", "for(const f of['index.html','data/resources.js','data/resources.ext.js','data/species.js',")

# ---- 리소스 관리 창: 8방향 배치, 탑승 자리 찍기
rep("imS=E('input'),dl=E('p',null,'note');", "imS=E('input'),dl=E('p',null,'note'),pk=E('select'),pkc=E('button','탑승 자리와 순서 지우기'),rdc=E('input');")
rep("pva.id='artpv';", "pva.id='artpv';pk.id='artpick';pkc.id='artseatclr';rdc.id='artride';rdc.type='checkbox';")
rep("for(const k in EL)opt(nel,k,k);",
    "for(const k in EL)opt(nel,k,k);opt(pk,'foot','칸을 누르면: 발 기준점');opt(pk,'seat','칸을 누르면: 탑승 자리 (주인공이 앉는 곳)');opt(pk,'behind','칸을 누르면: 그 방향에서 탄 사람을 펫 뒤에 그리기 (켜고 끄기)');")
rep("isPet()?'분홍색(#FF00FF)이나 투명 배경 PNG를 고르자. 2행 3열 여섯 방향이 기본이다.'",
    "isPet()?(d8new()?'투명 배경(또는 분홍색 #FF00FF) PNG를 고르자. 2행 4열 여덟 방향이 기본이다. 칸 순서는 왼쪽 아래, 아래, 오른쪽 아래, 오른쪽 / 왼쪽, 왼쪽 위, 위, 오른쪽 위.':'분홍색(#FF00FF)이나 투명 배경 PNG를 고르자. 2행 3열 여섯 방향이 기본이다.')")
rep("const tell=(t,bad)=>{say.textContent=t;say.classList.toggle('bad',!!bad)},",
    "const tell=(t,bad)=>{say.textContent=t;say.classList.toggle('bad',!!bad)},d8new=()=>!!(nsp&&!nsp.npc)||!!SP[id]?.ext,")
rep("if(!q)lay.value=isPet()?'2x3':isMan()?'1x3':'1x1';", "if(!q)lay.value=isPet()?(d8new()?'2x4':'2x3'):isMan()?'1x3':'1x1';")
rep("nsp={n,base:nbase.value,el:nel.value};id=k;q=null;dirty=false;files=[];nbox.hidden=true;lay.value='2x3';grid.hidden=true;",
    "nsp={n,base:nbase.value,el:nel.value};id=k;q=null;dirty=false;files=[];nbox.hidden=true;lay.value='2x4';grid.hidden=true;")
# 칸 그림: 탑승 자리 표시와 찍기
rep("x.strokeStyle='#e2521c';x.lineWidth=2;x.beginPath();x.moveTo(ax-8,ay);x.lineTo(ax+8,ay);x.moveTo(ax,ay-8);x.lineTo(ax,ay+8);x.stroke()};paint();",
    "x.strokeStyle='#e2521c';x.lineWidth=2;x.beginPath();x.moveTo(ax-8,ay);x.lineTo(ax+8,ay);x.moveTo(ax,ay-8);x.lineTo(ax,ay+8);x.stroke();if(fr[8]!=null){const sx=ox+fr[8]*k,sy=oy+fr[9]*k;x.strokeStyle='#1f6fd0';x.beginPath();x.arc(sx,sy,6,0,7);x.moveTo(sx-10,sy);x.lineTo(sx+10,sy);x.stroke()}if(fr[10]){x.fillStyle='#1f6fd0';x.font='12px '+FONT;x.textAlign='left';x.fillText('탄 사람 뒤로',3,13)}};paint();")
rep("fr[4]=Math.max(0,Math.min(fr[2],Math.round((u*120-ox)/k)));fr[5]=Math.max(0,Math.min(fr[3],Math.round((v*120-oy)/k)));q.gc=null;paint();mark()};",
    "if(pk.value=='behind'){if(fr[8]==null)fr[8]=fr[9]=null;fr[10]=fr[10]?0:1;paint();mark();pkc.hidden=false;return}const t=pk.value=='seat'?8:4;fr[t]=Math.max(0,Math.min(fr[2],Math.round((u*120-ox)/k)));fr[t+1]=Math.max(0,Math.min(fr[3],Math.round((v*120-oy)/k)));q.gc=null;paint();mark();if(t==8)pkc.hidden=false};")
rep("for(const e of[flip,src,lic,note,pva])e.disabled=!q;if(!q)return;",
    "for(const e of[flip,src,lic,note,pva])e.disabled=!q;rdl.hidden=!q||!SP[id];rdc.checked=canRide(id,q);pk.hidden=!q||!SP[id]||!canRide(id,q);if(pk.hidden)pk.value='foot';pkc.hidden=pk.hidden||!q.fr.some(f=>f&&(f[8]!=null||f[10]));if(!q)return;")
rep("sel.onchange=()=>swap(sel.value);", "sel.onchange=()=>swap(sel.value);pkc.onclick=()=>{if(!q)return;for(const f of q.fr)if(f)f.length=Math.min(f.length,8);mark();draw()};rdc.onchange=()=>{if(q){q.rd={...q.rd,on:rdc.checked};mark();draw()}};")
rep("const mt=E('div',null,'box');mt.append(E('h3','출처와 사용 권한 (기록용)'),", "const rdl=ck(rdc,'이 펫을 탈 수 있다 (끄면 탈 수 없는 펫이 된다)');const mt=E('div',null,'box');mt.append(E('h3','출처와 사용 권한 (기록용)'),")
rep("pickB,say,pv,lb('미리보기 동작',pva),cells,sl,", "pickB,say,pv,lb('미리보기 동작',pva),rdl,pk,pkc,cells,sl,")
# 미리보기: 탑승 자리를 찍은 그림은 탄 모습도 방향을 돌려 가며 보여 준다
rep("if(SEAT[id]&&!pvA)rider(x,{id},200,122,.85*big,-1,0,tm,false);",
    "if(canRide(id,q)&&!pvA){if(q&&q.fr.some(f=>f&&(f[8]!=null||f[10])||q.act.includes('over')))rider(x,{id},200,122,.85*big,d.includes('e')?1:-1,d[0]=='n'?3:0,tm,false,PAL,d);else rider(x,{id},200,122,.85*big,-1,0,tm,false)}")
rep("const m=mk(id,1);S.pets.push(m);S.dex[id]=1;save();hud();tell(", "const m=mk(id,1);S.pets.push(m);S.dex[id]=1;S.fb[id]=SP[id].custom;save();hud();tell(")
rep("const base=k=>SP[k]?k:SP[k.split('__')[0]]?k.split('__')[0]:'ppul';",
    "const base=k=>SP[k]?k:SP[k.split('__')[0]]?k.split('__')[0]:SP[S.fb?.[k]]?S.fb[k]:'ppul';")

# ---- 리소스 패키지: version 2, pet 칸, layout "dir8", {dir} 낱장, 칸 기준 좌표
rep("async function packItem(r,files){", "async function packItem(r,files,ver=1){")
rep(" if(tp=='m'){if(SP[nm0]&&!SP[nm0].custom)key=nm0;else{const b=r.base;if(!SP[b]||SP[b].custom||b=='lord')return bad(`새 펫은 base에 바탕 종이 필요하다. 쓸 수 있는 값: ",
    " if(tp=='m'){if(SP[nm0]&&!SP[nm0].custom){key=nm0;if(r.pet)o.warn.push('이미 게임에 들어 있는 종이라 pet 칸은 쓰지 않는다. 능력치는 게임 데이터를 따르고 그림만 바꾼다.')}\n"
    "  else if(r.pet&&typeof r.pet=='object'){// 능력치를 함께 적은 새 종: 적힌 이름이 그대로 펫 ID가 된다\n"
    "   if(/^[ho]_/.test(nm0)||nm0.includes('__')||cat=='bosses')return bad('pet 칸으로 새 종을 등록할 때는 종류가 pets 나 monsters 여야 하고, 이름은 h_ 나 o_ 로 시작하거나 밑줄을 두 번 이어 쓸 수 없다.');\n"
    "   const N=specNorm({name:r.name,element:r.element,base:r.base,wild:r.wild,...r.pet},nm0);key=nm0;o.isNew=!SP[key];o.warn.push(...N.warn);o.sp={n:N.d.n,base:N.d.base,el:N.d.el,def:N.d};o.wilds=N.d.wild}\n"
    "  else if(SP[nm0]&&CUST[nm0]?.sp?.def){key=nm0;o.sp={...CUST[nm0].sp}}\n"
    "  else{const b=r.base;if(!SP[b]||SP[b].custom||b=='lord')return bad(`새 펫은 pet 칸(능력치)이나 base(바탕 종)가 필요하다. base에 쓸 수 있는 값: ")
rep("  if(r.wild){if(!ENC0[r.wild.map])o.warn.push(`wild.map은 ${Object.keys(ENC0).join(', ')} 중 하나여야 한다. 야생 출현은 건너뛴다.`);else o.wild=[r.wild.map,Math.max(1,Math.min(20,+r.wild.weight||2))]}}",
    "  if(!o.wilds){o.wilds=[];for(const w of[].concat(r.wild||[])){if(!w||!ENC0[w.map])o.warn.push(`wild.map은 ${Object.keys(ENC0).join(', ')} 중 하나여야 한다. 야생 출현은 건너뛴다.`);else o.wilds.push([w.map,Math.max(1,Math.min(20,+w.weight||2))])}}}")
rep(" const sh=Array.isArray(r.sheets)?r.sheets:[];if(!sh.length)return bad('sheets가 비어 있다. 그림 파일을 하나 이상 적어야 한다.');",
    " const sh0=Array.isArray(r.sheets)?r.sheets:[],sh=[];if(!sh0.length)return bad('sheets가 비어 있다. 그림 파일을 하나 이상 적어야 한다.');\n"
    " // 파일 이름의 {dir} 자리에 방향 이름을 넣은 낱장들(idle_sw.png, idle_s.png …)을 한 묶음으로 읽는다\n"
    " sh0.forEach((s,gi)=>{if(s&&typeof s.file=='string'&&s.file.includes('{dir}')){const got=DIR8.filter(d=>files[s.file.replace('{dir}',d)]);if(!got.length){o.err.push(`${s.file}: {dir} 자리에 방향 이름(${DIR8.join(', ')})을 넣은 파일이 ZIP에 없다.`);return}\n"
    "   if(got.length<8)o.warn.push(`${s.file}: ${DIR8.filter(d=>!got.includes(d)).join(', ')} 방향 파일이 없어 가까운 방향 그림으로 채운다.`);for(const d of got)sh.push({...s,file:s.file.replace('{dir}',d),rows:1,cols:s.cols|0||1,directions:[d],layout:null,_g:gi})}else sh.push(s||{})});")
# 방향별 낱장 묶음: 여덟 장 가운데 가장 키 큰 그림을 몸 높이의 기준으로 삼는다 (한 장짜리 8방향 시트와 같은 크기로 나오게)
rep(" let q=null,norm=null;\n", " let q=null,norm=null;const GD={};\n")
rep(" if(!q||!q.fr.some(f=>f))return bad('쓸 수 있는 그림이 한 칸도 없다.');",
    " if(q){const g0=Object.values(GD).find(g=>g.first);if(g0)q.H=Math.max(q.H,g0.h)}\n"
    " if(!q||!q.fr.some(f=>f))return bad('쓸 수 있는 그림이 한 칸도 없다.');")
rep("const rows=s.rows|0||1,cols=s.cols|0||1,act=s.action||'idle';if(!ACTS[act]){",
    "const L8=s.layout=='dir8',rows=s.rows|0||(L8?2:1),cols=s.cols|0||(L8?4:1),act=s.action||'idle';if(s.layout&&!L8)o.warn.push(`${s.file}: layout에는 \"dir8\"만 쓸 수 있다.`);if(!ACTS[act]){")
# directions 를 생략했을 때: version 2 나 layout dir8 은 8방향 표준 순서, version 1 은 예전 규칙 그대로
rep("if(rows==1&&cols==1)p.map=['sw']}",
    "if(rows==1&&cols==1)p.map=['sw'];else if(L8||ver>=2){if(rows==2&&cols==4)p.map=[...DIR8];else if(rows==8)p.map=p.fr.map((_,i)=>DIR8[i/cols|0])}else if(rows==2&&cols==4)p.map=p.fr.map((_,i)=>ROWD[i/cols|0])}")
rep("  p.act=p.fr.map(()=>act);if(p.miss)o.warn.push(`${s.file}: ${n}칸 중 ${p.miss}칸이 비어 있다.`);",
    "  // 칸 기준 좌표(칸의 왼쪽 위 0,0 ~ 오른쪽 아래 1,1)로 적은 발 기준점과 탑승 자리. 한 쌍이면 모든 칸에, 목록이면 칸마다, {방향:[가로,세로]} 꼴이면 방향마다\n"
    "  {const pair=a=>Array.isArray(a)&&a.length==2&&a.every(v=>typeof v=='number'&&isFinite(v))?a:null,at=(v,i)=>pair(Array.isArray(v)?(Array.isArray(v[0])?v[i]:v):v&&typeof v=='object'?v[p.map[i]]:null),put=(v,i,a)=>{const c=at(v,i),fr=p.fr[i],g=p.geo[i];if(!c||!g)return;fr[a]=((i%cols+c[0])*p.cw-g[0])*p.kr;fr[a+1]=(((i/cols|0)+c[1])*p.ch-g[1])*p.kr};\n"
    "   p.fr.forEach((fr,i)=>{if(!fr)return;put(s.cellAnchors??s.cellAnchor,i,4);fr[4]=Math.max(0,Math.min(fr[2],fr[4]));fr[5]=Math.max(0,Math.min(fr[3],fr[5]));put(s.cellSeats??s.cellSeat,i,8)})}\n"
    "  if(s._g!=null){const hh=Math.max(...p.fr.filter(f=>f).map(f=>f[7])),g=GD[s._g];if(!g)GD[s._g]={dim:p.dim.join(),h:hh,first:!q};else{g.h=Math.max(g.h,hh);if(g.dim!=p.dim.join()&&!g.w){g.w=1;o.warn.push(`${s.file}: 방향별 파일의 가로세로 크기가 서로 달라 방향마다 몸 크기가 달라질 수 있다. 모든 방향 파일을 같은 크기로 맞추자.`)}}}\n"
    "  if(p.bg)o.warn.push(`${s.file}: 배경색 ${p.bg}${j(p.bg,'을','를')} 지웠다. 가장자리가 깨끗한지 미리보기로 확인하자. 투명 배경 PNG가 가장 안전하다.`);\n"
    "  p.act=p.fr.map(()=>act);if(p.miss)o.warn.push(`${s.file}: ${n}칸 중 ${p.miss}칸이 비어 있다.`);")
rep("for(const r of man.resources)items.push(await packItem(r||{},files));", "for(const r of man.resources)items.push(await packItem(r||{},files,+man.version||1));")
rep("else{if(SP[it.key])Object.assign(SP[it.key],{n:q.sp.n,el:q.sp.el});else if(!addSpecies(it.key,q.sp))continue}}CUST[it.key]=q;await artSave(it.key,q);if(it.wild)encSet(it.wild[0],it.key,it.wild[1]);n++}return n}",
    "else if(q.sp.def){if(SP[it.key]&&!SP[it.key].custom)delete q.sp;else specReg(it.key,q.sp.def,1)}else{if(SP[it.key])Object.assign(SP[it.key],{n:q.sp.n,el:q.sp.el});else if(!addSpecies(it.key,q.sp))continue}}CUST[it.key]=q;await artSave(it.key,q);for(const w of it.wilds||[])encSet(w[0],it.key,w[1]);n++}return n}")
rep("(acts?` · ${acts}`:'')+(it.wild?` · ${MAPS[it.wild[0]].n}에 출현`:'')",
    "(acts?` · ${acts}`:'')+(q&&CATS[it.id.split('/')[0]]!='o'?` · 방향 ${new Set(q.map.filter((m,i)=>m&&q.fr[i])).size}개`:'')+(it.wilds&&it.wilds.length?` · ${it.wilds.map(w=>MAPS[w[0]].n).join(', ')}에 출현`:'')")
rep("  for(const m of it.err)t.append(E('p','오류: '+m,'er'));",
    "  if(it.sp?.def&&!it.err.length){const d=it.sp.def;t.append(E('p',`펫 ID ${it.key} · ${d.el} · HP ${d.hp} 공격 ${d.atk} 방어 ${d.def} 순발 ${d.spd} · 기술 ${d.sk.map(s=>s[0]).join(', ')} · ${d.seat?'탈 수 있음':'탈 수 없음'}`,'okk'))}\n"
    "  for(const m of it.err)t.append(E('p','오류: '+m,'er'));")

# ---- 기술 수치는 종이 따로 정한 값을 먼저 쓴다
rep("for(const[n,k,l]of skills(p)){const li=E('li',null,p.lv>=l?'':'no');li.append(E('span',p.lv>=l?`${n} · ${KIND[k].d}`:`Lv${l}에 새 기술`),E('span',p.lv>=l?'기력 '+KIND[k].mp:''));",
    "for(const[n,k,l,o]of skills(p)){const li=E('li',null,p.lv>=l?'':'no');li.append(E('span',p.lv>=l?`${n} · ${KIND[k].d}`:`Lv${l}에 새 기술`),E('span',p.lv>=l?'기력 '+skd([n,k,l,o]).mp:''));")
rep("const k=await choose([...ks.map(q=>({t:`${q[0]} (기력 ${KIND[q[1]].mp})`,dis:pet.mp<KIND[q[1]].mp})),'뒤로']);if(k==ks.length)continue;const q=ks[k],kd=KIND[q[1]],",
    "const k=await choose([...ks.map(q=>({t:`${q[0]} (기력 ${skd(q).mp})`,dis:pet.mp<skd(q).mp})),'뒤로']);if(k==ks.length)continue;const q=ks[k],kd=skd(q),")
rep("else if(a.t=='pskill'){const[n,k]=a.k,kd=KIND[k];", "else if(a.t=='pskill'){const[n,k]=a.k,kd=skd(a.k);")
rep("t.cap=1;t.hp=0;S.pets.push(m);S.dex[m.id]=1;", "t.cap=1;t.hp=0;S.pets.push(m);S.dex[m.id]=1;if(SP[m.id].custom)S.fb[m.id]=SP[m.id].custom;")

# ---- data/species.js 의 종을 등록한다 (SEAT 와 출현표가 만들어진 뒤라야 한다)
rep("TIG=['sand','brook','dusk','fang'];for(const t of TIG)SEAT[t]=SEAT.fang;",
    "TIG=['sand','brook','dusk','fang'];for(const t of TIG)SEAT[t]=SEAT.fang;\n"
    "// data/species.js 에 적힌 종을 넣는다. 틀린 값은 기본값으로 바꾸고 콘솔에 알린다\n"
    "for(const r of(window.SPECIES&&Array.isArray(window.SPECIES.species)?window.SPECIES.species:[])){const id=String(r&&r.id||'');if(!/^[a-z0-9_]{1,24}$/.test(id)||/^[ho]_/.test(id)||id.includes('__')||SP[id]){console.warn('species.js: 쓸 수 없는 id '+id);continue}const n=specNorm(r,id);if(n.warn.length)console.warn('species.js '+id+': '+n.warn.join(' '));specReg(id,n.d,0)}")
# ---- 탑승 합성: 펫 그림과 탄 사람 그림을 따로 그려 겹친다
#  자리: 올린 그림에 칸마다 찍어 둔 자리가 있으면 그 자리에, 없으면 종의 자리 값으로 앉힌다
#  순서: 보통은 펫 다음에 탄 사람. 칸에 '탄 사람을 뒤에' 표시(fr[10])가 있으면 탄 사람 다음에 펫
#  앞 레이어: 동작 over 로 넣어 둔 칸이 있으면 탄 사람 위에 한 번 더 덮는다 (펫의 머리, 갈기, 날개처럼 사람을 가려야 하는 부분)
#  탄 사람의 방향: 주인공 그림에 그 방향(또는 뒤집어 쓸 맞은편)의 탑승 그림이 있을 때만 여덟 방향, 없으면 전처럼 앞뒤 두 모습
rep("function rider(c,m,x,y,sc,hd,dir,tm,fl,pal=PAL,d8,ph){const k=sc*SP[m.id].z*1.1,bk=dir==3,a=AT['m_'+m.id+(bk?'_nw':'_sw')],H=a[5]/a[6]*k*(CUST[m.id]?.o.s||1),q=SEAT[m.id]||[.2,.6,0,.7],sg=hd<0?1:-1;mon(c,m.id,x,y,sc,hd,tm,fl,false,bk,d8,ph);if(ph!=null)y-=Math.abs(Math.sin(gf(ph)/GF*2*Math.PI))*H*.016;if(!fl)person(c,x+sg*q[bk?2:0]*H,y-q[bk?3:1]*H-(CUST[m.id]?.o.seat||0)*k*.5,bk?3:0,tm,pal,false,sc*1.2,true,hd)}",
    "// 펫마다 탈 수 있는지: 올린 그림에 따로 정해 두었으면 그 값, 아니면 종의 설정(SEAT)\n"
    "function canRide(id,q=CUST[id]){return q&&q.rd&&q.rd.on!=null?!!q.rd.on:!!SEAT[id]}\n"
    "const MIRD={sw:'se',se:'sw',w:'e',e:'w',nw:'ne',ne:'nw'};\n"
    "function rideDir(p,d){const h=d&&CUST['h_'+p.k];if(!h)return;const has=x=>!!x&&h.fr.some((f,i)=>f&&h.map[i]==x&&(h.act[i]=='ride'||h.act[i]=='sit'));return has(d)||(h.flip!==false&&has(MIRD[d]))?d:void 0}\n"
    "function rider(c,m,x,y,sc,hd,dir,tm,fl,pal=PAL,d8,ph){const k=sc*SP[m.id].z*1.1,bk=dir==3,a=AT['m_'+m.id+(bk?'_nw':'_sw')],cq=CUST[m.id],H=a[5]/a[6]*k*(cq?.o.s||1),q=SEAT[m.id]||[.2,.6,0,.7],sg=hd<0?1:-1;let ox=sg*q[bk?2:0]*H,oy=q[bk?3:1]*H,beh=0,ov=null,ofl=false;\n"
    " if(cq){const F=frameOf(cq,d8||(bk?'n':'s')+(hd<0?'w':'e'),'idle',0),f=F[0];if(f){if(f[8]!=null){const u=refH(m.id)/cq.H*cq.o.s*k;ox=(F[1]?-1:1)*(f[8]-f[4])*u+cq.o.dx*k*.5;oy=(f[5]-f[9])*u-cq.o.dy*k*.5}beh=f[10];const at=cq.map[F[4]],oi=cq.act.findIndex((t,i)=>t=='over'&&cq.fr[i]&&cq.map[i]==at);if(oi>=0){ov=cq.fr[oi];ofl=F[1]}}}\n"
    " const ry=ph!=null?y-Math.abs(Math.sin(gf(ph)/GF*2*Math.PI))*H*.016:y,pet=()=>mon(c,m.id,x,y,sc,hd,tm,fl,false,bk,d8,ph),man=()=>person(c,x+ox,ry-oy-(cq?.o.seat||0)*k*.5,bk?3:0,tm,pal,false,sc*1.2,true,hd,void 0,rideDir(pal,d8));\n"
    " if(fl)return pet();if(beh){man();pet()}else{pet();man()}\n"
    " if(ov){const u=refH(m.id)/cq.H*cq.o.s*k;c.save();c.translate(x+cq.o.dx*k*.5,y+cq.o.dy*k*.5);c.scale(ofl?-u:u,u);c.imageSmoothingEnabled=false;c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5],ov[2],ov[3]);c.restore()}}")
# ---- 한 무리에 한 마리만 나오는 종 (호랑이와 solo 로 표시한 종)
rep("if(TIG.includes(id)&&foes.some(f=>TIG.includes(f.id)))id=0;",
    "if((TIG.includes(id)||SP[id].solo)&&foes.some(f=>TIG.includes(f.id)||SP[f.id].solo))id=0;")

# ==== 탑승 합성에 딸린 것들 ====
# 동작 이름에 '탑승 앞 레이어'(over)를 더한다. 다른 동작이 없을 때 빌려 쓰는 차례에는 넣지 않는다
rep("ride:'탑승',sit:'앉기',victory:'승리'};", "ride:'탑승',sit:'앉기',victory:'승리',over:'탑승 앞 레이어'};")
rep("victory:['victory','idle']};", "victory:['victory','idle'],over:['over']};")
rep("for(const k in ACTS)opt(act0,k,ACTS[k]);", "for(const k in ACTS)if(k!='over')opt(act0,k,ACTS[k]);")
# 앞 레이어를 자를 때는 그림자를 만들지 않는다
rep("async function cutSheet(file,lay,norm){", "async function cutSheet(file,lay,norm,plain){")
rep("const fy=H2-Math.max(2,H2*.03);for(let Y=0;Y<o.height;Y++)", "const fy=H2-Math.max(2,H2*.03);if(!plain)for(let Y=0;Y<o.height;Y++)")
# 저장과 복사에 탑승 설정(rd)과 덧붙인 그림 표시(part)를 싣는다
rep("fps:q.fps,meta:q.meta,sp:q.sp});", "fps:q.fps,meta:q.meta,sp:q.sp,rd:q.rd,part:q.part});")
rep("fps:v.fps||{},meta:v.meta||{},sp:v.sp}}", "fps:v.fps||{},meta:v.meta||{},sp:v.sp,rd:v.rd,part:v.part}}")
rep("meta:{...c.meta},sp:c.sp&&{...c.sp}};",
    "meta:{...c.meta},sp:c.sp&&{...c.sp},rd:c.rd&&{...c.rd}};\n"
    "// 지운 칸을 빼고 그림판을 다시 채운다 (동작을 여러 번 덧붙여도 그림판이 계속 커지지 않게)\n"
    "function artTrim(q){const live=q.fr.map((f,i)=>f?i:-1).filter(i=>i>=0),cv=document.createElement('canvas');cv.width=Math.max(1,live.reduce((s,i)=>s+q.fr[i][2]+2,0));cv.height=Math.max(1,...live.map(i=>q.fr[i][3]));const x=cv.getContext('2d'),fr=[],map=[],act=[];let at=0;\n"
    " for(const i of live){const f=q.fr[i];x.drawImage(q.cv,f[0],f[1],f[2],f[3],at,0,f[2],f[3]);fr.push([at,0,...f.slice(2)]);map.push(q.map[i]);act.push(q.act[i]);at+=f[2]+2}return{...q,cv,gc:null,fr,map,act}}")
# 탈 수 있는지는 canRide 로 묻는다 (올린 그림의 설정이 없으면 전과 같은 답)
rep("if(p&&SEAT[p.id]&&p.lv>=5&&!S.ride)tip('ride')", "if(p&&canRide(p.id)&&p.lv>=5&&!S.ride)tip('ride')")
rep("if(!p||!SEAT[p.id])S.ride=false", "if(!p||!canRide(p.id))S.ride=false")
rep("if(!SEAT[p.id])return msg(", "if(!canRide(p.id))return msg(")
rep("row('탑승',!SEAT[p.id]?", "row('탑승',!canRide(p.id)?")
rep("cap(SEAT[id]&&!pvA?'탑승':'적으로 나올 때',200)", "cap(canRide(id,q)&&!pvA?'탑승':'적으로 나올 때',200)")
rep("if(SEAT[id])R('탈 때 앉는 높이',", "if(SP[id]&&canRide(id,q))R('탈 때 앉는 높이',")
# 주인공: 탑승 자세만 덧붙인 그림(part)은 탈 때만 쓰고, 서고 걷는 모습은 기본 그림 그대로
rep("if(cq&&!(pose=='sit'&&!cq.act.some((a,i)=>cq.fr[i]&&cq.map[i]&&(a=='ride'||a=='sit')))){",
    "if(cq&&!(cq.part&&pose!='sit')&&!(pose=='sit'&&!cq.act.some((a,i)=>cq.fr[i]&&cq.map[i]&&(a=='ride'||a=='sit')))){")
rep("drawCust(c,cq,'h_'+p.k,d8||(dir==3?'n':'s')+w,x,y,s*.8,go&&!sit?walk:null,", "drawCust(c,cq,'h_'+p.k,d8||(dir==3?'n':'s')+w,x,y,s*.8*(cq.part||1),go&&!sit?walk:null,")
rep("if(id=='h_hero'){CA=null;rider(x,{id:'fang'},300,124,.8,-1,0,tm,false)}",
    "if(id=='h_hero'){CA=null;if(q&&q.act.some((a,i)=>q.fr[i]&&(a=='ride'||a=='sit')))rider(x,{id:'fang'},300,124,.8,d.includes('e')?1:-1,d[0]=='n'?3:0,tm,false,PAL,d);else rider(x,{id:'fang'},300,124,.8,-1,0,tm,false)}")
rep("if(keep){const m=artJoin(old,n);m.miss=n.miss;n=m}", "if(keep){const m=artJoin(old,n);m.miss=n.miss;n=m;if(n.part&&n.fr.some((f,i)=>f&&n.map[i]&&n.act[i]=='idle'))delete n.part}")
# 임시 그림의 걷는 모습: 다리로 보지 않을 덩어리를 추가 그림 설정에서도 받는다
rep("LEGX={m_swamp_sw:[0],m_swamp_se:[2]};", "LEGX=Object.assign({m_swamp_sw:[0],m_swamp_se:[2]},RES.legx);")

# ---- 리소스 패키지: mode "add"(동작 덧붙이기), ride 칸(탈 수 있는지, 방향별 자리, 그리는 순서, 앞 레이어)
rep(" o.key=key;if(!o.name)o.name=o.sp?.n||resName(key);",
    " o.key=key;if(!o.name)o.name=o.sp?.n||resName(key);\n"
    " const add=r.mode=='add',cur0=add?CUST[key]:null,RD=tp=='m'&&r.ride&&typeof r.ride=='object'?r.ride:null,BASE={};\n"
    " if(r.mode!=null&&r.mode!='add'&&r.mode!='replace')o.warn.push('mode에는 \"add\"(지금 그림에 동작을 더한다)나 \"replace\"(통째로 바꾼다, 기본값)만 쓸 수 있다. 통째로 바꾸는 것으로 읽는다.');\n"
    " if(r.ride!=null&&!RD)o.warn.push('ride 칸은 펫과 몬스터에만 쓰고 { } 꼴로 적는다. 건너뛴다.');\n"
    " if(add){if(tp=='o'||(o.sp&&o.isNew))return bad('mode \"add\"는 이미 있는 캐릭터나 펫에 동작을 더할 때만 쓴다.');if(!cur0&&!(tp=='h'&&AT[key+'_stand_sw']))return bad('mode \"add\": 동작을 더할 그림이 아직 없다. 기본 그림이 담긴 패키지를 먼저 등록하자.');o.add=cur0?1:2;o.isNew=false}")
rep(" let q=null,norm=null;const GD={};\n", " let q=null,norm=cur0&&!cur0.part&&cur0.raw&&cur0.dim?[cur0.raw,cur0.dim]:null;const GD={};\n")
rep("if(!ACTS[act]){o.err.push(`${s.file}: action \"${act}\"은 없는 동작이다.",
    "if(act=='over'){o.err.push(`${s.file}: 앞 레이어 그림은 sheets 가 아니라 ride.front 칸에 적는다.`);continue}if(!ACTS[act]){o.err.push(`${s.file}: action \"${act}\"은 없는 동작이다.")
rep("  if(!norm)norm=[p.raw,p.dim];const D=s.directions,n=rows*cols;",
    "  if(cur0&&!cur0.part&&cur0.dim&&p.dim.join()!=cur0.dim.join()&&!o.dw){o.dw=1;o.warn.push(`${s.file}: 지금 쓰는 그림과 가로세로 크기가 달라 몸 크기가 서로 다르게 보일 수 있다. 처음 넣은 그림과 같은 크기로 맞추자.`)}\n"
    "  if(!norm)norm=[p.raw,p.dim];const D=s.directions,n=rows*cols;")
rep("put(s.cellSeats??s.cellSeat,i,8)})}",
    "put(s.cellSeats??s.cellSeat??(act=='idle'&&RD?RD.seats:null),i,8);const d0=p.map[i];if(act=='idle'&&d0&&!BASE[d0]){const g=p.geo[i];BASE[d0]={rx:g[0]+fr[4]/p.kr-(i%cols)*p.cw,ry:g[1]+fr[5]/p.kr-(i/cols|0)*p.ch,kr:p.kr,raw:p.raw,da:p.dim}}})}")
rep(" if(q){const g0=Object.values(GD).find(g=>g.first);if(g0)q.H=Math.max(q.H,g0.h)}\n",
    " // 탑승 앞 레이어: 대기 그림과 같은 크기, 같은 칸 배치로 그린 그림을 같은 비율로 잘라, 대기 그림의 발 기준점에 맞춰 겹친다\n"
    " if(RD&&q){if(RD.front&&typeof RD.front=='object'&&typeof RD.front.file=='string'){const F0=RD.front,fs=F0.file.includes('{dir}')?DIR8.filter(d=>files[F0.file.replace('{dir}',d)]).map(d=>({...F0,file:F0.file.replace('{dir}',d),rows:1,cols:1,directions:[d],layout:null})):[F0];let got=0;\n"
    "   if(!fs.length)o.err.push(`ride.front: ${F0.file} 의 {dir} 자리에 방향 이름을 넣은 파일이 ZIP에 없다.`);\n"
    "   for(const s of fs){const f=files[s.file];if(!f){o.err.push(`ride.front: 그림 파일이 ZIP에 없다: ${s.file}`);continue}const L8=s.layout=='dir8',rows=s.rows|0||(L8?2:1),cols=s.cols|0||(L8?4:1),n=rows*cols,D=Array.isArray(s.directions)&&s.directions.length==n?s.directions:rows==2&&cols==4?DIR8:null;\n"
    "    if(!D||D.some(d=>d!==''&&!ALLD.includes(d))){o.err.push(`${s.file}: ride.front 는 8방향 시트(layout \"dir8\")나 {dir} 낱장, 또는 칸 수만큼의 directions 로 적는다.`);continue}\n"
    "    const b0=BASE[D.find(d=>BASE[d])];let p;try{p=await cutSheet(new Blob([f],{type:'image/png'}),`${rows}x${cols}`,b0?[b0.raw,b0.da]:norm,1)}catch(e){o.err.push(`${s.file}: ${e.say?e.message:'그림을 읽지 못했다.'}`);continue}\n"
    "    p.map=p.fr.map((_,i)=>D[i]);p.act=p.fr.map(()=>'over');p.miss=0;\n"
    "    p.fr.forEach((fr,i)=>{if(!fr)return;const b=BASE[p.map[i]],g=p.geo[i];if(!b||b.da.join()!=p.dim.join()||Math.abs(b.kr-p.kr)>1e-9){p.fr[i]=null;if(!o.fw){o.fw=1;o.err.push(`${s.file}: 앞 레이어는 같은 방향의 대기(idle) 그림과 가로세로 크기, 칸 배치가 같아야 한다.`)}return}fr[4]=((i%cols)*p.cw+b.rx-g[0])*p.kr;fr[5]=((i/cols|0)*p.ch+b.ry-g[1])*p.kr;fr[6]=fr[2];fr[7]=fr[3];got++});\n"
    "    if(p.bg)o.warn.push(`${s.file}: 배경색 ${p.bg}${j(p.bg,'을','를')} 지웠다. 투명 배경 PNG가 가장 안전하다.`);q=artJoin(q,p)}\n"
    "   if(!got&&!o.err.length)o.warn.push('ride.front: 쓸 수 있는 앞 레이어 칸이 없다.')}\n"
    "  const bl=[].concat(RD.riderBehind||[]);if(bl.some(d=>!ALLD.includes(d)))o.warn.push(`ride.riderBehind 에는 ${ALLD.join(', ')} 만 쓸 수 있다.`);q.fr.forEach((f,i)=>{if(f&&q.act[i]=='idle'&&bl.includes(q.map[i])){if(f[8]==null)f[8]=f[9]=null;f[10]=1}})}\n"
    " if(q){const g0=Object.values(GD).find(g=>g.first);if(g0)q.H=Math.max(q.H,g0.h)}\n")
rep("if(o.sp)q.sp=o.sp;\n if(!q.meta.lic)o.warn.push('license(사용 권한)가 비어 있다.');if(tp!='o'&&!q.fr.some(",
    "if(o.sp)q.sp=o.sp;if(RD&&RD.enabled!=null)q.rd={on:!!RD.enabled};\n"
    " if(o.add==2&&q.act.some((a,i)=>q.fr[i]&&a!='ride'&&a!='sit'))return bad('기본 그림을 쓰는 캐릭터에 mode \"add\"로 더할 수 있는 동작은 ride 와 sit 뿐이다. 다른 동작까지 바꾸려면 mode 를 빼고 대기(idle) 그림과 함께 넣자.');\n"
    " if(!q.meta.lic)o.warn.push('license(사용 권한)가 비어 있다.');if(tp!='o'&&!add&&!q.fr.some(")
rep("async function packApply(items){let n=0;for(const it of items)if(it.q&&!it.err.length){const q=artCopy(it.q);if(q.sp){",
    "async function packApply(items){let n=0;for(const it of items)if(it.q&&!it.err.length){let q=artCopy(it.q);\n"
    "  // 동작 덧붙이기: 지금 그림에서 같은 동작의 칸만 새 칸으로 바꾼다. 기본 그림을 쓰는 캐릭터면 탑승 자세만 가진 그림으로 따로 둔다\n"
    "  if(it.add){const cur=CUST[it.key];if(cur){const acts=new Set(q.act.filter((a,i)=>q.fr[i])),k0=artCopy(cur);k0.fr=k0.fr.map((f,i)=>f&&acts.has(k0.act[i])?null:f);const m=artTrim(artJoin(k0,q));m.fps={...cur.fps,...q.fps};if(q.rd)m.rd=q.rd;q=m}\n"
    "   else if(it.add==2){const a=AT[it.key+'_sit_sw'],b=AT[it.key+'_stand_sw'];q.part=a&&b?(a[3]/a[6])/(b[5]/b[6]):.92}else continue;CUST[it.key]=q;await artSave(it.key,q);n++;continue}\n"
    "  if(q.sp){")
rep("(it.isNew?(it.sp?.npc?'새 NPC 등록':'새 펫 등록'):'지금 그림을 교체')",
    "(it.isNew?(it.sp?.npc?'새 NPC 등록':'새 펫 등록'):it.add?'지금 그림에 동작을 더함':'지금 그림을 교체')")
rep("  if(it.sp?.def&&!it.err.length){const d=it.sp.def;",
    "  if(q&&!it.err.length&&(q.rd||q.fr.some(f=>f&&(f[8]!=null||f[10]))||q.act.includes('over')))t.append(E('p','탑승: '+[q.rd?(q.rd.on?'탈 수 있음':'탈 수 없음'):'',q.fr.some(f=>f&&f[8]!=null)?`앉는 자리 ${q.fr.filter(f=>f&&f[8]!=null).length}방향`:'',q.fr.some(f=>f&&f[10])?`탄 사람을 뒤에 그리는 방향 ${q.fr.map((f,i)=>f&&f[10]?q.map[i]:'').filter(x=>x).join(', ')}`:'',q.act.includes('over')?`앞 레이어 ${q.act.filter((a,i)=>a=='over'&&q.fr[i]).length}방향`:''].filter(x=>x).join(' · '),'okk'));\n"
    "  if(it.sp?.def&&!it.err.length){const d=it.sp.def;")

# 그림자: 시트나 리소스에 "shadow": false 를 적으면 그림자를 만들지 않는다. version 2 의 탑승 자세(ride)는 적지 않아도 만들지 않는다 (탈것 등에 그림자가 얹히지 않게)
rep("`${rows}x${cols}`,norm)}catch(e){", "`${rows}x${cols}`,norm,(s.shadow??r.shadow)===false||((s.shadow??r.shadow)==null&&ver>=2&&act=='ride'))}catch(e){")

# ---- 게임에 함께 넣는 기본 패키지 그림 (data/art.default.js, 2026-12-24)
# 리소스 패키지를 game/src/bake_art.js 로 미리 나눠 둔 것. 기록 형식이 개발자 메뉴로 올린 그림과 같아서 탑승 자리, 앞 레이어, 주인공 탑승 자세가 같은 코드로 그려진다.
# 이 브라우저에 올린 그림이 없는 키에만 쓰고(올린 그림이 우선), 저장소에는 넣지 않는다. 파일이 없으면 전과 똑같이 돈다.
rep('<script src="data/species.js"></script>', '<script src="data/species.js"></script>\n<script src="data/art.default.js"></script>')
rep("if(resKnown(id))CUST[id]=q}catch(e){}}}\n",
    "if(resKnown(id))CUST[id]=q}catch(e){}}}\n"
    "/* 게임에 함께 든 기본 패키지 그림 (data/art.default.js 의 window.ART_DEFAULT.items). 올린 그림이 없는 키에만 넣고 def 표시를 한다.\n"
    " def 인 그림은 저장소와 백업 ZIP에 넣지 않는다. 개발자 메뉴에서 고쳐 저장하면 그때부터 올린 그림이 되고, 되돌리면 다시 이 그림이 된다 */\n"
    "async function artDefault(only){const I=window.ART_DEFAULT&&window.ART_DEFAULT.items;if(!I)return 0;let n=0;\n"
    " await Promise.all((only?[only]:Object.keys(I)).map(async k=>{const v=I[k];if(!v||CUST[k]||typeof v.file!='string'||!Array.isArray(v.fr))return;\n"
    "  try{const q=await artUnpack(v,v.file);if(CUST[k]||(q.sp&&!(q.sp.npc?addNpc:addSpecies)(k,q.sp))||!resKnown(k))return;q.def=1;CUST[k]=q;n++}catch(e){}}));return n}\n")
rep("return Promise.race([artLoad(),new Promise(r=>setTimeout(r,4000))])", "return Promise.race([artLoad().then(()=>artDefault()),new Promise(r=>setTimeout(r,4000))])")
rep("async function artSave(id,q){try{navigator.storage", "async function artSave(id,q){delete q.def;try{navigator.storage")
rep("np=CUST[id]?.sp?.npc;delete CUST[id];await artDel(id);busy=false;", "np=CUST[id]?.sp?.npc;delete CUST[id];await artDel(id);await artDefault(id);busy=false;")
rep("tell(q?'지금 바꾼 그림을 쓰고 있다. 새 그림을 고르거나 아래에서 맞출 수 있다.':hint())",
    "tell(q?(CUST[k]?.def?'게임에 든 기본 패키지 그림을 쓰고 있다. 고쳐서 저장하면 이 브라우저에서는 고친 그림을 쓴다.':'지금 바꾼 그림을 쓰고 있다. 새 그림을 고르거나 아래에서 맞출 수 있다.'):hint())")
rep("for(const k in CUST){const q=CUST[k],b=await new Promise(r=>q.cv.toBlob(r,'image/png'))", "for(const k in CUST){if(CUST[k].def)continue;const q=CUST[k],b=await new Promise(r=>q.cv.toBlob(r,'image/png'))")
rep("for(const f of['index.html','data/resources.js','data/resources.ext.js','data/species.js',...Object.values(RES.sheets),...Object.values(RES.textures)])",
    "for(const f of['index.html','data/resources.js','data/resources.ext.js','data/species.js',...(window.ART_DEFAULT?.items?['data/art.default.js',...Object.values(window.ART_DEFAULT.items).map(v=>v.file)]:[]),...Object.values(RES.sheets),...Object.values(RES.textures)])")

# ---- 탑승 자세만 덧붙인 주인공 그림(part)은 방향별 탑승 자리가 있는 탈것에서만 쓴다 (2026-12-24)
# 자리 좌표가 없는 예전 탈것은 기본 앉은 그림에 맞춰 자리가 잡혀 있으므로, 거기서는 전과 똑같이 기본 앉은 그림을 쓴다. 주인공 그림을 통째로 바꾼 경우는 전과 같다.
rep("let ox=sg*q[bk?2:0]*H,oy=q[bk?3:1]*H,beh=0,ov=null,ofl=false;", "let ox=sg*q[bk?2:0]*H,oy=q[bk?3:1]*H,beh=0,ov=null,ofl=false,st=0;")
rep("if(f){if(f[8]!=null){const u=refH(m.id)/cq.H*cq.o.s*k;", "if(f){if(f[8]!=null){st=1;const u=refH(m.id)/cq.H*cq.o.s*k;")
rep("sc*1.2,true,hd,void 0,rideDir(pal,d8));", "sc*1.2,st?true:1,hd,void 0,st||!CUST['h_'+pal.k]?.part?rideDir(pal,d8):void 0);")
rep("if(cq&&!(cq.part&&pose!='sit')&&", "if(cq&&!(cq.part&&(pose!='sit'||sit===1))&&")
rep("rider(x,{id:'fang'},300,124,.8,d.includes('e')?1:-1,d[0]=='n'?3:0,tm,false,PAL,d);else",
    "rider(x,{id:q.part&&Object.keys(CUST).sort().find(k=>SP[k]&&k!='lord'&&CUST[k].fr.some(f=>f&&f[8]!=null))||'fang'},300,124,.8,d.includes('e')?1:-1,d[0]=='n'?3:0,tm,false,PAL,d);else")

# ---- 걸을 때 앞 레이어도 몸과 같이 오르내린다 (걷는 그림은 몸통을 한두 픽셀 들썩이는데, 앞 레이어만 멈춰 있으면 머리 가장자리가 겹쳐 보인다)
rep("const W=w+2*P,HH=h+2*P,cv=[];", "const W=w+2*P,HH=h+2*P,cv=[],bb=[];")
rep("c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.buffer),W,HH),0,0);cv.push(c)}", "c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(o.buffer),W,HH),0,0);cv.push(c);bb.push(bob)}")
rep("G={cv,ax:ax+P,ay:ay+P,n:legs.length};", "G={cv,ax:ax+P,ay:ay+P,n:legs.length,bob:bb};")
rep("beh=0,ov=null,ofl=false,st=0;", "beh=0,ov=null,ofl=false,st=0,og='';")
rep("if(oi>=0){ov=cq.fr[oi];ofl=F[1]}", "if(oi>=0){ov=cq.fr[oi];ofl=F[1];og='c'+F[4]+at}")
rep("if(ov){const u=refH(m.id)/cq.H*cq.o.s*k;c.save();", "if(ov){const u=refH(m.id)/cq.H*cq.o.s*k,G=ph!=null&&cq.gc?cq.gc.get(og):null,ob=G?G.bob[gf(ph)]:0;c.save();")
rep("c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5],ov[2],ov[3]);c.restore()}}", "c.drawImage(cq.cv,ov[0],ov[1],ov[2],ov[3],-ov[4],-ov[5]-ob,ov[2],ov[3]);c.restore()}}")

open(dst, 'w', encoding='utf8').write(s)
print('ok', len(s))
