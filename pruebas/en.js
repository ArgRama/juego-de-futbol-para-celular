const {chromium}=require('playwright');const O=__dirname+'/v2/e_',[,,id,tam]=process.argv;
(async()=>{const b=await chromium.launch(),gi=tam==='giro',cx=await b.newContext({viewport:gi?{width:360,height:740}:{width:844,height:390},hasTouch:gi,isMobile:gi}),p=await cx.newPage();p.setDefaultTimeout(5000);const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto('file://'+__dirname+'/../pibe/index.html');
await p.evaluate(()=>{const s=nuevo({nom:'Dami R',apodo:'Pulga',barrio:'Dock Sud',pierna:'Zurda',num:10,look:{piel:PIEL[3],pelo:PELO[0],peinado:'rulos',extra:'nada',botin:BOTINES[3]},puesto:'enganche',pts:{pas:6,gam:6},origen:'ex',hincha:'boca',sueno:'boca'});fichar(s,'lanus',0);s.nuevas=[];crearDuo(s,{nom:'Tano B',puesto:'nueve',look:lookAzar()});localStorage.setItem('pibe_v1',JSON.stringify(s))});
await p.reload();await p.click('[data-a=seguir]');await p.click("[data-a=grupo][data-v=ent]");await p.click(`[data-a=act][data-v=${id}]`);await p.waitForTimeout(250);if(!gi)await p.screenshot({path:O+id+'0.png'});await p.click('#va');
// jugador automático con reflejos imperfectos
await p.evaluate(gi=>{const P=__P,cv=P.E.cv;let lt=0,ocu=false;const G=q=>{if(!gi)return q;const R=cv.getBoundingClientRect();return{x:R.right-q.y,y:R.top+q.x}};const ev=(t,q)=>{const z=G(q);cv.dispatchEvent(new PointerEvent(t,{clientX:z.x,clientY:z.y,pointerId:9,bubbles:true}))};const er=n=>(Math.random()-.5)*n;let pie=-1;
 const f=()=>{if(!P.viva)return;const E=P.E,n=performance.now();if(P.va&&!P.esp){
  if(P.id==='def'&&!P.vu&&n-lt>900){lt=n;const z=E.P(0,P.bl[0],P.bl[1]),a=E.P(-14,0);ev('pointerdown',a);ev('pointermove',{x:(a.x+z.x)/2,y:(a.y+z.y)/2});ev('pointermove',{x:z.x+er(36),y:z.y+er(36)});ev('pointerup',z)}
  if(P.id==='gam'){const w=P.filas[P.pts.length];if(w&&w.x-P.yo.x<5&&P.ca!==w.g&&n-lt>190){lt=n;const d=w.g>P.ca?-40:40;ev('pointerdown',{x:400,y:200});ev('pointermove',{x:400,y:200+d});ev('pointerup',{x:400,y:200+d})}}
  if(P.id==='pas'&&!P.pa&&P.co.y*P.co.s>-6){const m=P.co,q=E.P(m.x+m.vx*.75,m.y+m.vy*.75+er(2.6));ev('pointerdown',q);ev('pointerup',q)}
  if(P.id==='vel'&&P.luz<=0&&n-lt>135){lt=n;pie=-pie;const q={x:pie<0?80:E.W-80,y:E.H-70};ev('pointerdown',q);ev('pointerup',q)}
  if(P.id==='fis'){if(!P.ap&&P.lv<.05){ev('pointerdown',{x:400,y:200});P.ob=P.zo+er(.16)}else if(P.ap&&P.lv>=P.ob)ev('pointerup',{x:400,y:200})}
  if(P.id==='cab'&&P.fa==='toca'&&n-lt>330){lt=n;const q=P.nodo(Math.random()<.06?0:P.sec[P.us.length],E.W,E.H);ev('pointerdown',q);ev('pointerup',q)}
 }requestAnimationFrame(f)};f()},gi);
const t0=Date.now();await p.waitForTimeout(id==='vel'?4200:id==='cab'?1900:id==='def'?700:2300);await p.screenshot({path:O+id+(gi?'g':'1')+'.png'});await p.waitForSelector('#okv',{timeout:32000});
const pm=await p.evaluate(()=>__P.pts.map(x=>+x.toFixed(2)));if(!gi)await p.screenshot({path:O+id+'2.png'});await p.click('#okv');
console.log(id,tam||'',((Date.now()-t0)/1000).toFixed(1)+'s',JSON.stringify(pm),'ratos',await p.evaluate(()=>__juego.S.ratos),'ERR',er);await b.close()})().catch(e=>console.log('FALLO',id,e.message.slice(0,300)))
