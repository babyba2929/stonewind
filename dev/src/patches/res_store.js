const LK='stonewind-art-';
const artPack=q=>({fr:q.fr,map:q.map,act:q.act,o:q.o,H:q.H,sc:q.sc,lay:q.lay,flip:q.flip,fps:q.fps,meta:q.meta,sp:q.sp});
async function artSave(id,q){const v={v:2,png:q.cv.toDataURL('image/png'),...artPack(q)};
 try{await artTx('readwrite',s=>s.put(v,id));try{localStorage.removeItem(LK+id)}catch(e){}return true}catch(e){}
 try{localStorage.setItem(LK+id,JSON.stringify(v));return true}catch(e){return false}}
async function artDel(id){try{await artTx('readwrite',s=>s.delete(id))}catch(e){}try{localStorage.removeItem(LK+id)}catch(e){}}
async function artKeys(){let ks=[];try{ks=await artTx('readonly',s=>s.getAllKeys())}catch(e){}try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(LK))ks.push(k.slice(LK.length))}}catch(e){}return[...new Set(ks.map(String))]}
// 저장된 기록(v)과 그림(src: data URL 또는 blob URL)으로 쓸 수 있는 리소스를 만든다. 예전 기록(v1)도 그대로 읽는다
async function artUnpack(v,src){const im=new Image();await new Promise((r,x)=>{im.onload=r;im.onerror=x;im.src=src});const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0);
 return{cv,fr:v.fr,map:v.map||[],act:v.act||v.fr.map(()=>'idle'),o:Object.assign({s:1,dx:0,dy:0,seat:0},v.o),H:v.H,sc:v.sc,lay:v.lay,flip:v.flip!==false,fps:v.fps||{},meta:v.meta||{},sp:v.sp}}
const resKnown=k=>!!SP[k]||/^[ho]_/.test(k);
// 새로 등록한 펫: 능력치와 기술은 바탕 종에서 빌리고 이름, 기운, 그림만 다르다
function addSpecies(id,sp){const b=SP[sp.base];if(!b||SP[id])return!!SP[id];SP[id]={...b,n:sp.n||b.n,el:EL[sp.el]?sp.el:b.el,custom:sp.base};for(const d of ALLD)if(AT[`m_${sp.base}_${d}`])AT[`m_${id}_${d}`]=AT[`m_${sp.base}_${d}`];if(SEAT[sp.base])SEAT[id]=SEAT[sp.base];PSK[id]=PSK[sp.base]||[];return true}
async function artLoad(){for(const id of await artKeys()){let v=null;try{v=await artTx('readonly',s=>s.get(id))}catch(e){}if(!v)try{v=JSON.parse(localStorage.getItem(LK+id))}catch(e){}
 if(v&&v.png&&Array.isArray(v.fr))try{const q=await artUnpack(v,v.png);if(q.sp)addSpecies(id,q.sp);if(resKnown(id))CUST[id]=q}catch(e){}}}
const OBJN={o_house:'돌집',o_stall:'노점',o_statue:'새 석상',o_fence:'울타리',o_jar:'항아리',o_tree_g:'마을 나무',o_tree_v:'초원 나무',o_tree_c:'둥근 나무',o_tree_p:'잎 넓은 나무',o_tree_j:'밀림 나무',o_tree_n:'넓은 잎 나무',o_crag:'바위산',o_boulder:'바위',o_bush:'꽃 덤불',o_fern:'고사리',o_tuft:'풀포기'};
const resCat=k=>k=='h_hero'?'characters':k[0]=='h'&&k[1]=='_'?'npcs':k[0]=='o'&&k[1]=='_'?(['o_house','o_stall','o_statue','o_fence','o_jar'].includes(k)?'buildings':'environment'):k=='lord'?'bosses':'pets';
function resName(k){if(k=='h_hero')return'나루 (주인공)';if(k[0]=='h'&&k[1]=='_'){for(const M of Object.values(MAPS))for(const n of M.npcs)if(n.p&&'h_'+n.p.k==k)return n.n;return k}if(k[0]=='o'&&k[1]=='_')return OBJN[k]||k;return SP[k]?SP[k].n:k}
function resList(){const P=[...new Set(Object.values(MAPS).flatMap(M=>M.npcs.map(n=>n.p&&n.p.k).filter(k=>k&&k!='hero')))];return[['주인공',['h_hero']],['마을 사람',P.map(k=>'h_'+k)],['펫과 몬스터',Object.keys(SP).filter(k=>k!='lord')],['보스',['lord']],['건물과 자연물',Object.keys(OBJN).filter(k=>AT[k])]]}

