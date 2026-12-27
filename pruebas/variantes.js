// juega solo las variantes de entrenamiento. node variantes.js id,id [error 1] [atributo 45] [giro]
const {chromium}=require('playwright');const O=__dirname+'/v2/va_',[,,ids,er0='1',at='45',tam]=process.argv;
(async()=>{const b=await chromium.launch();await Promise.all(ids.split(',').map(async id=>{const gi=tam==='giro',cx=await b.newContext({viewport:gi?{width:393,height:852}:{width:852,height:393},hasTouch:gi,isMobile:gi}),p=await cx.newPage();p.setDefaultTimeout(6000);const er=[];p.on('pageerror',e=>er.push(e.stack.slice(0,300)));
try{await p.goto('file://'+__dirname+'/../pibe/index.html');
await p.evaluate(at=>{const s=nuevo({nom:'Dami R',apodo:'Pulga',barrio:'Dock Sud',pierna:'Zurda',num:10,look:{piel:PIEL[3],pelo:PELO[0],peinado:'rulos',extra:'nada',botin:BOTINES[3]},puesto:'enganche',pts:{pas:6,gam:6},origen:'ex',hincha:'boca',sueno:'boca'});fichar(s,'lanus',0);s.nuevas=[];crearDuo(s,{nom:'Tano B',puesto:'nueve',look:lookAzar()});for(const k in s.a)s.a[k]=at;localStorage.setItem('pibe_v1',JSON.stringify(s))},+at);
await p.reload();await p.click('[data-a=seguir]');await p.click("[data-a=grupo][data-v=ent]");await p.click(`[data-a=act][data-v=${id.slice(0,3)}]`);await p.click(`[data-j=${id}]`);await p.waitForTimeout(250);if(+er0===1)await p.screenshot({path:O+id+(gi?'g':'')+'0.png'});await p.click('#va');
await p.evaluate(([gi,E0])=>{const P=__P,E=P.E,cv=E.cv,er=n=>(Math.random()+Math.random()-1)*n*E0;let lt=0,ap=false,ult=null,vis=0;
 const G=q=>{if(!gi)return q;const R=cv.getBoundingClientRect();return{x:R.right-q.y,y:R.top+q.x}},ev=(t,q)=>{const z=G(q);cv.dispatchEvent(new PointerEvent(t,{clientX:z.x,clientY:z.y,pointerId:9,bubbles:true}))},tap=q=>{ev('pointerdown',q);ev('pointerup',q)},hold=(on,q={x:420,y:200})=>{if(on!==ap){ap=on;ev(on?'pointerdown':'pointerup',q)}};
 // reacciona a un cambio recién después de un rato
 const reac=(k,ms)=>{if(k!==ult){ult=k;vis=performance.now()+ms+Math.random()*110*E0}return performance.now()>vis};let plan=null;
 const f=()=>{if(!P.viva)return;const n=performance.now(),i=P.pts.length;if(P.va&&!(P.esp>0))switch(P.id){
 case'def2':if(!P.vu){if(plan?.i!==i)plan={i,t:P.T+er(.17)};if(P.tt>=plan.t){const q=E.P(0,-Math.sign(P.aq.my)*(2.1+er(1.6)),1+er(1));tap(q)}}break;
 case'def3':if(!P.vu&&P.lim<7.2&&n-lt>800){lt=n;const s=Math.sign(P.bl[0]),a=E.P(-17,0),z=E.P(0,P.bl[0],P.bl[1]),e=er(40),l=Math.hypot(z.x-a.x,z.y-a.y),B=(.2+er(.07))*l;ev('pointerdown',a);for(let k=1;k<=12;k++){const u=k/12;ev('pointermove',{x:a.x+(z.x+e-a.x)*u-s*B*4*u*(1-u),y:a.y+(z.y+er(6)-a.y)*u})}ev('pointerup',{x:z.x+e,y:z.y+er(30)})}break;
 case'gam2':{const r=P.rs[i];if(r&&r.l&&!r.d&&reac(i+'/'+r.l,230)&&n-lt>150){lt=n;const d=r.l>0?40:-40;ev('pointerdown',{x:400,y:200});ev('pointermove',{x:400,y:200+d});ev('pointerup',{x:400,y:200+d})}break}
 case'gam3':{const o=E.b;if(o.vz<0&&o.z<(P._z??=.9+er(.8))&&!P.sue){const q=E.P(o.x,o.y,o.z+.17);tap({x:q.x+er(42)-o.x*-8,y:q.y+er(30)});P._z=.9+er(.8)}break}
 case'pas2':if(!P.vi&&reac('p'+i,330)){let m=-1,k=0;P.ro5.forEach((e,j)=>{if(j===P.ten||j===P.de)return;const d=Math.min(...P.su2.map(s=>P.tramo(s.x,s.y,E.b.x,E.b.y,e.x,e.y)))+er(1.6);if(d>m){m=d;k=j}});tap(E.P(P.ro5[k].x,P.ro5[k].y,.8))}break;
 case'pas3':if(!P.pa&&P.lim<9.6){const m=P.co,o=E.b,mx=m.x+(m.mv||0)*1.4,x=o.x+(mx-o.x)*(P.PY-o.y)/(2*P.PY-o.y-m.y)+er(1.6),q=E.P(x,P.PY);ev('pointerdown',{x:400,y:250});ev('pointermove',q);if(!P._f){P._f=1;return setTimeout(()=>{ev('pointerup',q);f()},500)}ev('pointerup',q)}break;
 case'vel2':{const h=P.vs[i];if(h&&plan!==i&&h.x-P.yo.x<P.v*(.28+(P._e??=er(.2)))){plan=i;P._e=er(.2);tap({x:400,y:200})}break}
 case'vel3':if(P.vd>=0&&reac('v'+i,330)&&n-lt>200){lt=n;const l=P.lu[Math.random()<.05*E0&&P.rj>=0?P.rj:P.vd];tap(E.P(l[0],l[1],.4))}break;
 case'fis2':{const w=P.an+P.vn*.12;if(n-lt>150+Math.random()*110*E0){lt=n;const d=w>.06?-1:w<-.06?1:0;if(ap)ev('pointerup',{x:9,y:9});ap=false;if(d){ap=true;ev('pointerdown',{x:d<0?80:E.W-80,y:E.H-70})}}break}
 case'fis3':if(reac(P.fas,240))hold(!P.ag&&(P.fas==='afloja'?P.ai>.06:P.ai>.75));break;
 case'cab2':if(P.tt>0&&reac('c'+i,220))hold(i%2===0);break;
 case'cab3':if(P.fa3==='toca'&&P.tq<5.2){const l=Math.random()<.2*E0?P.ge[1]:P.li3;tap(E.P(l.x+er(3.4),l.y+er(3.4)))}break}
 requestAnimationFrame(f)};f()},[gi,+er0]);
if(+er0===1){await p.waitForTimeout({def2:2300,gam2:2200,vel2:1900,fis2:4000,cab3:900,cab2:7500}[id]||2600);await p.screenshot({path:O+id+(gi?'g':'')+'1.png'});}
await p.waitForSelector('#okv',{timeout:48000});const r=await p.evaluate(()=>({pts:__P.pts.map(x=>+x.toFixed(2)),t:document.querySelector('.sube').innerText.replace(/\s+/g,' '),r:__juego.S.rec,e:__juego.S.ejv}));
console.log(id,'err',er0,'at',at,'|',r.t,'|',JSON.stringify(r.pts),JSON.stringify(r.e),er.length?'ERR '+er:'')}catch(e){console.log('FALLO',id,e.message.slice(0,200),er,await p.evaluate(()=>JSON.stringify(__P.pts)).catch(()=>''))}await cx.close()}));await b.close()})();
