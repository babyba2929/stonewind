// playwright 를 찾아 준다 (작업 환경마다 깔린 자리가 다르다). 없으면 npm i -g playwright 뒤에 다시
const {execSync}=require('child_process');let m=null;
for(const p of ['playwright','/opt/node-tools/node_modules/playwright','/opt/npm-tools/node_modules/playwright']){try{m=require(p);break}catch(e){}}
if(!m)try{m=require(execSync('npm root -g').toString().trim()+'/playwright')}catch(e){throw new Error('playwright 가 없다: npm i -g playwright && npx playwright install chromium')}
module.exports=m;
