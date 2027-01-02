/* ---------- 넓어진 땅 채우기 (2027-01-02, 할 일 0-65) ----------
   땅 여덟마다 새로 생긴 쪽에 보물상자 하나, 채집 자리 하나, 향긋풀 둘, 돌아다니는 짐승 하나. 전체 수는 전의 한 배 반 안쪽이다(쏟아지지 않게)
   전부터 있던 것의 자리와 이름(c_grass0, g_grass0 …)은 그대로다. 새것은 2, 3 을 붙인다. 발소리는 발밑의 바닥을 따른다 */
const FL65={n:0};
if(WIDE.on){
 // 지도의 부족 섬 넷: 넓어진 대륙과 겹치지 않게 빈 바다로
 for(const[k,x,y,z]of[['a',.192,.868,.66],['e',.868,.5,.6],['w',.004,.836,.8],['f',.66,.69,.78]])if(TR39[k]&&TR39[k].isl)Object.assign(TR39[k].isl,{x,y,z});
 // 새 땅에서 다른 물건과 가장 멀리 떨어진 빈 칸. 길과 바닷가 바로 옆은 뺀다
 const far=(z,s,R=9)=>{const C=zcells(z),O=LNPC.filter(n=>n.y<256&&(n.ob||n.mon)).concat(FL65.at||[]);let b=null,bd=-1;for(let i=0;i<90;i++){const q=Math.floor(lh(i,s,361)*C.length/2)*2,x=C[q],y=C[q+1];if(!WIDE.ok(x,y)||LAND.m[y][x]===4)continue;let ok=1;for(let j=-2;j<=2&&ok;j++)for(let k=-2;k<=2;k++)if(!lwalk(x+k,y+j)||zkey(x+k,y+j)!=z){ok=0;break}if(!ok)continue;let d=1e9;for(const n of O)d=Math.min(d,Math.hypot(n.x-x,n.y-y));if(d>bd){bd=d;b=[x,y]}}if(b&&bd>R){(FL65.at=FL65.at||[]).push({x:b[0],y:b[1]});return b}return null};
 const CH={grass:{sh:70,item:[['herb',2]]},lake:null,south:{sh:140,item:[['honey',1]]},jungle:{sh:160,mat:[['amber',3]]},coast:{sh:220,mat:[['shell',4]]},volcano:{sh:280,mat:[['ore',3]]},dry:{sh:400,mat:[['sandglass',3]]},highland:{sh:620,mat:[['frost',3]]}},
  ND={grass:['frond','#8fd68a'],south:['shell','#ffc6e8'],coast:['shell','#ffc6e8'],jungle:['amber','#ffb347'],volcano:['ore','#b8b0a8'],dry:['sandglass','#ffe9a8'],highland:['frost','#bfe8ff']},
  CR={grass:'leaf',jungle:'swamp',south:'dodomong_a',coast:'wavecrest',dry:'sand',highland:'fang'};let s=1;
 if(W34.ok!==false)for(const z in CH){s+=7;const rw=CH[z],a=rw&&far(z,s);if(a){addOb(`c_${z}2`,'chest','보물상자',a,function(){return chestOpen(this)},{rw,w65:1,hide(){return!!S.fl[this.v34]}});FL65.n++}
  const nd=ND[z],b=nd&&far(z,s+3);if(b){addOb(`g_${z}3`,'node','',b,function(){return nodeTake(this)},{m:nd[0],c:nd[1],z,w65:1,hide(){return!nodeOn(this)}});FL65.n++}
  const c=CR[z]&&SP[CR[z]]&&far(z,s+5,6);if(c)LCRIT.push([CR[z],c[0],c[1],s%5])}
 // 향긋풀: 전의 여섯 자리에 새 땅의 둘을 더한다
 {const h0=landSpots;landSpots=function(k){const o=h0(k);if(!MAPS[k].land||!o.length||!W5.ZT[k])return o;const C=zcells(k);for(let i=0;i<400&&o.length<8;i++){const q=Math.floor(lh(i,k.length*7+k.charCodeAt(0),371)*C.length/2)*2,x=C[q],y=C[q+1];if(!WIDE.ok(x,y)||LAND.m[y][x]===4||o.some(p=>Math.hypot(p[0]-x,p[1]-y)<14)||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!lwalk(x+a,y+b)))continue;o.push([x,y])}return o}}
 // 발소리
 {const s0=stepOn;stepOn=function(M,x,y){if(!M.land||y>=256)return s0(M,x,y);if(TN64.hid.has(y*256+x))return'wood';const f=lfl(x,y);return f=='B'?'wood':f=='P'||f=='r'||f=='v'?'stone':f=='b'?'sand':f=='p'||f=='V'||f=='D'||f=='n'?'dirt':'grass'}}}
