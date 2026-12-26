const {chromium}=require('playwright');const O=__dirname+'/v2/h_',m=process.argv[2];
const V={ancho:{width:844,height:390},bajo:{width:740,height:310},giro:{width:390,height:780},panel:{width:720,height:800}}[m];
(async()=>{const b=await chromium.launch(),cx=await b.newContext({viewport:V,hasTouch:m!=='panel',isMobile:m!=='panel'}),p=await cx.newPage();p.setDefaultTimeout(6000);const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));
await p.goto('file://'+__dirname+'/../pibe/index.html');const c=a=>p.click(`[data-a="${a}"]`),shot=n=>p.screenshot({path:O+m+'_'+n+'.png'});
await p.waitForTimeout(300);await shot('0');await c('nueva');await p.fill('#nom','Dami Roldán');await p.fill('#apodo','Pulga');await shot('1');await c('sig');await shot('2');await c('sig');
for(const k of['def','gam'])for(let i=0;i<6;i++)await p.click(`[data-a=mas][data-v=${k}]`);await shot('3');await c('sig');await shot('4');await c('sig');await p.click('[data-v=racing]');await shot('5');await c('sig');await p.click('[data-v=boca]');await c('sig');await shot('6');
await p.click('[data-a=oferta] >> nth=1');await shot('7');await p.click('#okv');for(let i=0;i<4&&!(await p.$('#listo'));i++){await p.waitForTimeout(150);if(await p.$('#okv'))await p.click('#okv')}await p.fill('#da','Tano');await shot('duo');await p.click('#listo');await shot('8');
await p.click('[data-a=grupo][data-v=ent]');await shot('ent');await p.click('.volver');await p.click('[data-a=grupo][data-v=vida]');await shot('vida');await p.click('.volver');await p.click('[data-a=grupo][data-v=ent]');await p.click('[data-a=act][data-v=def]');await p.waitForTimeout(300);await shot('9');await p.click('#no');await p.click('#okv');
await p.evaluate(()=>{__juego.S.cf=95});if(await p.$('.volver'))await p.click('.volver');await c('jugar');await shot('10');await c('cancha');
const t0=Date.now();let n=0,rr={};
while(Date.now()-t0<52000&&!(await p.$('#okv'))){
 if(await p.$('[data-d]')){await shot('contra');rr._contra=1;await p.click('[data-d="1"]');continue}
 if(await p.evaluate(()=>window.__E&&__E.rep&&__E.rep.t>.6)){if(!rr._rep){rr._rep=1;await shot('rep')}await p.mouse.click(V.width/2,V.height/2);await p.waitForTimeout(60);continue}
 const s=await p.evaluate(()=>{const E=window.__E,J=E&&E.viva&&E.J;const t=document.querySelector('#rela')?.textContent;if(!J||J.fin)return{t,fin:J&&J.fin};
  const R=E.cv.getBoundingClientRect(),gir=Math.abs(R.width-E.W)>2,A=q=>gir?{x:R.right-q.y,y:R.top+q.x}:{x:R.left+q.x,y:R.top+q.y};if(J.barra)return{barra:Math.abs(J.barra.x-.5)<.09,c:A({x:E.W/2,y:E.H/2}),t};
  if(!J.pausa||J.tp<.35)return{t};const b=E.b,d=Math.hypot(b.x,b.y),m=E.libres().filter(q=>!E.adelantado(q))[0];
  let tipo=J.cor?'pase':E.quieta||d<13||J.volea?'tiro':m&&(E.presion(J.due)<2||Math.random()<.3)?'pase':'corre',q=tipo==='tiro'?E.P(0,(E.arq.y>0?-1:1)*2.4,1):tipo==='pase'?E.P(m.x,m.y,.8):E.P(b.x+3.6,b.y*.72,0);
  if(q.x<5||q.x>E.W-5||q.y<5||q.y>E.H-5){tipo='corre';q=E.P(b.x+3,b.y*.75,0)}
  return{t,tipo,b:A(E.P(b.x,b.y,.2)),g:A(q),due:J.due===E.yoE}});
 rr[s.t]=1;if(/^El DT:/.test(s.t)&&!rr._dt){rr._dt=1;await shot('dt')}if(s.fin==='gol'&&!rr._g){rr._g=1;await p.waitForTimeout(500);await shot('gol')}
 if('barra' in s){if(!rr._ba){rr._ba=1;await shot('barra')}if(s.barra)await p.mouse.click(s.c.x,s.c.y)}
 else if(s.tipo){n++;await p.mouse.move(s.b.x,s.b.y);await p.mouse.down();await p.mouse.move((s.b.x+s.g.x)/2,(s.b.y+s.g.y)/2,{steps:3});await p.mouse.move(s.g.x,s.g.y,{steps:2});if(!rr['_'+s.tipo]){rr['_'+s.tipo]=1;await shot('t_'+s.tipo)}await p.mouse.up();await p.waitForTimeout(120)}
 await p.waitForTimeout(25)}
if(!(await p.$('#okv')))er.push('partido no terminó en 46s (minuto '+await p.$eval('#min',e=>e.textContent)+')');
else{await shot('post');for(let i=0;i<9;i++){await p.waitForTimeout(150);if(await p.$('#okv'))await p.click('#okv');else if(await p.$('[data-e]')){await shot('ev');await p.click('[data-e]')}else break}
for(const t of['yo','gente','club']){await p.click(`[data-a=tab][data-v=${t}]`);await shot('v'+t)}}
console.log(m,'jugadas',n,'ERR',er,'desborde',await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,...[...document.querySelectorAll('.prox,.lado,.izq,.med')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)]),Object.keys(rr).join('|').slice(0,1800));await b.close()})().catch(e=>{console.log('FALLO',m,e.message.slice(0,400))})
