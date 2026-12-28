/* ---------- 종 등록부 ----------
 새 펫과 몬스터를 게임 코드를 고치지 않고 데이터로 더한다. 들어오는 길은 둘이고 칸 이름은 같다.
 1) data/species.js 의 window.SPECIES.species: 게임에 기본으로 들어가는 종
 2) 리소스 패키지(resource-pack.json) 리소스의 pet 칸: 이 브라우저에 그림과 함께 등록되는 종
 칸: name, element, base(그림과 빈 값을 빌릴 종), size, stats{hp,atk,def,spd}, growth{hp,atk,def,spd}, capture, reward{xp,shells},
     skills[{name,kind,power,mp}] (차례로 Lv4, 7, 11), ride(true, false, {front:[x,y],back:[x,y]}), wild[{map,weight}], solo */
const GR1=[1,1,1,1],ALIAS=new Set();
// 기술 한 줄 [이름, 종류, 배우는 레벨, 따로 정한 값]에서 실제로 쓸 수치를 꺼낸다
const skd=q=>q[3]?{...KIND[q[1]],...q[3]}:KIND[q[1]];
// 적힌 값을 검사해 게임이 쓰는 꼴로 바꾼다. 틀린 값은 기본값으로 바꾸고 warn에 적는다
function specNorm(r,id){r=r&&typeof r=='object'?r:{};const warn=[],bk=typeof r.base=='string'&&SP[r.base]&&!SP[r.base].custom&&r.base!='lord'?r.base:'',b=bk?SP[bk]:null,
  num=(v,lo,hi,df,t)=>{if(v==null)return df;if(typeof v!='number'||!isFinite(v)){warn.push(`${t}: 숫자가 아니어서 ${df}${j(''+df,'을','를')} 쓴다.`);return df}const c=Math.max(lo,Math.min(hi,v));if(c!=v)warn.push(`${t}: ${v}${j(''+v,'은','는')} 범위(${lo}~${hi}) 밖이라 ${c}${j(''+c,'으로','로')} 맞췄다.`);return c},
  pt=(v,df,t)=>{if(v==null)return df;if(Array.isArray(v)&&v.length==2&&v.every(n=>typeof n=='number'&&isFinite(n)))return[Math.max(-1.5,Math.min(1.5,v[0])),Math.max(0,Math.min(2,v[1]))];warn.push(`${t}: [가로, 세로] 두 숫자여야 한다. 기본값을 쓴다.`);return df};
 if(r.base&&!bk)warn.push(`base "${r.base}"${j(String(r.base),'은','는')} 쓸 수 없는 종이다. 기본값으로 채운다.`);
 if(r.element&&!EL[r.element])warn.push('element는 땅, 물, 불, 바람 중 하나여야 한다.');
 const T=r.stats||{},G=r.growth||{},R=r.reward||{};if(!b&&!r.stats)warn.push('stats가 없어 기본 능력치를 쓴다.');
 const d={n:String(r.name||(b?b.n:id)).slice(0,8),base:bk,el:EL[r.element]?r.element:b?b.el:'땅',z:num(r.size,.5,2.5,b?b.z:1,'size'),
  hp:Math.round(num(T.hp,1,999,b?b.hp:24,'stats.hp')),atk:Math.round(num(T.atk,1,99,b?b.atk:10,'stats.atk')),def:Math.round(num(T.def,1,99,b?b.def:6,'stats.def')),spd:Math.round(num(T.spd,1,99,b?b.spd:7,'stats.spd')),
  gr:['hp','atk','def','spd'].map((k,i)=>num(G[k],.5,2,b&&b.gr?b.gr[i]:1,'growth.'+k)),cap:num(r.capture,0,1,b?b.cap:.3,'capture'),xp:Math.round(num(R.xp,1,999,b?b.xp:15,'reward.xp')),sh:Math.round(num(R.shells,0,999,b?b.sh:10,'reward.shells')),solo:r.solo==null?!!(b&&b.solo):!!r.solo};
 // 기술 세 개. 적지 않은 자리는 바탕 종의 기술(없으면 기본 기술)로 채운다
 const s0=b?skills({id:bk}).map(q=>[q[0],q[1],q[3]||null]):[],df=[['몸통 박치기','one',null],['거센 돌진','big',null],['울부짖기','all',null]],K=Array.isArray(r.skills)?r.skills:[];
 d.sk=[0,1,2].map(i=>{const s=K[i];if(!s||!s.name)return s0[i]||df[i];let k=s.kind;if(!KIND[k]){warn.push(`skills[${i}].kind는 ${Object.keys(KIND).join(', ')} 중 하나여야 한다. one으로 한다.`);k='one'}if(i==0&&KIND[k].h){warn.push('첫 기술은 공격 기술이어야 한다. one으로 한다.');k='one'}
  const o={};if(s.power!=null){if(KIND[k].h)o.h=num(s.power,.1,.6,KIND[k].h,`skills[${i}].power`);else o.m=num(s.power,.5,3,KIND[k].m,`skills[${i}].power`)}if(s.mp!=null)o.mp=Math.round(num(s.mp,4,20,KIND[k].mp,`skills[${i}].mp`));return[String(s.name).slice(0,12),k,Object.keys(o).length?o:null]});
 // 탑승: 적지 않으면 바탕 종을 따른다. 자리 값은 발 기준점에서 [꼬리 쪽으로, 위로] 몸 높이의 몇 배인지
 const f0=b&&SEAT[bk]||[.2,.6,0,.7],rd=r.ride;d.seat=rd===false?null:rd===true?[...f0]:rd&&typeof rd=='object'?[...pt(rd.front,[f0[0],f0[1]],'ride.front'),...pt(rd.back,[f0[2],f0[3]],'ride.back')]:b&&SEAT[bk]?[...SEAT[bk]]:null;
 d.wild=[].concat(r.wild||[]).filter(w=>{if(w&&ENC0[w.map])return true;warn.push(`wild.map은 ${Object.keys(ENC0).join(', ')} 중 하나여야 한다. 그 출현은 건너뛴다.`);return false}).map(w=>[w.map,Math.max(1,Math.min(20,+w.weight||2))]);
 return{d,warn}}
