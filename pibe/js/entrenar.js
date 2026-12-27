// Entrenamientos: un ejercicio distinto por característica. Cada uno devuelve un puntaje de 0 a 1.
// Reusa la cámara y los muñecos de Escena (partido.js).
const EJ={
 def:{t:'Al ángulo',d:'Deslizá desde la pelota hasta el blanco. El muñeco se mueve y tapa.',n:5},
 gam:{t:'Slalom',d:'Deslizá hacia arriba o abajo para cambiar de carril y esquivar los conos.',n:12},
 pas:{t:'Al vacío',d:'Tocá el lugar al que va a llegar tu compañero, no donde está. Cuidado con los muñecos.',n:5},
 vel:{t:'Pique corto',d:'Esperá el verde. Después tocá izquierda y derecha, alternando, lo más rápido que puedas.',n:1},
 fis:{t:'Barra',d:'Mantené apretado para levantar y soltá en la zona verde. Son seis repeticiones.',n:6},
 cab:{t:'Pizarrón',d:'Mirá por dónde pasa la jugada y repetila tocando a los jugadores en orden.',n:3}};
class Practica{
  constructor(cv,s,id,alPunto){
    const E=this.E=Object.create(Escena.prototype);Object.assign(E,{cv,c:cv.getContext('2d'),t:0,foco:{x:0,y:0},ents:[],b:{x:0,y:0,z:0},J:null,amb:null,sinNombre:true});
    this.s=s;this.id=id;this.a=s.a[id.slice(0,3)];this.cans=s.en<40?.82:1;this.pts=[];this.alPunto=alPunto;this.cart='';
    E.vestir(CLUB[s.club],CLUB[rival(s).id],s,true);E.mide();this.ro=new ResizeObserver(()=>E.mide());this.ro.observe(cv);
    cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(!this.va)return;const p=E.pt(e);this.tr=[p];this.baja?.(p)};
    cv.onpointermove=e=>{if(this.tr){const p=E.pt(e);this.tr.push(p);this.mueve?.(this.tr)}};
    cv.onpointerup=cv.onpointercancel=()=>{const t=this.tr;this.tr=null;if(t&&this.va)this.sube?.(t)};
    this.kd=e=>{if(!this.va||e.repeat)return;const k={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',' ':'s'}[e.key];if(k){e.preventDefault();this.tecla?.(k,1)}};this.ku=e=>{if(this.va&&e.key===' ')this.tecla?.('s',0)};addEventListener('keydown',this.kd);addEventListener('keyup',this.ku);
    this['ini_'+id]();this.viva=true;let a=performance.now();
    const l=n=>{if(!this.viva)return;const dt=Math.min(.04,(n-a)/1000);a=n;this.cuadro(dt);requestAnimationFrame(l)};requestAnimationFrame(l);
  }
  cuadro(dt){const E=this.E;E.t+=dt;if(this.va)this.paso(dt);const c=E.c;c.setTransform(E.d,0,0,E.d,0,0);c.lineCap=c.lineJoin='round';this.dibuja(c,E.W,E.H);
    if(this.cart){c.font='800 46px "Saira Condensed",sans-serif';c.textAlign='center';c.lineWidth=9;c.strokeStyle='rgba(4,10,16,.8)';c.fillStyle='#fff';const y=E.H*(this.cy||.42);c.strokeText(this.cart,E.W/2,y);c.fillText(this.cart,E.W/2,y)}
    if(this.cartT>0&&(this.cartT-=dt)<=0)this.cart=''}
  empezar(){this.va=true;Son.silbato();return new Promise(r=>this.res=r)}
  cerrar(){this.viva=false;this.ro.disconnect();removeEventListener('keydown',this.kd);removeEventListener('keyup',this.ku)}
  dice(t,s=.7){this.cart=t;this.cartT=s}
  punto(v,t){this.pts.push(v);this.alPunto?.(this.pts);if(t)this.dice(t);if(v>.8)Son.tono(660,.14,'triangle',.14,990);else if(v<.2)Son.tono(170,.2,'triangle',.14,90);else Son.tono(440,.12,'triangle',.12)}
  fin(p){if(!this.va)return;this.va=false;const s=p??this.pts.reduce((a,b)=>a+b,0)/this.pts.length;setTimeout(()=>this.res(cl(s,0,1)),850)}
  muneco(x,y,extra){return{k:'mio',x,y,vx:0,vy:0,h:0,fa:0,id:7,...extra}}
  // ----- decorado -----
  campo(c,W,H,x0,x1,y0,y1,fx,fy){const E=this.E;E.camara();const h=E.P(fx,fy,0).y,g=c.createLinearGradient(0,0,0,Math.max(20,h));g.addColorStop(0,'#050b1b');g.addColorStop(1,'#17466a');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(let i=0,x=-20;x<W;i++){const w=40+(i*37)%50,a=26+(i*53)%44;c.fillStyle=['#122848','#173e48','#0f2140','#164437'][i%4];c.fillRect(x,h-a,w,a+4);c.fillStyle=i%3?'#0a1526':'#cfe8ff';c.fillRect(x+w*.35,h-a+9,7,8);x+=w}
    for(const x of[W*.18,W*.82]){const q=c.createRadialGradient(x,24,3,x,24,120);q.addColorStop(0,'rgba(225,242,255,.6)');q.addColorStop(1,'rgba(190,225,255,0)');c.fillStyle=q;c.fillRect(x-120,0,240,150);c.strokeStyle='#050b14';c.lineWidth=4;c.beginPath();c.moveTo(x,24);c.lineTo(x,h);c.stroke();c.fillStyle='#050b14';c.fillRect(x-22,14,44,20);c.fillStyle='#fff';for(let i=0;i<8;i++){c.beginPath();c.arc(x-15+i%4*10,19+(i>3?10:0),3.2,0,7);c.fill()}}
    c.fillStyle='#1a6a45';c.fillRect(0,h,W,H-h);for(let i=Math.floor(x0/5);i<x1/5;i++)if(i&1)E.poli([[i*5,y0],[i*5+5,y0],[i*5+5,y1],[i*5,y1]],'#165c3c')}
  cono(x,y,caido){const E=this.E,q=E.P(x,y),m=q.m,c=E.c;c.fillStyle='rgba(0,14,12,.35)';c.beginPath();c.ellipse(q.x+m*.1,q.y,m*.42,m*.15,0,0,7);c.fill();c.save();c.translate(q.x,q.y);if(caido)c.rotate(1.3);c.fillStyle='#c93f58';c.beginPath();c.moveTo(-m*.32,0);c.lineTo(-m*.07,-m*.85);c.lineTo(m*.07,-m*.85);c.lineTo(m*.32,0);c.closePath();c.fill();c.fillStyle='#f1f6f4';c.beginPath();c.moveTo(-m*.22,-m*.32);c.lineTo(-m*.15,-m*.56);c.lineTo(m*.15,-m*.56);c.lineTo(m*.22,-m*.32);c.closePath();c.fill();c.restore()}
  maniqui(x,y,ang){const E=this.E,c=E.c,a=x=>[Math.cos(ang)*x,Math.sin(ang)*x],q=E.P(x,y);c.fillStyle='rgba(0,14,12,.35)';c.beginPath();c.ellipse(q.x,q.y,q.m*.6,q.m*.17,0,0,7);c.fill();const p=(s,z)=>[x+a(s)[0],y+a(s)[1],z];E.li([p(0,0),p(0,.5)],.1,'#9fb4b0');E.poli([p(-.38,.35),p(.38,.35),p(.48,1.35),p(.3,1.55),p(-.3,1.55),p(-.48,1.35)],'#2a5c9c');E.poli([p(0,.35),p(.38,.35),p(.48,1.35),p(.3,1.55),p(0,1.55)],'#1f4478');const h=E.P(x,y,1.82);c.fillStyle='#2a5c9c';c.beginPath();c.arc(h.x,h.y,h.m*.23,0,7);c.fill()}
  orden(l){l.sort((a,b)=>this.E.P(b[0],b[1]).d-this.E.P(a[0],a[1]).d).forEach(o=>o[2]())}

  // ===== Definición: pegarle a blancos en el arco =====
  ini_def(){Object.assign(this.E,{yaw:Math.PI/2,inc:.22,dist:22,foco:{x:-8,y:0}});this.yo=this.muneco(-15,3.6,{yo:1});this.sig_def()}
  sig_def(){const z=[[-2.85,.55],[2.85,.55],[-2.85,1.85],[2.85,1.85],[-1.5,1.95],[1.5,1.95],[0,1.9]].filter(q=>!this.bl||q[0]!==this.bl[0]);this.bl=pick(z);this.E.b={x:-14,y:0,z:0};this.yo.x=-15;this.yo.y=3.6;this.yo.vx=this.yo.vy=0;this.yo.h=-.5;this.vu=null;this.esp=0;this.lim=5}
  sube_def(t){if(this.vu||this.esp)return;const a=t[0],z=t.at(-1);if(a.y-z.y<22)return;const A=this.E.arcoEn(z.x,z.y),n=(95-this.a)*.0055/this.cans;let cur=0;const dx=z.x-a.x,dy=z.y-a.y,l=Math.hypot(dx,dy);for(const p of t){const d=((p.x-a.x)*dy-(p.y-a.y)*dx)/l;if(Math.abs(d)>Math.abs(cur))cur=d}
    this.vu={t:-.3,T:.62,y:cl(A.y,-9,9)+rnd(-n,n),z:Math.max(.1,cl(A.z,.1,5)+rnd(-n,n)),cur:-cl(cur/l*6,-2,2)};}
  paso_def(dt){const b=this.E.b;this.yo.pat=Math.max(0,(this.yo.pat||0)-dt);this.mx=Math.sin(this.E.t*(1.1+this.a*.008))*2.3;
    if(this.esp>0){if((this.esp-=dt)<=0){if(this.pts.length>=5)return this.fin();this.sig_def()}return}
    const v=this.vu;if(!v){if((this.lim-=dt)<=0){this.punto(0,'Tarde');this.esp=.7}return}
    if(v.t<0){const y=this.yo,k=Math.min(1,dt*9);y.vx=2;y.vy=-6;y.h=-1.2;y.fa+=dt*16;y.x+=(-14.6-y.x)*k;y.y+=(.55-y.y)*k;v.t+=dt;if(v.t<0)return;y.vx=y.vy=0;y.h=0;y.pat=.3;Son.patada()}
    v.t+=dt;const u=Math.min(1,v.t/v.T);b.x=-14*(1-u);b.y=v.y*u+v.cur*4*u*(1-u);b.z=v.z*u+4.9*v.T*v.T*u*(1-u);b.gi=(b.gi||0)+dt*22;
    if(b.x>-1.1&&!v.p){v.p=1;if(Math.abs(b.y-this.mx)<.55&&b.z<2){this.punto(0,'Tapada');this.esp=.8;return}}
    if(u>=1){const d=Math.hypot(v.y-this.bl[0],v.z-this.bl[1]),den=Math.abs(v.y)<3.6&&v.z<2.4;if(d<.42)this.punto(1,'¡Al ángulo!');else if(d<.85)this.punto(.7,'Bien');else this.punto(den?.3:0,den?'Adentro':'Afuera');this.esp=.8}}
  dibuja_def(c,W,H){const E=this.E;E.zoom=Math.min(W/17,H/8.5);this.campo(c,W,H,-25,10,-40,40,10,0);E.li([[0,-30],[0,30]]);E.li([[0,-9.16],[-5.5,-9.16],[-5.5,9.16],[0,9.16]]);E.li([[-16.5,-20],[-16.5,20]]);E.arcoD();
    const[y,z]=this.bl,r=.62+Math.sin(E.t*5)*.03;for(const[k,o]of[[1,'#8ff0c055'],[.62,'#8ff0c0aa'],[.28,'#ffffff']]){const p=[];for(let i=0;i<20;i++)p.push([0,y+Math.cos(i*.3142)*r*k,z+Math.sin(i*.3142)*r*k]);E.poli(p,o)}
    E.sombra(this.yo);this.orden([[-1,this.mx||0,()=>this.maniqui(-1,this.mx||0,Math.PI/2)],[this.yo.x,this.yo.y,()=>E.figura(this.yo)],[E.b.x-.3,E.b.y,()=>E.bola()]]);this.raya(c,this.va&&!this.vu&&!this.esp)}
  raya(c,ok){const t=this.tr;if(!ok||!t||t.length<2)return;c.strokeStyle='#fff';c.lineWidth=5;c.setLineDash([2,10]);c.beginPath();t.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.setLineDash([]);const z=t.at(-1);c.lineWidth=3;c.beginPath();c.arc(z.x,z.y,12,0,7);c.stroke()}

  // ===== Gambeta: slalom por tres carriles =====
  ini_gam(){Object.assign(this.E,{yaw:.3,inc:.52,dist:24});this.yo=this.muneco(0,0,{yo:1});this.ca=0;this.v=6;this.filas=[];let g=0;for(let i=0;i<12;i++){let q;do q=cl(g+pick([-1,1,-1,1,2,-2]),-1,1);while(q===g);g=q;const bl=[-1,0,1].filter(c=>c!==g);this.filas.push({x:13+i*6.4,bl:i<2?[bl[0],bl[1]]:bl,g})}}
  mueve_gam(t){const a=t[0],z=t.at(-1);if(Math.abs(z.y-a.y)>20){this.cambia(z.y<a.y?1:-1);this.tr=[z]}}
  cambia(d){const n=cl(this.ca+d,-1,1);if(n!==this.ca){this.ca=n;Son.tono(300,.06,'triangle',.07,420)}}
  tecla_gam(k){if(k==='u')this.cambia(1);if(k==='d')this.cambia(-1)}
  paso_gam(dt){const y=this.yo,b=this.E.b;this.tz=Math.max(0,(this.tz||0)-dt);const vo=(6.2+this.a*.02+this.pts.length*.38)/(this.cans>.9?1:.94);this.v+=((this.tz?vo*.45:vo)-this.v)*Math.min(1,dt*5);const ob=this.ca*1.9;y.vy=(ob-y.y)*9;y.vx=this.v;y.x+=this.v*dt;y.y+=y.vy*dt;y.h=Math.atan2(y.vy*.6,y.vx);y.fa+=dt*(2+this.v*2.1);b.x=y.x+.75+Math.abs(Math.sin(y.fa*.5))*.3;b.y=y.y+y.vy*.03;b.z=0;b.gi=(b.gi||0)+dt*12;
    const f=this.filas[this.pts.length];if(f&&y.x>f.x-.25){const c=f.bl.find(c=>Math.abs(c*1.9-y.y)<.85);if(c!==undefined){f.ca=c;this.tz=.45;this.punto(0,'Cono')}else this.punto(1);if(this.pts.length>=12)this.fin()}}
  dibuja_gam(c,W,H){const E=this.E,y=this.yo;E.zoom=Math.min(W/25,H/11);E.foco={x:y.x+6.5,y:.4};this.campo(c,W,H,y.x-18,y.x+45,-16,26,y.x+8,26);for(const l of[-2.85,-.95,.95,2.85])E.li([[y.x-12,l],[y.x+34,l]],.06,'#ffffff40');
    const l=[[y.x,y.y,()=>E.figura(y)],[E.b.x,E.b.y-.1,()=>E.bola()]];for(const f of this.filas)if(f.x>y.x-9&&f.x<y.x+30)for(const k of f.bl)l.push([f.x,k*1.9,()=>this.cono(f.x,k*1.9,f.ca===k)]);E.sombra(y);this.orden(l)}

  // ===== Pase: anticipar la carrera =====
  ini_pas(){Object.assign(this.E,{yaw:.5,inc:.62,dist:32,foco:{x:-13,y:0}});this.yo=this.muneco(-25,-3,{yo:1});this.sig_pas()}
  sig_pas(){const s=pick([-1,1]),x=rnd(-13,-5);this.co=this.muneco(x,-s*10,{id:ri(1,30)});this.co.dx=rnd(-.14,.14);this.co.s=s;this.co.v=4.3+this.a*.02+this.pts.length*.35;this.co.h=Math.atan2(s,this.co.dx);this.mq=[0,1].map(i=>({x:rnd(-19,-15.5),y:(i?1:-1)*rnd(1.6,5)}));this.E.b={x:-24.3,y:-3,z:0};this.pa=null;this.esp=0;this.marca=null}
  baja_pas(p){if(this.pa||this.esp)return;const g=this.E.piso(p.x,p.y),n=(95-this.a)*.007/this.cans,b=this.E.b;const x=cl(g.x,-24,4)+rnd(-n,n),y=cl(g.y,-16,16)+rnd(-n,n);this.pa={t:0,T:Math.max(.3,Math.hypot(x-b.x,y-b.y)/21),x,y};this.marca=[g.x,g.y];this.yo.pat=.3;this.yo.h=Math.atan2(y-b.y,x-b.x);Son.patada()}
  paso_pas(dt){const m=this.co,b=this.E.b;this.yo.pat=Math.max(0,(this.yo.pat||0)-dt);if(this.esp>0){if((this.esp-=dt)<=0){if(this.pts.length>=5)return this.fin();this.sig_pas()}return}
    m.vy=m.s*m.v;m.vx=m.dx*m.v;m.y+=m.vy*dt;m.x+=m.vx*dt;m.fa+=dt*(2+m.v*2.1);const p=this.pa;
    if(p){p.t+=dt;const u=Math.min(1,p.t/p.T);b.x=-24.3+(p.x+24.3)*u;b.y=-3+(p.y+3)*u;b.gi=(b.gi||0)+dt*18;if(this.mq.some(q=>Math.hypot(q.x-b.x,q.y-b.y)<.58)){this.punto(0,'Cortada');this.esp=.8;return}
      if(u>=1){const d=Math.hypot(m.x-b.x,m.y-b.y);this.punto(d<1.25?1:d<2.5?.6:0,d<1.25?'¡Al pie!':d<2.5?'Llega justo':(b.y-m.y)*m.s>0?'Muy adelante':'Muy atrás');this.esp=.85}}
    else if(m.y*m.s>11){this.punto(0,'Se fue');this.esp=.7}}
  cancha(c,W,H){const E=this.E;E.zoom=Math.min(W/36,H/18);E.camara();c.fillStyle='#0b2f22';c.fillRect(0,0,W,H);E.poli([[-60,-40],[6,-40],[6,40],[-60,40]],'#1a6a45');for(let i=0;i<12;i+=2)E.poli([[-5.25*(i+1),-40],[-5.25*i,-40],[-5.25*i,40],[-5.25*(i+1),40]],'#165c3c');E.li([[0,-34],[0,34]]);E.li([[0,-20.15],[-16.5,-20.15],[-16.5,20.15],[0,20.15]]);E.li([[0,-9.16],[-5.5,-9.16],[-5.5,9.16],[0,9.16]]);E.luz();}
  dibuja_pas(c,W,H){const E=this.E;this.cancha(c,W,H);
    if(this.marca){const q=E.P(...this.marca);c.strokeStyle='#8ff0c0';c.lineWidth=3;c.beginPath();c.ellipse(q.x,q.y,20,11,0,0,7);c.stroke()}
    E.sombra(this.yo);E.sombra(this.co);this.orden([[this.yo.x,this.yo.y,()=>E.figura(this.yo)],[this.co.x,this.co.y,()=>E.figura(this.co)],[E.b.x,E.b.y,()=>E.bola()],[0,3.7,()=>E.arcoD()],...this.mq.map(q=>[q.x,q.y,()=>this.maniqui(q.x,q.y,Math.PI/2+.5)])])}

  // ===== Velocidad: largada y pasos alternados =====
  ini_vel(){Object.assign(this.E,{yaw:0,inc:.3,dist:20});this.yo=this.muneco(0,0,{yo:1});this.ri=this.muneco(0,2.3,{id:12});this.v=0;this.pie=0;this.luz=rnd(1.3,2.8);this.tt=0;this.tr2=0}
  baja_vel(p){this.pisa(p.x<this.E.W/2?-1:1)}
  tecla_vel(k){if(k==='l')this.pisa(-1);if(k==='r')this.pisa(1)}
  pisa(l){if(this.luz>0){if(!this.ant){this.ant=1;this.castigo=.5;this.dice('Te adelantaste',.8);Son.tono(170,.2,'triangle',.14,90)}return}if(this.castigo>0||this.tu)return;this.br=[l,.12];if(l===this.pie){this.v*=.72;return}this.pie=l;this.v+=1.02;Son.tono(l<0?190:220,.04,'triangle',.08)}
  paso_vel(dt){const y=this.yo,r=this.ri,M=40;if(this.br)this.br[1]-=dt;if(this.luz>0){if((this.luz-=dt)<=0){this.dice('¡Ya!',.5);Son.silbato()}return}
    this.castigo=Math.max(0,(this.castigo||0)-dt);this.tt+=dt;if(!this.tu)this.v*=Math.exp(-.92*dt);else this.v*=Math.exp(-2*dt);y.x+=this.v*dt;y.vx=this.v;y.fa+=dt*(1+this.v*2.1);
    const vr=6+this.a*.022;if(this.tt>.25)this.rv=(this.rv||0)+(vr-(this.rv||0))*Math.min(1,dt*2.6);if(this.tj)this.rv*=Math.exp(-3*dt);r.x+=(this.rv||0)*dt;r.vx=this.rv||0;r.fa+=dt*(1+(this.rv||0)*2.1);
    if(!this.tj&&r.x>=M)this.tj=this.tt;if(!this.tu&&y.x>=M)this.tu=this.tt;
    if(this.tu&&!this.listo&&(this.tj||this.tt>this.tu+.1)){this.listo=1;const d=(this.tj||this.tu+(M-r.x)/vr)-this.tu;const s=cl(.62+d*.3,.1,1);this.punto(s,d>0?'¡Le ganaste!':'Llegaste segundo');this.fin(s)}
    if(this.tt>13&&!this.listo){this.listo=1;this.punto(.05,'Sin aire');this.fin(.05)}}
  dibuja_vel(c,W,H){const E=this.E,y=this.yo;E.zoom=Math.min(W/19,H/8.4);E.foco={x:(this.va||this.listo?y.x:0)+4,y:1};this.campo(c,W,H,y.x-20,y.x+30,-9,14,y.x,14);E.poli([[-3,-1.4],[52,-1.4],[52,3.7],[-3,3.7]],'#1c3a60');for(const l of[-1.4,1.15,3.7])E.li([[-3,l],[52,l]],.08);for(let i=0;i<=8;i++)E.li([[i*5,-1.4],[i*5,-1.1]],.08);E.li([[0,-1.4],[0,3.7]],.14);
    for(let i=0;i<8;i++)for(let j=0;j<2;j++)E.poli([[40+j*.4,-1.4+i*.6375],[40.4+j*.4,-1.4+i*.6375],[40.4+j*.4,-.7625+i*.6375],[40+j*.4,-.7625+i*.6375]],(i+j)%2?'#fff':'#0a0f16');
    for(const e of[this.ri,y])E.sombra(e);this.orden([[y.x,y.y,()=>E.figura(y)],[this.ri.x,this.ri.y,()=>E.figura(this.ri)]]);
    const bx=W/2,by=64;c.fillStyle='#050b12e6';c.beginPath();c.roundRect(bx-46,by,92,38,12);c.fill();c.fillStyle=this.luz>0?'#d64a63':'#3a1520';c.beginPath();c.arc(bx-20,by+19,11,0,7);c.fill();c.fillStyle=this.luz>0?'#12382a':'#46e08f';c.beginPath();c.arc(bx+20,by+19,11,0,7);c.fill();
    for(const l of[-1,1]){const x=l<0?74:W-74,on=this.br&&this.br[0]===l&&this.br[1]>0,to=this.va&&this.luz<=0&&this.pie!==l;c.globalAlpha=to?.95:.5;c.fillStyle=on?'#46e08f':'#125a3d';c.beginPath();c.arc(x,H-72,on?46:50,0,7);c.fill();c.strokeStyle='#ffffff88';c.lineWidth=3;c.stroke();c.fillStyle='#fff';c.font='700 19px "Saira Condensed",sans-serif';c.textAlign='center';c.fillText(l<0?'Izquierda':'Derecha',x,H-66);c.globalAlpha=1}}

  // ===== Físico: levantar y soltar a tiempo =====
  ini_fis(){Object.assign(this.E,{yaw:0,inc:.12,dist:14,foco:{x:0,y:0}});this.yo=this.muneco(0,0,{yo:1,h:-Math.PI/2,lev:0});this.lv=0;this.sig_fis()}
  sig_fis(){this.zo=rnd(.6,.86);this.an=(.105-this.pts.length*.009)*this.cans;this.esp=0}
  baja_fis(){if(!this.esp&&this.lv<.05)this.ap=true}
  sube_fis(){if(this.ap)this.suelta()}
  tecla_fis(k,on){if(k==='s')on?this.baja_fis():this.sube_fis()}
  suelta(){this.ap=false;const d=Math.abs(this.lv-this.zo);if(this.lv<.12)return;this.punto(d<this.an*.45?1:d<this.an?.7:d<this.an*2?.25:0,d<this.an*.45?'¡Perfecta!':d<this.an?'Buena':this.lv>this.zo?'Te pasaste':'Corta');this.esp=.75}
  paso_fis(dt){this.tq=(this.tq||0)+dt;if(this.ap){this.lv+=dt*(.42+this.pts.length*.075+this.lv*.55+this.a*.0015);if(this.lv>=1.04){this.lv=1;this.suelta()}}else this.lv=Math.max(0,this.lv-dt*(this.esp>.35?.15:2.3));this.yo.lev=this.lv;
    if(this.esp>0&&(this.esp-=dt)<=0){this.tq=0;if(this.pts.length>=6)return this.fin();this.sig_fis()}else if(this.tq>9){this.punto(0,'Tarde');this.esp=.5;this.ap=false;this.tq=0}}
  dibuja_fis(c,W,H){const E=this.E;E.foco={x:0,y:0};E.zoom=Math.min(W/9,H/4.2);E.camara();const base=E.P(0,0).y;/* gimnasio */
    c.fillStyle='#0f2747';c.fillRect(0,0,W,H);const off=H*.8-base;c.save();c.translate(0,off);const h=E.P(0,3).y;c.fillStyle='#0b3a29';c.fillRect(0,h,W,H);c.fillStyle='#0d452f';for(let i=0;i<9;i+=2)c.fillRect(i*W/9,h,W/9,H);
    for(let i=0;i<5;i++){const x=W*(.04+i*.2);c.fillStyle='#17395f';c.fillRect(x,h-H*.62,W*.15,H*.5);c.fillStyle='#1d4a78';c.fillRect(x+4,h-H*.62+4,W*.075-6,H*.5-8)}c.fillStyle='#081425';c.fillRect(0,h-10,W,10);for(let i=0;i<7;i++){const x=W*.06+i*34;c.fillStyle=i%2?'#1d8a5b':'#2a5c9c';c.beginPath();c.arc(x,h-20,13,0,7);c.fill();c.fillStyle='#081425';c.beginPath();c.arc(x,h-20,4,0,7);c.fill()}
    const y=this.yo;y.x=this.ap?Math.sin(E.t*46)*.012*this.lv:0;E.sombra(y);E.figura(y);const z=.8+this.lv*1.2,ba=E.P(-1.55,-.22,z),bb=E.P(1.55,-.22,z),fl=this.lv*5;c.strokeStyle='#dfe8ec';c.lineWidth=6;c.beginPath();c.moveTo(ba.x,ba.y+fl);c.quadraticCurveTo((ba.x+bb.x)/2,ba.y-fl,bb.x,bb.y+fl);c.stroke();const n=1+Math.floor(this.pts.length/2);for(const[q,s]of[[ba,1],[bb,-1]])for(let i=0;i<=n;i++){const R=q.m*(.5-i*.07);c.fillStyle=i%2?'#2a5c9c':'#1d8a5b';c.beginPath();c.roundRect(q.x+s*(i*11)-5-(s<0?0:0),q.y+fl-R,10,R*2,4);c.fill();c.strokeStyle='#050b14';c.lineWidth=1.5;c.stroke()}c.restore();
    const gx=W-86,gt=74,gh=H-118;c.fillStyle='#050b12e6';c.beginPath();c.roundRect(gx,gt,44,gh,14);c.fill();const yy=v=>gt+gh-6-(gh-12)*Math.min(1,v);const f=(a,b,o)=>{c.fillStyle=o;c.fillRect(gx+5,yy(b),34,yy(a)-yy(b))};f(this.zo-this.an,this.zo+this.an,'#1f6b4a');f(this.zo-this.an*.45,this.zo+this.an*.45,'#46e08f');c.fillStyle='#fff';c.fillRect(gx-6,yy(this.lv)-3,56,6)}

  // ===== Cabeza: memorizar la jugada =====
  ini_cab(){this.n=[[.13,.5],[.28,.22],[.28,.78],[.42,.5],[.56,.2],[.56,.8],[.7,.45],[.84,.22],[.84,.76]];this.sig_cab()}
  sig_cab(){const l=3+this.pts.length+(this.a>55?1:0);this.sec=[];while(this.sec.length<l){const k=ri(0,8);if(k!==this.sec.at(-1)&&k!==this.sec.at(-2))this.sec.push(k)}this.fa='mira';this.ti=-.7;this.us=[];this.esp=0}
  nodo(i,W,H){const[x,y]=this.n[i];return{x:W*.09+x*W*.82,y:H*.2+y*(H*.74)}}
  baja_cab(p){if(this.fa!=='toca')return;const E=this.E;let k=-1,m=46;this.n.forEach((_,i)=>{const q=this.nodo(i,E.W,E.H),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<m){m=d;k=i}});if(k<0)return;const i=this.us.length;this.us.push(k);this.fl=[k,.25,k===this.sec[i]];
    if(k!==this.sec[i]){this.punto(i/this.sec.length*.7,'No era por ahí');this.fa='fin';this.esp=1.2}else{Son.tono(330+i*70,.12,'triangle',.12);if(this.us.length===this.sec.length){this.punto(1,'¡Eso!');this.fa='fin';this.esp=.9}}this.tq=0}
  paso_cab(dt){const pa=(.62-this.a*.0016)*(this.cans<.9?.88:1);if(this.fl&&(this.fl[1]-=dt)<=0)this.fl=null;if(this.fa==='mira'){const a=Math.floor(this.ti/pa);this.ti+=dt;const b=Math.floor(this.ti/pa);if(b!==a&&b>=0&&b<this.sec.length)Son.tono(330+b*70,.12,'triangle',.1);if(b>=this.sec.length){this.fa='toca';this.tq=0;this.dice('Tu turno',.6)}this.act=b}
    else if(this.fa==='toca'){if((this.tq+=dt)>7){this.punto(this.us.length/this.sec.length*.7,'Tarde');this.fa='fin';this.esp=.9}}else if((this.esp-=dt)<=0){if(this.pts.length>=3)return this.fin();this.sig_cab()}}
  dibuja_cab(c,W,H){c.fillStyle='#081425';c.fillRect(0,0,W,H);const x=W*.05,y=H*.15,w=W*.9,h=H*.82;c.fillStyle='#16324f';c.beginPath();c.roundRect(x-9,y-9,w+18,h+18,16);c.fill();c.fillStyle='#0c4a32';c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.fillStyle='#0f553a';for(let i=0;i<10;i+=2)c.fillRect(x+w*i/10,y,w/10,h);c.strokeStyle='#ffffff70';c.lineWidth=2;c.strokeRect(x+8,y+8,w-16,h-16);c.strokeRect(x+w-8-w*.16,y+h*.2,w*.16,h*.6);c.strokeRect(x+w-8-w*.06,y+h*.36,w*.06,h*.28);c.beginPath();c.moveTo(x+w*.36,y+8);c.lineTo(x+w*.36,y+h-8);c.stroke();
    const ver=this.fa==='mira'?this.sec.slice(0,Math.max(0,Math.min(this.sec.length,(this.act??-1)+1))):this.fa==='toca'?this.us:this.sec;c.strokeStyle=this.fa==='fin'?'#8fbcff':'#ffffffd0';c.lineWidth=4;c.setLineDash([9,8]);for(let i=Math.max(1,this.fa==='mira'?ver.length-1:1);i<ver.length;i++){const a=this.nodo(ver[i-1],W,H),b=this.nodo(ver[i],W,H);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}c.setLineDash([]);
    const k=this.E.mio;this.n.forEach((_,i)=>{const q=this.nodo(i,W,H),on=this.fa==='mira'&&this.act>=0&&this.sec[this.act]===i,f=this.fl&&this.fl[0]===i,r=on||f?31:26;if(on||f){c.fillStyle=f&&!this.fl[2]?'#d64a6377':'#46e08f66';c.beginPath();c.arc(q.x,q.y,43,0,7);c.fill()}c.fillStyle='#0006';c.beginPath();c.ellipse(q.x+3,q.y+5,r,r,0,0,7);c.fill();c.save();c.beginPath();c.arc(q.x,q.y,r,0,7);c.clip();c.fillStyle=k.c1;c.fillRect(q.x-r,q.y-r,r*2,r*2);c.fillStyle=k.c2;c.fillRect(q.x-r,q.y+r*.45,r*2,r);c.restore();c.strokeStyle=on||f?'#fff':'#ffffffa0';c.lineWidth=on||f?5:3;c.beginPath();c.arc(q.x,q.y,r,0,7);c.stroke();const cla=distCol(k.c1,'#ffffff')<330;c.fillStyle=cla?'#0a0f16':'#fff';c.font='800 24px "Saira Condensed",sans-serif';c.textAlign='center';c.fillText([5,4,3,8,7,11,10,9,2][i],q.x,q.y+5)})}
}
for(const k of['paso','dibuja','baja','mueve','sube','tecla'])Practica.prototype[k]=function(...a){return this[k+'_'+this.id]?.(...a)};
