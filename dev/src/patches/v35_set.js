/* ---------- v3.5 장비 세트: 무기, 갑옷, 장신구를 짝 맞춰 걸치면 능력이 더 붙는다 ----------
   표는 V35.sets: {k 이름표, n 이름, wep, arm, acc(목록이면 그 가운데 아무거나), two 두 개, three 세 개일 때 능력치 {h 체력, a 공격, d 방어, s 순발력}}. 세 개를 맞추면 two 대신 three 가 붙는다.
   저장은 없다. 지금 걸친 장비로 그때그때 셈한다 */
const SETS=(V35.sets||[]).filter(t=>GT.wep[t.wep]&&GT.arm[t.arm]),setAcc=t=>[].concat(t.acc||[]).filter(k=>GT.acc[k]),SETN={h:'체력',a:'공격력',d:'방어력',s:'순발력'};
const setBonTxt=b=>Object.keys(SETN).filter(k=>b&&b[k]).map(k=>`${SETN[k]} +${b[k]}`).join(' · ');
// 이 세트에서 걸친 것: [무기, 갑옷, 장신구]
const setOn=(t,h=S.hero)=>[h.wep==t.wep,h.arm==t.arm,setAcc(t).includes(h.acc)];
// 지금 붙은 세트들: 두 개 이상 맞춘 것 (서로 다른 세트 둘이 함께 붙을 수는 없다. 셋뿐이라 두 개짜리는 하나만 나온다)
const setNow=h=>{for(const t of SETS){const n=setOn(t,h).filter(Boolean).length;if(n>=2)return{t,n,b:n==3?t.three:t.two}}return null};
const setOf=(T,k)=>SETS.find(t=>T=='acc'?setAcc(t).includes(k):t[T]==k)||null;
{const s0=st;st=function(u){const s=s0(u);if(u===S.hero&&!u.vp){const q=setNow(u);if(q&&q.b){s.mhp+=q.b.h|0;s.atk+=q.b.a|0;s.def+=q.b.d|0;s.spd+=q.b.s|0}}return s}}
// 장비 창에 넣는 세트 설명 (equipWin 이 부른다): 고른 장비가 든 세트, 짝마다 가진 것과 걸친 것
function setBox(R,T,k){const t=setOf(T,k);if(!t)return;const on=setOn(t),n=on.filter(Boolean).length,have=(q,x)=>q=='acc'?S.accs.includes(x):S.eq[q].includes(x),box=mkEl('div');box.className='setbox';
 const hd=mkEl('b',`${t.n} (${n}/3)`);box.append(hd);const L=mkEl('div');[['wep',[t.wep]],['arm',[t.arm]],['acc',setAcc(t)]].forEach(([q,ks],i)=>{const own=ks.find(x=>have(q,x)),nmx=ks.length>1&&!on[i]?'신수의 장신구':GT[q][on[i]?S.hero[q]:own||ks[0]].n,e=mkEl('span',(on[i]?'● ':own?'○ ':'· ')+nmx);e.className=on[i]?'on':own?'':'no';L.append(e)});box.append(L);
 for(const[c,b]of[[2,t.two],[3,t.three]]){const p=mkEl('div',`${c}개: ${setBonTxt(b)}`);p.className=n==c?'on':'';box.append(p)}const w=setNow(S.hero);if(w&&w.t!=t){const p=mkEl('div',`지금 맞춘 세트: ${w.t.n} ${w.n}개 (${setBonTxt(w.b)})`);p.className='on';box.append(p)}R.append(box)}
{const e=document.createElement('style');e.textContent=`.setbox{margin:6px 0;padding:6px 8px;border-radius:7px;background:rgba(0,0,0,.24);font-size:13px;line-height:1.45}.setbox b{color:#ffe066}.setbox span{display:inline-block;margin-right:8px;white-space:nowrap}.setbox .on{color:#b6f28a}.setbox .no{opacity:.55}`;document.head.append(e)}
// 장비를 바꿔 세트가 맞춰지면 알린다
{const g0=gearOn;gearOn=function(T,k){const a=setNow(S.hero),r=g0(T,k),b=setNow(S.hero);if(b&&(!a||a.t!=b.t||a.n<b.n)){toast(`${b.t.n} ${b.n}개를 맞췄다! ${setBonTxt(b.b)}`,3200);if(b.n==3){S.fl['set_'+b.t.k]=1;snd('level')}}return r}}
ACH.push(['set1','멋을 아는 사냥꾼','장비 세트 하나를 세 개 모두 맞추기',()=>SETS.some(t=>S.fl['set_'+t.k])?1:0,1]);
