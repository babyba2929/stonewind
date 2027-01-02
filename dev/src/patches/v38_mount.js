/* ---------- 탄 펫의 체력, 주인을 잃은 펫 ---------- (01-02 사용자, 추가할 일 0-99, 0-100)
   탄 사람은 누구든 같은 규칙: 나(B.rp), 파티원과 이야기 친구(u.rm). 상대 사냥꾼도 rm 이 생기면 같은 길로 간다
   - 맞으면 사람과 펫이 저마다 RIDE.share 만큼 받는다(rideSplit). 피해 숫자도 저마다: 사람은 머리 위, 펫은 몸 옆에 주황
   - 막대는 사람 것 바로 아래에 같은 너비로, 앞에 발자국 그림. 나는 둘 다 숫자, 파티원은 막대 둘과 이름
   - 펫의 체력이 다 되면 그 자리에 눕고 사람은 내려서 이어 싸운다(탑승으로 오른 힘도 빠진다). 내 펫은 「대기」(p.rw9): 체력이 차도 저절로 타지 않는다. 파티원은 전투 넷에서 여섯 번을 걷고 다시 탄다
   - 사람이 날아가면 탄 펫도 함께. 사람이 누우면 펫은 그 곁에 가만히 선다
   파티원의 펫은 그 레벨 그 종의 보통 펫 하나를 만들어 두고(pm99) 전투마다 가득 찬 체력으로 쓴다. 저장하지 않는다
   주인이 누우면 그 펫은 아무것도 하지 않는다(hold100): 공격, 기술, 다굴, 반격, 꺼내기. 맞고 피하고 쓰러지는 것은 그대로. 나, 파티원, 겨루는 사냥꾼 모두 */
function mt99(u){if(!B||!u)return null;const m=u==S.hero?B.rp:u.rm;return m&&m.hp>0?m:null}
function ow99(m){if(!B||!m)return null;if(m==B.rp)return S.hero;const e=B.ex.find(e=>e.u.rm==m);return e?e.u:B.foes.find(f=>f.rm==m)||null}
const bRa=()=>[...bRp(),...B.ex.map(e=>mt99(e.u)).filter(Boolean)]; // 회복 기술이 살피는 탄 펫 모두
const PM99=new Map;
function pm99(i,id){const lv=CRW.lvOf(i),k=i+id+lv;let m=PM99.get(k);if(!m){const L=[0,1,2,3,4].map(()=>mk(id,lv));m=L[0];m.v=m.v.map((_,q)=>L.reduce((a,x)=>a+x.v[q],0)/5);m.g=[1,1,1,1];PM99.set(k,m)}m.hp=st(m).mhp;return m}
function hold100(u){if(!B||!u||u.hero||u.id=='h38')return false;if(B.pets.includes(u))return S.hero.hp<=0;const e=B.ex.find(e=>e.pet==u);if(e)return e.u.hp<=0;if(!u.mn)return false;const k=B.foes.indexOf(u),h=k<0?null:B.foes.slice(k+1).find(f=>f.id=='h38');return!!h&&h.hp<=0}
// 내리기
{const r0=rideOff;rideOff=function(m){const o=ow99(m);if(!o||o==S.hero){if(B&&m&&m.hp<=0){m.rw9=1;try{jDust(bx(S.hero),7,.8)}catch(e){}}return r0(m)}
 const b=bx(o),x=b.x,y=b.y;o.rm=null;if(o.xr){o.xs=(o.xs||0)-o.xr.spd;o.xr=null}if(m.hp<=0)FL45.down(m,x,y,now());try{jDust(b,7,.8)}catch(e){}const p=o.ci!=null&&pyP(o.ci);if(p){p[3]=0;p[4]=ri(4,6);p[5]=1}}}
// 일으키면 걷는 모습으로 (부활 반지 0-85 가 쓴다)
{const u0=FL45.up;FL45.up=function(u,hp){const m=u&&u.hero&&(u==S.hero?B&&B.rp:u.rm),r=u0(u,hp);if(r&&m){const h=m.hp;m.hp=Math.max(1,h);if(u==S.hero){S.ride=false;B.rp=null;BX.delete(m)}else{u.rm=null;if(u.xr){u.xs-=u.xr.spd;u.xr=null}}m.hp=h}return r}}
// 「대기」는 내가 다시 태우거나 내보내면 풀린다
{const h0=hud;hud=function(){if(S&&S.pets&&!B){const r=S.ride&&S.pets[S.act];if(r&&r.rw9)delete r.rw9;for(const p of S.pets)if(p.fgt&&p.rw9)delete p.rw9}return h0.apply(this,arguments)}}
