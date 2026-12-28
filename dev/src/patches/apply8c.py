s=open('/tmp/w/v_resB.html',encoding='utf8').read()
R=lambda f:open('/tmp/w/'+f,encoding='utf8').read().rstrip('\n')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a))
    s=s.replace(a,b)
rep("/* ---------- 메뉴 ---------- */",R('res_pack.js')+"\n\n/* ---------- 메뉴 ---------- */")
# walkable check for new NPC
rep("if(M.npcs.some(q=>q.x==x&&q.y==y&&q.cu!=`h_${b}__${nm0}`))return bad('그 자리에는 이미 다른 사람이 서 있다.');","if(M.npcs.some(q=>q.x==x&&q.y==y&&q.cu!=`h_${b}__${nm0}`))return bad('그 자리에는 이미 다른 사람이 서 있다.');if(![0,2,4].includes(M.m[y][x])||M.exits.some(e=>e.x==x&&e.y==y))return bad('그 자리는 걸을 수 없는 칸이거나 출구다. 다른 좌표를 적어 주자.');")
# store: npc/species, encounters in backup, persist
rep("if(q.sp)addSpecies(id,q.sp);if(resKnown(id))CUST[id]=q","if(q.sp&&!(q.sp.npc?addNpc:addSpecies)(id,q.sp))continue;if(resKnown(id))CUST[id]=q")
rep("if(q.sp)addSpecies(k,q.sp);if(!resKnown(k)){bad++;continue}","if(q.sp&&!(q.sp.npc?addNpc:addSpecies)(k,q.sp)){bad++;continue}if(!resKnown(k)){bad++;continue}")
rep("async function artSave(id,q){","async function artSave(id,q){try{navigator.storage?.persist?.()?.catch?.(()=>{})}catch(e){}")
rep("{name:'data/save.json',data:enc.encode(JSON.stringify(S))});","{name:'data/save.json',data:enc.encode(JSON.stringify(S))},{name:'data/encounters.json',data:enc.encode(JSON.stringify(ENCU))});")
rep(" let sv=false;if(withSave&&z['data/save.json'])"," if(z['data/encounters.json'])try{const e=JSON.parse(dec.decode(z['data/encounters.json']));if(e&&typeof e=='object'){ENCU=e;encSave()}}catch(e){}\n let sv=false;if(withSave&&z['data/save.json'])")
rep("data/save.json : 게임 진행 저장\\n","data/save.json : 게임 진행 저장\\ndata/encounters.json : 지역별 출현 설정\\n")
# fall-back chains: sitting and victory never borrow other poses
rep("ride:['ride','sit','idle'],sit:['sit','ride','idle'],victory:['victory','idle']","ride:['ride','sit','idle'],sit:['sit','idle'],victory:['victory','idle']")
rep("CA&&a!='idle'?Math.min(cnt-1,","CA&&a=='victory'?CAT*(F[a]||8)/1000:CA&&a!='idle'?Math.min(cnt-1,")
# person hook keeps sit/victory
rep("{const ca=CA;CA=null;drawCust(c,cq,'h_'+p.k,d8||(dir==3?'n':'s')+w,x,y,s*.8,go&&!sit?walk:null,ps?'attack':sit?'ride':go?'walk':'idle',ps=='atk1'?0:ps=='atk2'?99:null);CA=ca;return}",
    "{const ca=CA,ex=!ps&&!sit&&!go&&(ca=='victory'||ca=='sit')?ca:null;CA=ex;drawCust(c,cq,'h_'+p.k,d8||(dir==3?'n':'s')+w,x,y,s*.8,go&&!sit?walk:null,ps?'attack':sit?'ride':go?'walk':ex||'idle',ps=='atk1'?0:ps=='atk2'?99:null);CA=ca;return}")
