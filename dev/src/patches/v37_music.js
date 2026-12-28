/* ---------- v3.7 음악: 큰 마을, 작은 마을, 마을 밖, 싸움 ----------
   네 자리(V37.music.slots)에 음악을 하나씩 둔다. town 큰 마을과 그 집 안, small 작은 마을과 그 집 안, field 마을 밖, battle 싸움. 마을에서는 낮에도 밤에도 같은 음악이다.
   기본 곡 넷은 이 게임을 위해 src/music/ 의 스크립트로 새로 지은 것이다. 마을 밖의 기본 곡은 낮의 풀밭 지역(bgm 이 grass)에서만 나오고, 밀림·굴·눈밭·밤에는 전처럼 코드로 만든 가락이 나온다.
   메뉴의 「음악 바꾸기」에서 가지고 있는 음악 파일을 자리마다 고를 수 있다. 마을 밖에 고른 음악은 굴까지 모든 곳에서, 싸움에 고른 음악은 보스와 거대 보스까지 모든 싸움에서 나온다 (기본 곡은 보통 싸움에서만, 보스는 전의 가락). 고른 파일은 그 기기의 브라우저 저장소(IndexedDB stonewind-music 의 f/<자리>, {name, buf, v:2})에만 들어가고 어디로도 보내지 않는다. 진행 저장과도 따로다.
   - 풀어 놓은 음악은 크므로(1분에 20MB쯤) 지금 나오는 것과 방금(70초) 나오던 것만 메모리에 둔다. 고른 파일은 끝을 처음에 겹쳐 이어 붙이고(1.6초), 크기는 기본 음악에 맞춘다.
   - 싸움 음악은 늘 처음부터 나오고, 이기면 멈춘다. 마을 밖에 있는 동안은 미리 풀어 두어 싸움이 시작되면 바로 나온다.
   - 싸움이 끝나거나 잠깐(90초) 다른 곳에 갔다 오면 듣던 데서 이어진다. 파일을 못 읽으면 코드로 만든 가락이 나온다 */
const MU37=V37.music||{},MSL=MU37.slots||{},TRK=window.TRK={cur:'',pre:'',hush:false,S:{}};BGM.town=BGM.village;
for(const k in MSL)TRK.S[k]={k,st:0,t0:0,raw:null,buf:null,ls:0,le:0,s0:0,vol:1,name:'',own:null,src:null,g:null,at:0,off:0,left:-1e9};
const slotAt=p=>Object.keys(MSL).find(k=>(MSL[k].maps||[]).includes(p))||'';
// 집 안에서는 문 밖의 지역으로 정한다 (문 앞이 마을 바로 바깥 칸이면 나가는 곳의 이름으로)
const townSlot=()=>{const M=MAPS[S.map],e=M&&M.room&&M.exits&&M.exits[0];return e?LAND&&slotAt(zkey(e.tx,e.ty))||slotAt(e.to):slotAt(S.map)};
function inTown37(){return!!townSlot()}
// 지금 나올 자리. want: sched 가 고른 가락 이름
const musFit=(k,want)=>TRK.S[k]&&(TRK.S[k].own||(MSL[k].bgm||[]).includes(want))?k:'';
function musSlot(want){if(TRK.pre)return TRK.pre;return B?musFit('battle',want):townSlot()||musFit('field',want)}
const musDB=async(m,f)=>{const d=await new Promise((r,x)=>{const q=indexedDB.open('stonewind-music',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error);q.onblocked=()=>x(new Error('blocked'))});return new Promise((r,x)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();r(q&&q.result)};t.onerror=t.onabort=()=>{d.close();x(t.error)}})};
// 고른 파일의 이름만 먼저 읽는다. 「마을 음악」 하나만 고르던 판(v 없음)에서 고른 것은 작은 마을로 옮긴다
const musOwn=(async()=>{try{const u=await musDB('readonly',s=>s.get('town'));if(u&&u.buf&&!u.v)await musDB('readwrite',s=>{s.put({...u,v:2},'small');return s.delete('town')});for(const k in MSL){const q=await musDB('readonly',s=>s.get(k));if(q&&q.buf)TRK.S[k].own=q.name||'고른 음악'}}catch(e){}})();
const trkBase=async k=>{const r=await fetch(MSL[k].file);if(!r.ok)throw new Error('music '+r.status);return{name:'',buf:await r.arrayBuffer()}};
const trkRaw=async k=>{await musOwn;if(TRK.S[k].own)try{const u=await musDB('readonly',s=>s.get(k));if(u&&u.buf)return u}catch(e){}return trkBase(k)};
// 끝과 처음을 잇는다: 앞뒤의 조용한 곳을 빼고, 끝 X초에 처음 X초를 겹쳐 놓는다. 되풀이는 처음 X초 뒤로 돌아간다
function trkSeam(b){const n=b.length,sr=b.sampleRate,C=[];for(let i=0;i<b.numberOfChannels;i++)C.push(b.getChannelData(i));const q=i=>C.some(c=>Math.abs(c[i])>.004);let a=0,z=n-1;while(a<n&&!q(a))a+=8;while(z>a&&!q(z))z-=8;const L=z-a;if(L<sr*2)return{s0:0,ls:0,le:b.duration};const X=Math.min(Math.round(sr*1.6),L>>3);
 for(const c of C)for(let i=0;i<X;i++){const k=i/X*Math.PI/2;c[z-X+i]=c[z-X+i]*Math.cos(k)+c[a+i]*Math.sin(k)}return{s0:a/sr,ls:(a+X)/sr,le:z/sr}}