/* ---------- 내보내기와 가져오기 (ZIP) ----------
 올린 그림과 설정, 진행 저장을 ZIP 한 개로 묶는다. 압축 없이 담는 단순한 ZIP이라 어디서나 풀린다. */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c}return t})();
const crc32=u=>{let c=-1;for(let i=0;i<u.length;i++)c=CRCT[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0};
function zipMake(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const f of files){const nm=enc.encode(f.name),crc=crc32(f.data),n=f.data.length,h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint32(14,crc,true);h.setUint32(18,n,true);h.setUint32(22,n,true);h.setUint16(26,nm.length,true);parts.push(new Uint8Array(h.buffer),nm,f.data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint32(16,crc,true);c.setUint32(20,n,true);c.setUint32(24,n,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+n}
 const cs=cen.reduce((s,a)=>s+a.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:'application/zip'})}
async function zipRead(buf){const u=new Uint8Array(buf),v=new DataView(buf),dec=new TextDecoder(),out={};let e=u.length-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw artErr('ZIP 파일이 아니다. 이 게임에서 내보낸 파일을 골라 주자.');
 let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true);
 for(let i=0;i<n&&v.getUint32(p,true)==0x02014b50;i++){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),nm=dec.decode(u.subarray(p+46,p+46+nl)),ds=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.subarray(ds,ds+cs);
  if(m==0)out[nm]=raw;else if(m==8&&typeof DecompressionStream=='function')out[nm]=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());p+=46+nl+xl+cl}
 return out}
async function resExport(){const files=[],enc=new TextEncoder(),man={v:1,game:'돌바람 부족',made:new Date().toISOString(),items:{}};
 for(const k in CUST){const q=CUST[k],b=await new Promise(r=>q.cv.toBlob(r,'image/png')),path=`assets/${resCat(k)}/${k}.png`;files.push({name:path,data:new Uint8Array(await b.arrayBuffer())});man.items[k]={id:resCat(k)+'/'+k,name:resName(k),file:path,...artPack(q)}}
 files.push({name:'data/custom-resources.json',data:enc.encode(JSON.stringify(man,null,1))},{name:'data/save.json',data:enc.encode(JSON.stringify(S))});
 // 게임 본체 파일도 받을 수 있으면 함께 담는다 (막힌 환경에서는 건너뛴다)
 for(const f of['index.html','data/resources.js',...Object.values(RES.sheets),...Object.values(RES.textures)])try{const r=await fetch(f);if(r.ok)files.push({name:'game/'+f,data:new Uint8Array(await r.arrayBuffer())})}catch(e){}
 files.push({name:'README.txt',data:enc.encode('돌바람 부족 리소스 백업\n\nassets/ : 개발자 메뉴에서 올린 그림 (리소스마다 한 장으로 이어 붙인 PNG)\ndata/custom-resources.json : 칸 좌표, 방향, 동작, 크기, 기준점, 출처와 사용 권한\ndata/save.json : 게임 진행 저장\ngame/ : 게임 본체 파일 (받을 수 있었던 경우만)\n\n되돌리려면 게임의 개발자 메뉴 > 리소스 관리 > 가져오기에서 이 ZIP을 고른다.\n')});
 return{blob:zipMake(files),n:Object.keys(man.items).length,game:files.some(f=>f.name=='game/index.html')}}
let noSave=false;
async function resImport(file,withSave){const z=await zipRead(await file.arrayBuffer()),dec=new TextDecoder(),mj=z['data/custom-resources.json'];if(!mj)throw artErr('이 게임에서 내보낸 ZIP이 아니다.');const man=JSON.parse(dec.decode(mj));let n=0,bad=0;
 for(const k in man.items||{}){const v=man.items[k],png=z[v.file];if(!png||!Array.isArray(v.fr)){bad++;continue}const url=URL.createObjectURL(new Blob([png],{type:'image/png'}));
  try{const q=await artUnpack(v,url);if(q.sp)addSpecies(k,q.sp);if(!resKnown(k)){bad++;continue}CUST[k]=q;await artSave(k,q);n++}catch(e){bad++}finally{URL.revokeObjectURL(url)}}
 let sv=false;if(withSave&&z['data/save.json'])try{const d=JSON.parse(dec.decode(z['data/save.json']));if(d&&d.hero){localStorage.setItem(KEY,JSON.stringify(d));noSave=sv=true}}catch(e){}
 return{n,bad,sv}}
