const DIRN={sw:'왼쪽 아래',s:'아래',se:'오른쪽 아래',w:'왼쪽',n:'위',e:'오른쪽',nw:'왼쪽 위',ne:'오른쪽 위','':'안 씀'};
const LAY={'2x3':['2행 3열 (여섯 방향)',['sw','s','se','w','n','e']],'2x2':['2행 2열',['sw','se','nw','ne']],'1x3':['1행 3열',['s','w','n']],'1x2':['1행 2열 (앞, 뒤)',['sw','nw']],'1x1':['한 장',['sw']]};
const ALLD=['sw','s','se','w','n','e','nw','ne'];
// 동작 이름. 등록한 동작이 없으면 오른쪽 차례대로 다른 동작을 빌려 쓴다
const ACTS={idle:'대기',walk:'걷기',run:'달리기',attack:'공격',skill:'특수 공격',hit:'피격',death:'쓰러짐',ride:'탑승',sit:'앉기',victory:'승리'};
const FALL={idle:['idle'],walk:['walk','run','idle'],run:['run','walk','idle'],attack:['attack','skill','idle'],skill:['skill','attack','idle'],hit:['hit','idle'],death:['death','hit','idle'],ride:['ride','sit','idle'],sit:['sit','ride','idle'],victory:['victory','idle']};
// 없는 방향은 가까운 방향으로 채운다. '-'가 붙으면 좌우로 뒤집어 쓴다 (뒤집기를 막은 그림은 건너뛴다)
const NEAR={sw:['sw','-se','s','w','-e'],se:['se','-sw','s','e','-w'],s:['s','sw','se'],w:['w','-e','nw','-ne','sw','-se'],e:['e','-w','ne','-nw','se','-sw'],n:['n','nw','ne','w','-e'],nw:['nw','-ne','w','-e','n'],ne:['ne','-nw','e','-w','n']};
// [칸, 뒤집기, 그 동작과 방향의 프레임 수, 실제로 쓴 동작, 칸 번호]
function frameOf(q,d,act='idle',t=0){const A=q.act||[];
 for(const a of FALL[act]||FALL.idle){if(!q.fr.some((f,i)=>f&&q.map[i]&&(A[i]||'idle')==a))continue;
  for(const t0 of[...NEAR[d]||NEAR.sw,...ALLD]){const fl=t0[0]=='-';if(fl&&q.flip===false)continue;const dd=fl?t0.slice(1):t0,ix=[];for(let i=0;i<q.fr.length;i++)if(q.fr[i]&&q.map[i]==dd&&(A[i]||'idle')==a)ix.push(i);
   if(ix.length){const i=ix[Math.max(0,Math.floor(t))%ix.length];return[q.fr[i],fl,ix.length,a,i]}}}
 const i=q.fr.findIndex(f=>f);return[q.fr[i],false,1,'idle',i]}
// 리소스 키: 짐승은 종 이름(fang), 사람은 h_이름, 건물과 자연물은 o_이름
const refH=k=>{const a=k[1]=='_'?(AT[k]||AT[k+'_stand_sw']):AT[`m_${k}_sw`];return a?a[5]/a[6]:60};
let CA=null,CAT=0; // 전투에서 지금 그리는 짐승의 동작과, 그 동작이 시작된 뒤 지난 시간(ms). 속도를 따로 정하지 않은 동작은 전투의 그 순간 길이에 맞춰 한 번 재생한다
function drawCust(c,q,id,d,x,y,k,ph,act,ti){const want=act||CA||(ph!=null?'walk':'idle'),F=q.fps||{},n0=frameOf(q,d,want,0),cnt=n0[2],a=n0[3];let t=0;
 if(cnt>1)t=ti!=null?Math.min(cnt-1,ti):(a=='walk'||a=='run')&&ph!=null?((ph%1+1)%1)*cnt:CA&&a!='idle'?Math.min(cnt-1,F[a]?CAT*F[a]/1000:CAT/(a=='death'?560:260)*cnt):performance.now()*(F[a]||(a=='idle'?3:8))/1000;
 const[f,fl,,,fi]=cnt>1?frameOf(q,d,want,t):n0;if(!f)return;
 const at=q.map[fi]||'sw',G=ph==null||a!='idle'?null:gait('c'+fi+at,q.cv,f,at,false,q.gc||(q.gc=new Map())),u=refH(id)/q.H*q.o.s;c.save();c.translate(x+q.o.dx*k*.5,y+q.o.dy*k*.5);c.scale(fl?-k*u:k*u,k*u);c.imageSmoothingEnabled=false;if(G)c.drawImage(G.cv[gf(ph)],-G.ax,-G.ay);else c.drawImage(q.cv,f[0],f[1],f[2],f[3],-f[4],-f[5],f[2],f[3]);c.restore()}