async function trkDecode(k,u){const Q=MSL[k],dec=b=>new Promise((r,x)=>{const p=AC.decodeAudioData(b,r,x);if(p&&p.then)p.then(r,x)});let b=await dec(u.buf.slice(0));const sr=b.sampleRate;
 // 긴 곡은 메모리를 아끼려고 한 줄로 합치고 6분까지만 쓴다
 if(b.duration>160){const n=Math.min(b.length,Math.round(sr*360)),o=AC.createBuffer(1,n,sr),d=o.getChannelData(0),K=b.numberOfChannels;for(let c=0;c<K;c++){const s=b.getChannelData(c);for(let i=0;i<n;i++)d[i]+=s[i]/K}b=o}
 let e=0,m=0;for(let c=0;c<b.numberOfChannels;c++){const s=b.getChannelData(c);for(let i=0;i<s.length;i+=1024){let q=0,n=0;for(let v=i;v<i+512&&v<s.length;v+=2){q+=s[v]*s[v];n++}q/=n||1;if(q>1e-5){e+=q;m++}}}
 const vol=Math.max(.2,Math.min(3,(MU37.rms||.15)/Math.max(1e-4,Math.sqrt(e/Math.max(1,m)))));return{buf:b,name:u.name,vol,...(u.name?trkSeam(b):{s0:0,ls:Q.ls||0,le:Math.min(b.duration,(Q.ls||0)+(Q.len||b.duration))})}}
async function trkLoad(T){const G=T.gen|0;T.st=1;T.t0=now();try{const u=await(T.raw||trkRaw(T.k));T.raw=null;let q;try{q=await trkDecode(T.k,u)}catch(e){if(!u.name)throw e;q=await trkDecode(T.k,await trkBase(T.k))}if((T.gen|0)!=G)return;const again=now()-T.left<9e4&&!MSL[T.k].fight;Object.assign(T,q,{st:2},again?{}:{off:q.s0})}catch(e){if((T.gen|0)!=G)return;console.warn('music',e);T.st=-1}}
function trkPos(T){const p=AC.currentTime-T.at;return p<T.le?Math.max(0,p):T.ls+(p-T.ls)%(T.le-T.ls)}
function trkStop(T,d){const s=T.src,g=T.g&&T.g.gain,t=AC.currentTime;if(!s)return;T.off=trkPos(T);T.left=now();T.src=null;const v=g.value;g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.linearRampToValueAtTime(0,t+d);try{s.stop(t+d+.05)}catch(e){}}
function trkPlay(T){const fg=MSL[T.k].fight,back=!fg&&now()-T.left<9e4,t=AC.currentTime+.04,s=AC.createBufferSource(),g=AC.createGain(),o=Math.min(back?T.off:T.s0,T.le-.05);s.buffer=T.buf;s.loop=true;s.loopStart=T.ls;s.loopEnd=T.le;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(T.vol,t+(fg?.12:back?.7:1.2));s.connect(g);g.connect(busM);s.start(t,Math.max(0,o));T.src=s;T.g=g;T.at=t-o}
// 음악 시계(sched)가 부를 때마다: 지금 자리의 음악을 켜고, 다른 것은 서서히 끈다. 오래 쉰 음악은 메모리에서 비운다
function trkTick(want){let k=musSlot(want);const t=now(),out=!TRK.pre&&!townSlot();TRK.hush=!!(k&&B&&B.won&&!TRK.pre);if(TRK.hush)k='';TRK.cur=k; // 이기면 싸움 음악을 멈추고 결과를 보는 동안 조용히 둔다
 for(const q in TRK.S){const T=TRK.S[q],on=q==k&&SO.m;if(T.src&&!on)trkStop(T,TRK.hush?.6:B||MSL[q].fight?.3:1);if(on&&!T.src){if(T.st==0)trkLoad(T);else if(T.st==2&&T.buf)trkPlay(T)}if(MSL[q].fight&&out&&SO.m&&T.st==0&&!T.src)trkLoad(T);if(!T.src&&q!=k&&!(out&&(MSL[q].fight||q=='field'))&&T.st==2&&t-T.left>7e4&&t-T.t0>7e4){T.buf=null;T.st=0}}}
