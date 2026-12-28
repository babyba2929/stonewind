/* ---------- v3.8 펫의 성장률 ----------
   성장률 등급은 네 능력치가 자라는 정도(p.g)의 평균이다: S 110% 이상, A 104%, B 96%, C 88%, 그 아래 D.
   - 레벨 1에서 만난 야생, 알, 선물은 S 부터 D 까지 모두 나온다. 레벨 2 이상의 야생은 대부분 C 와 D 이고 가끔 B 다 (V38.wild.cut 만큼 낮춘다). 빛나는 펫은 낮추지 않는다
   - 싸우는 동안의 야생 짐승 능력치는 바뀌지 않는다. 포획할 때만 정한다. 전부터 데리고 있던 펫도 그대로다 */
const WG38=window.V38&&V38.wild||{cut:.115,low:.04,lowCut:.14};
const wgCut=(m,d,top)=>{m.g=m.g.map(x=>+Math.max(.72,x-d).toFixed(2));if(top){const a=m.g.reduce((x,y)=>x+y)/4;if(a>=top)m.g=m.g.map(x=>+(x-(a-top)-.01).toFixed(2))}return m};
{const t0=tamed;tamed=function(t){const m=t0(t);if(t.shy)return m;if((t.lv|0)>=2)wgCut(m,WG38.cut,1.04);else if(Math.random()<WG38.low)wgCut(m,WG38.lowCut,.88);return m}}
{const g0=petGive;petGive=function(id,lv,shy){const r=g0(id,lv,shy);if(r&&!shy&&Math.random()<WG38.low)wgCut(r.m,WG38.lowCut,.88);return r}}
const GRD38={S:['최고 성장률! 아주 드물다.','#c2452d'],A:['좋은 성장률이다.','#a8650f'],B:['보통 성장률이다.','#17706b'],C:['조금 느리게 자란다.','#6b655a'],D:['느리게 자란다. 레벨이 있는 야생은 대개 이렇다.','#4a433b']};
{const e=mkEl('style');e.textContent='.grade.gD{background:#4a433b}';document.head.append(e)}
// 이름이 바뀌기 전에 잡은 빛나는 펫의 이름을 새 이름으로
{const b0=boot;boot=function(){try{for(const p of[...S.pets,...(S.box||[])])if(p.shy&&/^빛나는 /.test(p.name||'')&&SP[p.id]&&p.name!='빛나는 '+SP[p.id].n)p.name='빛나는 '+SP[p.id].n}catch(e){}return b0()}}
