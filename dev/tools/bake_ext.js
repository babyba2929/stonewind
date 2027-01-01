// ext/ 의 그림을 게임과 똑같은 방법으로 미리 다듬어 ext/baked/ 에 둔다. 게임은 켤 때 이 결과를 바로 읽어서 빨리 켜지고 덜 끊긴다.
// 쓰는 법: node tools/bake_ext.js <게임 주소 (예: http://localhost:8790/)> <game 폴더> [다시 만들 id 들. 비우면 바뀐 것만, all 이면 모두]
// - 원본(ext/pets/… 와 resource-pack.json)은 건드리지 않는다. 원본의 항목이나 파일 크기가 달라지면 게임이 스스로 원본을 쓰므로, 그림을 바꾼 뒤에는 이것을 다시 돌린다
// - 주인공 그림을 다시 만들었으면 tools/wear/wear_mask.py 도 돌린다 (장비 외형이 붙는 자리)
// - HOLD(hold.py 의 목록)에 든 종은 만들지 않는다
const {chromium}=require(__dirname+'/pw.js');const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const [,,U,G,...only]=process.argv;const mp=fs.readFileSync(path.join(__dirname,'hold.py'),'utf8'),HOLD=new Set([...mp.split('HOLD = [')[1].split(']')[0].matchAll(/'([a-z_0-9]+)'/g)].map(m=>'pets/'+m[1]));for(const m of mp.split('NEWART = [')[1].split(']')[0].matchAll(/'([a-z_0-9]+)'/g))HOLD.delete('pets/'+m[1]); // 새 그림을 쓰는 다섯
const E=path.join(G,'ext'),B=path.join(E,'baked');fs.mkdirSync(B,{recursive:true});const IX=path.join(B,'index.json');let old={v:1,items:{}};try{old=JSON.parse(fs.readFileSync(IX,'utf8'))}catch(e){}
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:932,height:430}})).newPage();p.on('pageerror',e=>console.log('ERR',String(e).slice(0,300)));p.on('console',m=>{if(/ext:/.test(m.text()))console.log(m.text().slice(0,300))});
await p.addInitScript(()=>{window.BAKE38=1;window.ENC_OFF=1;window.HERO_OFF=1});
await p.route(U+'index.html',async r=>{const res=await r.fetch();let h=await res.text();const at="window.claude?.hot?.snapshot?.(()=>S);";h=h.replace(at,"window.__e=(c,v)=>eval('('+c+')')(v);"+at);r.fulfill({response:res,body:h})});
await p.goto(U+'index.html');await p.waitForFunction(()=>window.__e,null,{timeout:30000});const ev=(f,v)=>p.evaluate(async([c,v])=>await window.__e(c,v),[f.toString(),v]);
await ev(async()=>{await EXT.mp;for(;;){if(!LZQ.run)break;await new Promise(r=>setTimeout(r,200))}});
const L=await ev(()=>Object.entries(LZ).map(([k,z])=>[k,z.r.id,lzSig(z.r),lzFiles(z.r)]));const items={};let n=0,same=0;const all=only[0]=='all';
for(const [k,id,sig,fl] of L){if(HOLD.has(id))continue;const z=fl.map(f=>[f,fs.existsSync(path.join(E,f))?fs.statSync(path.join(E,f)).size:0]),o=old.items[id];
 const crc=fl.map(f=>{try{return require('crypto').createHash('md5').update(fs.readFileSync(path.join(E,f))).digest('hex').slice(0,8)}catch(e){return'0'}}).join('');
 if(o&&!all&&!only.includes(id)&&o.s==sig&&o.m==crc&&fs.existsSync(path.join(B,o.f))){items[id]=o;same++;continue}
 const r=await ev(async k=>{if(!await extNeed(k))return null;const q=CUST0[k],u=q.cv.toDataURL('image/png');const o=artPack(q);delete o.sp;delete CUST0[k];LZ[k].p=null;return{u,o}},k);if(!r){console.log('못 만듦',id);continue}
 const f=id.replace('/','_')+'.webp',t=path.join('/tmp','bake_'+process.pid+'.png');fs.writeFileSync(t,Buffer.from(r.u.split(',')[1],'base64'));
 execFileSync('python3',['-c','import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).save(sys.argv[2],"WEBP",quality=90,method=5,alpha_quality=100,exact=False)',t,path.join(B,f)]);fs.unlinkSync(t);
 const h=require('crypto').createHash('md5').update(fs.readFileSync(path.join(B,f))).digest('hex').slice(0,8);const P=r.o;P.fr=P.fr.map(q=>q&&q.map(v=>typeof v=='number'?Math.round(v*100)/100:v));for(const q in P)if(P[q]===undefined||P[q]===null)delete P[q];
 items[id]={f,h,s:sig,m:crc,z,p:P};n++;if(n%20==0)console.log(n)}
// 작은 그림 모음 (mini.webp)
let mini=old.mini;if(n||!mini||!fs.existsSync(path.join(B,'mini.webp'))||all){const ks=L.filter(([k,id])=>id.startsWith('pets/')&&items[id]).map(q=>q[0]);const u=await ev(async ks=>{const C=document.createElement('canvas'),x=C.getContext('2d');C.width=12*112;C.height=Math.ceil(ks.length/12)*112;for(let i=0;i<ks.length;i++){const id=ks[i];if(!await extNeed(id)||!SP[id])continue;const c=document.createElement('canvas'),y=c.getContext('2d');c.width=c.height=112;if(!monFit(y,id,112,112)){y.scale(2,2);mon(y,id,28,46,.84/Math.max(1,SP[id].z),1,0,false,true)}x.drawImage(c,i%12*112,(i/12|0)*112);delete CUST0[id];LZ[id].p=null}return C.toDataURL('image/png')},ks);const t=path.join('/tmp','mini_'+process.pid+'.png');fs.writeFileSync(t,Buffer.from(u.split(',')[1],'base64'));execFileSync('python3',['-c','import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).save(sys.argv[2],"WEBP",quality=92,method=5,alpha_quality=100)',t,path.join(B,'mini.webp')]);fs.unlinkSync(t);mini={f:'mini.webp',h:require('crypto').createHash('md5').update(fs.readFileSync(path.join(B,'mini.webp'))).digest('hex').slice(0,8),k:ks};console.log('작은 그림',ks.length)}
fs.writeFileSync(IX,JSON.stringify({v:1,items,mini}));const keep=new Set(Object.values(items).map(o=>o.f).concat('index.json','mini.webp'));for(const f of fs.readdirSync(B))if(!keep.has(f)&&!f.startsWith('wear_'))fs.unlinkSync(path.join(B,f));
console.log('새로',n,'그대로',same,'· 모두',Object.keys(items).length,'·',Math.round(fs.readdirSync(B).reduce((a,f)=>a+fs.statSync(path.join(B,f)).size,0)/1024),'KB · 목록',Math.round(fs.statSync(IX).size/1024),'KB');await b.close()})();
