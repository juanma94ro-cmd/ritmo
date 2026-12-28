const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),O='/tmp/ritmo/';
const D=n=>{const d=new Date(Date.now()-n*864e5);return d.toISOString().slice(0,10)};const er=[];
const run=async(name,back,extra={},w=390)=>{const p=await b.newPage({viewport:{width:w,height:844}});p.setDefaultTimeout(8000);p.on('pageerror',e=>er.push(name+': '+e.message));
const S={profile:{done:true,sex:'f',horm:'no',lastPer:D(back),cyc:28,perLen:5,cond:[],sports:['Yoga','Gimnasio','Running'],have:[],birth:1996,height:165,life:'sentada',level:'medio',goal:'tono',weeks:8,start:D(back>40?60:20),meals:'3',country:'España',budget:'medio',upd:1,...extra},['m-'+D(0)]:{weight:64,upd:1}};
if(extra.hist){for(const k of[back+27,back+27+31,back+27+31+29])for(let i=0;i<4;i++)S['d-'+D(k-i)]={food:[],water:0,ex:[],skip:[],feel:{per:true,fl:2,en:2,tags:['Cólicos']},upd:1};for(let i=1;i<9;i++)S['d-'+D(back+27-14-i+4)]={food:[],water:500,ex:[],skip:[],feel:{en:5},upd:1}}
await p.addInitScript(S=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage['ritmo-v1']=JSON.stringify({S})}},S);await p.goto('file:///tmp/ritmo/src/index.html');
const T=async s=>(await p.textContent(s)).replace(/\s+/g,' ').slice(0,170);
console.log(name,'|',await T('h1 + p').catch(()=>'-'),'|',(await p.$$eval('.t',x=>x[0].innerText.replace(/\s+/g,' '))));
await p.screenshot({path:O+'h-'+name+'.png',fullPage:true});const has=await p.$('nav [data-v=ciclo]');
if(has){await has.click();await p.screenshot({path:O+'c-'+name+'.png',fullPage:true});for(const v of['1','3'])await p.click(`[data-a=flow][data-v="${v}"]`);await p.click('[data-a=pend]');await p.click('[data-a=ovu]').catch(()=>{});await p.$$eval('[data-a=phv]',x=>x.length)&&await p.click('[data-a=phv][data-v="lútea"]')}
for(const v of await p.$$eval('nav button',x=>x.map(y=>y.dataset.v))){await p.click(`nav [data-v=${v}]`);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))er.push(name+' overflow '+v);if(v=='entreno')console.log('   ',await T('header+section'))}await p.close()};
await Promise.all([run('regla',1),run('folic',8),run('ovul',13,{hist:1}),run('lutea',24,{},360),run('tarde',31),run('viejo',80),run('horm',10,{horm:'si'}),run('emb',10,{cond:['Embarazo']}),run('hombre',10,{sex:'m'}),run('wide',20,{},760)]);console.log('ERR',er);await b.close()})()
