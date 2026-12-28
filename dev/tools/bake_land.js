// 땅 조각을 모두 미리 그려 assets/land/ 에 둔다 (v38_tiles.js 가 쓴다). 지형(LAND)이나 바닥 무늬(ext/textures, resource-pack.json 의 textures)를 바꾼 뒤에는 꼭 다시 돌린다
// 쓰는 법: node tools/bake_land.js <게임 주소> <game 폴더> [품질 0~1]
const {chromium}=require(__dirname+'/pw.js');const fs=require('fs'),path=require('path'),cr=require('crypto');const [,,U,G,QQ]=process.argv;const md5=b=>cr.createHash('md5').update(b).digest('hex');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:932,height:430}})).newPage();p.on('pageerror',e=>console.log('ERR',String(e).slice(0,300)));
await p.addInitScript(()=>{window.VLBAKE=1;window.ENC_OFF=1;window.HERO_OFF=1});
await p.route(U+'index.html',async r=>{const res=await r.fetch();let h=await res.text();const at="window.claude?.hot?.snapshot?.(()=>S);";h=h.replace(at,"window.__e=(c,v)=>eval('('+c+')')(v);"+at);r.fulfill({response:res,body:h})});
await p.goto(U+'index.html');await p.waitForFunction(()=>window.__e&&window.__e(()=>typeof IM=='object'&&!!IM.atlas&&S.wv===1&&$('log').textContent!='그림을 불러오는 중…'),null,{timeout:40000});const ev=(f,v)=>p.evaluate(async([c,v])=>await window.__e(c,v),[f.toString(),v]);
let tv=-1;for(;;){await p.waitForTimeout(2500);const t=await ev(()=>TEXV);if(t==tv)break;tv=t}
const L=await ev(()=>{const K=new Set;for(let y=0;y<LAND.h;y++)for(let x=0;x<LAND.w;x++){if(lfl(x,y)=='s')continue;const wx=(x-y)*32,wy=(x+y)*16;for(let j=Math.floor((wy-110)/LCH);j<=Math.floor((wy+110)/LCH);j++)for(let i=Math.floor((wx-190)/LCW);i<=Math.floor((wx+190)/LCW);i++)K.add(i+','+j)}return[...K].map(k=>k.split(',').map(Number)).filter(([i,j])=>!landOps(i,j).ops.every(o=>o[0]=='f'))});
const D=path.join(G,'assets/land');fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});const P={};
for(let q=0;q<L.length;q+=40){const r=await ev(async([L,Q])=>{const o=[];for(const[i,j]of L){const c=landChunk(i,j),b=await new Promise(r=>c.toBlob(r,'image/webp',Q)),u=new Uint8Array(await b.arrayBuffer());let s='';for(let n=0;n<u.length;n+=8192)s+=String.fromCharCode(...u.subarray(n,n+8192));o.push([i,j,btoa(s)])}return o},[L.slice(q,q+40),+QQ||.8]);
 for(const[i,j,s]of r){const a=Math.floor(i/4),c=Math.floor(j/4);(P[a+','+c]=P[a+','+c]||Array(16).fill(null))[(j-c*4)*4+i-a*4]=Buffer.from(s,'base64')}}
const packs={};let sum=0;for(const k in P){const buf=Buffer.concat(P[k].filter(x=>x));sum+=buf.length;fs.writeFileSync(path.join(D,k.replace(',','_')+'.bin'),buf);packs[k]={h:md5(buf).slice(0,8),l:P[k].map(x=>x?x.length:0)}}
const[sig,tex]=await ev(()=>[lt39Sig(),EXT.tex]);const files={};for(const k in tex){const f=path.join(G,'ext',tex[k]);if(fs.existsSync(f))files[tex[k]]=md5(fs.readFileSync(f)).slice(0,8)}
fs.writeFileSync(path.join(D,'index.json'),JSON.stringify({v:1,sig,packs}));fs.writeFileSync(path.join(D,'files.json'),JSON.stringify(files));console.log('조각',L.length,'파일',Object.keys(P).length,(sum/1048576).toFixed(1)+'MB','표',sig,'무늬',Object.keys(files).length);await b.close()})();
