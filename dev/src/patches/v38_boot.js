/* ---------- 켤 때 덜 하기 ---------- (12-30 최적화)
   인터페이스 그림(ext/ui, 250장)은 파일을 받아 글자(data URL)로 바꾸고 점을 다 훑어 검사한 뒤 썼다. 글자로 된 그림이 메모리에 9MB 남고, 창을 열 때마다 글자에서 다시 풀었다.
   이제 파일 주소를 그대로 쓴다. 검사는 올리기 전에 한다(dev/tools/check.py). 기본 그림(assets/ui)은 ext 에 같은 것이 없을 때만 받는다 */
{const l0=extLzAll;extLzAll=function(man){EXT.ui39=man.ui;l0(man)}}
extUi=async function(){let n=0;const G=extGo();
 try{await Promise.race([EXT.mp,G]);const ui=EXT.ui39;EXT.ui39=null;
  if(ui&&typeof ui=='object'&&Array.isArray(ui.items)){const d=ui.density>=1&&ui.density<=4?ui.density:2,px=ui.pixelated!==false?1:0;
   for(const r of ui.items.slice(0,600)){const id=r&&String(r.id||''),t=UIT[id];if(!t||EXT.ui[id]||!extPath(r.file)){extWarn(`ui/${id||'(id 없음)'}: 표에 없거나, 두 번 있거나, 파일 이름이 잘못되었다 → 건너뛴다`);continue}
    if((t[0]=='p'||t[0]=='f')&&!(Array.isArray(r.slice)&&r.slice.length==4)){extWarn(`ui/${id}: slice [위, 오른쪽, 아래, 왼쪽] 이 있어야 한다 → 건너뛴다`);continue}
    const q={png:EXTD+r.file,d,px};for(const k of UIKEEP)if(r[k]!=null&&(k!='edge'||r[k]=='repeat'))q[k]=r[k];if(!(t[0]=='p'||t[0]=='f'))delete q.slice;if(t[0]!='b')delete q.hp,delete q.mp;
    for(const s of UIST)if((t[3]||'').includes(s)&&extPath(r[s]))q[s]=EXTD+r[s];if(r.source||ui.source)q.src=String(r.source||ui.source).slice(0,200);if(r.license||ui.license)q.lic=String(r.license||ui.license).slice(0,200);EXT.ui[id]=q;n++}
   if(n)await uiLoad()}
 }catch(e){try{console.warn('ext: 인터페이스 그림을 읽다 멈췄다. '+(e&&e.message||e))}catch(x){}}
 G.then(extEnd);return n};
{const i0=uiItem;uiItem=async function(id,v,d,px,def){const q=await i0(id,v,d,px,def),s=q&&def&&q.slice;if(!q&&def&&v)extWarn(`ui/${id}: ${v.png||v.file} 을 읽지 못했다`);if(s&&(s[0]+s[2]>q.h||s[1]+s[3]>q.w)){extWarn(`ui/${id}: slice 여백의 합이 그림보다 크다 → 건너뛴다`);return null}return q}}
/* 걷는 그림을 워커에 보낼 때 그 칸만 떼어 보낸다. 큰 그림판(atlas.png 1280×4389)에서 바로 떼면 칸 하나마다 그림판 전체를 새로 풀어 폰에서 0.15초씩 멈췄다 */
{const a0=awAsk;awAsk=function(src,x,y,w,h,o){if(!(src instanceof HTMLImageElement))return a0(src,x,y,w,h,o);const c=mkEl('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(src,x,y,w,h,0,0,w,h);return a0(c,0,0,w,h,o)}}
