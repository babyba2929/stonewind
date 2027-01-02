/* ---------- 넓힌 돌바람 대륙 (2027-01-02, 할 일 0-62~0-65) ----------
   data/world45.js(dev/tools/widen45.py 가 만든다)를 첫째 대륙(0~255 줄)에 덧씌운다. 사람, 문, 볼거리를 모두 놓은 다음이라 그 자리는 하나도 바뀌지 않는다
   지금 칸이 처음 자료와 같은 데만 바꾼다: 마을을 꾸민 칸, 볼거리가 막은 칸, 물건이 선 칸은 그대로 둔다
   WIDE.ok(x,y) 는 새로 생긴 땅인지. 자료가 없으면 예전 넓이 그대로 돈다 */
const WIDE={on:false,nw:null,ok:(x,y)=>!!(WIDE.nw&&y>=0&&y<256&&x>=0&&x<256&&WIDE.nw[y*256+x])};
if(LAND&&WD&&window.WORLD45&&window.WORLD45.v===1){const W5=window.WORLD45,dec=r=>r.replace(/(\D)(\d+)/g,(m,c,n)=>c.repeat(+n)),TC={'.':0,T:1,g:2,w:3,'=':4,c:6,D:4,x:22},T=W5.T.map(dec),F=W5.F.map(dec),Z=W5.Z.map(dec),T0=WD.T.map(dec),F0=WD.F.map(dec),Z0=WD.Z.map(dec);
 try{torches37()}catch(e){} // 횃불은 넓히기 전의 땅을 보고 놓는다(자리가 그대로이게)
 WIDE.nw=new Uint8Array(65536);
 for(let y=0;y<256;y++){const m=LAND.m[y],f=LAND.F[y].split(''),z=LAND.Z[y].split('');
  for(let x=0;x<256;x++){const o=T0[y][x],n=T[y][x],base=TC[o];
   if(o=='w'&&F0[y][x]=='s'&&n!='w'||o=='w'&&F0[y][x]=='s'&&F[y][x]=='w')WIDE.nw[y*256+x]=1;
   if(o!=n&&base!=null&&m[x]===base)m[x]=TC[n];if(f[x]==F0[y][x])f[x]=F[y][x];if(z[x]==Z0[y][x])z[x]=Z[y][x]}
  LAND.F[y]=f.join('');LAND.Z[y]=z.join('')}
 WIDE.on=true;ZCELL=LREACH=ZPT=null;if(typeof LT39=='object')LT39.F=''}
