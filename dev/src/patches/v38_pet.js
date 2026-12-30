/* ---------- v3.8 펫의 성장률 ----------
   성장률 등급은 네 능력치가 자라는 정도(p.g)의 평균이다: S 110% 이상, A 104%, B 96%, C 88%, 그 아래 D.
   - 레벨 1에서 만난 야생, 알, 선물은 S 부터 D 까지 모두 나온다. 레벨 2 이상의 야생은 대부분 C 와 D 이고 가끔 B 다 (WG38.cut 만큼 낮춘다). 빛나는 펫은 낮추지 않는다
   - 싸우는 동안의 야생 짐승 능력치는 바뀌지 않는다. 포획할 때만 정한다. 전부터 데리고 있던 펫도 그대로다 */
// 12-30: 전에는 V38.wild 를 읽었는데 그 이름을 야생 출현표가 쓰면서 cut 이 없어졌다. 그래서 2레벨 이상에서 잡은 펫의 성장률이 모두 NaN 이 되어 D 로 보이다가 펫 창을 한 번 열면 넷 다 1(B)로 굳었다
// low: 선물과 1레벨이 아주 낮게 나올 확률. 1레벨의 등급은 사용자가 정한 표(gr1)가 있으니 0
const WG38={cut:.115,low:0,lowCut:.14,...(window.V38&&V38.wildGrow||{})};
const wgCut=(m,d,top)=>{m.g=m.g.map(x=>+Math.max(.72,x-d).toFixed(2));if(top){const a=m.g.reduce((x,y)=>x+y)/4;if(a>=top)m.g=m.g.map(x=>+(x-(a-top)-.01).toFixed(2))}return m};
{const t0=tamed;tamed=function(t){const m=t0(t);if(t.shy)return m;if((t.lv|0)>=2)wgCut(m,WG38.cut,1.04);else if(Math.random()<WG38.low)wgCut(m,WG38.lowCut,.88);return m}}
{const g0=petGive;petGive=function(id,lv,shy){const r=g0(id,lv,shy);if(r&&!shy&&Math.random()<WG38.low)wgCut(r.m,WG38.lowCut,.88);return r}}
const GRD38={S:['최고 성장률! 아주 드물다.','#c8860a'],A:['좋은 성장률이다.','#7d349c'],B:['보통 성장률이다.','#1a5fae'],C:['조금 느리게 자란다.','#4f8a1c'],D:['느리게 자란다. 레벨이 있는 야생은 대개 이렇다.','#7c736b']};
{const e=mkEl('style');e.textContent='.grade.gD{background:#7c736b}';document.head.append(e)}
// 이름이 바뀌기 전에 잡은 빛나는 펫의 이름을 새 이름으로
{const b0=boot;boot=function(){try{for(const p of[...S.pets,...(S.box||[])])if(p.shy&&/^빛나는 /.test(p.name||'')&&SP[p.id]&&p.name!='빛나는 '+SP[p.id].n)p.name='빛나는 '+SP[p.id].n}catch(e){}return b0()}}
