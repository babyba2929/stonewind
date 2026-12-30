// 할 일 3번(12-30): 뚱띠 오형제가 야생에 없는지, 다른 종이 사라지지 않았는지, 1레벨과 등급 확률, 도감 단추. 화면은 /tmp/sw/dx*.png
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v,x='')=>{console.log(v?'  좋음':'  나쁨',n,x);if(!v)bad.push(n)};
 const r=await ev(()=>{const five=['ttungtti','tongtong','ppangppang','tosil','mallang'],in5=[],sp=new Set;for(const z in MAPS){const A=MAPS[z].enc;if(!A||!A.t)continue;for(const e of[...A.t,...((V37.night||{})[z]||[])]){if(!(e[1]>0))continue;sp.add(e[0]);if(five.includes(e[0]))in5.push(z)}}
  const L=[];for(const z in MAPS){const M=MAPS[z];if(!M.enc||!M.land||M.hg||M.base38||V38.first.maps.includes(z))continue;const s=M.enc.t.reduce((a,x)=>a+x[1],0);for(const e of M.enc.t)if(e[1]>0)L.push([z,SP[e[0]].n,e[1]/s,lv1P(M,e[0]),e[0]])}
  return{in5,n:sp.size,few:L.filter(x=>x[2]<.02),many:L.filter(x=>x[2]>=.02).map(x=>x[3]),hunters:CRD.list.map((h,i)=>CRW.petOf(i)).filter(k=>five.includes(k)),gr:V38.gr1}});
 ck('다섯은 야생과 밤 짐승에 없다',!r.in5.length,r.in5.join());ck('다른 사냥꾼의 펫에도 없다',!r.hunters.length);console.log('   야생에 나오는 종',r.n);
 console.log('   귀한 것',r.few.map(x=>`${x[0]} ${x[1]} ${(x[2]*100).toFixed(1)}%→1레벨 ${x[3]*100}%`).join(' / '));
 ck('귀한 것은 20%, 라노는 5%',r.few.every(x=>x[3]==(/라노$/.test(x[1])?.05:.2)));ck('나머지는 전과 같다(5% 아래)',r.many.every(v=>v<=.05));
 const g=await ev(()=>{const o={},N=20000;for(let i=0;i<N;i++){const m=typeof lv1Gr=='function'?lv1Gr():null;if(!m)return null;o[m]=(o[m]||0)+1/N}return o});if(g)console.log('   등급',JSON.stringify(g));ck('등급의 합이 100',Object.values(r.gr).reduce((a,b)=>a+b,0)==100,JSON.stringify(r.gr));
 const q=await ev(()=>{const M=MAPS.volcano,k=S.map,b=B;S.map='volcano';let n=0,o=0;for(let i=0;i<4000;i++){const f=mk('lion_red',9);f.w=1;const x=lv1Fix(M,[f])[0];n++;if(x.lv==1)o++}S.map=k;return o/n});ck('붉은 산의 레드레오가 다섯에 한 번은 1레벨',Math.abs(q-.2)<.03,q);
 const say=await ev(()=>CRW.fact('통통케라톱스 어디서 나와?'));ck('사냥꾼도 이벤트 펫이라고 답한다',/이벤트/.test(say),say);
 await ev(()=>{winShut();dexWin('ttungtti')});await W(900);const t=await ev(()=>[...document.querySelectorAll('#win .d38 .tabs button')].map(b=>b.textContent).join());ck('도감 단추',t=='전체,이 지역,탑승,찾기',t);const a=await ev(()=>$('win').textContent);ck('포획함·못 잡음·못 만남이 없다',!/포획함|못 잡음|못 만남/.test(a));ck('뚱띠는 이벤트에서',/이벤트에서 만날 수 있다/.test(a));ck('확률이 안 보인다',!/\d%/.test(a));await p.screenshot({path:'/tmp/sw/dx0.png'});
 await ev(()=>{winShut();dexWin('lion_red')});await W(900);await p.screenshot({path:'/tmp/sw/dx1.png'});console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
