// 지도 창과 작은 지도의 그림을 게임 속 실제 지형 그대로 그려서 만든다 (assets/maps/real1~4.webp). 지형, 마을 배치, 건물 그림을 바꾼 뒤에 다시 돌린다
// 쓰는 법: node tools/bake_map.js <게임 주소> <game 폴더> [대륙 번호 1~4 …]
const {chromium}=require(__dirname+'/pw.js');const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');const [,,U,G,...only]=process.argv;
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:932,height:430}})).newPage();p.on('pageerror',e=>console.log('ERR',String(e).slice(0,300)));
await p.addInitScript(()=>{window.VLBAKE=1;window.ENC_OFF=1;window.HERO_OFF=1});
await p.route(U+'index.html',async r=>{const res=await r.fetch();let h=await res.text();const at="window.claude?.hot?.snapshot?.(()=>S);";h=h.replace(at,"window.__e=(c,v)=>eval('('+c+')')(v);"+at);r.fulfill({response:res,body:h})});
await p.goto(U+'index.html');await p.waitForFunction(()=>window.__e,null,{timeout:30000});const ev=(f,v)=>p.evaluate(async([c,v])=>await window.__e(c,v),[f.toString(),v]);
await ev(async()=>{await EXT.mp;for(const k in LZ)if(k.startsWith('o_'))await extNeed(k);reduce=true}).catch(()=>ev(async()=>{for(const k in LZ)if(k.startsWith('o_'))await extNeed(k)}));await p.waitForTimeout(3000);
for(const c of(only.length?only.map(Number):[1,2,3,4])){const t0=Date.now();
 const u=await ev(async c=>{mode='bake';const C=[0,LCA,LCB,LCC,LCD][c],Y0=[0,0,C2Y,C3Y,C4Y][c]+2;if(!C)return null;if(c>1)await loadWn('world'+c);const Q=c==1?4.5:3,K=C.K,PW=C.pic[0],PH=C.pic[1],out=document.createElement('canvas');out.width=Math.round(PW*K/Q);out.height=Math.round(PH*K/Q);const o=out.getContext('2d');o.fillStyle=C.sea;o.fillRect(0,0,out.width,out.height);
  const TW=1024,TH=512,pad=0;cv.width=TW;cv.height=TH;const M={...MAPS[zkey(...(c==1?wpt(WD.start):[0,0]))||'village']},sy=S.y;S.y=Y0;const X0=Math.floor(C.px/TW)*TW,YY=Math.floor(C.py/TH)*TH;
  for(let Y=YY;Y<C.py+PH*K;Y+=TH){for(let X=X0;X<C.px+PW*K;X+=TW){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle=C.sea;g.fillRect(0,0,TW,TH);cam.x=-X;cam.y=-Y;g.translate(-X,-Y);
    for(let j=Math.floor(Y/LCH);j<=Math.floor((Y+TH-1)/LCH);j++)for(let i=Math.floor(X/LCW);i<=Math.floor((X+TW-1)/LCW);i++){const gy=((j+.5)*LCH/16-(i+.5)*LCW/32)/2;if(gy>=0&&gy<LAND.h&&contOf(gy)!=c)continue;g.drawImage(landChunk(i,j),i*LCW,j*LCH,LCW+LOV,LCH+LOV);}
    const[x0,x1,y0,y1]=landRange(TW,TH),L=[];for(let y=Math.max(y0-2,0);y<=y1+4;y++)for(let x=Math.max(0,x0-4);x<=x1+4;x++){if(!LAND.m[y]||contOf(y)!=c)continue;const[cx,cy]=iso(x,y);if(cx<X-260||cx>X+TW+260||cy<Y-40||cy>Y+TH+330)continue;landTile(L,MAPS[zkey(x,y)]||M,x,y,cx,cy,0)}
    L.sort((a,b)=>a.d-b.d).forEach(q=>{try{q.f()}catch(e){}});o.imageSmoothingQuality='high';o.drawImage(cv,(X-C.px)/Q,(Y-C.py)/Q,TW/Q,TH/Q)}await new Promise(r=>setTimeout(r))}
  // 태고의 섬: 왼쪽 아래 모서리에 이웃 대륙 구름이 걸린다. 오른쪽 아래 바다로 덮는다
  if(c==3){const w=out.width*.17|0,h=out.height*.15|0;o.drawImage(out,out.width-w,out.height-h,w,h,0,out.height-h,w,h)}
  S.y=sy;return out.toDataURL('image/png')},c);
 if(!u){console.log('대륙 없음',c);continue}const t='/tmp/bakemap_'+c+'.png',f=path.join(G,'assets/maps/real'+c+'.webp');fs.writeFileSync(t,Buffer.from(u.split(',')[1],'base64'));
 execFileSync('python3',['-I','-c','import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB");im.save(sys.argv[2],"WEBP",quality=80,method=5);print(im.size)',t,f],{stdio:'inherit'});console.log('대륙',c,Math.round(fs.statSync(f).size/1024)+'KB',(Date.now()-t0)/1000+'초')}
await b.close()})();
