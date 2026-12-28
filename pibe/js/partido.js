// Partido por turnos: la cámara mira de frente al arco, que queda abajo en un tiempo y arriba en el otro. El tiempo se congela cuando
// el que tiene la pelota espera tu orden. Metros: línea de fondo x=0, arco de y=-3.66 a 3.66, se ataca hacia x=0.
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const Son={on:true,ctx:null,
  ini(){try{this.ctx??=new(window.AudioContext||window.webkitAudioContext)();this.ctx.resume()}catch(e){}},
  tono(f,t,tipo='sine',v=.15,f2){if(!this.on||!this.ctx)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,c.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,c.currentTime+t);g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+t)},
  ruido(t,v,fr){if(!this.on||!this.ctx)return;const c=this.ctx,b=c.createBuffer(1,c.sampleRate*t,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start()},
  patada(){this.tono(150,.12,'sine',.5,50)},silbato(){this.tono(2300,.3,'square',.04)},gol(){this.ruido(2.4,.7,700)},uh(){this.ruido(.9,.3,420)},clic(){this.tono(500,.05,'triangle',.08)},
  // cantito inventado, con bombo
  sobre(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>this.tono(f,.16,'triangle',.09),i*80))},
  canto(id=''){if(!this.on||!this.ctx)return;melodia(id).forEach((f,i)=>setTimeout(()=>{this.tono(f,.24,'triangle',.05);this.tono(f*1.5,.22,'sine',.02);if(i%2===0)this.tono(85,.16,'sine',.28,48)},i*240));this.ruido(2.6,.16,600)},
  // murmullo de la cancha mientras se juega: sube en los goles
  fondo(v){try{if(!v||!this.on||!this.ctx){this.fg?.gain.setTargetAtTime(0,this.ctx.currentTime,.2);const s=this.fs;this.fs=this.fg=null;if(s)setTimeout(()=>s.stop(),900);return}
    const c=this.ctx;if(!this.fs){const n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let u=0;for(let i=0;i<n;i++){u=u*.96+(Math.random()*2-1)*.04;d[i]=u*6*(.75+.25*Math.sin(i/n*Math.PI*4))}const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.5;g.gain.value=0;s.connect(f).connect(g).connect(c.destination);s.start();this.fs=s;this.fg=g}
    this.fb=v;this.fg.gain.setTargetAtTime(v,c.currentTime,.6)}catch(e){}},
  sube(){try{if(this.fg){const t=this.ctx.currentTime;this.fg.gain.setTargetAtTime(this.fb*3.2,t,.1);this.fg.gain.setTargetAtTime(this.fb,t+2.6,.9)}}catch(e){}},
  // la noche del barrio: grillos, un perro y cumbia de fondo
  barrio(si){clearInterval(this.bi);this.bi=null;if(!si)return;let k=0;const paso=()=>{if(!this.on||!this.ctx||document.hidden)return;k++;const r=[98,98,131,147][(k>>2)%4];[0,.36,.54].forEach((t,i)=>setTimeout(()=>this.tono(i===1?r*1.5:r,.2,'triangle',.05),t*1000));[.18,.54].forEach(t=>setTimeout(()=>this.ruido(.05,.05,5200),t*1000));if(k%3===0)[0,70,140].forEach(t=>setTimeout(()=>this.tono(4300,.04,'sine',.012),t));if(Math.random()<.07)[0,230].forEach(t=>setTimeout(()=>this.tono(430,.12,'sawtooth',.035,240),t))};this.bi=setInterval(paso,720)},
  voz:false,decir(t){if(!this.voz||!this.on||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-AR';u.rate=1.18;speechSynthesis.speak(u)}catch(e){}}};

// cada club tiene su melodía: sale siempre la misma para el mismo nombre
const melodia=id=>{let h=7;for(const x of id)h=(h*31+x.charCodeAt(0))>>>0;const E=[262,294,330,392,440,523,587],m=[],b=[0,1,2,3].map(i=>2+(h>>i*4)%4);for(const r of[0,1,0,-1])for(let i=0;i<(r===-1?2:3);i++)m.push(E[Math.max(0,Math.min(6,b[i]+r))]);return m};

const oscuro=(h,f=.75)=>{const n=parseInt(h.slice(1),16);return`rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.round(v*f)).join()})`};
const distCol=(a,b)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return Math.abs((A>>16)-(B>>16))+Math.abs((A>>8&255)-(B>>8&255))+Math.abs((A&255)-(B&255))};
// si los colores se parecen, el rival usa una alternativa que se distinga también de las franjas
function kitRival(mio,su){const C=[mio.c1,...(['bastones','mitades'].includes(mio.dib)?[mio.c2]:[])],d=c=>Math.min(...C.map(x=>distCol(x,c)));if(d(su.c1)>=170)return su;const o=['#26262e','#ffffff','#b8243a','#2456b8'].map(c=>[d(c),c]),c1=(o.find(x=>x[0]>=230)||o.sort((a,b)=>b[0]-a[0])[0])[1];return{dib:'liso',c1,c2:distCol(c1,su.c1)>120?su.c1:su.c2}}

const hip=Math.hypot;
const CARTEL={barrio:['Kiosco Lito','Gomería El Rulo','Pizzería Don Beto','Ferretería Oeste','Panadería La Esquina','Remises Sur'],primera:['Banco del Puerto','Yerba Tres Ríos','Radio Tribuna','Galletitas Rolo','Aceros Sur','Gaseosa Pampa']};
class Escena{
  constructor(cv){this.humo=[];this.piso2=[];this.matas=[];this.trapos=[];
    this.cv=cv;this.c=cv.getContext('2d');this.t=0;this.gris=0;this.foco={x:-20,y:0};this.ents=[];this.b={x:-20,y:0,z:0};
    this.mide();this.ro=new ResizeObserver(()=>this.mide());this.ro.observe(cv);this.gestos();
    this.viva=true;let a=performance.now();
    const l=n=>{if(!this.viva)return;const dt=Math.min(.04,(n-a)/1000);a=n;this.paso(dt);this.dibuja();requestAnimationFrame(l)};requestAnimationFrame(l);
  }
  cerrar(){this.viva=false;Son.fondo(0);this.ro.disconnect();removeEventListener('keydown',this.kd)}
  mide(){const d=Math.min(2,devicePixelRatio||1);this.W=this.cv.clientWidth||800;this.H=this.cv.clientHeight||360;this.cv.width=this.W*d;this.cv.height=this.H*d;this.d=d;this.vig=null;this.zoom=Math.min(this.W/29,this.H/(this.arriba?17:15.6))}
  // hacia dónde se patea en este tiempo: el mundo no cambia, la cámara se da vuelta
  lado(arriba){this.arriba=arriba;this.yaw=arriba?Math.PI/2:-Math.PI/2;this.mide()}
  esperar(s){return new Promise(r=>setTimeout(r,s*1000))}
  // si el juego está girado por CSS (celular en vertical) hay que girar también el dedo
  pt(e){const r=this.cv.getBoundingClientRect(),g=Math.abs(r.width-this.W)>2&&Math.abs(r.width-this.H)<3;return g?{x:e.clientY-r.top,y:r.right-e.clientX}:{x:e.clientX-r.left,y:e.clientY-r.top}}
  gestos(){const cv=this.cv;let id=null,ant=false; // ant: el trazo empezó antes de que se frene el tiempo
    cv.addEventListener('pointerdown',e=>{e.preventDefault();if(this.rep){if(this.rep.t>.35)this.rep.fin=1;return}const J=this.J;if(!J||J.fin)return;if(J.o.auto){J.rap=1;return}if(J.barra)return this.tocaBarra();if(id!==null&&!e.isPrimary)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}id=e.pointerId;if(J.duelo&&!J.pausa){this.amaga(this.pt(e));this.dedo=e.pointerId;if(id===null||e.isPrimary){id=null;this.traza=null}return}const q=this.pt(e),B=this.boton;if(B&&this.puede()&&q.x>B.x-8&&q.x<B.x+B.w+8&&q.y>B.y-8&&q.y<B.y+B.h+8){id=null;return this.accion({tipo:'pica',m:B.m})}ant=!J.pausa&&!J.lento&&!(J.fr>0)||J.pausa&&J.tp<.08;if(J.pausa)this.alActuar?.();this.traza=[q];
      // si el trazo nace en tu amigo, es la orden de picar hacia donde sueltes
      const m=this.picable();if(m){const M=this.P(m.x,m.y,.8),b=this.P(this.b.x,this.b.y,.2);if(hip(M.x-q.x,M.y-q.y)<34&&hip(b.x-q.x,b.y-q.y)>40)this.traza.pica=m}});
    cv.addEventListener('pointermove',e=>{if(e.pointerId===this.dedo&&this.J?.duelo?.p0)this.gesto(this.pt(e));if(e.pointerId===id&&this.traza)this.traza.push(this.pt(e))});
    cv.addEventListener('pointerup',e=>{if(e.pointerId===this.dedo){this.dedo=null;if(this.J?.duelo?.p0&&!this.J.duelo.tipo)this.fija('amague')}if(e.pointerId!==id)return;id=null;const t=this.traza;this.traza=null;if(t){t.push(this.pt(e));if(ant&&hip(t.at(-1).x-t[0].x,t.at(-1).y-t[0].y)<26)return;const J=this.J;if(J&&!J.fin&&!this.puede()&&J.pase&&!J.barra){J.cola=this.antes(t.at(-1));return}this.accion(this.intento(t))}});
    cv.addEventListener('lostpointercapture',e=>{if(e.pointerId===id){id=null;this.traza=null}});
    cv.addEventListener('pointercancel',e=>{if(e.pointerId===id){id=null;this.traza=null}});
    this.kd=e=>{const J=this.J;if(!J||J.fin)return;const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key],b=J.def?this.yoE:this.b;if(J.o.auto){J.rap=1;return}
      if(e.key===' '){e.preventDefault();if(J.duelo&&!J.pausa)this.amaga();else if(J.barra)this.tocaBarra();else if(J.pausa&&J.def)this.accion({tipo:'barre'});else if(J.pausa)this.accion({tipo:'tiro',y:-(Math.sign(this.arq.y)||1)*2.7,z:.9,cur:0})}
      else if(J.pausa&&d&&!this.quieta){e.preventDefault();const s=this.arriba?-4:4;this.accion({tipo:'corre',pts:[[b.x+d[0]*s,b.y+d[1]*s]]})}
      else if(J.pausa&&!J.def&&e.key.toLowerCase()==='p'){const m=this.libres()[0];if(m)this.accion({tipo:'pase',m})}};addEventListener('keydown',this.kd)}
  vestir(mio,su,yo,primera,ex={}){this.leido=0;this.jd=ex.duo?.jd||{};this.duoD=ex.duo||null;this.eq=ex.eq||[];this.mio=mio;this.su=kitRival(mio,su);this.yo=yo;this.primera=primera;this.lluvia=Math.random()<.22;
    this.cla=!!ex.cla;this.capi=!!ex.capi;this.tarde=Math.random()<.3&&!this.lluvia;const loc=ex.local===false?su:mio,vis=loc===mio?su:mio;this.loc=loc;
    // cada hincha: local en casi toda la tribuna, visitantes en la punta
    this.gente=Array.from({length:62},(_,i)=>{const y=-34+i*1.1+rnd(-.25,.25),v=y>19,k=v?vis:loc;return{y,x:rnd(5.1,5.7),c:Math.random()<.13?pick(['#22344c','#dfe8ec','#3a4a5c']):pick([k.c1,k.c1,k.c2]),k,p:PELO[ri(0,3)],g:Math.random()<.24?pick([k.c1,k.c2]):0,f:rnd(6),a:Math.random()<.3}});
    this.trapos=primera||ex.cla?[[-25,loc],[-9,loc],[7,loc],[24,vis]].map(([y,k])=>({y:y+rnd(-2,2),k,f:rnd(6),w:rnd(2.2,3)})):[[-8,loc]].map(([y,k])=>({y,k,f:1,w:2.2}));
    this.matas=Array.from({length:150},()=>({x:rnd(-46,1),y:rnd(-33,33),h:rnd(.14,.3),o:Math.random()<.5}))}
  // ---------- cámara ----------
  camara(){const Y=this.yaw??-Math.PI/2,I=this.inc??.56,s=Math.sin(Y),c=Math.cos(Y),si=Math.sin(I),ci=Math.cos(I),D=this.dist||95,f=this.foco;this.F=D*(this.zoom||this.W/30);
    this.f=[ci*s,ci*c,-si];this.r=[c,-s,0];this.u=[si*s,si*c,ci];this.C=[f.x-this.f[0]*D,f.y-this.f[1]*D,(f.z||0)-this.f[2]*D]}
  P(x,y,z=0){const a=x-this.C[0],b=y-this.C[1],c=z-this.C[2],f=this.f,r=this.r,u=this.u,d=Math.max(1,a*f[0]+b*f[1]+c*f[2]),k=this.F/d;return{x:this.W/2+(a*r[0]+b*r[1])*k,y:this.H/2-(a*u[0]+b*u[1]+c*u[2])*k,d,m:k}}
  rayo(sx,sy){const X=(sx-this.W/2)/this.F,Y=(this.H/2-sy)/this.F;return[0,1,2].map(i=>this.f[i]+this.r[i]*X+this.u[i]*Y)}
  piso(sx,sy){const d=this.rayo(sx,sy),t=d[2]<-.02?-this.C[2]/d[2]:80;return{x:this.C[0]+d[0]*t,y:this.C[1]+d[1]*t}}
  arcoEn(sx,sy){const d=this.rayo(sx,sy),t=-this.C[0]/d[0];return{y:this.C[1]+d[1]*t,z:this.C[2]+d[2]*t}}
  // los córners se ven de más lejos para que entren la esquina y el área
  // resorte amortiguado: arranca y frena sin tirones, y se queda quieta mientras trazás
  hacia(k,x,dt,w){const v=this.vf??={x:0,y:0};if(dt>=.5){this.foco[k]=x;v[k]=0;return}const d=this.foco[k]-x,q=(v[k]+w*d)*dt,e=Math.exp(-w*dt);v[k]=(v[k]-w*q)*e;this.foco[k]=x+(d+q)*e}
  seguir(dt){this.sg=1;if(dt<.5)dt=this.rd??dt;if(this.traza&&this.traza.length>2&&this.J?.pausa)return;const fe=this.fest,b=fe&&fe.t>.45&&!this.rep?{x:fe.e.x-3,y:fe.e.y*1.5}:this.b,k=Math.min(1,dt*3.4),cor=this.J?.cor,z=cor?Math.min(this.W/47,this.H/17):Math.min(this.W/29,this.H/(this.arriba?17:15.6));this.zoom+=(z-this.zoom)*k;if(cor){this.hacia('x',-9.5,dt,5);this.hacia('y',Math.sign(b.y)*15.5,dt,5);return this.camara()}const an=this.J?.pausa||this.rep||this.amb?0:.22,vx=cl(this.b.vx||0,-14,14)*an,vy=cl(this.b.vy||0,-14,14)*an,fx=this.amb?cl(b.x+3,-38,-9):this.arriba?cl(b.x+8.2+vx,b.x<-23?-40:-12.1,-7.5):cl(b.x+8.2+vx,b.x<-23?-40:-13.8,-9),fy=cl(b.y+vy,-26,26)*(this.amb?.9:.56);this.hacia('x',fx,dt,5.4);this.hacia('y',fy,dt,5.4);this.camara()}
  // ---------- situaciones ----------
  jug(k,x,y,mas){return{k,x,y,vx:0,vy:0,h:0,fa:rnd(6),id:ri(0,40),num:ri(2,19),cd:rnd(.1,.5),z:0,...mas}}
  ambiente(){this.J=null;this.fest=null;this.quieta=false;this.traza=null;this.gris=0;const e=[];for(let i=0;i<14;i++)e.push(this.jug(i%2?'su':'mio',rnd(-46,-8),rnd(-20,20),{ox:rnd(-44,-8),oy:rnd(-20,20)}));e.push(this.jug('arq',-1.2,0,{h:Math.PI}));this.ents=e;this.yoE=null;this.amb={a:e[0]};this.b={x:e[0].x,y:e[0].y,z:0}}
  jugar(o){if(o.tipo==='defensa')return this.defender(o); // o:{tipo,puesto,lvl,a,en,ves,x,y,cerrado,abierto,rojas,pide}
    this.amb=null;this.fest=null;this.cinta=[];this.dejo=null;const s=o.y?Math.sign(o.y):pick([-1,1]),e=this.ents=[],par=o.tipo==='libre'||o.tipo==='penal',sirvo=o.tipo==='corner'&&o.puesto!=='nueve';
    const pos=o.tipo==='corner'?(sirvo?[-.5,s*33.6]:[-9,-s*1]):o.tipo==='penal'?[-11,0]:o.tipo==='libre'?[o.x??rnd(-22,-19),o.y??rnd(-8,8)]:o.tipo==='centro'?[-12,-s*rnd(1,4)]:o.tipo==='mano'?[-22,s*rnd(1,6)]:o.tipo==='contra'?[rnd(-37,-33),s*rnd(2,9)]:o.tipo==='rebote'?[-9,s*rnd(1.5,4)]:o.tipo==='ensayada'?[-19,-s*5]:{extremo:[rnd(-22,-18),s*rnd(13,17)],nueve:[rnd(-22,-19),s*rnd(1,6)],enganche:[rnd(-22.5,-20.5),s*rnd(1,8)]}[o.puesto];
    const au=o.auto,yo=this.yoE=this.jug(au?au.k:'mio',pos[0],pos[1],{yo:au?0:1,num:this.yo.num,h:Math.atan2(-pos[1],-pos[0])});e.push(yo);
    const J=this.J={o,s,t:0,tp:0,due:yo,pausa:!au,espera:.95,fin:null,ult:null,pen:o.tipo==='penal',cor:sirvo,sinOff:o.tipo==='corner'||o.tipo==='rebote',n:{acc:0,gam:0,pas:0,tiro:0}};this.quieta=par||sirvo;this.gris=0;this.dejo=null;this.arq=this.jug('arq',-.9,pos[1]*.08,{h:Math.PI});e.push(this.arq);
    this.b={x:pos[0]+.6,y:pos[1],z:0,vx:0,vy:0,vz:0};
    const M=(x,y,tx,ty)=>{const m=this.jug('mio',x,y,{tx,ty,pique:tx-x>2.5});e.push(m);return m},D=(x,y,mk)=>{const d=this.jug('su',x,y,{mk,h:Math.PI});e.push(d);return d};
    if(o.tipo==='penal'){for(const y of[-9,-4,6,10]){(y%4?M(-17.5,y,-17,y):D(-17.5,y))}}
    else if(o.tipo==='corner'){const l=[[-13,-s*4,-6.5,-s*3],[-14,s*3,-6,s*2],[-11,-s*8,-7,-s*6],[-16,s*0,-10,s*0]];for(const[x,y,tx,ty]of l.slice(sirvo?0:1)){const m=M(x,y,tx,ty);D(x+3.6,y+rnd(-.8,.8),m)}D(-4,s*3.5);D(-5,-s*.5);if(!sirvo){D(-6.5,-s*2.2,yo);const w=M(-.5,s*33.2,-6,s*22);J.due=w;J.pausa=false;J.centro=.7;this.b.x=-.4;this.b.y=s*33.6}}
    else if(o.tipo==='libre'){const l=hip(...pos),ux=-pos[0]/l,uy=-pos[1]/l;for(let i=-1.5;i<2;i++)D(pos[0]+ux*8.5-uy*i*.72,pos[1]+uy*8.5+ux*i*.72).muro=1;const m1=M(-10,-s*5,-6,-s*4),m2=M(-13,s*8,-7,s*6);D(-7.5,-s*4.4,m1);D(-10,s*7.2,m2);D(-6,s*1);J.salta=Math.random()<.36}
    else if(o.tipo==='contra'){M(-33,-s*9,-12,-s*8);M(-37,s*15,-15,s*12);D(-23,-s*3);D(-19,s*6);D(pos[0]-4.5,pos[1]+s*2)}
    else if(o.tipo==='rebote'){this.arq.x=-2;this.arq.y=-s*2.7;this.arq.caido=.5;const m=M(-10,-s*6,-6.5,-s*5);D(-5.8,s*5.5);D(-12.5,-s*1);D(-7,-s*4,m);J.apuro=J.apuro0=4.5}
    else if(o.tipo==='ensayada'){const w=M(-21,s*4,-13,s*8);J.due=w;J.pausa=false;J.centro=.9;J.sirve={x:-17.6,y:-s*4.6};this.b.x=w.x+.6;this.b.y=w.y;for(let i=-1;i<2;i++)D(-12.8+i*.1,s*2.4+i*.75).muro=1;const m=M(-13,s*9,-6.5,s*5),m2=M(-12,-s*11,-6,-s*7);D(-9.5,s*7.5,m);D(-8.5,-s*9,m2);D(-7,-s*.5)}
    else if(o.tipo==='mano'){D(pos[0]-2,pos[1]+3);D(pos[0]-1,pos[1]-4.4);const m=M(-21,-s*9,-8,-s*6);D(-15,-s*8,m)}
    else if(o.tipo==='centro'){const w=M(-9,s*18,-5,s*15);J.due=w;J.pausa=false;J.centro=.9;this.b.x=w.x+.6;this.b.y=w.y;D(-7,s*12.5,w);const m=M(-15,s*6,-8,s*5);D(-8,s*4,m);D(-8,-s*2.5,yo)}
    else{const lej=o.puesto==='extremo',m1=M(-17,-s*3,-8,-s*2.5),m2=M(-20,-s*11,-10,-s*9),m3=M(lej?-24:-18,s*(lej?6:12),-14,s*(lej?5:11));D(-12.5,-s*2,m1);D(-14.5,-s*9,m2);D(-16,s*(lej?6.5:9.5),m3);D(pos[0]+5,pos[1]-s*1.5);D(-8,s*3)}
    if(o.cerrado)for(const y of[-s*1.5,s*5]){if(o.tipo==='abierta'||o.tipo==='mano')D(-7.5,y)}
    const quita=n=>{for(let i=e.length-1;i>=0&&n>0;i--)if(e[i].k==='su'&&!e[i].muro){e.splice(i,1);n--}};if(!par)quita((o.rojas||0)+(o.abierto?1:0));
    const du=this.duoD&&e.filter(q=>q.k==='mio'&&!q.yo&&q!==J.due).sort((p,q)=>hip(p.x-yo.x,p.y-yo.y)-hip(q.x-yo.x,q.y-yo.y))[0];if(du){du.duo=1;du.num=this.duoD.num}
    for(const k of['mio','su']){const l=[2,3,4,5,6,7,8,9,10,11,14,16].filter(n=>k==='su'||n!==+this.yo.num&&n!==du?.num).sort(()=>Math.random()-.5);for(const q of e)if(q.k===k&&!q.yo&&!q.duo)q.num=l.pop()}
    // el central y el arquero con nombre propio
    const pe=o.pers;if(pe&&!au){const d=e.filter(q=>q.k==='su'&&!q.muro).sort((p,q)=>hip(p.x-yo.x,p.y-yo.y)-hip(q.x-yo.x,q.y-yo.y))[0];if(d){d.cen=pe.cen;d.num=pe.cen.num}this.arq.per=pe.arq}
    if(J.pausa)this.piques();
    this.seguir(1);
    return new Promise(r=>J.res=r);
  }
  termina(r,seg=1.35){const J=this.J;if(!J||J.fin)return;if((r==='gol'||r==='as'||r==='golm')&&!quieto&&!J.o.auto){const e=J.gol||this.yoE;seg=3;this.fest={e,t:0,tipo:J.asisDe?.duo&&e.yo||e.duo&&J.asisDe?.yo?'abrazo':pick(['rodillas','avion','salto','cielo']),y:Math.sign(e.y||this.b.y||1)*rnd(9,13),con:J.asisDe&&J.asisDe!==e?J.asisDe:null};this.red={y:this.b.y,z:Math.max(.4,this.b.z),t:0}}J.duelo=J.quiebre=null;for(const e of this.ents)if(e.k!=='arq')e.roll=0;if(r==='gol'||r==='as'||r==='golm')this.golpe(7);this.uJ=J;this.relata?.(r);J.fin=r;J.tf=seg;J.pausa=false;J.barra=null;this.traza=null;if(r==='gol')setTimeout(()=>this.viva&&this.alGol?.(),quieto?60:1500);if(r==='gol'||r==='as'||r==='golm'){Son.gol();Son.sube();this.festejo(undefined,J.o.auto?50:110)}else if(r==='robo'){Son.tono(620,.14,'triangle',.14,900);Son.sube()}else if(r!=='pierde'&&r!=='falta')Son.uh();else if(r==='falta')Son.silbato()}
  // habilidad de quien tiene la pelota: la tuya, o la media de tus compañeros
  hab(e){const o=this.J.o;if(e===this.yoE)return o.a;const v=e.duo?cl(this.duoD.m+this.duoD.q*.05,15,93):cl(o.lvl-3+(o.ves-50)*.08,15,90);return{def:v,gam:v,pas:v,vel:v,fis:v,cab:v}}
  presion(e){return Math.min(9,...this.ents.filter(d=>d.k==='su'&&!(d.caido>0)).map(d=>hip(d.x-e.x,d.y-e.y)))}
  sabe(k,e=this.J?.due){return e===this.yoE&&this.eq.includes(k)}
  largo(){const e=this.J?.due;return((e?5.15+this.hab(e).vel*.0175:6.2)+(this.sabe('ritmo')?1.4:0))*(this.J?.o.tipo==='contra'&&this.b.x<-20?1.45:1)}
  suma(k,n=1){const x=this.xp??={};x[k]=(x[k]||0)+n}
  fat(){return cl((55-this.J.o.en)/55,0,1)} // cansancio, 0 a 1
  // línea del offside: el anteúltimo rival, o la pelota si está más adelante
  linea(){let a=-99,b=-99;for(const e of this.ents)if(e.k!=='mio'){if(e.x>a){b=a;a=e.x}else if(e.x>b)b=e.x}return Math.max(b,this.b.x,-52)}
  adelantado(m){const J=this.J;return!J.sinOff&&!J.pen&&m.x>this.linea()+.35}
  libres(){return this.ents.filter(e=>e.k==='mio'&&e!==this.J.due).sort((a,b)=>this.presion(b)-this.presion(a))}
  piques(){const b=this.b;for(const m of this.ents)if(m.k==='mio'&&m!==this.J.due){if(hip(m.tx-m.x,m.ty-m.y)<1.5||m.tx===undefined||Math.random()<.2){m.tx=cl(b.x+rnd(1,10),-21,-4.5);m.ty=cl(m.y+rnd(-5,5),-17,17)}m.pique=m.tx-m.x>2.5;m.apura=Math.random()<.22}}
  frena(e,ya){const J=this.J,P=J.pase,yo=this.yoE;if(P){if(P.fil&&e===P.fil){J.corrida=1;J.n.fil=(J.n.fil||0)+1;this.relata?.('filtrado',e,P.de)}J.sinOff=J.cor=false;if(P.de===yo&&P.alto)this.suma('rabona');if(P.de===yo&&e.duo||e===yo&&P.de.duo){this.suma('pared');J.pares=(J.pares||0)+1}}if(J.o.pide==='aguanta'&&J.n.acc>=4)return this.termina('aguanta',.9);J.due=e;J.pase=null;J.corre=null;J.gana=false;J.tp=0;e.caido=0;J.pica=null;this.piques();Son.tono(420,.05,'triangle',.06);if(P)this.aro={x:e.x,y:e.y,t:0};
    // primer toque: lo que trazaste con la pelota en viaje sale apenas llega
    const c=J.cola;J.cola=null;if(c&&P&&!ya&&c.m!==e&&!(c.m&&this.adelantado(c.m))){J.pausa=true;J.toque=1;this.accion(c);J.toque=0;return}
    if(ya)J.pausa=true;else{J.pausa=false;J.fr=P?.2:.13}}
  // ---------- el amague: el rival se tira y hay que salir justo ----------
  // qué tan ancho es el momento justo, en segundos de juego
  margen(e){const a=this.hab(e),d=this.J.duelo?.d;return cl(.008+a.gam*.00055+(a.gam-this.J.o.lvl)*.0004,.012,.075)*Math.max(.4,1-.28*(this.J.n.gam||0))*(this.sabe('cano',e)?1.4:1)*({perro:.85,vivo:.8}[d?.cen?.t]||1)*(1-.2*this.fat())}
  amaga(p){const J=this.J,Q=J.duelo;if(!Q||Q.tap!==undefined||Q.t<.03)return;Q.tap=Q.t-Q.T*.8;if(p){Q.p0=p;return}this.fija('amague')}
  // el toque marca el momento y el deslizamiento elige la gambeta
  gesto(p){const J=this.J,Q=J.duelo,e=J.due;if(Q.tipo||!e)return;const dx=p.x-Q.p0.x,dy=p.y-Q.p0.y,l=hip(dx,dy);if(l<18)return;const A=this.P(e.x,e.y),B=this.P(Q.d.x,Q.d.y),rx=B.x-A.x,ry=B.y-A.y,co=(dx*rx+dy*ry)/l/(hip(rx,ry)||1),G=this.piso(A.x,A.y),H=this.piso(A.x+dx,A.y+dy),gam=this.libre?99:this.hab(e).gam,q=co>.6?'cano':co<-.6?'pisada':'enganche',ok=gam>=(GAMB[q].g||0);if(!ok)this.alTrabar?.(GAMB[q],e);
    this.fija(ok?q:'amague',H.x-G.x,H.y-G.y)}
  fija(tipo,wx,wy){const J=this.J,Q=J.duelo;Q.tipo=tipo;const m=this.margen(J.due)*{amague:1,enganche:.9,cano:.62,pisada:1.45}[tipo];Q.ok=Math.abs(Q.tap)<=m?2:Math.abs(Q.tap)<=m*2.2?1:0;if(Q.ok===2){Son.tono(700,.09,'triangle',.16,1050);try{navigator.vibrate?.(16)}catch(_){}
      const e=J.due,l=hip(e.vx,e.vy)||1,nx=-e.vy/l,ny=e.vx/l,s=wx!==undefined&&tipo==='enganche'?wx*nx+wy*ny>0?1:-1:(Q.d.x-e.x)*nx+(Q.d.y-e.y)*ny>0?-1:1,u=tipo==='cano'?[e.vx/l*1.3,e.vy/l*1.3]:tipo==='pisada'?[-e.vx/l*1.5,-e.vy/l*1.5]:tipo==='enganche'?[nx*s*1.8,ny*s*1.8]:[nx*s,ny*s];J.quiebre={t:.2,x:u[0],y:u[1],e};if(tipo==='enganche'&&J.corre)for(const p of J.corre.pts){p[0]+=nx*s*2;p[1]+=ny*s*2}this.polvo(e.x,e.y)}else Son.tono(190,.08,'square',.05)}
  pasoDuelo(dt,vd){const J=this.J,Q=J.duelo,e=J.due,d=Q.d;if(!e||d.caido>0||hip(d.x-e.x,d.y-e.y)>3.6){J.duelo=null;d.cd=.5;return}Q.t+=dt;if(Q.t<Q.T)return;if(Q.p0&&!Q.tipo){if(Q.t<Q.T+.1)return;this.fija('amague')}J.duelo=null;d.tk=.35;d.cd=1.3;const l=hip(d.x-this.b.x,d.y-this.b.y);if(l>2.1&&Q.ok!==2)return;
    const a=this.hab(e),yo=this.yoE,v=hip(e.vx,e.vy)||1,h=((d.x-e.x)*e.vx+(d.y-e.y)*e.vy)/(hip(d.x-e.x,d.y-e.y)||1)/v,base=cl(.385+J.o.lvl*.0049-(a.gam-J.o.lvl)*.011-(a.fis-J.o.lvl)*.004+(55-a.gam)*.0035+h*(this.sabe('cano',e)?.07:.28)+({perro:.05,vivo:.06}[d.cen?.t]||0),.06,.9);
    const p=Q.tap===undefined?Math.min(.95,base+.04):Q.ok===2?.14:Q.ok===1?base*.8:Math.min(.95,base+(Q.tipo==='cano'?.22:.12));
    if(Math.random()<p){if(Math.random()<(d.cen?.t==='pega'?.42+(d.cen.odio?.12:0):.15)){J.falta=d;return this.termina('falta',.9)}J.due=d;this.b.vx=this.b.vy=0;this.golpe(3);return this.termina(e===yo?'pierde':'ok_c',.9)}
    if(Q.tipo==='pisada'){d.cd=1.5;if(J.corre)J.corre.fin=1;this.dejo={x:e.x,y:e.y,t:.8,txt:'Pisada'};return}
    d.caido=Q.tipo==='cano'&&Q.ok===2?2:this.sabe('cano',e)?1.6:Q.ok===2?1.35:1.05;d.cd=2;this.polvo(d.x,d.y);if(e===yo){this.suma('cano');J.n.gam++;if(d.cen)J.n.hum=(J.n.hum||0)+1}this.relata?.('gam',e);this.dejo={x:d.x,y:d.y,t:.8,ok:Q.ok,txt:Q.ok===2?{cano:'¡Caño!',enganche:'¡Enganche!'}[Q.tipo]:undefined}}
  polvo(x,y){if(quieto)return;for(let i=0;i<7;i++)(this.tierra??=[]).push({x,y,z:.05,vx:rnd(-1.6,1.6),vy:rnd(-1.6,1.6),vz:rnd(.8,2.4),t:0})}
  golpe(n){if(!quieto)this.sacude=Math.max(this.sacude||0,n)}
  // la pelota sale despedida desde donde pegó y es del que llega primero
  suelta(de,tipo,bl){const J=this.J,b=this.b,s=J.tiro,a=this.arq,V=hip(s.x0,s.ty-s.y0)/s.T;J.reb=(J.reb||0)+1;J.tiro=null;J.sinOff=true;J.off=false;J.due=null;J.duelo=null;J.corre=null;J.pica=null;J.gana=J.falla=false;J.volea=false;
    if(tipo==='palo'){const d=Math.sign(s.ty)||1;b.x=-.15;b.vx=-V*rnd(.28,.44);b.vy=Math.abs(s.ty)<3.7?-d*rnd(.5,4.5):d*rnd(-1,2.5);b.vz=s.tz>2.3?rnd(-1,1):rnd(.3,1.6)}
    else if(tipo==='bloqueo'){b.vx=-rnd(3,6.5);b.vy=rnd(-5,5);b.vz=rnd(.5,2.4);if(bl){bl.cd=1;bl.caido=.45}}
    else{b.vx=-rnd(4,7.5);b.vy=(Math.sign(b.y-s.qy)||pick([-1,1]))*rnd(1.5,5.5);b.vz=rnd(1.2,2.8)}
    if(tipo==='atajada'||tipo==='palo'&&Math.abs(a.roll||0)>.6){a.caido=tipo==='palo'?.8:1.25;a.roll=0;a.lift=undefined}a.brazos=0;b.z=Math.min(b.z,2.3);
    J.pase={x:b.x+b.vx,y:b.y+b.vy,de,t:0,T:.9,suelta:tipo,corto:1,bl};this.buscaSuelta();this.relata?.(tipo==='atajada'?'rebote':tipo,de)}
  // el compañero que antes llega a una pelota suelta
  buscaSuelta(){const J=this.J,b=this.b,p=J.pase;let mt=1e9,m;for(const e of this.ents)if(e.k==='mio'&&!(e.caido>0)){const c=this.cruce(e,b.x,b.y,b.vx*.8,b.vy*.8,6.3),t=(c?c.t:3+hip(e.x-b.x,e.y-b.y)/6)+(e===p.de&&p.t<.55?.45:0)-(e===J.para?.12:0);if(t<mt){mt=t;m=e}}J.para=m}
  // quien tiene la pelota la lleva en los pies (o en las manos)
  pegada(e,dt){const b=this.b,k=e.k==='arq'?.4:.56,q=Math.min(1,dt*18);b.x+=(e.x+Math.cos(e.h)*k-b.x)*q;b.y+=(e.y+Math.sin(e.h)*k-b.y)*q;b.z+=((e.k==='arq'?.85:0)-b.z)*q;b.vx=b.vy=b.vz=0;b.gi=(b.gi||0)+hip(e.vx,e.vy)*dt*3}
  // ¿se puede dar una orden ahora?
  puede(){const J=this.J;return!!J&&!J.fin&&!J.barra&&(J.pausa||J.lento||J.fr>0)}
  // el que puede picar: tu amigo si la tenés vos, o vos si la tiene él
  picable(){const J=this.J;if(!J||J.fin||J.def||J.o.auto||J.pen||(this.leido||0)>=this.piqMax()||this.quieta||J.volea||J.picas||!J.due||!this.puede())return null;const m=J.due===this.yoE?this.ents.find(e=>e.duo):J.due.duo?this.yoE:null;return m&&!(m.caido>0)?m:null}
  piqMax(){return this.jd?.desmarque?5:4}
  // el mejor hueco para picar: lejos de los rivales, a espaldas de la última línea y cerca del arco
  hueco(m){const L=Math.max(this.linea(),m.x),D=this.ents.filter(d=>d.k==='su');let b,bv=-99;for(let i=0;i<40;i++){const x=cl(L+rnd(1,7),-34,-9.5),y=cl(m.y+rnd(-9,9),-20,20),libre=Math.min(6,...D.map(d=>hip(d.x-x,d.y-y))),v=libre*1.2-hip(x+6,y)*.28-hip(x-m.x,y-m.y)*.16-(this.tapado(x,y)?.8:0);if(v>bv){bv=v;b=[x,y]}}return b}
  // orden dada con la pelota en viaje
  antes(z){const A=this.arcoEn(z.x,z.y),G=this.piso(z.x,z.y);if(Math.abs(A.y)<4.7&&A.z>-1.3&&A.z<3.3)return{tipo:'tiro',y:cl(A.y,-3.35,3.35),z:cl(A.z,.12,2.2),cur:0};let m=null,md=56;for(const e of this.ents)if(e.k==='mio'&&e!==this.J.para){const q=this.P(e.x,e.y,.8),d=hip(q.x-z.x,q.y-z.y);if(d<md){md=d;m=e}}return m?{tipo:'pase',m}:{tipo:'corre',pts:[[G.x,G.y]]}}
  // dónde alcanza un jugador a la pelota que rueda, y en cuánto tiempo
  cruce(m,x,y,vx,vy,v){for(let t=.05;t<2.6;t+=.07){const s=(1-Math.exp(-.55*t))/.55,X=x+vx*s,Y=y+vy*s;if(hip(X-m.x,Y-m.y)-.5<=v*t)return{x:X,y:Y,t}}return null}
  // cuánto riesgo tiene un pase al ras: 0 limpio, 1 justo, 2 se la cortan
  riesgo(x,y,alto,m){const b=this.b,D=hip(x-b.x,y-b.y)||1,vd=4.55+this.J.o.lvl*.038;if(alto)return Math.min(9,...this.ents.filter(d=>d.k==='su'&&!(d.caido>0)).map(d=>hip(d.x-x,d.y-y)))<2.2?1:0;const v=this.fuerza(D,m,x,y),ux=(x-b.x)/D*v,uy=(y-b.y)/D*v;const fil=m&&this.J.pica?.m===m;let r=0;for(const d of this.ents){if(d.k!=='su'||d.caido>0)continue;const ex=fil?d.cubre||d.mk===m?1.25:.8:.32,al=fil?1.05:.6;for(let t=.1;t<1.8;t+=.08){const s=(1-Math.exp(-.55*t))/.55;if(v*s>D)break;const l=hip(b.x+ux*s-d.x,b.y+uy*s-d.y)-al;if(l<vd*ex*.45*Math.max(0,t-.15))return 2;if(l<vd*ex*.95*Math.max(0,t-.1))r=1}}return r}
  // la fuerza justa para que la pelota y el que corre lleguen juntos
  fuerza(D,m,x,y){const n=7+.55*D;if(!m)return n;const T=Math.max(D/n*.95,hip(m.x-x,m.y-y)/6.7*.94);return cl(D*.55/(1-Math.exp(-.55*T)),8.2,n+1.5)}
  // hacia dónde va el que recibe: adelantado a su carrera
  adelanto(m,alto){const b=this.b,p=this.J.pica?.m===m,ve=p?6.6:4.6;let x=m.x,y=m.y;for(let i=0;i<4;i++){const D=hip(x-b.x,y-b.y),T=alto?.35+D/17:D/(7+.55*D),l=hip(m.tx-m.x,m.ty-m.y)||1,v=Math.min(l,ve*T+(p?1.4:0));x=m.x+((m.tx??m.x)-m.x)/l*v;y=m.y+((m.ty??m.y)-m.y)/l*v}return[x,y]}
  // ---------- qué quiso hacer el dedo ----------
  intento(t){const J=this.J,b=this.b;if(!this.puede())return null;if(J.def)return this.intentoDef(t);const z=t.at(-1),B=this.P(b.x,b.y,.2);
    if(t.pica&&this.picable()===t.pica&&hip(z.x-t[0].x,z.y-t[0].y)>30){const g=this.piso(z.x,z.y);return{tipo:'pica',m:t.pica,x:cl(g.x,-40,-4),y:cl(g.y,-28,28)}}if(hip(z.x-B.x,z.y-B.y)<20)return null;
    const A=this.arcoEn(z.x,z.y),G=this.piso(z.x,z.y),dx=z.x-B.x,dy=z.y-B.y,len=hip(dx,dy),cerca=hip(t[0].x-B.x,t[0].y-B.y)<56;
    if(!J.cor&&Math.abs(A.y)<4.7&&A.z>-1.3&&A.z<3.3){const M=this.comba(J.due);let cur=0;if(cerca)for(const p of t){const d=((p.x-B.x)*dy-(p.y-B.y)*dx)/len;if(Math.abs(d)>Math.abs(cur))cur=d}if(Math.abs(cur)<len*.06)cur=0;return{tipo:'tiro',y:cl(A.y,-3.35,3.35),z:cl(A.z,.12,2.2),cur:-cl(cur/len*8,-M,M)}}
    if(J.pen||!J.cor&&G.x>.2&&Math.abs(A.y)<7&&A.z<6)return Math.abs(A.y)<9&&A.z<9?{tipo:'tiro',y:cl(A.y,-3.35,3.35),z:cl(A.z,.12,2.2),cur:0}:null;
    let m=null,md=56;for(const e of this.ents)if(e.k==='mio'&&e!==J.due){const q=this.P(e.x,e.y,.8),d=hip(q.x-z.x,q.y-z.y);if(d<md){md=d;m=e}}
    if(m){const[x,y]=J.cor?[m.x,m.y]:this.adelanto(m),alto=J.cor||this.tapado(x,y);return{tipo:'pase',m,alto,off:this.adelantado(m),gx:x,gy:y,ri:J.pica?.m===m?this.riesgo(x,y,alto,m):0,fil:J.pica?.m===m}}
    // al espacio, para el que está picando
    const pi=J.pica?.m;if(pi&&hip(G.x-b.x,G.y-b.y)>4){const l=hip(pi.tx-pi.x,pi.ty-pi.y)||1,u=cl(((G.x-pi.x)*(pi.tx-pi.x)+(G.y-pi.y)*(pi.ty-pi.y))/l/l,0,1.3);if(hip(pi.x+(pi.tx-pi.x)*u-G.x,pi.y+(pi.ty-pi.y)*u-G.y)<4.2){const x=cl(G.x,-40,-1.5),y=cl(G.y,-32,32),alto=this.tapado(x,y);return{tipo:'pase',x,y,alto,para:pi,off:this.adelantado(pi),ri:this.riesgo(x,y,alto,pi),fil:1}}}
    const D=hip(G.x-b.x,G.y-b.y);// pase al espacio solo si hay alguien que llegue; si no, es una corrida larga
    const lleg=this.ents.some(e=>e.k==='mio'&&e!==J.due&&hip(e.x-G.x,e.y-G.y)<6.5&&hip(e.x-G.x,e.y-G.y)<D);if(this.quieta||D>this.largo()+1.5&&lleg)return{tipo:'pase',x:cl(G.x,-40,-.5),y:cl(G.y,-32,32),alto:this.tapado(G.x,G.y)};
    let pts=[[G.x,G.y]];if(cerca&&t.length>4){pts=[];const n=Math.min(7,t.length-1);for(let i=1;i<=n;i++){const p=t[Math.round(i*(t.length-1)/n)],g=this.piso(p.x,p.y);if(hip(g.x-b.x,g.y-b.y)>.5)pts.push([g.x,g.y])}if(!pts.length)pts=[[G.x,G.y]]}
    return{tipo:'corre',pts}}
  tapado(x,y){const b=this.b,D=hip(x-b.x,y-b.y)||1,ux=(x-b.x)/D,uy=(y-b.y)/D;return D>20||D>7.5&&this.ents.some(d=>{if(d.k!=='su'||d.caido>0)return false;const p=(d.x-b.x)*ux+(d.y-b.y)*uy;return p>1&&p<D-1.4&&Math.abs((d.x-b.x)*uy-(d.y-b.y)*ux)<1.35})}
  accion(k){const J=this.J,b=this.b;if(!k||!this.puede())return;const e=J.due,a=this.hab(e),o=J.o,yo=this.yoE,F=this.largo();if(J.def)return this.accionDef(k);if(k.tipo==='pica')return this.mandaPicar(k);J.pausa=J.lento=false;J.fr=0;this.ts=J.toque?1:k.tipo==='tiro'?.12:.4;J.n.acc++;this.alActuar?.();try{if(k.tipo!=='corre')navigator.vibrate?.(k.tipo==='tiro'?22:10)}catch(_){}
    if(k.tipo==='corre'){let l=0,x=b.x,y=b.y;const pts=[];for(const p of k.pts){const px=cl(p[0],-40,-.5),py=cl(p[1],-33,33),d=hip(px-x,py-y);if(d<.05)continue;if(l+d>F){const u=(F-l)/d;pts.push([x+(px-x)*u,y+(py-y)*u]);break}l+=d;pts.push([px,py]);x=px;y=py}
      if(!pts.length){J.pausa=true;return}b.z=0;J.volea=false;if(J.corrida)J.corrida=.5;J.corre={pts,t:0};for(const d of this.ents)if(d.k==='su'&&hip(d.x-b.x,d.y-b.y)<1.7)d.cd=Math.max(d.cd,.22);if(e===yo)this.suma('ritmo');this.relata?.('corre',e);return}
    e.pat=.3;Son.patada();this.quieta=false;
    if(k.tipo==='pase'){J.volea=false;J.n.pas++;let x=k.x,y=k.y,m=k.m||k.para;if(k.m)[x,y]=this.adelanto(m,k.alto);const fil=m&&J.pica?.m===m;this.pasar(x,y,k.alto??this.tapado(x,y),a.pas-(fil?14:0),e,m);if(e===yo&&m?.duo&&this.jd?.pared&&!fil){yo.tx=cl(yo.x+rnd(8,10),-34,-6.5);yo.ty=yo.y*.8;yo.pique=true;J.pared=1;for(const d of this.ents)if(d.mk===yo)d.tarda=.6}if(J.pared&&e?.duo&&m===yo&&J.pase)J.pase.corto=Math.min(J.pase.corto,.42);if(fil&&J.pase&&!J.fin){J.pase.fil=m;J.pase.corto=this.jd?.arrastre&&m.duo?.8:.88}return}
    J.n.tiro++;const g=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15,pen=J.pen,at=this.tecnica(e),D=hip(b.x,b.y-k.y);
    const M=this.comba(e),cu=cl(k.cur||0,-M,M),sig=this.punteria(e,k.y,cu);J.corrida=0;
    if(e===yo){if(Math.abs(k.cur||0)>.7)this.suma('rosca');if(D>17&&!pen)this.suma('bomba')}J.penal=pen;this.relata?.('tiro',e);
    this.tirar(k.y+g()*sig,Math.max(.08,cl(k.z,.1,3.2)+g()*sig*.7),o.tipo==='libre'&&J.t<.1&&k.z>1.1?20.5:(this.sabe('bomba',e)?5:0)+20.4+at*.062,-cu*(1+g()*.25),e!==yo,e)}
  // tu amigo arranca a espaldas del que lo marca y el tiempo corre en cámara lenta: elegí cuándo soltarla
  mandaPicar(k){const J=this.J,m=k.m;if(this.picable()!==m)return;const[x,y]=k.x===undefined?this.hueco(m):[k.x,k.y];m.tx=x;m.ty=y;m.pique=true;m.apura=false;J.pica={m,t:0};J.picas=1;J.pausa=false;J.fr=0;J.lento=true;this.ts=.3;for(const d of this.ents)if(d.mk===m)d.tarda=Math.max(0,(this.jd?.desmarque?.5:.16)+(this.duoD?.q||0)*.002-(this.leido||0)*.08);this.leido=(this.leido||0)+1;
    // el líbero más cercano sale a tapar el hueco
    const li=this.ents.filter(d=>d.k==='su'&&d.mk!==m&&!d.muro&&!(d.caido>0)).sort((p,q)=>hip(p.x-x,p.y-y)-hip(q.x-x,q.y-y))[0];if(li)li.cubre=m;Son.tono(520,.09,'triangle',.12,820);this.alActuar?.();this.relata?.('pica',m)}
  desvio(at){return Math.pow(Math.max(0,99-at)/99,1.25)*2.05}
  pasar(gx,gy,alto,at,de,m){const J=this.J,b=this.b;let D=hip(gx-b.x,gy-b.y);const esDuo=this.duoD&&(de===this.yoE&&m?.duo||de.duo&&m===this.yoE),mem=esDuo&&this.eq.includes('pared'),n=this.desvio(at)*(.35+D/17)*(esDuo?1-this.duoD.q*.004:1)*(mem?.6:1)*(alto&&this.sabe('rabona',de)?.45:1),x=cl(gx+rnd(-n,n),-42,1),y=gy+rnd(-n,n);D=hip(x-b.x,y-b.y)||1;const ux=(x-b.x)/D,uy=(y-b.y)/D;b.z=Math.min(b.z,.3);
    if(alto){const T=.35+D/17;b.vx=ux*D/T;b.vy=uy*D/T;b.vz=4.9*T+1.2/T;J.pase={x,y,de,t:0,alto,T}}else{const v=this.fuerza(D,m,x,y);b.vx=ux*v;b.vy=uy*v;b.vz=0;J.pase={x,y,de,t:0,T:-Math.log(Math.max(.05,1-.55*D/v))/.55}}
    J.due=null;J.volea=false;J.ult=de;const c=this.ents.filter(q=>q.k==='mio'&&q!==de);J.para=m||(c.length?c.reduce((p,q)=>hip(p.x-x,p.y-y)<hip(q.x-x,q.y-y)?p:q):null);J.pase.corto=mem?.45:esDuo?.75-this.duoD.q*.0018:.75;J.off=!!J.para&&this.adelantado(J.para);this.relata?.(alto?'alto':'pase',J.para,de)}
  // cuánto se puede desviar el tiro: manda la Definición, y la comba con poca técnica lo empeora mucho
  tecnica(e){const J=this.J,a=this.hab(e);return J.pen?(a.def+a.cab)/2:J.o.tipo==='libre'&&J.t<.1?(a.def+a.pas)/2:J.volea?(a.def+a.fis)/2:a.def}
  comba(e){return(1.1+this.tecnica(e)*.027)*(this.sabe('rosca',e)?1.4:1)}
  punteria(e,ty,cur=0){const J=this.J,b=this.b,pen=J.pen,at=this.tecnica(e),D=hip(b.x,b.y-ty),ro=this.sabe('rosca',e);
    return(.38+Math.pow(Math.max(0,99-at)/99,1.35)*2.5)*(Math.max(8,D)/16)*(1+Math.abs(cur)*cl(.6-at*.0075,0,.4)*(ro?.5:1))*(e===this.yoE?1+.38*this.fat():1)*(pen?this.sabe('frio',e)?.55:.85:1)*(ro&&J.o.tipo==='libre'?.72:1)*(J.volea?this.sabe('cabeza',e)?.83:1.15:1)*(this.presion(e)<1.7&&!pen?1.25:1)*(1+.6*(J.corrida||0))}
  tirar(ty,tz,v,cur,mate,de){const J=this.J,b=this.b,D=hip(b.x,ty-b.y),T=D/v,q=this.arq,lvl=J.o.lvl,pen=J.pen;J.pen=false;J.due=null;J.asis=J.ult===this.yoE;J.gol=de;J.asisDe=J.ult;J.afuera=!pen&&(b.x<-16.5||Math.abs(b.y)>20.15);
    const sal=Math.abs(q.x),vel=(2.25+lvl*.039)*(1-Math.abs(cur)*.06),rea=pen?.1:.35-lvl*.0023+(J.o.tipo==='libre'&&J.n.acc<2?.21:0),ym=q.y,alc=Math.min((2.6+lvl*.006)*(1-Math.abs(cur)*.03),Math.max(0,T-rea)*vel+.95)+Math.max(0,sal-1)*.27-Math.max(0,tz-1.6)*.65,te=de?cl(this.hab(de).def*.5+this.hab(de).cab*.5,1,99):50;
    // si le va al cuerpo, la tapa siempre
    const uc=cl(1-sal/Math.max(1,Math.abs(b.x)),.3,1),tc=uc*T,rs=tz<.5&&b.z<.5,zc=rs?b.z+(tz-b.z)*uc:b.z+(tz-b.z+4.9*T*T)/T*tc-4.9*tc*tc,cuerpo=Math.abs(b.y+(ty-b.y)*uc+cur*4*uc*(1-uc)-ym)<.72&&zc<2.05;
    const den=Math.abs(ty)<3.58&&tz<2.36,palo=!den&&Math.abs(ty)<3.82&&tz<2.62,V=pen&&this.volada(ty,te),ata=den&&(pen?hip(ty-cl(ty,Math.min(V.a,V.y),Math.max(V.a,V.y)),(tz-V.z)*1.05)<V.r:Math.abs(ty-ym)<=alc||cuerpo);
    J.tiro={x0:b.x,y0:b.y,z0:b.z,ty,tz,T,cur,t:0,ras:tz<.5&&b.z<.5,vz:(tz-b.z+4.9*T*T)/T,r:ata?'atajada':den?'gol':palo?'palo':'afuera',uf:ata?cl(1-(sal+.25)/Math.abs(b.x),.3,1):1,rea,vel,hacia:pen?V.y:cl(ty,-3.5,3.5),qy:q.y,mate};this.vuelo()}
  // en los penales el arquero elige antes: un lado (o quedarse), cuánto se estira y a qué altura. Ataja solo si llega
  volada(ty,te){const q=this.arq,es=q.per?.t==='penales',lvl=this.J.o.lvl,u=Math.random(),s=Math.sign(ty-q.y)||1;const queda=u<.25,ad=Math.random()<.5+(es?.12:0)+(lvl-55)*.001-te*.0008;
    const l=queda?0:ad?s:-s;return{a:q.y+l*.95,y:q.y+l*rnd(1.65,2.5),z:queda?.95:rnd(.25,1.45),r:.86+lvl*.0015-te*.0012+(es?.13:0)}}
  // planea la volada: si ataja, los guantes llegan a la pelota en el momento del contacto; si es gol, no la tocan
  vuelo(){const s=this.J.tiro,q=this.arq,at=s.r==='atajada',u=at?s.uf:cl(1-Math.abs(q.x)/Math.max(1,Math.abs(s.x0)),.3,1),tc=u*s.T,y=s.y0+(s.ty-s.y0)*u+s.cur*4*u*(1-u),z=s.ras?s.z0+(s.tz-s.z0)*u:Math.max(0,s.z0+s.vz*tc-4.9*tc*tc),gap=y-q.y,H=(z+.17)*Math.abs(this.u[2])/.0192;
    const rea=Math.min(s.rea,tc*.4),mal=!at&&Math.sign(s.hacia-q.y)!==Math.sign(gap)&&Math.abs(s.hacia-q.y)>.8;let dir=Math.sign(mal?s.hacia-q.y:gap)||1,th=0,py;
    if(mal){th=1.3;py=s.hacia-dir*1.2}else if(at){const g=Math.abs(gap);if(g<.45)py=y;else{th=H<45?1.35:Math.asin(cl(g/1.574,.3,.97));py=y-dir*1.574*Math.sin(th)}}
    else{const g=Math.abs(gap),lejos=this.J.penal?2.15:2.6;if(g>=lejos){th=1.3;py=y-dir*Math.max(lejos,g-s.vel*Math.max(0,tc-rea))}else{dir=-dir;th=1.1;py=q.y+dir*.35}}
    s.v={th:th*dir,py,qy:q.y,rea,tc,lift:th?cl((H-82*Math.cos(th))/th,3,at?70:22):0}}
  // ---------- barra de las pelotas aéreas ----------
  abreBarra(m){if(this.J.off)return this.termina('offside',1);const J=this.J,a=this.hab(m),at=(a.fis+a.cab)/2,p=this.presion(m);J.barra={m,f:0,x:0,v:1.25+J.o.lvl*.006,w:cl(.035+at*.0018+(p>2.5?.05:0)-J.o.lvl*.0004,.04,.24)+(this.sabe('cabeza',m)?.045:0)+(this.jd?.cabeza&&(m.duo&&J.pase?.de===this.yoE||m===this.yoE&&J.pase?.de?.duo)?.04:0)}}
  tocaBarra(){const J=this.J,B=J.barra;if(!B||B.f<.12)return;J.barra=null;const ok=Math.abs(B.x-.5)<=B.w+.018;J.marca={m:B.m,ok,t:.5,x:B.x,w:B.w};
    if(ok){J.gana=true;if(B.m===this.yoE)this.suma('cabeza');Son.tono(700,.12,'triangle',.14,1000);return}
    Son.tono(170,.2,'triangle',.14,90);const rv=this.ents.filter(d=>d.k==='su'&&!(d.caido>0)).sort((p,q)=>hip(p.x-B.m.x,p.y-B.m.y)-hip(q.x-B.m.x,q.y-B.m.y))[0];if(rv&&hip(rv.x-B.m.x,rv.y-B.m.y)<3){const b=this.b;rv.x+=(b.x+.4-rv.x)*.6;rv.y+=(b.y-rv.y)*.6;b.vx=-7;b.vy=rnd(-5,5);b.vz=3;const de=J.pase.de;J.pase=null;return this.termina(B.m===this.yoE?'aire':de===this.yoE?'corta':'ok_c',1.1)}J.falla=true}
  // ---------- simulación ----------
  // la cámara se mueve en todos los cuadros, aunque la jugada termine justo en este
  paso(dt){this.sg=0;this.paso0(dt);if(!this.sg&&this.J&&!this.rep)this.seguir(dt)}
  paso0(dt){if(this.J?.rap)dt=Math.min(.08,dt*3);this.rd=dt;if(this.aro&&(this.aro.t+=dt)>.4)this.aro=null;this.rastro();
    this.t+=dt;if(this.red&&(this.red.t+=dt)>2)this.red=null;if(this.fiesta&&(this.fiesta-=dt)<=0)this.fiesta=0;if(this.canto&&(this.canto.t-=dt)<=0)this.canto=null;if(this.rep)return this.pasoRep(dt);if(this.amb)return this.pasoAmb(dt);const J=this.J;if(!J){this.camara();return}
    if(J.marca&&(J.marca.t-=dt)<=0)J.marca=null;
    this.gris+=((J.pausa||J.barra?1:J.lento?.55:J.fr>0?.35:0)-this.gris)*Math.min(1,dt*(J.pausa?11:16));
    if(J.barra){const B=J.barra;B.f+=dt;const u=B.f*B.v%2;B.x=u<1?u:2-u;this.seguir(dt);return}
    if(J.fin)J.pausa=false;
    if(J.pausa){J.tp+=dt;if(J.apuro!==undefined&&!J.n.acc&&!this.traza&&(J.apuro-=dt)<=0)return this.termina('tarde',.9);this.seguir(dt);return}
    // el tiempo frena y arranca en rampa, nunca de golpe
    const S=J.tiro,cam=S&&!S.ya&&!S.blo&&!J.o.auto&&!J.fin&&S.t/S.T>.6*S.uf&&Math.abs(S.x0)>8;this.ts=(this.ts??1)+((J.lento?.34:J.fr>0?.3:cam?.5:J.duelo?.42:1)-(this.ts??1))*Math.min(1,dt*13);if(J.fin)J.fr=0;if(J.fr>0&&(J.fr-=dt)<=0){J.pausa=true;J.tp=.1;return this.seguir(dt)}dt*=this.ts;
    J.t+=dt;const b=this.b,yo=this.yoE,o=J.o,K=this.cinta;if(!J.fin||J.tf>(this.fest?2.1:0))K.push({dt,b:{x:b.x,y:b.y,z:b.z,gi:b.gi},e:this.ents.map(e=>({...e,mk:null}))});if(K.length>330)K.shift();
    const mueve=(e,vx,vy,ac=9)=>{const k=Math.min(1,dt*ac);e.vx+=(vx-e.vx)*k;e.vy+=(vy-e.vy)*k;e.x+=e.vx*dt;e.y+=e.vy*dt;const v=hip(e.vx,e.vy);if(v>.5){const d=Math.atan2(e.vy,e.vx)-e.h;e.h+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*12)}e.fa+=dt*(2+v*2.1)},
      ir=(e,x,y,v,ac)=>{const dx=x-e.x,dy=y-e.y,l=hip(dx,dy),q=Math.min(v,l*3.2);mueve(e,l>.05?dx/l*q:0,l>.05?dy/l*q:0,ac)};
    for(const e of this.ents){e.pat=Math.max(0,(e.pat||0)-dt);e.caido=Math.max(0,(e.caido||0)-dt);e.tk=Math.max(0,(e.tk||0)-dt);e.cd-=dt}
    if(J.fin){J.tf-=dt;for(const e of this.ents)if(e!==this.arq&&!(this.fest&&e.k==='mio'))mueve(e,e.vx*.94,e.vy*.94);if(this.fest)this.pasoFest(dt,ir,mueve);if(J.tiro)this.pasoTiro(dt);else if(J.due)this.pegada(J.due,dt);else this.ruedaLibre(dt);this.seguir(dt);if(J.tf<=0){const r=J.res,f=J.fin;this.J=null;r(f)}return}
    if(J.def)return this.pasoDef(dt,ir,mueve);
    if(o.auto){if(!J.tiro&&(J.espera-=dt)<=0){const z=pick([-1,1]);yo.pat=.3;Son.patada();const g=o.auto.g?'gol':Math.random()<.72?'atajada':'afuera';this.tiroF(z*(g==='afuera'?rnd(4.2,5):rnd(1.7,3.1)),rnd(.2,1.7),24,g,o.auto.k==='su')}if(J.tiro)this.pasoTiro(dt);this.seguir(dt);return}
    // un duelo con alguien que quedó en el piso o lejos ya no es un duelo
    if(J.duelo&&(J.duelo.d.caido>0||hip(J.duelo.d.x-b.x,J.duelo.d.y-b.y)>3.4||J.corre?.t>5))J.duelo=null;
    // el que la lleva sigue tu trazo
    const due=J.due;if(due&&J.corre){const R=J.corre,p=R.pts[0]||[due.x+due.vx,due.y+due.vy],a=this.hab(due),vm=(4.35+a.vel*.041)*(due===yo?1-.17*this.fat():1)*(this.sabe('ritmo',due)?1.1:1);R.t+=dt;const l=hip(p[0]-due.x,p[1]-due.y);mueve(due,(p[0]-due.x)/(l||1)*vm,(p[1]-due.y)/(l||1)*vm,14);if(J.quiebre){const q=J.quiebre;q.t-=dt;due.x+=q.x*5.4*dt;due.y+=q.y*5.4*dt;due.roll=(q.x*this.r[0]+q.y*this.r[1])*(this.r[1]<0?-1:1)*.42*Math.max(0,Math.sin(q.t/.2*Math.PI));due.lift=0;if(q.t<=0){due.roll=0;due.lift=undefined;J.quiebre=null}}
      if(!R.fin&&(l<(R.pts.length>1?.8:.45)||R.t>2.6)){R.pts.shift();if(!R.pts.length||R.t>2.6){R.fin=1}}}
    // compañeros
    if(J.pase?.suelta)this.buscaSuelta();
    for(const m of this.ents){if(m.k!=='mio'||m===due&&J.corre)continue;
      if(due===m){if(J.centro!==undefined){J.centro-=dt;if(J.sirve)ir(m,m.x,m.y,0);else ir(m,-5.5,m.y,4.5);if(J.centro<=0){J.centro=undefined;m.pat=.3;Son.patada();if(J.sirve){this.pasar(J.sirve.x,J.sirve.y,false,86,m,yo);J.sirve=null;continue}const cx=rnd(-9,-6.5),cy=-J.s*rnd(-.5,3);this.pasar(cx,cy,true,75,m,yo)}}else mueve(m,0,0,6)}
      else if(J.para===m&&J.pase){const p=J.pase;if(p.alto&&!J.falla)ir(m,p.x,p.y,6.6,10);else{const c=this.cruce(m,b.x,b.y,b.vx,b.vy,6.5)||p,l=hip(c.x-m.x,c.y-m.y)||1;l>1?mueve(m,(c.x-m.x)/l*6.7,(c.y-m.y)/l*6.7,11):ir(m,c.x,c.y,6.6,10)}}
      else if(J.pica?.m===m){ir(m,m.tx,m.ty,6.5,9)}
      else if(m.tx===undefined)ir(m,Math.min(-7,b.x+4),m.y*.92,4);else ir(m,J.due&&!m.apura&&!J.sinOff?Math.min(m.tx,this.linea()-.3):m.tx,m.ty,m===yo&&J.pared?6.3:4.7,m===yo&&J.pared?9:6)}
    // defensores
    const vd=4.55+o.lvl*.038,D=this.ents.filter(d=>d.k==='su'),car=J.due||(J.pase?J.para:null),pre=D.filter(d=>!d.caido).sort((p,q)=>hip(p.x-b.x,p.y-b.y)-hip(q.x-b.x,q.y-b.y)).slice(0,b.x>-19?2:1);
    for(const d of D){
      if(d.caido>0){mueve(d,0,0,4);continue}
      if(pre.includes(d)&&car&&!J.tiro){const w=J.due?.3:.15,l=hip(b.x,b.y)||1,ad=J.due&&hip(d.x-b.x,d.y-b.y)>2.4?1.2:.1;ir(d,b.x+(car.vx||0)*w-b.x/l*ad,b.y+(car.vy||0)*w-b.y/l*ad,J.duelo?.d===d?vd*1.12:vd,7);
        const e=J.due;if(e&&J.corre&&J.duelo?.d===d){this.pasoDuelo(dt,vd);if(J.fin)return}
        else if(e&&J.corre&&!J.duelo&&!J.corre.fin&&d.cd<=0&&hip(d.x-b.x,d.y-b.y)<1.95){J.duelo={d,t:0,T:cl(.4+(this.hab(e).gam-o.lvl)*.0022+this.hab(e).gam*.0008,.32,.58)}}}
      else if(d.cubre&&J.pica){const p=J.pica,u=J.due?.5:1;ir(d,J.due?p.m.tx*u+b.x*(1-u)+1:p.m.x+1.2,J.due?p.m.ty*u+b.y*(1-u):p.m.y,vd*(J.due?.85+Math.min(.25,(this.leido||0)*.08):1.25)*(this.jd?.arrastre&&J.pica.m.duo?.85:1),7)}
      else if(d.mk){d.tarda=Math.max(0,(d.tarda||0)-dt);ir(d,d.mk.x*.86+b.x*.02,d.mk.y*.84,vd*(d.cen?.t==='vivo'?.8:J.pica?.m===d.mk&&!J.due?1.22:.88)*(d.tarda>0?.3:1),5)}else if(d.muro)ir(d,-9,d.y*.7,vd*.7,4);else ir(d,cl(b.x+8,-12,-6),b.y*.35,vd*.8,5)}
    const T=this.ents;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const p=T[i],q=T[j];if(p.k!==q.k)continue;const l=hip(p.x-q.x,p.y-q.y);if(l<1.3&&l>.01){const k=(1.3-l)/2/l,x=(p.x-q.x)*k,y=(p.y-q.y)*k;p.x+=x;p.y+=y;q.x-=x;q.y-=y}}
    if(this.dejo&&(this.dejo.t-=dt)<=0)this.dejo=null;
    // arquero y pelota
    if(!J.tiro){const l=hip(b.x,b.y)||1,ad=J.due&&l<13?cl((13-l)*(this.arq.per?.t==='salidor'?.62:.42),.8,this.arq.per?.t==='salidor'?3.8:2.8):J.pase?.fil?cl((22-l)*.42,1.2,5.2):cl(l*.07,.5,1.3);ir(this.arq,b.x/l*Math.min(ad,l*.5),cl(b.y/l*ad*1.7,-3.2,3.2),this.arq.caido>0?0:J.pase?.fil?4.6:3.4);if(!(this.arq.caido>0)&&this.arq.roll){this.arq.roll=0;this.arq.lift=undefined;this.arq.brazos=0}this.arq.h=Math.atan2(b.y-this.arq.y,b.x-this.arq.x)}
    if(J.tiro)this.pasoTiro(dt);
    else if(J.due){const e=J.due,ve=hip(e.vx,e.vy),k=.56+.3*Math.max(0,Math.sin(e.fa*.8))*Math.min(1,ve/5);if(J.lento){const p=J.pica;p.t+=dt;if(p.t>1.5||hip(p.m.tx-p.m.x,p.m.ty-p.m.y)<.5||this.presion(e)<1.15&&p.t>.25){J.lento=false;J.pausa=true;J.tp=.2}}b.x+=(e.x+Math.cos(e.h)*k-b.x)*Math.min(1,dt*22);b.y+=(e.y+Math.sin(e.h)*k-b.y)*Math.min(1,dt*22);b.z=0;b.gi=(b.gi||0)+hip(e.vx,e.vy)*dt*3;
      if(hip(this.arq.x-b.x,this.arq.y-b.y)<1){this.arq.brazos=1;J.due=this.arq;return this.termina(e===yo?'atajada':'ok_c')}
      if(J.corre?.fin&&!J.duelo&&!J.quiebre){if(J.t>(o.tipo==='contra'?22:15))return this.termina('tarde');this.frena(e)}}
    else{const p=J.pase;this.ruedaLibre(dt);if(p){p.t+=dt;
        if(p.alto&&!J.falla){const m=J.para;if(!J.gana&&p.t>p.T-.34){if(m&&hip(m.x-p.x,m.y-p.y)<2.6)this.abreBarra(m);else J.falla=true}
          if(J.gana&&p.t>=p.T-.03){m.x+=(p.x-.35-m.x)*.8;m.y+=(p.y-m.y)*.8;b.z=1.45;b.vx=b.vy=b.vz=0;this.frena(m,1);J.volea=true;m.vx=m.vy=0;m.h=Math.atan2(-m.y,-m.x)}
          if(!J.gana){const c=D.find(d=>!d.caido&&hip(d.x-b.x,d.y-b.y)<.6&&b.z<1.8&&p.t>.32);if(c){J.due=c;J.pase=null;return this.termina(p.de===yo?'corta':'ok_c',1)}}}
        else{const l=e=>hip(e.x-b.x,e.y-b.y),cer=L=>L.reduce((p,q)=>!p||l(q)<l(p)?q:p,null),mc=cer(this.ents.filter(e=>e.k==='mio'&&!(e.caido>0)&&(e!==p.de||p.t>(p.suelta?.55:.7)))),ri=cer(D.filter(d=>!(d.caido>0)&&!(d===p.bl&&p.t<.5))),
            // si la disputan, es del que está más cerca
            to=mc&&b.z<1.6&&(l(mc)<1.1||l(mc)<1.7&&ri&&l(ri)<p.corto&&l(mc)<l(ri)+.45)?mc:null;
          if(to&&p.t>.1){if(J.off&&to===J.para){J.due=to;J.pase=null;return this.termina('offside',1)}J.falla=false;b.z=0;return this.frena(to)}
          const c=p.t>.12&&(ri&&l(ri)<p.corto&&b.z<1.8&&ri||(!(p.suelta&&(p.t<.5||this.arq.caido>0))&&hip(this.arq.x-b.x,this.arq.y-b.y)<1.2&&b.z<2.4&&this.arq));if(c){J.due=c;J.pase=null;return this.termina(p.suelta?p.de===yo?p.suelta:J.asis?'casi':'ok_c':p.de===yo?'corta':'ok_c',1)}}
        if(b.x>.3||Math.abs(b.y)>34||p.t>4.5)return this.termina(p.suelta?p.de===yo?p.suelta:'ok_c':p.de===yo?'larga':'ok_c',.9)}}
    this.seguir(dt)}
  // tiro con final escrito: penales de otros y remates del rival
  tiroF(ty,tz,v,r,su){const J=this.J,b=this.b,D=hip(b.x,ty-b.y),T=D/v,q=this.arq;J.due=null;J.pen=false;this.quieta=false;J.gol=su?null:this.yoE;J.tiro={x0:b.x,y0:b.y,z0:b.z,ty,tz,T,cur:0,t:0,ras:tz<.5,vz:(tz-b.z+4.9*T*T)/T,r,uf:r==='atajada'?cl(1-1.15/Math.abs(b.x),.4,1):1,rea:.12,vel:r==='atajada'?Math.max(5,Math.abs(ty-q.y)/Math.max(.12,T-.14)):3.4,hacia:r==='atajada'?ty:r==='gol'&&Math.random()<.6?-Math.sign(ty)*2.2:cl(ty,-3.4,3.4)*.5,qy:q.y,forz:1,su};this.vuelo()}
  // ---------- defender: el arco de x=0 es el tuyo y la tienen ellos ----------
  defender(o){this.amb=null;this.fest=null;this.cinta=[];this.dejo=null;this.quieta=false;this.gris=0;const s=pick([-1,1]),e=this.ents=[],yo=this.yoE=this.jug('mio',-18.5,s*1.5,{yo:1,num:this.yo.num,h:Math.PI}),R=this.jug('su',-25,s*rnd(3,7));
    e.push(yo,R,this.jug('su',-19.5,-s*rnd(8,11)),this.jug('su',-15,s*rnd(11,14)),this.jug('mio',-10,-s*5.5),this.jug('mio',-9,s*7),this.arq=this.jug('arq',-.9,0,{h:Math.PI}));
    if(o.pers){R.cen=o.pers.cen;R.num=o.pers.cen.num}this.b={x:R.x+.6,y:R.y,z:0,vx:0,vy:0,vz:0};
    const J=this.J={o,s,t:0,tp:0,due:R,pausa:true,fin:null,ult:null,sinOff:true,n:{acc:0,gam:0,pas:0,tiro:0},def:{n:0}};this.planDef();this.seguir(1);return new Promise(r=>J.res=r)}
  planDef(){const J=this.J,D=J.def,R=J.due,yo=this.yoE,tapa=m=>{const dx=m.x-R.x,dy=m.y-R.y,D=hip(dx,dy)||1;return this.ents.some(q=>{if(q.k!=='mio'||q===yo)return false;const u=((q.x-R.x)*dx+(q.y-R.y)*dy)/D;return u>1&&u<D&&Math.abs((q.x-R.x)*dy-(q.y-R.y)*dx)/D<1.5})},ops=this.ents.filter(q=>q.k==='su'&&q!==R).map(m=>({tipo:'pase',m,w:(1+(m.x-R.x)*.05+(hip(m.x-yo.x,m.y-yo.y)>5?.5:0))*(tapa(m)?.2:1)}));ops.push({tipo:'lleva',x:cl(R.x+5.5,-40,-7),y:R.y*.72+(yo.y>R.y?-2.4:2.4),w:1.25});
    let u=Math.random()*ops.reduce((a,q)=>a+Math.max(.2,q.w),0),pl=ops[0];for(const q of ops){u-=Math.max(.2,q.w);if(u<=0){pl=q;break}}D.plan=pl;D.ve=Math.random()<cl(.52+J.o.a.cab*.0045,.55,.93)?pl:pick(ops.filter(q=>q!==pl));D.t=0;D.vuela=false;D.toco=false;D.pts=null;D.barre=false}
  intentoDef(t){const J=this.J,yo=this.yoE,z=t.at(-1),B=this.P(yo.x,yo.y,.4),R=this.P(J.due.x,J.due.y,.8);if(hip(z.x-R.x,z.y-R.y)<40)return{tipo:'barre'};if(hip(z.x-B.x,z.y-B.y)<20)return null;const G=this.piso(z.x,z.y);return{tipo:'corre',pts:[[cl(G.x,-42,-.5),cl(G.y,-33,33)]]}}
  accionDef(k){const J=this.J,D=J.def,R=J.due;J.pausa=false;J.n.acc++;this.alActuar?.();D.barre=k.tipo==='barre';D.pts=D.barre?null:k.pts[0];if(D.plan.tipo==='pase')D.sale=D.barre?.3:.2}
  pasoDef(dt,ir,mueve){const J=this.J,D=J.def,b=this.b,yo=this.yoE,o=J.o,a=o.a,R=J.due,vm=(5.1+a.vel*.034)*(1-.17*this.fat())*(D.barre?1.12:1);D.t+=dt;
    if(yo.caido>0)mueve(yo,0,0,4);else if(D.barre)ir(yo,b.x+b.vx*.1,b.y+b.vy*.1,vm,12);else if(D.pts)ir(yo,D.pts[0],D.pts[1],vm,12);
    for(const m of this.ents){if(m===yo||m===this.arq||m===R&&!D.vuela)continue;if(m.k==='su'){if(D.vuela&&D.plan.m===m){const c=this.cruce(m,b.x,b.y,b.vx,b.vy,5.6);c?ir(m,c.x,c.y,6,10):ir(m,b.x,b.y,6,10)}else if(D.plan.tipo==='pase'&&D.plan.m===m)ir(m,m.x,m.y,0);else ir(m,cl(b.x+(m.ade??=rnd(2,5)),-22,-9),m.y*.985,3.6,5)}else{const cerca=this.ents.filter(q=>q.k==='mio'&&q!==yo).sort((p,q)=>hip(p.x-b.x,p.y-b.y)-hip(q.x-b.x,q.y-b.y))[0]===m;cerca?ir(m,b.x*.72,b.y*.75,4.3,6):ir(m,-8,m.y*.8,3.4,5)}}
    ir(this.arq,-1.1,cl(b.y*.12,-1.8,1.8),3);this.arq.h=Math.atan2(b.y-this.arq.y,b.x-this.arq.x);
    const roba=(p,falla)=>{if(D.toco)return false;D.toco=true;if(Math.random()<p){J.due=yo;this.termina('robo',1.1);return true}falla?.();return false};
    if(D.vuela){this.ruedaLibre(dt);D.v=(D.v||0)+dt;{const ly=hip(yo.x-b.x,yo.y-b.y);if(!(yo.caido>0)&&(ly<.55||ly<1.15&&!D.toco)){if(ly<.55)D.toco=false;if(roba(ly<.55?1:cl(.3+(a.fis+a.vel-2*o.lvl)*.006,.12,.6)))return}}
      const c=this.ents.find(m=>m.k==='mio'&&m!==yo&&hip(m.x-b.x,m.y-b.y)<.7);if(c&&D.v>.12&&hip(D.plan.m.x-b.x,D.plan.m.y-b.y)>hip(c.x-b.x,c.y-b.y)){J.due=c;return this.termina('zafa',1)}
      const m=D.plan.m;if(b.x>.3||Math.abs(b.y)>34||D.v>4){J.due=null;return this.termina('zafa',1)}if(hip(m.x-b.x,m.y-b.y)<.95){J.due=m;D.vuela=false;b.vx=b.vy=0;D.t=Math.max(D.t,.95)}}
    else if(R){if(D.plan.tipo==='pase'&&!D.salio){ir(R,R.x,R.y,0);if(D.t>D.sale){D.salio=1;D.vuela=true;D.v=0;R.pat=.3;Son.patada();const m=D.plan.m,d=hip(m.x-b.x,m.y-b.y)||1,v=9+.6*d+o.lvl*.02;b.z=b.vz=0;b.vx=(m.x-b.x)/d*v;b.vy=(m.y-b.y)/d*v}}
      else if(D.plan.tipo==='lleva')ir(R,D.plan.x,D.plan.y,4.7+o.lvl*.018,8);else ir(R,R.x,R.y,0);
      if(!D.vuela){b.x+=(R.x+Math.cos(R.h)*.6-b.x)*Math.min(1,dt*20);b.y+=(R.y+Math.sin(R.h)*.6-b.y)*Math.min(1,dt*20);
        if(hip(yo.x-b.x,yo.y-b.y)<(D.barre?1.35:1.2)&&!(yo.caido>0)){yo.tk=.35;if(roba(cl(.34+((a.fis+a.vel)/2-o.lvl)*.01+(D.barre?-.02:0)+(D.ve===D.plan?.06:0),.12,.86),()=>{yo.caido=D.barre?1.4:.8;if(D.barre&&Math.random()<.3)this.termina('faltam',1)}))return;if(J.fin)return}}
      const larga=D.plan.tipo==='lleva'?1.2:1.15;if(D.t>larga&&(D.plan.tipo==='lleva'||D.salio)){D.n++;D.salio=0;const S=J.due;
        if(S.x>-14.5||D.n>=3){const pr=hip(yo.x-S.x,yo.y-S.y)<2.4,co=this.ents.some(m=>m.k==='mio'&&m!==yo&&hip(m.x-S.x,m.y-S.y)<2),g=Math.random()<cl(.4+(S.x+16)*.018+(o.lvl-55)*.003-(pr?.17:0)-(co?.09:0),.05,.5);S.pat=.3;Son.patada();const z=pick([-1,1]),r=g?'gol':Math.random()<.65?'atajada':'afuera';J.def.fin=1;this.tiroF(z*(r==='afuera'?rnd(4.2,5.5):rnd(1.6,3.2)),rnd(.2,1.9),23,r,true);return}
        J.pausa=true;J.tp=0;this.planDef();Son.tono(300,.05,'triangle',.06)}}
    if(J.tiro)this.pasoTiro(dt);this.seguir(dt)}
  guiasDef(c){const J=this.J,D=J.def,W=this.W,yo=this.yoE,R=J.due,B=this.P(R.x,R.y,.3),v=D.ve,f=v.tipo==='pase'?this.P(v.m.x,v.m.y,.2):this.P(v.x,v.y,.2);
    c.strokeStyle='#ff7f94';c.lineWidth=5;c.setLineDash([.5,10]);c.beginPath();c.moveTo(B.x,B.y);c.lineTo(f.x,f.y);c.stroke();c.setLineDash([]);c.lineWidth=3;c.beginPath();c.ellipse(f.x,f.y,20,11,0,0,7);c.stroke();
    this.cartelito(c,v.tipo==='pase'?'¿Pase?':'¿La lleva?',cl((B.x+f.x)/2,60,W-60),(B.y+f.y)/2-10,'#ffb0bd');const q=this.P(yo.x,yo.y,2);this.cartelito(c,this.yo.apodo||this.yo.nom.split(' ')[0],q.x,q.y-5);const r=this.P(R.x,R.y,2.1);this.cartelito(c,R.cen?R.cen.n:'La tiene',r.x,r.y-5,'#ff9aab');
    const t=this.traza,k=t&&this.intentoDef(t);if(k){const A=this.P(yo.x,yo.y,.2),z=t.at(-1),n=k.tipo==='barre'?B:z;c.strokeStyle='#8fd8ff';c.lineWidth=5.5;c.setLineDash([.5,10]);c.beginPath();c.moveTo(A.x,A.y);c.lineTo(n.x,n.y);c.stroke();c.setLineDash([]);this.cartelito(c,k.tipo==='barre'?'Ir al piso':'Cortar acá',cl(z.x,60,W-60),Math.max(66,z.y-42),'#8fd8ff','700 17px Barlow,sans-serif')}
    c.globalAlpha=1}
  // corre hacia la tribuna y los demás van a buscarlo
  pasoFest(dt,ir,mueve){const F=this.fest,e=F.e;F.t+=dt;const X=-2.6,fr=F.tipo==='rodillas'&&F.t>1.150||F.tipo==='cielo'&&F.t>1.300||F.tipo==='salto'&&F.t>1.300;
    if(F.t<.35)mueve(e,e.vx,e.vy,3);else if(fr){mueve(e,0,0,F.tipo==='rodillas'?2.2:7);e.h+=(((F.tipo==='rodillas')===this.arriba?0:Math.PI)-e.h)*Math.min(1,dt*3)}else if(F.tipo==='abrazo'&&F.con){ir(e,F.con.x-.55,F.con.y,6.5,10)}else ir(e,X,F.y,7.4,9);
    let i=0;for(const m of this.ents)if(m.k==='mio'&&m!==e){const a=2.200+i*.9;i++;if(F.tipo==='abrazo'&&m===F.con)ir(m,e.x+.55,e.y,6.5,10);else ir(m,e.x-Math.abs(Math.sin(a))*1.900-.6,e.y+Math.cos(a)*2.300,6.400,7)}}
  // estela de la pelota en pases y tiros
  rastro(){const J=this.J,L=this.estl??=[],b=this.b;if(J&&!J.pausa&&!J.barra&&(J.tiro&&!J.tiro.ya||J.pase))L.push([b.x,b.y,b.z+.17]);else L.shift();if(L.length>13)L.shift()}
  dibTierra(c){const L=this.tierra;if(!L?.length)return;c.fillStyle=this.primera?'#bfe3b4':'#c9b98c';for(const p of L){const dt=.016;p.t+=dt;p.vz-=9*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z=Math.max(0,p.z+p.vz*dt);const q=this.P(p.x,p.y,p.z);c.globalAlpha=Math.max(0,1-p.t/.55)*.8;c.beginPath();c.arc(q.x,q.y,q.m*.07,0,7);c.fill()}c.globalAlpha=1;this.tierra=L.filter(p=>p.t<.55)}
  // el círculo se cierra sobre el rival: hay que tocar cuando llega al aro
  dibDuelo(c){const J=this.J,Q=J.duelo;if(!Q||!J.due)return;const q=this.P(Q.d.x,Q.d.y,.85),r=22,u=(Q.t-Q.T*.8)/(Q.T*.8),m=this.margen(J.due)/(Q.T*.8),R=Math.max(8,r-u*52),en=Math.abs(u)<=m,usado=Q.tap!==undefined;c.lineWidth=Math.max(2.5,m*104);c.strokeStyle=usado?Q.ok===2?'#46e08f':Q.ok===1?'#6fb0ff':'#d64a63':'#46e08f70';c.beginPath();c.arc(q.x,q.y,r,0,7);c.stroke();if(!usado){c.lineWidth=4;c.strokeStyle=en?'#ffffff':'#ffffffc0';c.beginPath();c.arc(q.x,q.y,R,0,7);c.stroke();if(this.ayudaAmague)this.cartelito(c,'¡Tocá y deslizá!',q.x,q.y-46,en?'#8ff0c0':'#fff','800 22px "Saira Condensed",sans-serif')}}
  dibEstela(c){const L=this.estl;if(quieto||!L||L.length<3)return;c.lineCap='round';c.strokeStyle='#ffffff';for(let i=1;i<L.length;i++){const p=this.P(...L[i-1]),q=this.P(...L[i]);if(hip(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1])>3)continue;c.globalAlpha=i/L.length*.4;c.lineWidth=q.m*.36*i/L.length;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke()}c.globalAlpha=1}
  ruedaLibre(dt){const b=this.b;if(b.vx===undefined)return;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.z>0||b.vz>0){b.vz-=9.8*dt;b.z+=b.vz*dt;if(b.z<=0){b.z=0;b.vz=Math.abs(b.vz)>2?-b.vz*.45:0;b.vx*=.72;b.vy*=.72}}else{const k=Math.exp(-.55*dt);b.vx*=k;b.vy*=k}b.gi=(b.gi||0)+hip(b.vx,b.vy)*dt*3}
  vive(s,p){const J=this.J;return!s.forz&&!J.fin&&(J.reb||0)<3&&J.o.tipo!=='penal'&&!J.penal&&Math.random()<p}
  pasoTiro(dt){const J=this.J,s=J.tiro,b=this.b,a=this.arq;s.t+=dt;const u=s.t/s.T;
    if(!s.ya){const px=b.x;b.x=s.x0*(1-u);b.y=s.y0+(s.ty-s.y0)*u+s.cur*4*u*(1-u);b.z=s.ras?s.z0+(s.tz-s.z0)*u:Math.max(0,s.z0+s.vz*s.t-4.9*s.t*s.t);b.gi=(b.gi||0)+dt*24;
      if(!s.forz)for(const d of this.ents)if(d.k==='su'&&!d.caido&&px<=d.x&&b.x>d.x&&Math.abs(b.y-d.y)<.45&&(d.muro&&J.salta?b.z>.45&&b.z<2.3:b.z<(d.muro?1.85:1.7))){s.ya=1;d.pat=.2;Son.tono(130,.09,'triangle',.2,80);if(this.vive(s,1))return this.suelta(J.gol,'bloqueo',d);b.vx=-5;b.vy=rnd(-4,4);b.vz=2;this.termina(s.mate?(J.asis?'casi':'ok_c'):'bloqueo',1);s.blo=1;break}
      if(!s.ya&&u>=s.uf){s.ya=1;const r=s.r;if(r!=='atajada')b.x=0;if(r==='gol'){b.vx=5;b.vy=0;b.vz=0}else if(r==='atajada'){Son.tono(150,.12,'triangle',.22,90);this.golpe(3);if(this.vive(s,Math.abs(b.y-s.qy)<.8?.12:.45))return this.suelta(J.gol,'atajada');s.tiene=b.z;b.vx=b.vy=b.vz=0}else if(r==='palo'){this.golpe(6);if(this.vive(s,1)){Son.tono(900,.25,'triangle',.2);return this.suelta(J.gol,'palo')}b.vx=-9;b.vy=-Math.sign(s.ty)*2;b.vz=1;Son.tono(900,.25,'triangle',.2)}else{const v=hip(s.x0,s.ty-s.y0)/s.T;b.vx=v*.6;b.vy=0;b.vz=1}
        if(s.forz)this.termina(s.su?(r==='gol'?'golsu':'zafa'):r==='gol'?'golm':'casi',J.o.auto?1.25:1.6);else this.termina(s.mate?(r==='gol'?(J.asis?'as':'golm'):J.asis?'casi':'ok_c'):r,r==='gol'?2.1:1.35)}}
    else if(s.tiene!==undefined){const c=cl((s.t-s.v.tc)*3,0,1);b.z=s.tiene+(Math.min(s.tiene,.35)-s.tiene)*c*c}
    else{this.ruedaLibre(dt);if(s.r==='gol'&&!s.blo&&b.x>1.4){b.x=1.4;b.vx=0}}
    const v=s.v;if(v&&s.t>v.rea&&!s.blo){const k=Math.min(1,(s.t-v.rea)/Math.max(.05,v.tc-v.rea)),e=k*(2-k),cae=cl((s.t-v.tc)*3,0,1);a.y=v.qy+(v.py-v.qy)*e;a.vx=a.vy=0;a.roll=v.th*e;a.lift=v.lift+(3-v.lift)*cae*cae;a.brazos=1;a.h=Math.PI}}
  // ---------- repetición ----------
  repetir(){const K=this.cinta;if(quieto||!K||K.length<25)return Promise.resolve();this.amb=null;this.J=null;this.gris=0;return new Promise(res=>{this.rep={t:0,i:0,u:0,res};this.foto(K[0]);this.seguir(1)})}
  foto(f){this.ents=f.e;this.b={...f.b}}
  pasoRep(dt){const R=this.rep,K=this.cinta;R.t+=dt;R.u+=dt*.55;while(R.i<K.length-1&&R.u>K[R.i].dt){R.u-=K[R.i].dt;R.i++}this.foto(K[R.i]);this.seguir(dt);if(R.fin||R.i>=K.length-1&&(R.z=(R.z||0)+dt)>.5){this.rep=null;this.cinta=[];R.res()}}
  recibe(){this.fiesta=3.4;this.festejo([this.loc.c1,this.loc.c2,'#ffffff'],240);this.piso2=Array.from({length:90},()=>({x:rnd(-17,1),y:rnd(-24,24),a:rnd(3),c:pick(['#ffffff','#ffffff',this.loc.c1,this.loc.c2])}))}
  cantar(txt){this.canto={txt,t:3.4};Son.canto()}
  pasoAmb(dt){const A=this.amb,b=this.b;if(!quieto)for(const e of this.ents){if(e.k==='arq')continue;const x=e.ox+Math.sin(this.t*.5+e.id)*5+(b.x+25)*.3,y=e.oy+Math.cos(this.t*.4+e.id*2)*4,dx=x-e.x,dy=y-e.y,l=hip(dx,dy)||1,v=Math.min(4.4,l*1.5);e.vx=dx/l*v;e.vy=dy/l*v;e.x+=e.vx*dt;e.y+=e.vy*dt;if(v>.5)e.h=Math.atan2(e.vy,e.vx);e.fa+=dt*(2+v*2)}
    const dx=A.a.x-b.x,dy=A.a.y-b.y,l=hip(dx,dy);if(l<.7){if((A.t=(A.t||0)+dt)>.35){A.t=0;const k=Math.random()<.82?A.a.k:A.a.k==='mio'?'su':'mio';A.a=pick(this.ents.filter(e=>e.k===k&&e!==A.a))}}else if(!quieto){const v=Math.min(15,l/dt);b.x+=dx/l*v*dt;b.y+=dy/l*v*dt;b.gi=(b.gi||0)+dt*10}b.z=0;this.seguir(dt)}
  // ---------- dibujo ----------
  poli(ps,col){const c=this.c;c.fillStyle=col;c.beginPath();ps.forEach((p,i)=>{const q=this.P(p[0],p[1],p[2]||0);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.closePath();c.fill()}
  li(ps,w=.13,col='rgba(255,255,255,.88)'){const c=this.c;c.strokeStyle=col;c.lineWidth=Math.max(1.4,w*this.F/(this.dist||95));c.beginPath();ps.forEach((p,i)=>{const q=this.P(p[0],p[1],p[2]||0);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.stroke()}
  arc(x,y,r,a,b){const o=[];for(let i=0;i<=18;i++){const t=a+(b-a)*i/18;o.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}return o}
  dibuja(){const c=this.c;if(!this.mio||!this.f)return;const sq=this.sacude||0;this.sacude=sq>.3?sq*.88:0;c.setTransform(this.d,0,0,this.d,Math.sin(this.t*83)*sq*this.d*.6,Math.cos(this.t*71)*sq*this.d*.6);const W=this.W,H=this.H,P=this.primera;c.lineCap=c.lineJoin='round';
    const g=P?['#23875a','#1b7049']:['#33714d','#2b6343'];c.fillStyle=g[1];c.fillRect(0,0,W,H);
    for(let i=-1;i<15;i+=2)this.poli([[-5.5*(i+1),-48],[-5.5*i,-48],[-5.5*i,48],[-5.5*(i+1),48]],g[0]);
    if(P)for(let i=-7;i<7;i+=2)this.poli([[-60,i*5.5],[0,i*5.5],[0,i*5.5+5.5],[-60,i*5.5+5.5]],'rgba(255,255,255,.035)');
    // tierra pelada: mucha en el barrio, apenas en el área chica de Primera
    if(!P)for(const[x,y,q]of[[-2.2,0,3.4],[-11,0,1.7],[-24,10,2.6],[-31,-9,3.6],[-15,-14,2.2]]){this.poli(this.arc(x,y,q*1.15,0,6.3),'rgba(122,128,80,.4)');this.poli(this.arc(x,y,q*.8,0,6.3),'rgba(146,138,92,.5)')}else{this.poli(this.arc(-1.4,0,2.6,0,6.3),'rgba(150,170,100,.1)')}
    c.lineWidth=1.2;for(const o of[0,1]){c.strokeStyle=o?'rgba(8,40,24,.34)':'rgba(190,240,200,.2)';c.beginPath();for(const m of this.matas)if(m.o==o){const q=this.P(m.x,m.y);if(q.x<0||q.x>W||q.y<0||q.y>H)continue;const h=q.m*m.h;c.moveTo(q.x-h*.5,q.y);c.lineTo(q.x-h*.8,q.y-h);c.moveTo(q.x,q.y);c.lineTo(q.x,q.y-h*1.25);c.moveTo(q.x+h*.5,q.y);c.lineTo(q.x+h*.8,q.y-h)}c.stroke()}
    for(const m of this.piso2){const q=this.P(m.x,m.y);c.save();c.translate(q.x,q.y);c.rotate(m.a);c.fillStyle=m.c;c.globalAlpha=.8;c.fillRect(-2.5,-1.2,5,2.4);c.restore()}
    this.li([[-75,-34],[0,-34],[0,34],[-75,34]]);this.li([[0,-20.15],[-16.5,-20.15],[-16.5,20.15],[0,20.15]]);this.li([[0,-9.16],[-5.5,-9.16],[-5.5,9.16],[0,9.16]]);this.li([[-52.5,-34],[-52.5,34]]);this.li(this.arc(-11,0,9.15,Math.PI-.93,Math.PI+.93));this.li(this.arc(-52.5,0,9.15,0,6.3));this.poli(this.arc(-11,0,.2,0,6.3),'#fff');this.li(this.arc(0,34,1,Math.PI,Math.PI*1.5));this.li(this.arc(0,-34,1,Math.PI/2,Math.PI));
    // banderines del córner
    for(const y of[-34,34]){const a=this.P(0,y),b=this.P(0,y,1.5);if(a.x>-30&&a.x<W+30){c.strokeStyle='#e8eef0';c.lineWidth=2.5;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();const f=Math.sin(this.t*5+y)*3;c.fillStyle=this.mio.c1;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x+a.m*.75,b.y+4+f);c.lineTo(b.x,b.y+a.m*.5);c.fill()}}
    // fondo: carteles y la gente de espaldas
    this.poli([[3.6,-60],[20,-60],[20,60],[3.6,60]],P?'#0e2748':'#1b2620');const nom=CARTEL[P?'primera':'barrio'],col=P?['#0b1626','#14508a','#0d6b45','#e8eef0','#0b1626','#8d2438']:['#1d4a36','#e2e6df','#1c3d63','#0f2018','#274d6e','#d9dfd8'];
    const fin=this.J?.fin,fe=fin==='gol'||fin==='as'||fin==='golm'||this.fiesta>0,ale=k=>fe&&(this.fiesta>0?k===this.loc:distCol(k.c1,this.mio.c1)<1),filas=P||this.cla?5:2;
    const publico=f=>{const z0=.5+f*.75;if(this.arriba)this.poli([[5+f*1.25,-60,z0-.45],[5+f*1.25,60,z0-.45],[6.3+f*1.25,60,z0+.3],[6.3+f*1.25,-60,z0+.3]],f&1?'#0c1c2e':'#112539');
      for(let i=0;i<this.gente.length;i++){const h=this.gente[i];if((i*7+f*5)%(P?17:6)===0&&!this.cla)continue;const al=ale(h.k),q=this.P(h.x+f*1.25,h.y+f*.5,z0+(al?Math.abs(Math.sin(this.t*9+h.f+f))*.6:Math.sin(this.t*1.6+h.f+f)*.05)),m=q.m;if(q.x<-20||q.x>W+20||q.y>H+m*2||q.y<-m*2)continue;const pi=PIEL[Math.floor(h.f+f)%6];
        if(al||h.a&&this.cla){c.strokeStyle=pi;c.lineWidth=m*.2;const w=Math.sin(this.t*7+h.f)*m*.18;c.beginPath();c.moveTo(q.x-m*.32,q.y+m*.2);c.lineTo(q.x-m*.5+w,q.y-m*.62);c.moveTo(q.x+m*.32,q.y+m*.2);c.lineTo(q.x+m*.5+w,q.y-m*.62);c.stroke()}
        c.fillStyle=h.c;c.beginPath();c.roundRect(q.x-m*.42,q.y,m*.84,m*1.4,m*.25);c.fill();c.fillStyle='rgba(4,10,20,.18)';c.fillRect(q.x+m*.12,q.y+m*.1,m*.3,m*1.2);c.fillStyle=this.arriba?pi:h.p;c.beginPath();c.arc(q.x,q.y-m*.12,m*.33,0,7);c.fill();if(this.arriba){c.fillStyle=h.g||h.p;c.beginPath();c.arc(q.x,q.y-m*.16,m*.35,Math.PI,0);c.fill();c.fillStyle='#1a1210';c.fillRect(q.x-m*.14,q.y-m*.1,m*.07,m*.08);c.fillRect(q.x+m*.07,q.y-m*.1,m*.07,m*.08);if(al){c.fillStyle='#5b1c1c';c.beginPath();c.arc(q.x,q.y+m*.06,m*.09,0,7);c.fill()}}}};
    if(this.arriba){for(let f=filas-1;f>=0;f--){publico(f);if(f===1)this.banderas(c,W)}this.bengalas(c)}
    for(let i=0;i<14;i++){const y=-42+i*6,k=i%6,q=this.P(3.6,y+3,.28);this.poli([[3.6,y],[3.6,y+5.92],[3.6,y+5.92,1.05],[3.6,y,1.05]],col[k]);if(q.x<-120||q.x>W+120)continue;c.font=`700 ${q.m*.78}px "Saira Condensed",sans-serif`;c.textAlign='center';c.fillStyle=distCol(col[k],'#ffffff')<200?'#0b1626':'#fff';c.fillText(nom[k],q.x,q.y,q.m*5.6)}
    if(!this.arriba){publico(0);if(this.cla)this.bengalas(c)}
    this.luz();
    // congelado: se apaga el color de la cancha y quedan vivos los jugadores
    if(this.gris>.02){c.save();c.globalAlpha=this.gris*.88;c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';c.globalAlpha=this.gris*.42;c.fillStyle='#0c1c3a';c.fillRect(0,0,W,H);c.restore()}
    if(this.lluvia&&!quieto){c.strokeStyle='rgba(215,232,255,.34)';c.lineWidth=1.3;c.beginPath();for(let i=0;i<60;i++){const x=(i*137.5+this.t*40)%W,y=(i*71.3+this.t*(520+i%5*60))%H;c.moveTo(x,y);c.lineTo(x-1.5,y+9)}c.stroke()}
    this.aros(c);if(this.aro){const a=this.aro,q=this.P(a.x,a.y),u=a.t/.4;c.globalAlpha=(1-u)*.8;c.strokeStyle='#8ff0c0';c.lineWidth=3;c.beginPath();c.ellipse(q.x,q.y,q.m*(.6+u*1.5),q.m*(.35+u*.9),0,0,7);c.stroke();c.globalAlpha=1}this.dibEstela(c);this.dibTierra(c);
    const L=this.ents.map(e=>({d:this.P(e.x,e.y).d,f:()=>this.figura(e)}));L.push({d:this.P(this.b.x,this.b.y).d-.15,f:()=>this.bola()},{d:this.P(0,this.b.y).d+(this.arriba?.2:-.6),f:()=>this.arcoD()});
    for(const e of this.ents)this.sombra(e);L.sort((a,b)=>b.d-a.d).forEach(o=>o.f());
    this.papelitos(c);this.guias(c);
    if(this.canto){const a=Math.min(1,this.canto.t*2);c.globalAlpha=a;this.cartelito(c,'♪ '+this.canto.txt+' ♪',W/2+Math.sin(this.t*5)*3,this.arriba?H*.2:H-26,'#ffffff','800 22px "Saira Condensed",sans-serif');c.globalAlpha=1}
    if(this.rep){c.fillStyle='#03070d';c.fillRect(0,0,W,30);c.fillRect(0,H-30,W,30);c.fillStyle=this.t%1<.6?'#d64a63':'#5b2230';c.beginPath();c.arc(20,15,6,0,7);c.fill();c.textAlign='left';c.fillStyle='#fff';c.font='800 18px "Saira Condensed",sans-serif';c.fillText('Repetición',34,21);c.textAlign='right';c.font='600 13px Barlow,sans-serif';c.fillStyle='#a9c4e4';c.fillText('Tocá para saltar',W-14,H-11)}
  }
  // trapos largos con los colores, que ondean
  banderas(c,W){for(const t of this.trapos){const n=9,a=[],b=[];for(let i=0;i<=n;i++){const y=t.y+(i/n-.5)*t.w*2.300,o=Math.sin(this.t*3.200+t.f+i*.7)*.16;const p=this.P(6.6,y,2.750+o),q=this.P(6.5,y,1.350+o);a.push(p);b.push(q)}if(a[n].x<-20&&a[0].x<-20||a[0].x>W+20&&a[n].x>W+20)continue;
      const tira=(u,v,col)=>{c.fillStyle=col;c.beginPath();a.forEach((p,i)=>{const x=p.x+(b[i].x-p.x)*u,y=p.y+(b[i].y-p.y)*u;i?c.lineTo(x,y):c.moveTo(x,y)});for(let i=n;i>=0;i--)c.lineTo(a[i].x+(b[i].x-a[i].x)*v,a[i].y+(b[i].y-a[i].y)*v);c.fill()};tira(0,1,t.k.c1);tira(.34,.66,t.k.c2)}}
  // humo de los clásicos
  bengalas(c){if(!this.cla||quieto)return;const L=this.humo;if(L.length<34&&Math.random()<(this.fiesta?.8:.16)){const y=pick([-21,-4,13]);L.push({y:y+rnd(-1,1),z:2,v:rnd(.5,1.200),f:rnd(6),t:0,c:Math.random()<.6?this.loc.c1:this.loc.c2})}
    for(const h of L){h.t+=.016;const q=this.P(5.500,h.y+Math.sin(h.t*1.300+h.f)*.8+h.t*.7,h.z+h.t*h.v),r=q.m*(.7+h.t*1.050);c.globalAlpha=Math.max(0,.27*(1-h.t/3.400));c.fillStyle=h.c;c.beginPath();c.arc(q.x,q.y,r,0,7);c.fill()}c.globalAlpha=1;this.humo=L.filter(h=>h.t<3.400)}
  luz(){const c=this.c,W=this.W,H=this.H;if(!this.vig){const g=c.createRadialGradient(W*.5,H*.5,H*.2,W*.5,H*.5,W*.62);g.addColorStop(0,'rgba(190,255,225,.13)');g.addColorStop(.5,'rgba(120,200,190,0)');g.addColorStop(1,'rgba(2,8,20,.62)');this.vig=g}c.fillStyle=this.vig;c.fillRect(0,0,W,H)}
  arcoD(){const n='rgba(235,245,255,.36)',R=this.red,k=R?Math.exp(-R.t*2.400)*Math.cos(R.t*9)*.85:0,o=(x,y,z)=>[x+(R?k*Math.exp(-((y-R.y)**2+(z-R.z)**2)*.9):0),y,z];
    this.poli([[.05,-3.66],[2,-3.66],[2,3.66],[.05,3.66]],'rgba(4,22,18,.22)');
    for(let i=0;i<=12;i++){const y=-3.66+i*.61;this.li([[0,y,2.44],[1.1,y,2.3],o(1.350,y,1.600),o(1.650,y,.9),[2,y,0]],.02,n)}for(let i=0;i<=5;i++){const z=i*.46,x=2-z*.39,l=[[0,-3.66,z]];for(let y=-3.66;y<=3.67;y+=.915)l.push(o(x,y,z));l.push([0,3.66,z]);this.li(l,.02,n)}this.c.lineCap='round';this.li([[0,3.66],[0,3.66,2.44],[0,-3.66,2.44],[0,-3.66]],.25,'#0b1622');this.li([[0,3.66],[0,3.66,2.44],[0,-3.66,2.44],[0,-3.66]],.17,'#fff')}
  aros(c){const J=this.J;if(!J||J.fin)return;const g=this.gris,pu=1+Math.sin(this.t*4)*.07;
    if(J.pausa&&g>.3&&!J.pen&&!J.sinOff&&!this.quieta){const x=this.linea();if(x<-1){c.globalAlpha=g*.55;c.setLineDash([7,8]);this.li([[x,-34],[x,34]],.05,'#9cc4ff');c.setLineDash([]);c.globalAlpha=1}}
    for(const e of this.ents){if(e.k!=='mio'||J.o.auto)continue;const q=this.P(e.x,e.y),m=q.m,yo=J.def?e===this.yoE:e===J.due;if(!yo&&(g<.1||J.pen||J.barra))continue;const du=e.duo,of=!yo&&this.adelantado(e);c.globalAlpha=yo?.45+.55*g:g*.9;c.lineWidth=du?3:2.2;c.fillStyle=yo?'#46e08f38':of?'#d64a6322':du?'#3f8cff38':'#ffffff1c';c.strokeStyle=yo?'#46e08f':of?'#e0687d':du?'#5aa2ff':'#ffffffb5';c.beginPath();c.ellipse(q.x,q.y,m*1.15*(yo?1:pu),m*.68*(yo?1:pu),0,0,7);c.fill();c.stroke()}c.globalAlpha=1}
  sombra(e){const c=this.c,q=this.P(e.x,e.y),m=q.m;c.fillStyle='rgba(0,10,14,.3)';c.beginPath();c.ellipse(q.x,q.y+m*.02,m*.46,m*.17,0,0,7);c.fill();if(this.primera){c.fillStyle='rgba(0,10,14,.13)';for(const[a,b]of[[.75,.24],[-.75,.24],[.62,-.2],[-.62,-.2]]){c.beginPath();c.ellipse(q.x+m*a,q.y+m*b,m*.78,m*.15,Math.atan2(b,a),0,7);c.fill()}}else{c.fillStyle='rgba(0,10,14,.2)';c.beginPath();c.ellipse(q.x+m*.55,q.y+m*.06,m*.8,m*.18,.08,0,7);c.fill()}}
  bola(){const b=this.b,s=this.P(b.x,b.y),q=this.P(b.x,b.y,b.z+.17),r=q.m*.24,c=this.c;c.fillStyle='rgba(0,14,12,.42)';c.beginPath();c.ellipse(s.x,s.y,r*1.1,r*.55,0,0,7);c.fill();
    const e=this.estela??=[],u=e.at(-1);if(u&&hip(u.x-q.x,u.y-q.y)>80)e.length=0;e.push({x:q.x,y:q.y});if(e.length>10)e.shift();if(!this.J?.due&&!this.amb)e.forEach((p,i)=>{c.fillStyle=`rgba(255,255,255,${i*.03})`;c.beginPath();c.arc(p.x,p.y,r*(.3+i*.07),0,7);c.fill()});
    c.fillStyle='#fff';c.beginPath();c.arc(q.x,q.y,r,0,7);c.fill();c.fillStyle='#1a2230';const g=b.gi||0;for(let i=0;i<3;i++){c.beginPath();c.arc(q.x+Math.cos(g+i*2.1)*r*.55,q.y+Math.sin(g+i*2.1)*r*.55,r*.26,0,7);c.fill()}}
  // muñeco cabezón, dibujado en una grilla de 100 de alto con los pies en 0
  figura(e){const c=this.c,kit=e.k==='mio'?this.mio:e.k==='arq'?{dib:'liso',c1:'#22a06a',c2:'#e9eef2'}:this.su,lk=e.yo?this.yo.look:e.duo?this.duoD.look:null,piel=lk?lk.piel:PIEL[e.id%6],pelo=lk?lk.pelo:PELO[e.id%4],pn=lk?lk.peinado:['corto','degrade','rulos','mohicano','flequillo','corto','rapado'][e.id%7];
    const q=this.P(e.x,e.y),m=q.m,ch=Math.cos(e.h),sh=Math.sin(e.h),d=ch*this.r[0]+sh*this.r[1],av=(ch*this.f[0]+sh*this.f[1])/hip(this.f[0],this.f[1]),esp=av>.42,v=hip(e.vx,e.vy),A=Math.min(1,v/4.5),a=e.fa,l=Math.abs(d),s=d<0?-1:1,fin=this.J?.fin,fe=e.k==='mio'&&(fin==='gol'||fin==='as'||fin==='golm');
    let sal=fe?Math.abs(Math.sin(this.t*7+e.id))*16:0;if(this.J?.volea&&this.J.due===e)sal=9;if(e.muro&&this.J?.salta&&!this.J.fin){const s=this.J.tiro;sal=s?Math.sin(Math.min(1,s.t/.6)*Math.PI)*24:Math.abs(Math.sin(this.t*5+e.id))*5}
    const F=this.fest,yF=fe&&F&&F.e===e,pose=yF&&F.t>.35?F.tipo:null,rod=pose==='rodillas'&&F.t>1.150,avi=pose==='avion',cie=pose==='cielo'&&F.t>1.300;if(fe&&F&&(yF?!(pose==='salto'&&F.t>1.300):v>2.500))sal=0;
    c.save();c.translate(q.x,q.y);c.scale(m*.0192,m*.0192);const rol=(e.roll||0)*(this.r[1]<0?-1:1);if(rol){c.translate(0,-(e.lift??22)*Math.abs(rol));c.rotate(rol)}else if(e.caido>0){c.rotate(s*1.35*Math.min(1,e.caido*4));}else if(e.tk>0)c.rotate(-s*.45);else c.rotate(avi?Math.sin(F.t*5)*.22+d*.12:d*.13*A);if(rod)c.translate(0,11);
    const ln0=(p,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((z,i)=>i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.stroke()},ln=(p,w,col)=>{ln0(p,w+3,'#0a131d');ln0(p,w,col)},rr=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
    const sho=distCol(kit.c1,'#ffffff')<60?kit.c2:oscuro(kit.c1,.68),bot=lk?lk.botin:['#0b1018','#e9eef2','#1fa56b','#2a6d9c'][e.id%4],med=distCol(kit.c2,piel)<90?kit.c1:kit.c2;c.translate(0,-sal);
    if(rod)for(const k of[-1,1]){const hx=k*7;ln([[hx,-27],[hx+k*2+d*7,-13]],9.5,piel);ln([[hx+k*2+d*7,-13],[hx-d*6+k*3,-9]],8.5,med)}
    else for(const k of[-1,1]){const w=Math.sin(a+(k>0?0:Math.PI)),up=Math.max(0,Math.cos(a+(k>0?0:Math.PI))),hx=k*7*(1-l*.45);let fx=hx+w*17*A*d,fy=-2-up*12*A-(1-l)*Math.max(0,w)*5*A;if((e.pat>0||e.tk>0)&&k>0){const z=e.pat>0?Math.sin((1-e.pat/.3)*Math.PI):1;fx=hx+s*(6+17*l)*z;fy=-6-11*z}const kx=(hx+fx)/2+s*(up*5+2)*A*l,ky=(-27+fy)/2;ln([[hx,-27],[kx,ky]],9.5,piel);ln([[kx,ky],[fx,fy-2]],8.5,med);ln0([[kx+(fx-kx)*.12,ky+(fy-2-ky)*.12],[kx+(fx-kx)*.24,ky+(fy-2-ky)*.24]],8.5,distCol(med,'#ffffff')<120?kit.c1:'#ffffff');ln([[fx,fy],[fx+d*6,fy]],7,bot)}
    const brazo=k=>{const w=Math.sin(a+(k>0?Math.PI:0)),x=k*13*(1-l*.4);let cx=x+k*5+w*6*A*d,cy=-41,mx=x+k*5+w*13*A*d,my=-32-Math.abs(w)*5*A;if(e.lev!==undefined){const z=this.P(e.x,e.y,.8+e.lev*1.2),y=(z.y-q.y)/(m*.0192);mx=k*24;my=y;cx=k*25;cy=(y-50)/2+4}else if(avi||rod){cx=x+k*13;cy=rod?-46:-50;mx=x+k*25;my=rod?-37:-52}else if(cie){if(k>0){cx=x+k*4;cy=-68;mx=x-k*2;my=-94}}else if(yF&&v>2){cx=x+k*11;cy=-46;mx=x+k*19;my=-60}else if(e.brazos||fe){cx=x+k*9;cy=-62;mx=x+k*8;my=-82}else if(A<.3){const o=Math.sin(this.t*2.200+e.id)*1.200;cx=x+k*6;cy=-41;mx=x+k*3;my=-31+o}ln([[x,-50],[cx,cy],[mx,my]],7,piel);ln0([[x,-50],[(x+cx)/2,(cy-50)/2]],11.5,'#0a131d');ln0([[x,-50],[(x+cx)/2,(cy-50)/2]],9,kit.c1);if(e.yo&&this.capi&&k===1){const u=(x+cx)/2,w=(cy-50)/2;ln0([[u-3,w-1],[u+3,w+1]],5,'#fff')}if(e.k==='arq')ln([[mx,my],[mx,my]],11,'#fff')};
    if(e.lev===undefined)brazo(-s);
    // torso
    const an=26-l*5;rr(-an/2-1.700,-56.700,an+3.400,38,8.500,'#0a131d');c.save();c.beginPath();c.roundRect(-an/2,-55,an,30,7);c.clip();c.fillStyle=kit.c1;c.fillRect(-20,-60,40,40);c.fillStyle=kit.c2;const D=kit.dib;if(D==='bastones')for(const x of[-10,-1.8,6.4])c.fillRect(x,-60,4.2,40);else if(D==='banda')c.fillRect(-20,-45,40,8);else if(D==='mitades')c.fillRect(0,-60,20,40);else if(D==='cruzada'){c.beginPath();c.moveTo(-14,-57);c.lineTo(-7,-57);c.lineTo(14,-31);c.lineTo(14,-24);c.closePath();c.fill()}else if(D==='ve'){c.beginPath();c.moveTo(-14,-56);c.lineTo(-7,-56);c.lineTo(0,-44);c.lineTo(7,-56);c.lineTo(14,-56);c.lineTo(0,-35);c.closePath();c.fill()}c.fillStyle='rgba(0,8,20,.17)';c.fillRect(s>0?-20:5,-60,15,40);c.fillStyle='rgba(255,255,255,.13)';c.fillRect(s>0?5:-9,-60,4,40);c.restore();rr(-an/2+.5,-31,an-1,11,4,sho);rr(s>0?an/2-4:-an/2+1,-30,3,9,1,distCol(sho,'#ffffff')<120?kit.c1:'#ffffffb0');if(!esp){c.fillStyle=kit.c2;c.beginPath();c.moveTo(-5+d*2,-55);c.lineTo(5+d*2,-55);c.lineTo(d*2.5,-49.500);c.fill()}
    if(esp&&e.k!=='arq'){const cla=distCol(kit.c1,'#ffffff')<200;c.font='800 19px "Saira Condensed",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle=cla?'#fff':'#0a0f16';c.fillStyle=cla?'#0a0f16':'#fff';const n=e.yo?this.yo.num:e.num??8;c.strokeText(n,0,-36);c.fillText(n,0,-36)}
    brazo(s);if(e.lev!==undefined)brazo(-s);
    // cabeza
    const by=-A*Math.abs(Math.sin(a))*1.6;c.translate(d*2.5,by);const os=oscuro(pelo,.8);
    if(pn==='largo'||pn==='trenzas')rr(-18-d*3,-88,36,pn==='largo'?37:34,10,os);if(pn==='rulos'){c.fillStyle=pelo;for(const[x,y]of[[-15,-79],[-14,-90],[-5,-97],[6,-97],[14,-90],[15,-79]]){c.beginPath();c.arc(x-d*2,y,8,0,7);c.fill()}}
    if(!esp){for(const k of[-1,1])if(k*d<.6){c.fillStyle=oscuro(piel,.86);c.beginPath();c.arc(k*16.5-d*3,-70,4,0,7);c.fill()}}
    rr(-17.700,-90.700,35.400,38.400,11.500,'#0a131d');rr(-16,-89,32,35,10,piel);if(!esp){c.fillStyle=oscuro(piel,.86);c.globalAlpha=.55;c.beginPath();c.roundRect(s>0?-16:7,-86,9,31,7);c.fill();c.globalAlpha=1}
    if(esp){rr(-17,-92,34,pn==='rapado'?26:31,11,pn==='rapado'?oscuro(pelo,.95):pelo);if(pn==='degrade')rr(-16,-70,32,8,3,oscuro(piel,.7))}
    else{const x=d*7;if(fe){c.fillStyle='#5b1c1c';c.beginPath();c.ellipse(x,-62.500,5.500-l*2,4.200,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(x-4+l,-66,8-l*2,1.900)}else{c.fillStyle=oscuro(piel,.55);c.beginPath();c.roundRect(x-4,-63.500,8-l*3,2.200,1);c.fill()}c.fillStyle='#120d0b';for(const k of[-1,1]){const ex=x+k*6.5*(1-l*.35);c.beginPath();c.ellipse(ex,-74,2.6,(this.t+e.id*.7)%3.700<.12?.5:3.200,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(ex+.3,-76,1.300,1.300);c.fillStyle='#120d0b'}ln([[x-9,-79.5],[x-4,-80]],1.8,os);ln([[x+4,-80],[x+9,-79.5]],1.8,os);
      const bk=-s*l*9;c.save();c.beginPath();c.roundRect(-17,-93,34,40,11);c.clip();c.fillStyle=pelo;if(pn==='rapado'){c.globalAlpha=.75;c.fillRect(-18,-93,36,7.5);c.globalAlpha=1}else{c.fillRect(-18,-93,36,pn==='flequillo'?14.5:10);if(l>.35)c.fillRect(s>0?-18:18-9*l,-93,9*l,pn==='degrade'?14:20)}if(pn==='trenzas')for(const x of[-9,-3,3,9])ln([[x,-93],[x,-84]],1.4,os);c.restore()}
    if(pn==='mohicano')rr(-5-d*4,-101,11,17,5,pelo);if(pn==='degrade'||pn==='corto')rr(-13-d*2,-95,27,8,5,pelo);if(lk?.extra==='vincha')rr(-17,-84,34,4.5,1,'#fff');
    c.restore()}
  festejo(cs=[this.mio.c1,this.mio.c2,'#ffffff'],n=110){if(quieto)return;this.papel=Array.from({length:n},(_,i)=>({x:Math.random()*this.W,y:-Math.random()*this.H,v:120+Math.random()*170,w:4+Math.random()*5,f:Math.random()*6,c:cs[i%3]}))}
  papelitos(c){if(!this.papel)return;const t=this.t,d=Math.min(.05,t-(this.tp??t));this.tp=t;for(const p of this.papel){p.y+=p.v*d;c.save();c.translate(p.x+Math.sin(t*3+p.f)*14,p.y);c.rotate(t*4+p.f);c.fillStyle=p.c;c.fillRect(-p.w/2,-p.w/3,p.w,p.w*.6*Math.abs(Math.cos(t*5+p.f))+1);c.restore()}if(this.papel.every(p=>p.y>this.H)){this.papel=null;this.tp=undefined}}
  cartelito(c,t,x,y,col='#fff',f='700 14px Barlow,sans-serif'){c.font=f;c.textAlign='center';c.lineWidth=4;c.strokeStyle='rgba(4,10,18,.85)';c.fillStyle=col;c.strokeText(t,x,y);c.fillText(t,x,y)}
  // el botón para mandar a picar
  dibBoton(c){const m=this.picable();this.boton=null;if(!m||this.gris<.2)return;const W=this.W,H=this.H,yo=m===this.yoE,t=yo?'Picar vos':`¡Picá, ${this.duoD.apodo}!`;c.font='800 21px "Saira Condensed",sans-serif';const w=Math.max(118,c.measureText(t).width+34),h=46,der=this.arriba||this.P(0,0).x<W*.46,x1=W-w-(W>700?30:12),x0=W>700?30:12,tapa=x=>this.ents.some(e=>{if(e.k!=='mio')return false;const q=this.P(e.x,e.y,.8);return q.x>x-26&&q.x<x+w+26&&q.y>y-44&&q.y<y+h+44}),y=H-h-(der?62:12),x=tapa(x1)&&!tapa(x0)?x0:x1;this.boton={x,y,w,h,m};c.globalAlpha=Math.min(1,this.gris*1.2);c.fillStyle='#050b14';c.beginPath();c.roundRect(x-2,y-2,w+4,h+5,15);c.fill();c.fillStyle='#2563c9';c.beginPath();c.roundRect(x,y,w,h,13);c.fill();c.fillStyle='#ffffff26';c.beginPath();c.roundRect(x,y,w,h*.45,13);c.fill();c.textAlign='center';c.fillStyle='#fff';c.fillText(t,x+w/2,y+27);const nq=this.piqMax();for(let i=0;i<nq;i++){c.fillStyle=i<nq-(this.leido||0)?'#fff':'#ffffff40';c.beginPath();c.arc(x+w/2-(nq-1)*5+i*10,y+37,2.6,0,7);c.fill()}c.globalAlpha=1}
  guias(c){const J=this.J,W=this.W,H=this.H;this.boton=null;if(!J||J.fin)return;const g=this.gris,yo=this.yoE,nom=this.yo.apodo||this.yo.nom.split(' ')[0];
    const barra=(m,x,w,a,ok)=>{const q=this.P(m.x,m.y,2.45),X=cl(q.x-46,8,W-100),Y=Math.max(46,q.y-14);c.globalAlpha=a;c.fillStyle='#050b14';c.beginPath();c.roundRect(X-3,Y-3,98,20,6);c.fill();c.fillStyle='#24344a';c.fillRect(X,Y,92,14);c.fillStyle=ok===undefined?'#1fa56b':ok?'#46e08f':'#d64a63';c.fillRect(X+92*(.5-w),Y,184*w,14);c.fillStyle='#fff';c.fillRect(X+92*x-2,Y-4,4,22);c.globalAlpha=1};
    if(J.barra)barra(J.barra.m,J.barra.x,J.barra.w,1);else if(J.marca)barra(J.marca.m,J.marca.x,J.marca.w,Math.min(1,J.marca.t*4),J.marca.ok);
    this.dibDuelo(c);if(this.dejo&&!J.duelo){const q=this.P(this.dejo.x,this.dejo.y,2.1);this.cartelito(c,this.dejo.txt||(this.dejo.ok===2)?this.dejo.txt||'¡Qué amague!':'¡Pasó!',q.x,q.y,'#8ff0c0')}
    if(J.cola){this.cartelito(c,'Al toque',W/2,this.arriba?H*.2:H*.82,'#8ff0c0','800 22px "Saira Condensed",sans-serif')}
    const pi=J.pica;if(pi&&J.due){const m=pi.m,A=this.P(m.x,m.y,.1),Z=this.P(m.tx,m.ty,.1);c.globalAlpha=.9;c.strokeStyle='#6fb0ff';c.lineWidth=5;c.setLineDash([.5,10]);c.lineDashOffset=-this.t*40;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(Z.x,Z.y);c.stroke();c.setLineDash([]);c.lineDashOffset=0;c.lineWidth=3;c.beginPath();c.ellipse(Z.x,Z.y,24+Math.sin(this.t*7)*3,14,0,0,7);c.stroke();c.globalAlpha=1}
    if(J.o.auto)return;if(!J.def)this.dibBoton(c);if(g<.15||J.barra){if(yo&&!J.duelo&&!this.dejo){const q=this.P(yo.x,yo.y,2);this.cartelito(c,nom,q.x,q.y)}return}
    c.globalAlpha=g;if(J.def)return this.guiasDef(c);
    if(J.apuro!==undefined&&!J.n.acc){const q=this.P(yo.x,yo.y),u=cl(J.apuro/J.apuro0,0,1);c.strokeStyle=u<.35?'#ff6f86':'#fff';c.lineWidth=5;c.beginPath();c.ellipse(q.x,q.y,q.m*1.5,q.m*.9,0,-Math.PI/2,-Math.PI/2+u*Math.PI*2);c.stroke()}
    for(const e of this.ents){if(e.cen&&!e.caido){const q=this.P(e.x,e.y,2.15);this.cartelito(c,e.cen.n,q.x,q.y-12,'#ff9aab')}
      if(e.k==='su'&&!e.caido&&!e.muro&&!this.quieta&&hip(e.x-this.b.x,e.y-this.b.y)<2.6){const q=this.P(e.x,e.y,2.15);c.fillStyle='#ff6f86';c.beginPath();c.moveTo(q.x,q.y+5);c.lineTo(q.x-6,q.y-5);c.lineTo(q.x+6,q.y-5);c.fill()}
      if(e.k!=='mio'||J.pen&&e!==yo)continue;const q=this.P(e.x,e.y,1.98),v=e===yo?J.o.en/100:.85;const of=e!==J.due&&this.adelantado(e),pc=J.pica?.m===e;this.cartelito(c,of?'Adelantado':pc?'¡Dásela!':e===yo?nom:e.duo?this.duoD.apodo:e.num,q.x,q.y-7,of?'#ff9aab':e.duo?'#a9d0ff':'#fff');c.fillStyle='#050b14';c.fillRect(q.x-13,q.y-3,26,5);c.fillStyle='#46e08f';c.fillRect(q.x-12,q.y-2,24*v,3);
      if(e!==J.due&&e.pique&&!this.quieta){const y=q.y-27-Math.sin(this.t*6)*2,s=this.arriba?-1:1;c.strokeStyle='#8fd8ff';c.lineWidth=4;c.beginPath();c.moveTo(q.x-8,y-4*s);c.lineTo(q.x,y+3*s);c.lineTo(q.x+8,y-4*s);c.stroke()}}
    // ficha del que la tiene
    const D=J.due;if(D&&!(this.arriba&&this.ayuda)){const a=this.hab(D),X=this.arriba||this.P(0,0).x<W*.46?W-222:10;c.fillStyle='#050b14c4';c.beginPath();c.roundRect(X,H-52,212,42,10);c.fill();c.textAlign='left';c.fillStyle='#fff';c.font='700 15px Barlow,sans-serif';c.fillText(D===yo?`${this.yo.num}  ${nom}`:`${D.num}  ${D.duo?this.duoD.apodo:'Compañero'}`,X+10,H-34);c.fillStyle='#a9c4e4';c.font='600 13px Barlow,sans-serif';c.fillText(['vel','pas','def','gam'].map(k=>`${ {vel:'Vel',pas:'Pas',def:'Def',gam:'Gam'}[k]} ${Math.round(a[k])}`).join('   '),X+10,H-17)}
    // trazo
    const t=this.traza,k=t&&this.intento(t);if(t&&!k&&t.length>5){const z=t.at(-1);this.cartelito(c,'Soltá para cancelar',cl(z.x,80,W-80),Math.max(66,z.y-42),'#ffb0bd','700 17px Barlow,sans-serif')}if(k){const z=t.at(-1),B=this.P(this.b.x,this.b.y,.2),col={tiro:'#ffffff',pase:k.off||k.ri===2?'#ff8fa0':k.ri===1?'#a9d0ff':'#8ff0c0',corre:'#8fd8ff',pica:'#6fb0ff'}[k.tipo];if(k.tipo==='pica'){const q=this.P(k.m.x,k.m.y,.1);B.x=q.x;B.y=q.y}let fin=z;c.strokeStyle=col;c.lineWidth=5.5;c.setLineDash([.5,10]);c.beginPath();c.moveTo(B.x,B.y);
      if(k.tipo==='corre'){let l=0,x=this.b.x,y=this.b.y;for(const p of k.pts){const d=hip(p[0]-x,p[1]-y),F=this.largo(),u=Math.min(1,(F-l)/(d||1));x+=(p[0]-x)*u;y+=(p[1]-y)*u;l+=d;fin=this.P(x,y);c.lineTo(fin.x,fin.y);if(l>F)break}}
      else if(k.tipo==='tiro'){const n=k.cur/8*-hip(z.x-B.x,z.y-B.y),L=hip(z.x-B.x,z.y-B.y)||1,mx=(B.x+z.x)/2+(z.y-B.y)/L*n*2,my=(B.y+z.y)/2-(z.x-B.x)/L*n*2;c.quadraticCurveTo(mx,my,z.x,z.y)}
      else{if(k.m&&k.tipo==='pase')fin=this.P(k.gx,k.gy);k.alto?c.quadraticCurveTo((B.x+fin.x)/2,Math.min(B.y,fin.y)-60,fin.x,fin.y):c.lineTo(fin.x,fin.y)}
      c.stroke();c.setLineDash([]);c.lineWidth=3;c.beginPath();if(k.tipo==='tiro'){const s=this.punteria(J.due,k.y,k.cur)*.95,A=this.P(0,k.y,k.z),rx=Math.max(7,s*A.m),ry=Math.max(6,rx*.7);c.save();c.fillStyle='#ffffff26';c.beginPath();c.ellipse(A.x,A.y,rx,ry,0,0,7);c.fill();c.stroke();c.restore();c.beginPath();c.arc(z.x,z.y,4,0,7);}else if(k.tipo==='pase'){const G=this.piso(fin.x,fin.y),r=cl(this.desvio(this.hab(J.due).pas)*(.35+hip(G.x-this.b.x,G.y-this.b.y)/17)*this.P(G.x,G.y).m,9,70);c.ellipse(fin.x,fin.y,r,r*.6,0,0,7)}else c.ellipse(fin.x,fin.y,22,13,0,0,7);c.stroke();
      this.cartelito(c,k.tipo==='tiro'?(k.cur?'Tiro con curva':'Tiro'):k.tipo==='pase'?(k.off?'Está adelantado':k.ri===2?'Te la cortan':(k.fil?k.alto?'Filtrado alto':'Filtrado':k.alto?'Pase alto':'Pase')+(k.ri===1?', justo':'')):k.tipo==='pica'?'Que pique acá':'Correr',cl(z.x,60,W-60),Math.max(66,z.y-42),col,'700 17px Barlow,sans-serif')}
    c.globalAlpha=1}
}