// 코드로 만든 가락을 쉬게 할지: 음악이 나오는 중이거나, 읽는 중(8초까지)
const trkHush=()=>{if(TRK.hush)return true;const T=TRK.cur&&TRK.S[TRK.cur];return!!T&&(T.st==2||T.st==0||T.st==1&&now()-T.t0<8e3)};
{const b0=boot;boot=function(){const r=b0();setTimeout(()=>{try{const T=TRK.S[musSlot(bgm37(MAPS[S.map].bgm||S.map))];if(T&&T.st==0&&!T.raw){T.raw=trkRaw(T.k);T.raw.catch(()=>{})}}catch(e){}},1200);return r}}

/* ----- 음악 바꾸기 ----- */
// 파일 이름을 보고 자리를 고른다 (여러 개를 한꺼번에 골랐을 때). 모르는 이름은 아직 고르지 않은 자리에 차례로 넣는다. 이미 고른 것을 덮어쓰지는 않는다
const musGuess=n=>{n=n.normalize('NFC').toLowerCase();return/전투|싸움|배틀|결투|보스|battle|fight|boss/.test(n)?'battle':/바깥|바깟|바깧|바같|마을\s*밖|들판|필드|사냥|field|outside|wild/.test(n)?'field':/작은|평화|잔잔|일상|small/.test(n)?'small':/마을|메인|큰|town|village|main/.test(n)?'town':''};
function musPlan(L){const o={},rest=[],left=[];for(const f of L.slice(0,12)){const k=musGuess(f.name);if(MSL[k]&&!o[k])o[k]=f;else rest.push(f)}for(const f of rest){const k=Object.keys(MSL).find(k=>!o[k]&&!TRK.S[k].own);if(k)o[k]=f;else left.push(f)}return{o,left}}
async function trkSet(k,u){const T=TRK.S[k],q=await trkDecode(k,u);T.gen=(T.gen|0)+1;if(T.src)trkStop(T,.15);T.raw=null;Object.assign(T,q,{st:2,t0:now(),off:q.s0,left:-1e9,own:u.name||null})}
// first: 켰을 때 저절로 뜬 창 (한꺼번에 넣기 단추를 맨 위에 크게 둔다)
function musicWin(first){dlgOff();audio();return new Promise(res=>{let note='',busy=false,one='';const bare=n=>n.normalize('NFC').replace(/\.[a-z0-9]{2,5}$/i,''),inp=mkEl('input');inp.type='file';inp.accept='audio/*,.mp3,.m4a,.aac,.ogg,.wav';inp.id='musf';inp.setAttribute('aria-label','음악 파일');inp.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';inp.tabIndex=-1;stage.append(inp);
 if(!$('musst')){const s=mkEl('style');s.id='musst';s.textContent=`#win .mus{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:7px 2px;border-bottom:1px solid rgba(255,230,180,.18)}#win .mus b{font-size:16px}#win .mus small{font-size:12.5px;opacity:.8;margin-left:6px}#win .mus div div{font-size:14px;color:#ffe9a8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#win .mus span{display:flex;gap:6px}#win .mus button{min-width:58px;min-height:42px;padding:4px 10px}#win .mus button.on{filter:brightness(1.35)}#win .musft{display:flex;gap:8px;margin-top:9px}#win .musft button{flex:1 1 0;min-height:46px}`;document.head.append(s)}
 const shut=()=>{TRK.pre='';inp.remove();winShut();res()},pickF=k=>{one=k;inp.multiple=!k;snd('tap');inp.click()};
 inp.onchange=async()=>{const L=[...(inp.files||[])];inp.value='';if(!L.length||busy)return;const G=one?{o:{[one]:L[0]},left:[]}:musPlan(L),P=G.o,ok=[],no=[];let keep=true;busy=true;note='음악을 읽는 중…';draw();
  for(const k in P){const f=P[k];if(f.size>25e6){no.push(`「${bare(f.name)}」 25MB보다 크다`);continue}try{const u={name:f.name.slice(0,120),buf:await f.arrayBuffer(),v:2};await trkSet(k,u);ok.push(k);try{await musDB('readwrite',s=>s.put(u,k))}catch(e){keep=false}}catch(e){console.warn('music file',e);no.push(`「${bare(f.name)}」 읽을 수 없다`)}}
  if(ok.length){TRK.pre=ok[0];try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}
  note=[ok.length?ok.map(k=>MSL[k].n).join(', ')+' 음악을 바꿨다.':'',no.length?no.join(', ')+'. MP3 파일을 골라 보자.':'',G.left.length?`「${G.left.map(f=>bare(f.name)).join(', ')}」${j(bare(G.left[G.left.length-1].name),'은','는')} 이름만으로 자리를 알 수 없다. 자리마다 있는 「고르기」로 골라 주자.`:'',ok.length&&!keep?'이 브라우저에는 저장되지 않아 다시 켜면 또 골라야 한다.':''].filter(Boolean).join(' ');snd(ok.length?'level':'miss');busy=false;draw()};
 const back=async k=>{busy=true;try{await musDB('readwrite',s=>s.delete(k))}catch(e){}try{await trkSet(k,await trkBase(k));TRK.pre=k;note=`${MSL[k].n} 음악을 기본으로 되돌렸다.`}catch(e){note='기본 음악을 읽지 못했다.'}busy=false;snd('tap');draw()};
 const draw=()=>{if(!inp.isConnected)return;const w=winOpen('음악 바꾸기',1,shut),ft=mkEl('div',null,'musft'),full=(b,on)=>{if(on)b.className='go';ft.append(b);return b},n=mkEl('p',note||'고른 파일은 이 기기 안에만 저장된다. 여러 개를 한꺼번에 고르면 이름을 보고 자리를 찾아 넣는다.','note');n.setAttribute('role','status');n.style.margin='2px 48px 2px 0';w.append(n);
  if(!SO.m)full(btn('꺼 둔 배경음 켜기',()=>{SO.m=true;setSnd();draw()}));
  for(const k in MSL){const q=MSL[k],T=TRK.S[k],r=mkEl('div',null,'mus'),l=mkEl('div'),h=mkEl('b',q.n),c=mkEl('span'),nm=mkEl('div',T.own?bare(T.own):q.tn+' (기본)');l.append(h,mkEl('small',q.d),nm);nm.title=nm.textContent;
   const p=btn(TRK.pre==k?'■':'▶',()=>{TRK.pre=TRK.pre==k?'':k;draw()},busy);p.style.minWidth='44px';p.setAttribute('aria-label',`${q.n} 음악 ${TRK.pre==k?'그만 듣기':'들어 보기'}`);if(TRK.pre==k)p.className='on';c.append(p);if(T.own){const b=btn('기본',()=>back(k),busy);b.setAttribute('aria-label',q.n+' 기본 음악으로 되돌리기');c.append(b)}const b=btn('고르기',()=>pickF(k),busy);b.setAttribute('aria-label',q.n+' 음악 고르기');c.append(b);r.append(l,c);w.append(r)}
  {const b=btn('내 음악 한꺼번에 넣기 (여러 곡 선택)',()=>pickF(''),busy);b.title='파일 이름을 보고 알맞은 자리에 넣는다';b.id='musall';if(first){b.className='musbig';w.insertBefore(b,w.children[2]||null)}else full(b,1)}full(btn('닫기',shut));w.append(ft)};musOwn.then(draw);draw()})}
if(MSL.town){const box=$('menu').firstElementChild,ref=$('m7'),b=mkEl('button','음악 바꾸기');b.id='mmus';b.setAttribute('role','menuitem');b.onclick=()=>{snd('tap');menuShut();sys(musicWin)};box.insertBefore(b,ref)}