# battle: victory
rep("if(r=='win'){snd('win');","if(r=='win'){B.won=now();snd('win');")
rep("CA=dd?'death':bk>=240&&bk<500?","CA=dd?'death':B.won&&!foe?'victory':bk>=240&&bk<500?")
rep("CAT=dd?tm-b.dt:CA=='hit'?tm-b.fl:bk-240;","CAT=dd?tm-b.dt:CA=='victory'?tm-B.won:CA=='hit'?tm-b.fl:bk-240;")
rep("if(u.hero){if(B.rp)rider(g,B.rp,x,y,1.3,-1,3,tm,fl);else if(!fl)person(g,x,y,3,tm,PAL,false,1.5,false,-1,ps)}else{","if(u.hero){if(B.won){CA='victory';CAT=tm-B.won}if(B.rp)rider(g,B.rp,x,y,1.3,-1,3,tm,fl);else if(!fl)person(g,x,y,3,tm,PAL,false,1.5,false,-1,ps);CA=null}else{")
# map: sit after standing still for five seconds
rep("L.push({d:fx+fy+.01,f:()=>rd?rider(g,pet,px,py+4,1,S.hd||1,S.dir,tm,false,PAL,S.d8,mv?wd/2.6:null):person(g,px,py+3,S.dir,tm,PAL,mv?wd/1.6:false,1.25,false,S.hd||1,0,S.d8)});",
    "L.push({d:fx+fy+.01,f:()=>{if(rd)return rider(g,pet,px,py+4,1,S.hd||1,S.dir,tm,false,PAL,S.d8,mv?wd/2.6:null);if(rest){CA='sit';CAT=tm-mvEnd-5000}person(g,px,py+3,S.dir,tm,PAL,mv?wd/1.6:false,1.25,false,S.hd||1,0,S.d8);CA=null}});")
rep("L.push({d:qx+qy-.01,f:()=>mon(g,pet.id,cx,cy+4,.8,fol.hd||S.hd||1,tm,false,false,fol.d[0]=='n',fol.d,go?wd/(SEAT[pet.id]?1.9:1.4):null)})}","L.push({d:qx+qy-.01,f:()=>{if(rest){CA='sit';CAT=tm-mvEnd-5000}mon(g,pet.id,cx,cy+4,.8,fol.hd||S.hd||1,tm,false,false,fol.d[0]=='n',fol.d,go?wd/(SEAT[pet.id]?1.9:1.4):null);CA=null}})}")
rep("const pet=activePet(),rd=S.ride&&pet;if(rd||(fol&&fol.map!=S.map))fol=null;","const pet=activePet(),rd=S.ride&&pet,rest=!mv&&mode=='map'&&tm-mvEnd>5000;if(rd||(fol&&fol.map!=S.map))fol=null;")
# menus
rep("const i=await choose(['저장','소리','도움말','처음부터','닫기']);","const i=await choose(['저장','소리','진행 백업과 복구','도움말','처음부터','닫기']);")
rep("else if(i==1)await sndMenu();else if(i==2)await helpMenu();else if(i==3){","else if(i==1)await sndMenu();else if(i==2)await codeWin();else if(i==3)await helpMenu();else if(i==4){")
rep("const i=await choose(['리소스 관리','개발자 메뉴 숨기기','닫기']);if(i==0)await artWin();else if(i==1)devOn(0)}","const i=await choose(['리소스 관리','지역별 출현 설정','개발자 메뉴 숨기기','닫기']);if(i==0)await artWin();else if(i==1)await encWin();else if(i==2)devOn(0)}")
rep("function boot(){fixPets();","function boot(){fixPets();encApply();")
# manager window: packs, new NPC
rep("imL=E('label','백업 ZIP 가져오기','file')","imL=E('label','리소스 패키지 또는 백업 ZIP 가져오기','file')")
rep("im.onchange=async()=>{const fl=im.files[0];im.value='';if(!fl||busy)return;busy=true;tell('백업을 읽는 중…');try{",
    "im.onchange=async()=>{const fl=im.files[0];im.value='';if(!fl||busy)return;busy=true;tell('ZIP을 읽는 중…');if(await zipHas(fl,PKF)){cancelAnimationFrame(raf);CA=null;const n=await packWin(fl);artWin(resKnown(id)?id:'sand').then(res);const sy=$('art').querySelector('.say');if(sy&&n)sy.textContent=`패키지에서 리소스 ${n}개를 등록했다. 다시 접속해도 이 브라우저에서는 그대로다.`;return}try{")
