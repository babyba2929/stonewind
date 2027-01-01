/* ---------- 탐험 화면의 단추와 정보 띠 (확정 시안 03) ----------
 위 가운데: 지역 이름과 작은 목표. 오른쪽 위: 지도 단추, 작은 지도, 메뉴. 아래 가운데: 조개와 맡은 부탁.
 오른쪽 아래: 캐릭터, 가방, 펫, 상호작용. 그 위에 탑승/내리기(탈 수 있는 동료가 앞장섰을 때)와 사냥(짐승이 사는 곳에서만).
 「자동」 칩(#auto)은 짐승이 사는 곳에서 사냥 단추 왼쪽에, 전투 중에는 명령 판 아래에 놓인다.
 전투 중에는 이 단추들을 숨기고, 명령은 오른쪽 위 명령 판(#btns)에서 고른다. */
const UIIC={atk:'icon_attack',skill:'icon_skill',spiral:'icon_skill',ride:'icon_ride',talk:'icon_talk',cap:'icon_capture',guard:'icon_guard',item:'icon_item',run:'icon_run',who:'icon_character',bag:'icon_bag',pet:'icon_pet',map:'icon_map'};
const ICO2={who:'<circle cx="16" cy="10" r="6" fill="#e8b58a" stroke="#3a2a1c" stroke-width="1.5"/><path d="M5 29c0-8 5-12 11-12s11 4 11 12z" fill="#c98a3c" stroke="#3a2a1c" stroke-width="1.5"/>',
 map:'<path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3z" fill="#e2bd84" stroke="#3a2a1c" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 5v19M20 8v19" stroke="#3a2a1c" stroke-width="1.5"/>'};
// 아이콘: 인터페이스 그림이 있으면 그 그림, 없으면 예전에 쓰던 선 그림
const ico=(k,size)=>uiIco(UIIC[k],k=='pet'?ACTI.ride:k=='bag'?ICON.item:ICO2[k]||ACTI[k]||ICON[k],size);
const HBTN=[['a0','atk','사냥'],['a2','ride','탑승'],['a3','talk','상호작용'],['b0','who','캐릭터'],['b1','bag','가방'],['b2','pet','펫']];
let actKey='';
function actUI(){if(B)return;const p=activePet(),rd=!!(S.ride||(p&&canRide(p.id))),enc=!!MAPS[S.map].enc,key=[S.ride?1:0,rd?1:0,enc?1:0,S.hero.pts>0?1:0,Object.keys(UISK).length].join();if(key==actKey)return;actKey=key;
 for(const[id,ic,t0]of HBTN){const e=$(id),t=id=='a2'&&S.ride?'내리기':t0;e.textContent='';e.append(ico(ic,id=='a0'?32:30),mkEl('span',t));e.setAttribute('aria-label',t)}
 $('a0').hidden=!enc;$('a2').hidden=!rd;const d=mkEl('i',null,'mdot');d.hidden=!(S.hero.pts>0);$('b0').append(d);$('mapB').textContent='';$('mapB').append(ico('map',30))}
function ui(){const idleM=mode==='map'&&!pending,U=$('ui'),cm=!!(B&&pending&&pending.classList.contains('cmd'));U.classList.toggle('bt',!!B);U.classList.toggle('nar',stage.clientWidth<560);U.classList.toggle('sm40',stage.clientWidth<700);U.classList.toggle('idle',idleM);U.classList.toggle('cmdm',cm);U.classList.toggle('subm',!!(B&&pending&&!cm));U.classList.toggle('enc',!!MAPS[S.map].enc);autoUI();actUI();
 if(B)$('round').textContent='ROUND '+(B.round||1);$('dx').hidden=!(pending&&!B&&(pending.children.length==1||backOpt()));
 if(idleM){dlgT='';$('dlg').hidden=true;if(skipT){skipT=false;if(skipL)toast(skipL,3600);skipL=''}}else{menuShut();$('dlg').hidden=!dlgT}}
