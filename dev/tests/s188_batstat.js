// 전투 중에 캐릭터 창에서 성장 점수를 올리고 저장한다. 바로 먹고, 전투는 끝까지 이어진다. 장비 바꾸기는 여전히 막힌다. AUTO=1 자동 전투 중에
module.exports=async(ev,p,W)=>{const bad=[],ck=(n,v)=>{console.log(v?'  좋음':'  나쁨',n);if(!v)bad.push(n)},A=+(process.env.AUTO||0);
 await ev(A=>{winShut();window.GDOFF=1;S.fl.tr='f';S.fl.f0=9;S.q=3;S.hero.lv=8;S.hero.pts=9;S.hero.a=[0,0,0,0];S.hero.ea=[0,0,10,0];S.pets=[mk('neukdae_f',8)];if(pending)pending.children[0].click();S.hero.hp=st(S.hero).mhp;for(const q of S.pets)q.hp=st(q).mhp;S.ao.bt=A;mode='map';const L=[mk('dotoram_e',8),mk('dotoram_e',8)];for(const f of L){f.w=1;f.t={hp:A?9:2,atk:.4};f.hp=st(f).mhp}window.__r=0;battle(L).then(r=>{window.__r=r||'?'})},A);await W(A?2600:2200);
 const s0=await ev(()=>st(S.hero));await ev(()=>{document.querySelector('#lkb38 [aria-label="캐릭터 보기"]').click()});await W(500);await p.screenshot({path:'/tmp/sw/bs_0.png'});
 const n=await ev(()=>[...document.querySelectorAll('#win .pm button')].filter(b=>b.getBoundingClientRect().width>10).length);ck('＋ 단추가 보인다 '+n,n==8);
 const tap=async(q,i=0)=>{const r=await ev(([q,i])=>{const b=[...document.querySelectorAll(q)][i];if(!b)return null;b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[q,i]);if(r)await p.touchscreen.tap(...r);await W(160);return!!r};
 for(let i=0;i<3;i++)await tap('#win .st38 button[aria-label="공격력 올리기"]');for(let i=0;i<3;i++)await tap('#win .st38 button[aria-label="체력 올리기"]');await p.screenshot({path:'/tmp/sw/bs_1.png'});await tap('#ptsave');await W(200);
 const s1=await ev(()=>[st(S.hero),S.hero.pts,S.hero.a.join(),!!B]);ck(`저장하면 바로 오른다 공격력 ${s0.atk}→${s1[0].atk} 체력 ${s0.mhp}→${s1[0].mhp} 남은 점수 ${s1[1]}`,s1[0].atk==s0.atk+3&&s1[0].mhp==s0.mhp+15&&s1[1]==3&&s1[3]);
 ck('기기에도 저장된다',await ev(()=>Object.values(localStorage).some(v=>/"pts":3/.test(v))||'못 봄')===true);
 const e0=await ev(()=>S.hero.wep);await tap('#win .eq1');ck('장비는 전투가 끝나야',await ev(e=>S.hero.wep==e&&!!window.LK38&&!$('lkm38').hidden,e0));
 await tap('#win .xbtn');await W(300);ck('창을 닫으면 전투로',await ev(()=>!!B&&$('win').hidden&&!window.LK38));
 for(let i=0;i<220&&!await ev(()=>window.__r);i++){await W(150);await ev(()=>{if(resShut)return resShut(1);if(!pending)return;if(B&&B.tg)return pending.children[0].click();const b=[...pending.children].find(b=>b.textContent.startsWith('공격'));(b||pending.children[0]).click()})}
 ck('전투가 끝까지 이어진다 '+await ev(()=>window.__r),await ev(()=>window.__r=='win'));console.log(bad.length?'나쁨: '+bad.join(' / '):'좋음')}