rep("nb=E('button','새 펫 등록')","nb=E('button','새 펫, 새 NPC'),nk=E('select'),nsay=E('input')")
rep("nok.onclick=()=>{const n=nn.value.trim().slice(0,8);if(!n)return tell('새 펫의 이름을 적어 주자.',true);let k;do k=nbase.value+'__'+Math.random().toString(36).slice(2,7);while(SP[k]);nsp={n,base:nbase.value,el:nel.value};",
    """const nfill=()=>{const np=nk.value=='npc';nbase.textContent='';if(np)for(const k in NPC0)opt(nbase,k,NPC0[k]+' 모습');else for(const k in SP)if(k!='lord'&&!SP[k].custom)opt(nbase,k,SP[k].n);nel.parentNode.hidden=np;nsay.parentNode.hidden=!np};nk.onchange=nfill;
 nok.onclick=()=>{const n=nn.value.trim().slice(0,8);if(!n)return tell('이름을 적어 주자.',true);
  if(nk.value=='npc'){const M=MAPS[S.map],sp=D8.map(([a,b])=>[S.x+a,S.y+b]).find(([x,y])=>okT(M,x,y)&&!M.exits.some(e=>e.x==x&&e.y==y));if(!sp)return tell('나루 옆에 빈 칸이 없다. 넓은 곳으로 옮긴 뒤 다시 해 보자.',true);let k;do k=`h_${nbase.value}__`+Math.random().toString(36).slice(2,7);while(CUST[k]);
   nsp={npc:1,n,base:nbase.value,map:S.map,x:sp[0],y:sp[1],say:nsay.value.trim().slice(0,300)||'…'};id=k;q=null;dirty=false;files=[];nbox.hidden=true;lay.value='1x3';grid.hidden=true;opt(sel,k,n+' (새 NPC, 아직 그림 없음)');sel.value=k;draw();return tell(`새 NPC "${n}"의 그림을 고르자. ${M.n}에서 지금 나루 옆 칸(${sp[0]}, ${sp[1]})에 선다.`)}
  let k;do k=nbase.value+'__'+Math.random().toString(36).slice(2,7);while(SP[k]);nsp={n,base:nbase.value,el:nel.value};""")
rep("if(nsp&&!SP[id]){q.sp={...nsp};addSpecies(id,q.sp);nsp=null}","if(nsp){q.sp={...nsp};(nsp.npc?addNpc:addSpecies)(id,q.sp);nsp=null}")
rep("isPet=()=>!!SP[id]||!!nsp,","isPet=()=>!!SP[id]||!!(nsp&&!nsp.npc),")
rep("if(nsp&&!SP[id]){x.font='14px '+FONT;x.textAlign='center';x.fillStyle='#3a2416';x.fillText('이름을 정하고 그림을 올리면 여기에 보인다.',180,80);return}",
    "if(nsp){x.font='14px '+FONT;x.textAlign='center';x.fillStyle='#3a2416';const fs=q?q.fr.filter(f=>f):[];if(!fs.length){x.fillText('그림을 올리면 여기에 보인다.',180,80);return}const fr=fs[Math.floor(tm/500)%fs.length],k=Math.min(1,110/fr[3]);x.imageSmoothingEnabled=false;x.drawImage(q.cv,fr[0],fr[1],fr[2],fr[3],180-fr[2]*k/2,128-fr[3]*k,fr[2]*k,fr[3]*k);x.fillText('저장하면 게임에 나타난다',180,144);return}")
