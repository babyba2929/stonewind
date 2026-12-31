/* ---------- v3.8 음악 한 번에 넣기 ----------
   고른 음악이 하나도 없으면 켰을 때 한 번 음악 창을 띄운다. 가지고 있는 파일 여러 개를 한꺼번에 고르면 이름을 보고 큰 마을, 작은 마을, 마을 밖, 싸움에 넣고, 이름으로 알 수 없는 것은 남은 자리에 넣는다.
   저장: S.fl.mu38 띄운 적 있음 */
{const s=mkEl('style');s.textContent=`#win .musbig{display:block;width:100%;min-height:50px;margin:2px 0 8px;font:400 18px/1.25 'Jua',sans-serif;color:#3a2006!important;background:linear-gradient(#ffe680,#f7b733)!important;border:2px solid #8a5a16!important;border-image:none!important;border-radius:10px;text-shadow:none}`;document.head.append(s);
 const b0=boot;boot=function(){const r=b0();if(MSL.town&&S.fl&&!S.fl.mu38&&!S.fl.gl2/* 새 게임에서는 배우지 않은 창이 켤 때 갑자기 뜨지 않게 */&&(S.bw>0||S.hero.lv>3))musOwn.then(()=>{if(Object.values(TRK.S).some(T=>T.own)){S.fl.mu38=1;return}const go=()=>{if(S.fl.mu38)return;if(mode!='map'||pending||B||!$('win').hidden||mv||(window.AQ&&AQ.on)||AUTO.on)return setTimeout(go,700);S.fl.mu38=1;save();sys(()=>musicWin(1))};setTimeout(go,1500)});return r}}
