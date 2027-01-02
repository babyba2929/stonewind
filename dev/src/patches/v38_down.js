/* ---------- 체력이 0 이면 나가떨어진다 (2027-01-01 사용자) ----------
   캐릭터, 파티원, 겨루는 사냥꾼이 쓰러질 때의 모습. 휘청 0.25초 → 쓰러짐(땅에 닿을 때 한 번 작게 튕긴다. hero5 는 튕기지 않고 화면이 흔들린다) → 누운 채로 있다. 회복되면 일어난다
   - 그림: ext/characters/<주인공>[_a1|_a2]/down.png 1280×320, 320 칸 넷(우리 편 휘청, 쓰러짐, 상대 편 휘청, 쓰러짐). 발이 서는 자리는 모든 칸의 (160, 240). 크기는 idle.png 의 256 칸과 같다. 오리기 dev/tools/art_v39/cut.py. 전투에 나온 사람 것만 받고 끝나면 비운다. 안 왔으면 전처럼 서 있다
   - 방어구의 빛깔(v38_wear.js)도 입힌다: 서 있는 그림에서 옷에 많이 쓰인 빛깔을 세어 두고, 누운 그림에서 그 빛깔인 곳만 바꾼다. 무기는 그리지 않는다
   - 이야기에 나오는 사람(hk)은 제 그림의 무릎 꿇는 모습이 따로 있다(v38_fire2.js). 여기서 건드리지 않는다
   - 전투 그리기(apply26 이 끼워 넣은 자리)에서 DN40.draw 를 먼저 묻고, 진 것으로 끝내기 전에 DN40.wait 로 누운 모습을 1초 보여 준다 */
const DN40=window.DN40=(()=>{const SRC={hero:191,hero2:188,hero3:188,hero4:188,hero5:196},IM=new Map(),T=new WeakMap,T1=250,T2=230,T3=170,LIE=1000,
 pal=u=>u.hk||u.pal&&u.pal.hk?null:u.hero?u.pal||PAL:u.id=='h38'&&u.ci>=0?CRW.palOf(u.ci):null,
 key=u=>{const p=pal(u);if(!p)return null;const L=typeof wrBy=='function'&&wrBy(p.k),k=L?L.k:p.k;return/^hero\d?(_a\d)?$/.test(k)?{id:L?L.k+'|'+L.arm:k,k,L}:null},
 // 옷의 빛깔: 서 있는 칸에서 옷(가림판 R)과 옷이 아닌 곳의 빛깔을 센다
 dye=(cv,L)=>{const m=L&&(L.a?L.a[1]:L.arm!='none'&&(wrCloth(L.arm)||{}).m);if(!m||!L.mask||!L.base||!L.base.cv)return cv;try{
  const A=new Float32Array(32768),Z=new Float32Array(32768),HD=new Float32Array(32768),P=EXT.bk&&EXT.bk['characters/'+L.k],Q=L.base,q5=(r,g,b)=>(r>>3)<<10|(g>>3)<<5|b>>3;let n=0,na=0,nn=0;
  for(let i=0;i<Q.fr.length&&n<6;i++){const f=Q.fr[i];if(!f||Q.act[i]!='idle')continue;n++;const w=f[2],h=f[3],r=P&&P.p&&P.p.fr&&P.p.fr[i],F=r&&r[2]==w&&r[3]==h?r:f,c=mkC(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(Q.cv,f[0],f[1],w,h,0,0,w,h);const d=x.getImageData(0,0,w,h).data;for(let y=0;y<h;y++)for(let X=0;X<w;X++){const k=(y*w+X)*4;if(d[k+3]<200)continue;const v=L.mask.o[(F[1]+y)*L.mask.W+F[0]+X];if(v&6)continue;const c=q5(d[k],d[k+1],d[k+2]);nn++;if(v&1){A[c]++;na++}else{Z[c]++;if(y<h*.36)HD[c]++/* 머리카락 */}}}
  const near=(H,c)=>{const r=c>>10,g=c>>5&31,b=c&31;let s=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const R=r+i,G=g+j,B=b+k;if(R<0||G<0||B<0||R>31||G>31||B>31)continue;s+=H[R<<10|G<<5|B]}return s},C=new Int8Array(32768);
  const W=cv.width,H=cv.height,o=mkC(W,H),x=o.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0);const I=x.getImageData(0,0,W,H),d=I.data,M=new Uint8Array(W*H);
  for(let k=0;k<W*H;k++){if(d[k*4+3]<60)continue;const c=q5(d[k*4],d[k*4+1],d[k*4+2]);if(!C[c]){const a=near(A,c),z=near(Z,c);C[c]=a>2&&a>z*1.2&&a>near(HD,c)*5?1:-1}if(C[c]>0)M[k]=1}
  // 외톨이 점은 둘레를 따른다
  const N=new Uint8Array(W*H);for(let y=1;y<H-1;y++)for(let X=1;X<W-1;X++){const k=y*W+X;if(d[k*4+3]<60)continue;let s=0,t=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const q=k+j*W+i;if(d[q*4+3]>60){t++;s+=M[q]}}N[k]=s*2>t?1:0}
  // 머리카락과 옷의 빛깔이 비슷해 옷을 절반도 못 찾았으면 그림 그대로 쓴다
  {let t=0,q=0;for(let k=0;k<W*H;k++)if(d[k*4+3]>200){t++;q+=N[k]}if(q/t<na/nn*.55)return cv}
  const V=[];for(let k=0;k<W*H;k+=3)if(N[k])V.push(Math.max(d[k*4],d[k*4+1],d[k*4+2]));V.sort((a,b)=>a-b);const rf=Math.max(40,V[V.length*.72|0]||160);
  for(let k=0;k<W*H;k++)if(N[k]){const s=Math.max(.16,Math.min(1.3,Math.max(d[k*4],d[k*4+1],d[k*4+2])/rf));for(let t=0;t<3;t++)d[k*4+t]=Math.min(255,m[t]*s*.82+d[k*4+t]*.18)}
  x.putImageData(I,0,0);return o}catch(e){console.warn('down',e);return cv}},
 get=u=>{const q=key(u);if(!q)return null;let I=IM.get(q.id);if(!I){I={cv:null};IM.set(q.id,I);uiImg(`${EXTD}characters/${q.k}/down.png`).then(im=>{if(!im||IM.get(q.id)!==I)return;const c=mkC(im.width,im.height);c.getContext('2d').drawImage(im,0,0);I.k=q.k;I.cv=dye(c,q.L)}).catch(()=>{})}return I.cv?I:null},
 time=u=>{const t=now();let s=T.get(u);if(!s||t-s.l>700){s={t,l:t,hit:0};T.set(u,s)}s.l=t;return s};
