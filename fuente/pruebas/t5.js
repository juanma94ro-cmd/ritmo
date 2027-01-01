const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),O='/tmp/ritmo/';const D=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
const p=await b.newPage({viewport:{width:390,height:844}});p.setDefaultTimeout(3000);await require('./abre.js')(p);const er=[];p.on('pageerror',e=>er.push(e.message));
const S={profile:{done:true,sex:'f',horm:'no',lastPer:D(8),cyc:28,perLen:5,cond:['Ovario poliquístico'],allergy:['Lactosa'],sports:['Yoga'],have:[],birth:1996,height:165,life:'sentada',level:'medio',goal:'tono',weeks:8,start:D(8),meals:'3',country:'España',budget:'medio',upd:1},['m-'+D(0)]:{weight:64,upd:1}};
await p.addInitScript(S=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage['ritmo-v1']=JSON.stringify({S})}},S);await p.goto('file:///tmp/ritmo/src/index.html');
const R=async t=>(await p.waitForTimeout(80),console.log(t,'|',(await p.textContent('.ring>div')).replace(/\s+/g,' '),'|',(await p.textContent('.cyh .s:last-child'))));
await p.click('nav [data-v=ciclo]');await R('inicio');await p.screenshot({path:O+'k1.png',fullPage:true});
await p.click('[data-a=pedit]');await p.screenshot({path:O+'k2.png'});await p.fill('#ps',D(6));await p.fill('#pe',D(2));await p.click('[data-a=persave]');await R('movido a -6');
await p.click('[data-a=pedit]');await p.click('[data-a=padd]');await p.fill('#ps',D(36));await p.fill('#pe',D(32));await p.click('[data-a=persave]');await R('añadido -36 (30 días)');
await p.click('[data-a=pedit]');await p.click('[data-a=padd]');await p.fill('#ps',D(12));await p.click('[data-a=persave]');console.log(await p.textContent('[role=alert]'));await p.click('[data-a=close]');
await p.click('[data-a=bajo]');console.log('cerca:',await p.textContent('[role=alert]'));await p.click('[data-a=persave]');await R('hoy');await p.click('[data-a=flow][data-v="2"]');await p.click('.card [data-a=en][data-v="4"]');await p.click('.cyh [data-a=pend]');await R('terminó');
await p.click('[data-a=pedit]');await p.click('[data-a=perdel]');await R('borrado');await p.click('[data-a=undo]');await R('deshecho');
await p.locator('.card [data-a=day]').first().click();await p.screenshot({path:O+'k3.png',fullPage:true});await p.click('nav [data-v=hoy]');await p.screenshot({path:O+'k4.png',fullPage:true});
for(const w of[340,760]){await p.setViewportSize({width:w,height:800});for(const v of['ciclo','hoy']){await p.click(`nav [data-v=${v}]`);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))er.push('overflow '+w+v)}}console.log('ERR',er);await b.close()})()