// 종을 게임에 넣는다. custom이면 이 브라우저에 등록한 종이라 지울 수 있다
function specReg(id,d,custom){const b=d.base&&SP[d.base]?SP[d.base]:null,sk=d.sk;
 SP[id]={z:d.z,n:d.n,el:d.el,hp:d.hp,atk:d.atk,def:d.def,spd:d.spd,cap:d.cap,xp:d.xp,sh:d.sh,c:b?b.c:'#b08a5e',c2:b?b.c2:'#ead4a8',f:{},sk:sk[0][0],k1:sk[0][1],o1:sk[0][2],gr:d.gr,solo:d.solo?1:0,ext:1};if(custom)SP[id].custom=d.base||'ppul';
 PSK[id]=sk.slice(1).map(s=>[s[0],s[1],s[2]]);if(d.seat)SEAT[id]=[...d.seat];else delete SEAT[id];
 // 전용 기본 그림이 없는 방향은 바탕 종의 그림을, 그것도 없으면 물음표 그림을 쓴다 (패키지로 올린 그림은 이 위에 덮인다)
 for(const dd of ALLD){const k=`m_${id}_${dd}`;if(AT[k]&&!ALIAS.has(k))continue;const a=d.base&&AT[`m_${d.base}_${dd}`];if(a){AT[k]=a;ALIAS.add(k)}else if(custom&&['sw','se','nw','ne'].includes(dd)){AT[k]=[0,0,64,84,32,78,1.4,'ph'];ALIAS.add(k)}else if(ALIAS.has(k)){delete AT[k];ALIAS.delete(k)}}
 if(!custom)for(const[m,w]of d.wild||[])if(ENC0[m]&&!ENC0[m].some(e=>e[0]==id)){ENC0[m].push([id,w]);MAPS[m].enc.t.push([id,w])}
 return true}
