/* ---------- 알 없애기 (12-27) ---------- 알은 어디서도 나오지 않는다. 상에 들어 있던 알은 스톤으로 준다: 보통 300, 귀한 알 1,000, 빛나는 알 3,000
   저장에 남아 있던 알도 켤 때 같은 값의 스톤으로 바꾸고, 쓸모가 없어진 가구 「알 둥지」는 산 값을 돌려준다. 저장의 다른 것은 건드리지 않는다 */
const NEV=[0,300,1000,3000],neOf=r=>{if(!r||!Array.isArray(r.egg))return r;const o={...r,sh:(r.sh||0)+r.egg.reduce((a,g)=>a+(NEV[g]||300),0)};delete o.egg;return o};
{const seen=new Set,go=o=>{if(!o||typeof o!='object'||seen.has(o)||o instanceof Node)return;seen.add(o);if(Array.isArray(o.egg)&&o.egg.every(g=>g>0&&g<4)){o.sh=(o.sh||0)+o.egg.reduce((a,g)=>a+NEV[g],0);delete o.egg}for(const k in o){try{go(o[k])}catch(e){}}};
 for(const k of['V34','V35','V36','V37','V38'])go(window[k]);if(V35.fboss)V35.fboss.egg=0;if(V35.egg)V35.egg.drop=0;if(HF.nest)delete HF.nest;const i=ACH.findIndex(a=>a[0]=='eg5');if(i>=0)ACH.splice(i,1)}
{const a=rwd,b=rwCells,c=gotBig,d=gotBar;rwd=function(r,...z){return a(neOf(r),...z)};rwCells=function(r,...z){return b(neOf(r),...z)};gotBig=function(r,...z){return c(neOf(r),...z)};gotBar=function(r,...z){return d(neOf(r),...z)}}
eggOK=function(){return false};
{const b0=boot;boot=function(){let n=0,t=[];try{const E=S.fl.eggs;if(Array.isArray(E)&&E.length){n=E.reduce((a,e)=>a+(NEV[e.r]||300),0);t.push(`알 ${E.length}개가 스톤 ${n.toLocaleString('en-US')}으로 바뀌었다.`)}delete S.fl.eggs;const H=S.fl.hm;if(H&&'nest'in H){if(H.nest>0){n+=2500;t.push('알 둥지는 산 값 스톤 2,500을 돌려받았다.')}delete H.nest}S.sh+=n}catch(e){}const r=b0.apply(this,arguments);if(t.length){save();hud();setTimeout(()=>toast(t.join('\n'),4200),6200)}return r}}
