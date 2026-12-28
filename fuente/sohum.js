/* Crea una meditación So Hum como WAV: cuenco, "So" al inhalar, "Hum" al exhalar, rondas y cierre.
   La receta (parciales, envolventes y tiempos) está medida sobre el audio original de 108 respiraciones, 4 s + 6 s. */
const SOHUM=(()=>{
const R=16000,ease=x=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x)));
const SO=[1300,7000,4100,3200,850,90,55,60,45],HUM=[6400,18200,1050,420,800,1350,1450,950,400];
function voice(sec,f0,f1,amps,env){const n=Math.round(sec*R),o=new Int16Array(n);let p=0;for(let i=0;i<n;i++){const x=i/n;p+=2*Math.PI*(f0+(f1-f0)*x)/R;let v=0;for(let k=0;k<amps.length;k++)v+=amps[k]*Math.sin(p*(k+1));o[i]=v*.8*env(x)}return o}
const so=(s,t)=>voice(s,197*t,218*t,SO,x=>x<.375?Math.pow(ease(x/.375),1.2):x<.76?1:Math.pow(ease((1-x)/.24),1.3));
const hum=(s,t)=>voice(s,150*t,140.5*t,HUM,x=>x<.18?ease(x/.18):x<.57?1:Math.pow((1-x)/.43,1.8));
function bell(sec,at,t){const n=Math.round(sec*R),o=new Int16Array(n),s=Math.round(at*R);for(const[f,a,d]of[[195.7,6500,.126],[196.4,4500,.126],[541,3800,.249],[541.8,2000,.249],[1058,1800,.4],[1750,700,.67]])for(let i=s;i<n;i++){const x=(i-s)/R;o[i]+=a*Math.exp(-d*x)*Math.min(1,x*200)*Math.min(1,(n-i)/(R*1.5))*Math.sin(2*Math.PI*f*t*x)}return o}
/* o: n respiraciones, a y b segundos, t tono, bell cuenco, lead segundos de entrada */
function plan(o){const per=Math.min(27,o.n),r=Math.ceil(o.n/per),gap=o.bell?6:0,end=o.bell?r>2?36:12:4,c=o.a+o.b;return{per,r,gap,end,c,lead:o.lead,body:o.n*c+(r-1)*gap,dur:o.lead+o.n*c+(r-1)*gap+end}}
function make(o){const p=plan(o),B=[so(o.a,o.t),hum(o.b,o.t)],L=o.bell?bell(p.lead,Math.max(0,p.lead-12),o.t):new Int16Array(p.lead*R),G=o.bell?bell(p.gap,.3,o.t):null,E=o.bell?bell(12,0,o.t):new Int16Array(p.end*R),a=[L];for(let i=0;i<o.n;i++){if(i&&i%p.per===0&&G)a.push(G);a.push(...B)}for(let i=0;i<(o.bell?p.end/12:1);i++)a.push(E);
 const len=a.reduce((x,y)=>x+y.byteLength,0),h=new DataView(new ArrayBuffer(44)),w=(i,s)=>[...s].forEach((c,j)=>h.setUint8(i+j,c.charCodeAt(0)));w(0,'RIFF');h.setUint32(4,36+len,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,R,true);h.setUint32(28,R*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,len,true);return new Blob([h.buffer,...a],{type:'audio/wav'})}
/* en qué respiración va en el segundo s */
function at(o,s){const p=plan(o);s-=p.lead;if(s<0)return{k:'pre',r:0};if(s>=p.body)return{k:'end',r:p.r-1,i:o.n};const R0=p.per*p.c+p.gap,r=Math.floor(s/R0),x=s-r*R0;if(x>=p.per*p.c)return{k:'gap',r:r+1,i:(r+1)*p.per};const j=Math.floor(x/p.c),y=x-j*p.c;return{k:y<o.a?'so':'hum',x:y<o.a?y/o.a:(y-o.a)/o.b,r,i:r*p.per+j+1}}
return{plan,make,at}})();
if(typeof module!=='undefined')module.exports=SOHUM;
