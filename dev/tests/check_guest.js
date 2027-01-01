// data/v38_guest.js 살펴보기(글의 원본은 docs/손님대사.js): 바꿀 줄이 본바탕에 꼭 있는지, 없는 친구가 말하거나 싸우지 않는지, 긴 줄과 긴 장면. node dev/tests/check_guest.js [보일 이야기: earth.a]
global.window={};const D=__dirname+'/../',fs=require('fs'),L=f=>{require(f);};
L(D+'../data/v38_wind2.js');L(fs.existsSync(D+'../data/v38_earth2.js')?D+'../data/v38_earth2.js':D+'docs/땅이야기.js');L(fs.existsSync(D+'../data/v38_water2.js')?D+'../data/v38_water2.js':D+'docs/물이야기.js');L(D+'../data/v38_guest.js');delete window.GS40.fire/* 글은 불손님이야기.js 에 다 있다 */;
const B={wind:window.WS40,earth:window.ES40,water:window.SS40},HOST={wind:'산들',earth:'도담',water:'윤슬'},PET={온이:'숯콩이',산들:'포롱이',도담:'콩굴이',윤슬:'물콩이'},bad=[],show=process.argv[2];
const sub=(v,a,b,c)=>Array.isArray(v)?v.flatMap(x=>x===a?(c.n++,b==null?[]:Array.isArray(b)?b:[b]):[Array.isArray(x)||x&&typeof x=='object'?sub(x,a,b,c):x]):v&&typeof v=='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x===a?(c.n++,b):sub(x,a,b,c)])):v;
const strs=v=>typeof v=='string'?[v]:Array.isArray(v)?v.flatMap(strs):v&&typeof v=='object'?Object.entries(v).filter(([k])=>!['id','ty','z','sp','k','pet','op'].includes(k)).flatMap(([,x])=>strs(x)):[];
let n=0;for(const land in window.GS40)for(const st in window.GS40[land]){const G=window.GS40[land][st],W=B[land],key=land+'.'+st,no=['온이','산들','도담','윤슬'].filter(p=>p!=HOST[land]&&!G.pals.includes(p));
 const apply=(Q,o)=>{let q=JSON.parse(JSON.stringify(Q));for(const[a,b]of o.r||[]){const c={n:0};q=sub(q,a,b,c);n++;if(c.n!=1)bad.push(`${key} ${Q.id} 바꿀 줄이 ${c.n}번: ${a}`)}for(const k in o)if(k!='r'){if(o[k]==null)delete q[k];else{q[k]=o[k];if(Array.isArray(o[k]))n+=o[k].length}}return q};
 for(const id in G.q)if(!W.list.some(q=>q.id==id))bad.push(`${key} 없는 퀘스트 ${id}`);for(const id in G.side||{})if(!W.side.some(q=>q.id==id))bad.push(`${key} 없는 작은 퀘스트 ${id}`);
 const all=[...W.list.map(q=>apply(q,G.q[q.id]||{})),...W.side.map(q=>apply(q,G.side&&G.side[q.id]||{}))],road=[...(G.road||W.road),...(G.roadAdd||[])];
 for(const q of all){for(const s of strs(q)){for(const p of no)if(s.includes(p)||s.includes(PET[p]))bad.push(`${key} ${q.id} 없는 친구(${p}): ${s}`);if(s.length>62)bad.push(`${key} ${q.id} 긴 줄 ${s.length}: ${s}`)}
  for(const k of['ask','end'])if((q[k]||[]).length>7)bad.push(`${key} ${q.id} ${k} ${q[k].length}줄`);for(const w of q.with||[])if(no.includes(w.n))bad.push(`${key} ${q.id} 함께 싸우는 ${w.n}`)}
 for(const r of road){if(!W.list.some(q=>q.id==r[0]))bad.push(`${key} 길 ${r[0]}`);for(const s of r[2])for(const p of no)if(s.includes(p)||s.includes(PET[p]))bad.push(`${key} 길 ${r[0]} 없는 친구: ${s}`)}
 if(G.last&&!/돌바람/.test(all.filter(q=>W.list.some(x=>x.id==q.id)).pop().op))bad.push(key+' 마지막인데 돌바람 배가 없다');
 if(show==key)for(const q of all){console.log(`\n[${q.id}] ${q.t} (${q.who})`);for(const k of['d','ask','to','at','mid','end','end2','after'])if(q[k])for(const s of strs(q[k]))console.log('  '+k+' '+s)}
 console.log(key,`레벨 ${G.lv.join('~')}`,'함께',G.pals.join(', '),'바꾼 퀘스트',Object.keys(G.q).length)}
console.log('바꾼 줄',n);console.log(bad.length?bad.join('\n'):'모두 좋음');