return{get,has:u=>!!get(u),
 // 날아갈 때: 휘청이는 칸 하나를 (0,0) 에 발을 두고 그린다 (v38_fall.js)
 pic(c,u,foe){const I=get(u);if(!I)return false;const S0=refH('h_hero')/SRC[I.k.replace(/_a\d$/,'')];c.scale(S0,S0);c.imageSmoothingEnabled=true;c.drawImage(I.cv,(foe?2:0)*320,0,320,320,-160,-240,320,320);return true},
 free(){for(const I of IM.values())if(I.cv)I.cv.width=I.cv.height=1;IM.clear()},
 // 나온 사람 것을 미리 받는다
 pre(){if(!B)return;for(const u of[S.hero,...bExU(),...B.foes])if(u.hero||u.id=='h38')get(u)},
 draw(u,x,y,tm,foe){const I=get(u);if(!I)return false;const s=time(u),e=reduce?1e5:tm-s.t,d=foe?-1:1,h5=I.k.startsWith('hero5'),S0=refH('h_hero')/SRC[I.k.replace(/_a\d$/,'')],c=e<T1?0:1,k=e<T1?e/T1:1,f=Math.min(1,Math.max(0,(e-T1)/T2)),b=Math.min(1,Math.max(0,(e-T1-T2)/T3));
  if(!u.dn40)/* 파티원도 누운 채로 남는다. 전에는 0.9초 뒤에 사라졌다 (01-02) */Object.defineProperty(u,'dn40',{value:1,enumerable:false,configurable:true});
  const X=x+d*(5*Math.sin(k*Math.PI/2)+5*f),Y=y+d*(2.4*k+2.4*f)-(c?7*f:0)-(c?(1-f*f)*13+(h5||b>=1?0:Math.sin(b*Math.PI)*5):0);
  if(f>=1&&!s.hit){s.hit=1;snd('hit');try{jDust({x:X,y:y+8},h5?10:6,h5?1:.7)}catch(e){}if(h5&&!reduce)B.shk40=tm}
  // 탄 채로 쓰러지면 펫은 서 있고 그 앞에 눕는다
  const rp=u==S.hero?B.rp:u.rm;if(rp&&rp.hp>0){CA=null;mon(g,rp.id,x,y,1.25,foe?1:-1,tm,false,false,!foe)}
  const on=rp&&rp.hp>0,px=on?X+d*(14+28*f):X,py=on?Y+4-9*(1-f):Y;
  g.save();g.fillStyle='rgba(0,0,0,.22)';const sw=c?30*(.6+.4*f):17;el(g,px,(on?y+4:y)+(c?7:0)+d*2*k,sw,c?9:7);g.translate(px,py);g.scale(S0,S0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(I.cv,(c+(foe?2:0))*320,0,320,320,-160,-240,320,320);g.restore();return true},
 // 진 것으로 넘어가기 전에 누운 모습을 잠깐 보여 준다
 async wait(u){if(!get(u))return;const s=T.get(u),t0=s?s.t:now(),all=T1+T2+T3+LIE;for(let i=0;i<40&&now()-t0<all;i++)await sleep(50)}}})();
{const b0=battle;battle=async function(...a){const t=setInterval(()=>{if(B){clearInterval(t);DN40.pre()}},120);try{return await b0.apply(this,a)}finally{clearInterval(t);setTimeout(()=>{if(!B)DN40.free()},1200)}}}
// hero5 가 쿵 넘어질 때 화면이 살짝 흔들린다
{const d0=drawBattle;drawBattle=function(tm){const k=B&&B.shk40&&!reduce?1-(tm-B.shk40)/260:0;if(!(k>0))return d0(tm);g.save();g.translate(Math.sin(tm/13)*4*k,Math.cos(tm/10)*3*k);try{d0(tm)}finally{g.restore()}}}