rep("rs.textContent=SP[id]?.custom||nsp?'이 펫 등록 지우기':'기본 그림으로 되돌리기';","rs.textContent=SP[id]?.custom||nsp||CUST[id]?.sp?.npc?'이 등록 지우기':'기본 그림으로 되돌리기';")
rep("const nmv=resName(id),cu=SP[id]?.custom;delete CUST[id];await artDel(id);busy=false;","const nmv=resName(id),cu=SP[id]?.custom,np=CUST[id]?.sp?.npc;delete CUST[id];await artDel(id);busy=false;if(np){delNpc(id);swap('h_hero');return tell(`${nmv}의 등록을 지웠다.`)}if(cu)encDrop(id);")
rep("swap(cu||nsp.base);tell(","swap(cu||(nsp.npc?'h_hero':nsp.base));tell(")
rep("const nrow=E('div',null,'two3');nrow.append(lb('이름',nn),lb('바탕 종',nbase),lb('기운',nel));nbox.append(E('p','새 펫은 능력치와 기술을 바탕 종에게서 빌리고, 이름과 기운과 그림만 다르다.','note'),nrow,nok);",
    "nk.id='newkind';nsay.id='newsay';nsay.maxLength=300;nsay.placeholder='말을 걸면 하는 말';opt(nk,'pet','새 펫');opt(nk,'npc','새 NPC (마을 사람)');const nrow=E('div',null,'two3');nrow.append(lb('종류',nk),lb('이름',nn),lb('바탕',nbase),lb('기운',nel),lb('대사',nsay));nbox.append(E('p','새 펫은 능력치와 기술을 바탕 종에게서 빌린다. 새 NPC는 지금 나루가 서 있는 곳 옆 칸에 세워지고, 말을 걸면 적어 둔 대사를 한다.','note'),nrow,nok);nfill();")
rep("for(const k in SP)if(k!='lord'&&!SP[k].custom)opt(nbase,k,SP[k].n);for(const k in EL)opt(nel,k,k);","for(const k in EL)opt(nel,k,k);")
# body size kept per frame so that pack anchors are ratios of the body, not of the padded cell
rep("ox.putImageData(J,0,0);return{o,ax:f1>=f0?(f0+f1)/2:W2/2,ay:fy}});","ox.putImageData(J,0,0);return{o,ax:f1>=f0?(f0+f1)/2:W2/2,ay:fy,bw:W2,bh:H2}});")
rep("const f=[at,0,q.o.width,q.o.height,q.ax,q.ay];at+=q.o.width+2;return f});","const f=[at,0,q.o.width,q.o.height,q.ax,q.ay,q.bw,q.bh];at+=q.o.width+2;return f});")
rep("fr[4]=Math.max(0,Math.min(fr[2],a[0]*fr[2]));fr[5]=Math.max(0,Math.min(fr[3],a[1]*fr[3]))","fr[4]=Math.max(0,Math.min(fr[2],a[0]*(fr[6]||fr[2])));fr[5]=Math.max(0,Math.min(fr[3],a[1]*(fr[7]||fr[3])))")
# css
rep("#menu button[hidden]{display:none}","#menu button[hidden]{display:none}\n#art textarea{font:13px/1.4 monospace;width:100%;border:2px solid #8f8a80;border-radius:6px;background:#fff;color:#1d150e;padding:6px 8px;word-break:break-all;resize:vertical}#art .fld[hidden]{display:none}\n#art .pk .box{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:start}#art .pk canvas{width:96px;height:96px;background:#bfe3ee;border-radius:6px}#art .pk p{margin:3px 0;font-size:14px}#art .pk .er{color:#8f1f10;font-weight:700}#art .pk .wn{color:#7a4a00}#art .pk .okk{color:#0d5c58}#art .pk span{font-size:13px;color:#5b5348}")
open('/mnt/project-files/game/index.html','w',encoding='utf8').write(s)
open('/tmp/w/v_resC.html','w',encoding='utf8').write(s)
print(len(s))
