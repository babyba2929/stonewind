// 필드 묶음: 지도에서는 가벼운 묶음, 전투에서는 온전한 묶음, 돌아오면 다시 가벼운 묶음. 걷는 그림이 나오는지
module.exports=async(ev,p,W)=>{await ev(()=>{for(const k in{mu38:1,hcs:1,rlg:1,crt:1,hea:1,eas:1})S.fl[k]=1;S.fl.rl={g:3,t:3,p:3}});await p.waitForTimeout(2500);
const L=()=>ev(()=>Object.keys(LZ).filter(k=>k[1]!='_'&&CUST0[k]&&CUST0[k].ext).map(k=>k+(CUST0[k].lite?'*':'')).join(' '));console.log('지도',await L());
await ev(()=>{void battle([mk('sand',5),mk('fang',5),mk('ruby_frill',5)],false,{})});await p.waitForTimeout(3500);for(let i=0;i<4;i++){await p.waitForTimeout(500);await p.screenshot({path:`/tmp/sw/bt${i}.png`})}console.log('전투',await L(),await ev(()=>!!B));
for(let i=0;i<60&&await ev(()=>!!B);i++)await p.waitForTimeout(700);await p.waitForTimeout(9000);await ev(()=>{const b=document.querySelector('.gotb button');b&&b.click();if(resShut)resShut()});await p.waitForTimeout(9000);console.log('돌아옴',await L(),await ev(()=>mode));
await ev(()=>{const r=route(S.x+6,S.y+4);path=r||[]});for(let i=0;i<4;i++){await p.waitForTimeout(350);await p.screenshot({path:`/tmp/sw/wk${i}.png`})}
console.log(await ev(()=>`걷기 워커 ${AW38.off?'끔':'켬'} ${AW38.gn}묶음 ${AW38.S.toFixed(0)}MB 꼬리 ${AW38.ln} · 필드 묶음 ${FL38.made} 온전 ${FL38.full}`))}
