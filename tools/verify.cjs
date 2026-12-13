const {chromium}=require('/home/hatch/workspace/tools/playwright-local/node_modules/playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1280,height:800}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [i,mode]of ['start','play','end'].entries()){
  await page.goto(`http://127.0.0.1:8080/?shot=${mode}&seed=1`);await page.waitForFunction(()=>window.__shotReady===true);
  const info=await page.evaluate(()=>{const s=window.stillwater.state;return {screen:s.screen,phase:s.phase,count:s.catches.length,total:s.total};});
  assert.equal(info.screen,mode==='start'?'title':mode==='play'?'play':'end');
  if(mode==='play'){assert.equal(info.phase,'reeling');assert.ok(info.count>=3);}
  const file=`screenshots/${i+1}-${mode}.jpg`;await page.screenshot({path:file,type:'jpeg',quality:70});assert.ok(fs.statSync(file).size<262144);console.log(file,fs.statSync(file).size,'bytes',info);
 }
 await page.goto('http://127.0.0.1:8080/?seed=1');
 await page.keyboard.press('Space');await page.keyboard.down('Space');await page.waitForTimeout(700);await page.keyboard.up('Space');
 await page.waitForFunction(()=>window.stillwater.state.phase==='bite');await page.keyboard.press('Space');
 for(let i=0;i<100;i++){
  const s=await page.evaluate(()=>{const s=window.stillwater.state;return {phase:s.phase,tension:s.tension,target:.5+Math.sin(s.reelTime*1.5)*.18};});
  if(s.phase==='caught')break;
  if(s.tension<s.target)await page.keyboard.down('Space');else await page.keyboard.up('Space');await page.waitForTimeout(100);
 }
 await page.keyboard.up('Space');assert.ok(await page.evaluate(()=>window.stillwater.state.catches.length>0));
 await page.keyboard.press('p');assert.equal(await page.evaluate(()=>window.stillwater.state.paused),true);await page.keyboard.press('p');
 await page.keyboard.press('e');assert.equal(await page.evaluate(()=>window.stillwater.state.screen),'end');
 await page.waitForTimeout(100);assert.ok(await page.evaluate(()=>Number(localStorage.getItem('stillwater-best'))>0));
 await page.keyboard.press('Space');assert.equal(await page.evaluate(()=>window.stillwater.state.catches.length),0);
 assert.deepEqual(errors,[]);console.log('PASS: real keyboard cast, bite, reel, catch, pause, sale, best score, restart; no browser errors.');await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
