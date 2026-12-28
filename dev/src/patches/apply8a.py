import re,sys
p='/mnt/project-files/game/index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    if s.count(a)!=n: sys.exit('COUNT %d for %r'%(s.count(a),a[:70]))
    s=s.replace(a,b)
# 1. sprite table out of the code
s,k=re.subn(r'IM=\{\},AT=\{.*?\};\n',lambda m:"IM={},RES=window.RES||{sheets:{},textures:{},units:{},sprites:{}},AT=RES.sprites;\n// 그림 좌표와 파일 경로는 data/resources.js 에 있다. a[7]은 그림판 이름(없으면 atlas)\nconst sheetOf=a=>IM[a[7]||'atlas'];\n",s,count=1,flags=re.S);assert k==1
rep("<script>\n{\nconst $=id","<script src=\"data/resources.js\"></script>\n<script>\n{\nconst $=id")
rep("c.drawImage(IM.atlas,a[0],a[1],a[2],a[3],-a[4]/u,-a[5]/u,a[2]/u,a[3]/u);c.restore()}","c.drawImage(sheetOf(a),a[0],a[1],a[2],a[3],-a[4]/u,-a[5]/u,a[2]/u,a[3]/u);c.restore()}")
rep("gaitA=n=>gait(n,IM.atlas,AT[n],","gaitA=n=>gait(n,sheetOf(AT[n]),AT[n],")
# 2. loader with fallback pictures
a=s[s.index(" log('그림을 불러오는 중…');const ld="):s.index("window.claude?.hot?.snapshot")]
new=""" log('그림을 불러오는 중…');const MISS=[],ld=(n,src,tex)=>new Promise(res=>{const i=new Image();i.onload=()=>{IM[n]=i;res()};i.onerror=()=>{IM[n]=tex?phTex(n):phSheet(n);MISS.push(n);res()};i.src=src});
 Promise.all([...Object.entries(RES.sheets).map(([n,src])=>ld(n,src)),...Object.entries(RES.textures).map(([n,src])=>ld(n,src,1))]).then(()=>{phFill();return Promise.race([artLoad(),new Promise(r=>setTimeout(r,4000))])}).then(()=>{$('log').textContent='';$('dlg').hidden=true;boot();warm();requestAnimationFrame(frame);if(MISS.length)setTimeout(()=>toast('그림 일부를 불러오지 못해 기본 그림으로 표시한다.',5000),600)})}
/* ---------- 기본 그림 ----------
 그림 파일을 못 불러오거나 설정에 그림이 없어도 게임은 멈추지 않고 물음표 그림으로 표시한다. */
function phDraw(x,a,b,w,h){x.fillStyle='rgba(60,50,40,.55)';x.beginPath();x.ellipse(a+w/2,b+h*.62,w*.3,h*.36,0,0,7);x.fill();x.beginPath();x.arc(a+w/2,b+h*.24,Math.min(w,h)*.2,0,7);x.fill();x.fillStyle='#fff';x.font=`bold ${Math.round(Math.min(w,h)*.42)}px sans-serif`;x.textAlign='center';x.fillText('?',a+w/2,b+h*.76)}
function phSheet(n){let w=64,h=64;const L=Object.values(AT).filter(a=>(a[7]||'atlas')==n);for(const a of L){w=Math.max(w,a[0]+a[2]);h=Math.max(h,a[1]+a[3])}const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');for(const a of L)phDraw(x,a[0],a[1],Math.min(a[2],a[4]*2),a[5]);return c}
function phTex(n){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle={grass:'#7fb24e',jungle:'#2f8a5a',dirt:'#c9ae78',sand:'#d9c592',stone:'#8a8378',cpath:'#a39a92',water:'#3f9ad6',lava:'#e2521c'}[n]||'#888';x.fillRect(0,0,64,64);return c}
// 설정에 없는 그림 이름은 가까운 그림이나 물음표 그림으로 메운다
function phFill(){const c=document.createElement('canvas');c.width=64;c.height=84;phDraw(c.getContext('2d'),0,0,64,80);IM.ph=c;const PH=[0,0,64,84,32,78,1,'ph'],put=(n,alt)=>{if(!AT[n]){AT[n]=(alt&&AT[alt])||PH;if(AT[n]==PH&&!MISSN.includes(n))MISSN.push(n)}};
 for(const id in SP){put(`m_${id}_sw`,`m_${id}_se`);put(`m_${id}_se`,`m_${id}_sw`);put(`m_${id}_nw`,`m_${id}_sw`);put(`m_${id}_ne`,`m_${id}_se`)}
 for(const k of new Set(['hero',...Object.values(MAPS).flatMap(M=>M.npcs.map(n=>n.p&&n.p.k).filter(Boolean))])){put(`h_${k}_stand_sw`,`h_${k}_stand_se`);put(`h_${k}_stand_se`,`h_${k}_stand_sw`)}
 for(const n of['o_house','o_fence','o_jar','o_statue','o_stall','o_tuft','o_boulder','o_bush','o_tree_g','o_tree_v','o_tree_c','o_tree_p','o_tree_j','o_tree_n','o_crag','o_fern'])put(n)}
const MISSN=[];
"""
s=s.replace(a,new)
open(p,'w',encoding='utf8').write(s);print('ok',len(s))
