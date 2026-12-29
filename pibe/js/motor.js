// Reglas de la carrera. No toca la pantalla: se puede simular con node.
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const mezcla=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const ANIO=15; // un año dura 15 unidades de tiempo, tenga las fechas que tenga el torneo
const CRECE=1.15; // dificultad general: más bajo, más cuesta crecer

const media=s=>Object.entries(PUESTOS[s.puesto].w).reduce((t,[k,w])=>t+s.a[k]*w,0);
// nivel que pide un club para una categoría
const need=(cat,niv)=>[30,36,42,48,54,59,64,69][cat]+(niv-3)*2.6;
const nec=(s,cat=s.cat)=>need(cat,CLUB[s.club].niv);
// ---- subir antes de tiempo ----
const catEdad=e=>cl(e-14,0,6);
// promedio de tus últimos cinco partidos en esta categoría (null si jugaste menos de tres)
const forma=s=>s.fo?.length>2?s.fo.reduce((a,b)=>a+b,0)/s.fo.length:null;
// cuántos puntos de nivel te perdonan por cómo venís jugando
const alza=(s,p=forma(s))=>p===null?0:cl((p-6.45)*10,0,15);
const adelantado=s=>s.cat===7?s.edad<23:s.cat>catEdad(s.edad);
const merece=(s,c)=>c<=7&&s.edad>=(c===7?16:c===6?15:14)&&s.cf>=55&&media(s)+alza(s)>=nec(s,c);

function nuevo(d){
  const s={v:1,nom:d.nom,apodo:d.apodo,barrio:d.barrio,pierna:d.pierna,num:d.num,look:d.look,puesto:d.puesto,origen:d.origen,hincha:d.hincha,sueno:d.sueno,
    edad:14,cat:0,club:null,en:85,an:70,cf:42,esc:62,fam:60,ami:62,ves:45,par:0,hin:0,pl:0,les:0,pareja:null,
    a:{},tiene:{},flags:{},vistos:{},metas:{},hist:[],diario:[],fecha:0,ratos:3,hecho:[],
    tot:{pj:0,g:0,as:0,pjP:0,gP:0,tit:0},clubes:{},tuto:{},dt:pick(DTS),comp:pick(COMPAS)};
  aplicaDiv(s);const o=ORIGENES[d.origen].fx;
  for(const k in ATR)s.a[k]=22+(d.pts[k]||0)+(PUESTOS[d.puesto].b[k]||0)+(o.b[k]||0);
  s.fam=o.fam;s.pl=o.pl;if(d.pad){s.pad=d.pad;s.pl+=90;for(const k in ATR)s.a[k]+=1.5}
  return s;
}
function ofertasIniciales(s){
  const lib=CLUBES.filter(c=>c.id!==s.sueno);
  const g=lib.filter(c=>c.pri&&c.niv>=4),m=lib.filter(c=>c.pri&&c.niv===3),b=lib.filter(c=>c.niv===2),a=lib.filter(c=>c.niv===1);
  const r=[pick(g),pick(m),pick(b),pick(a)];
  if(s.hincha!==s.sueno&&!r.some(c=>c.id===s.hincha)&&Math.random()<.5)r[CLUB[s.hincha].niv>=4?0:CLUB[s.hincha].niv===3?1:CLUB[s.hincha].niv===2?2:3]=CLUB[s.hincha];
  return r.map(c=>({club:c.id,cat:0}));
}
function fichar(s,id,cat){
  const antes=s.club;
  s.club=id;s.cat=cat;s.fo=[];s.cf=id===s.hincha?46:42;s.ves=40;s.hin=s.clubes[id]?.hin||0;s.dt=elegirDT(s);s.comp=pick(COMPAS);
  s.clubes[id]??={pj:0,g:0,hin:0};
  if(id===s.sueno)meta(s,'sueno');
  if(cat>=6)meta(s,'contrato');
  if(id===s.hincha)s.an=cl(s.an+12);
  temporada(s);ponerAlDia(s);if(antes)mudanza(s,antes);paseDuo(s,antes);
}
// ---- calendario ----
// todos contra todos: 29 fechas en Primera, 23 en la Nacional, 19 en cada liga de Europa
const deLiga=c=>(c.eu?EUROS:CLUBES).filter(x=>x.pri===c.pri&&x.eu===c.eu);
const nFechas=s=>s.liga?.length>1?s.liga.length-1:ANIO;
// cuánto de una fecha "de 15 por año" vale cada fecha: lo que pasa por fecha se multiplica por esto y el año da siempre lo mismo
const paso=s=>ANIO/nFechas(s);
// ratos libres por fecha: dos en Argentina, tres en Europa
const ratosDe=s=>CLUB[s.club]?.eu?3:2;
// el crecimiento está pensado para unos 42 ratos por año: si el torneo da más, cada entrenamiento rinde un poco menos
const rinde=s=>Math.min(1,42/(ratosDe(s)*nFechas(s)));
// ¿esta fecha pasó otro tramo de n unidades del año?
const tramo=(s,n,f=s.fecha)=>{const q=x=>Math.floor(x*paso(s)/n+1e-9);return f===0||q(f)>q(f-1)};
// un tiempo afuera pensado para 15 fechas, llevado a las del torneo
const largo=(s,n)=>n<=1?n:Math.max(1,Math.round(n/paso(s)));
// partidas guardadas con torneos de 16: entran los que faltaban, con los puntos de las fechas ya jugadas, y quedan por delante solo los que no enfrentaste
function completaLiga(s){const l=s.liga;if(!l||!s.club||s.fin||l.length!==16)return;const T=deLiga(CLUB[s.club]);if(T.length<=16||l.some(x=>!T.some(c=>c.id===x.id)))return;
  const ya=Array.from({length:s.fecha},(_,f)=>rival({...s,fecha:f}).id),prom=l.reduce((t,x)=>t+CLUB[x.id].niv,0)/16;
  for(const c of T)if(!l.some(x=>x.id===c.id)){const x={id:c.id,p:0,j:s.fecha,gf:0,gc:0};for(let i=0;i<s.fecha;i++){const d=(c.niv-prom)*.16,a=poisson(1.18+d),b=poisson(Math.max(.3,1.18-d));x.gf+=a;x.gc+=b;x.p+=a>b?3:a===b?1:0}l.push(x)}
  // con el club fijo en el círculo, en la fecha f toca el que está en el lugar f-1
  const n=l.length-1,rot=Array(n),f0=id=>l.find(x=>x.id===id),resto=mezcla(l.filter(x=>x.id!==s.club&&!ya.includes(x.id)));ya.forEach((id,f)=>rot[(f+n-1)%n]=f0(id));for(let i=0;i<n;i++)rot[i]??=resto.pop();
  s.liga=[f0(s.club),...rot]}
function temporada(s){
  aplicaDiv(s);
  s.liga=mezcla(deLiga(CLUB[s.club])).map(x=>({id:x.id,p:0,j:0,gf:0,gc:0}));
  s.tor=null;s.mejor=null;s.fecha=0;s.t={pj:0,g:0,as:0,sum:0};s.ratos=ratosDe(s);s.hecho=[];s.evento=null;s.fin=null;temporadaMundo(s);
}
// método del círculo: cada fecha juegan todos, sin repetir rival
function cruces(s,f=s.fecha){
  const ids=s.liga.map(x=>x.id),n=ids.length,fijo=ids[0],rot=ids.slice(1),k=f%(n-1);
  const v=[...rot.slice(k),...rot.slice(0,k)],l=[fijo,...v],o=[];
  for(let i=0;i<n/2;i++)o.push((f+i)%2?[l[i],l[n-1-i]]:[l[n-1-i],l[i]]);
  return o;
}
function rival(s){const p=cruces(s).find(p=>p.includes(s.club));return{id:p[0]===s.club?p[1]:p[0],local:p[0]===s.club}}
const esClasico=(s,id)=>CLASICOS[s.club]===id;
const tabla=s=>[...s.liga].sort((a,b)=>b.p-a.p||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf);
const poisson=l=>{let k=0,p=Math.exp(-l),q=p,u=Math.random();while(u>q&&k<9){k++;p*=l/k;q+=p}return k};

function rol(s){
  if(s.les>0)return{r:'les',n:'Lesionado',d:`Te ${s.les>1?'faltan':'falta'} ${s.les} fecha${s.les>1?'s':''}`};
  if(s.sus>0)return{r:'sus',n:'Suspendido',d:`Te ${s.sus>1?'faltan':'falta'} ${s.sus} fecha${s.sus>1?'s':''}`};
  const dn=media(s)-nec(s),x=s.cf+dn*(dn<0&&adelantado(s)?1:2.4)+(s.en<30?-14:0)-(rivalAca(s)?cl((s.riv.m-media(s))*.9,-5,6):0);
  if(x>=60)return{r:'tit',n:'Titular',d:'El DT te pone de entrada'};
  if(x>=32)return{r:'sup',n:'Suplente',d:'Entrás en el segundo tiempo'};
  return{r:'afu',n:'No convocado',d:'Hoy no estás en la lista'};
}
function meta(s,k){if(s.metas[k])return;s.metas[k]=s.edad;(s.nuevas??=[]).push(k)}

const NOMFX={en:'Energía',an:'Ánimo',cf:'Confianza del DT',esc:'Escuela',fam:'Familia',ami:'Amigos',ves:'Vestuario',par:'Pareja',hin:'Hinchada',pl:'Plata',...ATR};
function aplicar(s,f){
  const out=[];
  for(const[k,v]of Object.entries(f||{})){
    if(k==='si')s.flags[v]=1;else if(k==='no')delete s.flags[v];
    else if(k==='rep'){s.robo=s.robo||0;s.rep=null}else if(k==='capi'){s.capi=llaveCapi(s);meta(s,'capitan');out.push(['Sos el capitán',1])}else if(k==='devuelve'){const r=Math.round((s.robo||0)*.85);s.robo=0;if(r){s.pl+=r;out.push(['+'+plata(r),r])}}
    else if(k==='pareja')s.pareja=v;
    else if(k==='reto'){s.reto={id:v,a:0,j:0};out.push(['Promesa: '+nombra(s,RETOS[v].n),1])}
    else if(k==='alta'){s.les=0;s.rie=3;out.push(['Podés jugar',1])}else if(k==='reh'){if(s.les>0){s.reh=(s.reh||0)+v/paso(s);let n=0;while(s.reh>=2&&s.les>1){s.reh-=2;s.les--;n++}if(n)out.push([`Volvés ${n} fecha${n>1?'s':''} antes`,1])}}
    else if(k==='ag')s.pend.push({id:v[0],t:reloj(s)+v[1]});
    else if(k==='qui'){if(s.duo){s.duo.q=cl(s.duo.q+v);out.push(['Química del dúo',v])}}
    else if(k==='adu'){if(s.duo){s.duo.am=cl(s.duo.am+v);out.push([`Amistad con ${s.duo.apodo}`,v])}}
    else if(k==='riv'){if(s.riv){s.riv.rel=cl(s.riv.rel+v);out.push([`Relación con ${apoRiv(s)}`,v])}}
    else if(k==='sep'){if(s.duo){s.duo.club=v==='x'?pick(CLUBES.filter(c=>c.id!==s.club&&c.pri)).id:s.club}}
    else if(k==='les'){lesionar(s,largo(s,s.tiene.kine?Math.ceil(v*.7):v));out.push([`Afuera ${s.les} fecha${s.les>1?'s':''}`,-1])}
    else if(k==='pl'){if(!v)continue;s.pl=Math.max(0,s.pl+v);out.push([(v>0?'+':'−')+plata(Math.abs(v)),v])}
    else if(k in ATR){s.a[k]=cl(s.a[k]+v,1,99);out.push([ATR[k],v])}
    else if(k in NOMFX&&k!=='par'||k==='par'&&s.pareja){s[k]=cl(s[k]+v);out.push([NOMFX[k],v])}
  }
  if(s.pareja&&s.par<=8){s.pareja=null;s.par=0;delete s.flags.convive;delete s.flags.casado;s.an=cl(s.an-14);out.push(['Se terminó la pareja',-1])}
  return out;
}
const plata=k=>k>=1000?`$${(k/1000).toLocaleString('es-AR',{maximumFractionDigits:1})} M`:`$${Math.round(k)} mil`;
const enEscuela=s=>s.edad<18&&!s.metas.secundario;

function actDisp(s,a){
  if(a.id==='rehab')return s.les>1;
  if(a.id==='llamar'||a.id==='asadoeu')return enEuropa(s);
  if(a.id==='idioma')return enEuropa(s)&&(s.idi??100)<95;
  if(a.id==='familia'||a.id==='amigos')return!enEuropa(s);
  if(a.id==='escuela')return enEscuela(s);
  if(a.id==='changa')return s.cat<6;
  if(a.id==='pareja')return!!s.pareja;
  if(a.id==='duo')return!!s.duo;
  return true;
}
function porqueNo(s,a){
  if(a.g==='ent'&&a.id!=='cab'&&s.les>0)return'Estás lesionado';
  if(a.id==='changa'&&s.les>0)return'Estás lesionado';
  if(a.en<0&&s.en<-a.en)return'No te da el cuerpo';
  if(a.id==='dt'&&s.hecho.includes('dt'))return'Ya hablaste';
  return'';
}
// jugar bien te hace crecer más: con 6.5 de promedio es lo normal, con 8 crecés la mitad más
const impulso=(s,p=forma(s))=>p===null?1:cl(1+(p-6.5)*.34,.8,1.6);
function ganancia(s,k,mult=1){
  // la curva baja de a poco: antes caía a la mitad justo a los 23
  const e=s.edad,ed=(e<18?1.2:e<23?1.05:e<26?.9:e<29?.65:e<32?.32:.18)*impulso(s);
  const club=.88+CLUB[s.club].niv*.05,bot=s.tiene.bot2?1.16:s.tiene.bot1?1.07:1;
  const anim=.75+s.an/240,cans=(s.en<40?.72:1)*(enEuropa(s)&&s.cer<25?.88:1);
  // rodeado de más grandes se aprende más rápido
  const alto=adelantado(s)?1+cl((nec(s)-media(s))*.025,0,.3):1;
  return alto*CRECE*Math.pow(1-s.a[k]/104,1.25)*ed*club*bot*anim*cans*mult;
}
const LINEAS={descanso:['Dormís diez horas. Te despertás sin saber qué día es.','Siesta con ventilador. Nadie te jode.'],escuela:['Resolvés dos guías en la mesa de la cocina.','Entendiste el tema. Bueno, la mitad.'],familia:['Arreglan juntos la canilla que goteaba hace un año.','Ravioles, sobremesa y la tele de fondo.'],amigos:['Fulbito en la calle, dos buzos de arco.','Se ríen de lo mismo que se reían a los ocho.'],changa:['Doscientas bolsas de cemento. Te duelen las manos.','Te pagan en el día y te guardás un alfajor.'],dt:['"Perfilate antes de recibir." Lo anotás.','Te muestra en la pizarra lo que quiere de vos.'],grupo:['Te toca prender el fuego. Aprobado.','Te cargan toda la noche. Eso es bueno.'],pareja:['Caminan sin rumbo y sin hablar de fútbol.','Una peli mala y pochoclos.']};
// un punto en la historia del jugador: edad, nivel, lo que pedían y las seis características
function punto(s){const r=x=>Math.round(x*10)/10;(s.prog??=[]).push([Math.round((s.edad+s.fecha/nFechas(s))*100)/100,r(media(s)),r(nec(s)),...Object.keys(ATR).map(k=>r(s.a[k]))])}
function hacer(s,id,mult=1){
  const a=ACTS.find(x=>x.id===id);let fx,txt;
  if(a.g==='ent'){
    const g=ganancia(s,id,mult)*rinde(s);
    const riesgo=id==='cab'?0:(s.en<35?.09:.012)*rinde(s)*(s.tiene.kine?.55:1);
    fx={[id]:g,en:a.en,cf:.8};if(id==='cab')fx.an=2;
    txt=mult>1.2?'Salió todo redondo. El profe asiente.':mult<.8?'Hoy no salió una. También se aprende.':'Buen laburo. Sumaste.';
    if(Math.random()<riesgo){fx.les=ri(1,3);fx.an=-8;txt='Forzaste con el cuerpo cansado y algo se quejó. Lesión.'}
  }else{
    fx={descanso:{en:32,an:2},escuela:{esc:13,en:-7},familia:{fam:12,an:6,en:5},amigos:{ami:13,an:9,en:-4},changa:{pl:ri(14,22),en:-20,fam:3},dt:{cf:3.5,en:-5},grupo:{ves:12,an:3,en:-5},pareja:{par:15,an:9,en:3},duo:conDuo(s)?{adu:10,qui:9,an:5,pas:.2,en:-6}:{adu:15,an:6},llamar:{cer:16,fam:10,ami:6,en:4},asadoeu:{cer:13,ves:5,an:7,en:-5},idioma:{idi:14,cf:1,en:-6},rehab:{reh:1,an:1,en:-8}}[id];
    txt=id==='duo'?nombra(s,pick(conDuo(s)?['Cincuenta paredes contra el portón del club. A la cincuenta y uno les cortan la luz.','{duo} inventa una jugada. No sale nunca. Hoy salió dos veces.','Se quedan en el cordón hablando de lo que van a hacer con la primera plata.']:['Hablan una hora por teléfono. Cuarenta minutos son de cargadas.','{duo} te cuenta cómo es allá. Terminan callados, sin cortar.'])):pick(LINEAS[id]);
  }
  s.hecho.push(id);s.ratos--;
  const g0=s.a.gam,f=aplicar(s,fx);for(const q of Object.values(GAMB))if(q.g&&g0<q.g&&s.a.gam>=q.g)txt+=` Aprendiste una gambeta: ${q.n.toLowerCase()}. ${q.s}, cuando se cierra el círculo.`;
  if(id==='duo'&&conDuo(s)){const n=entrenaDuo(s);if(n)txt=`${s.duo.apodo} y vos aprendieron: ${n.n}. ${n.d}`}
  return{txt,fx:f};
}
function sortearEvento(s){
  const v=s.pend.filter(x=>x.t<=reloj(s));
  for(const x of v){s.pend.splice(s.pend.indexOf(x),1);const e=EVENTOS.find(e=>e.id===x.id);if(e&&(!pasaAca(s,e)||traba(s,e))){s.pend.push(x);continue}if(e&&(e.rep||!s.vistos[e.id])&&(!e.c||e.c(s))){s.vistos[e.id]=reloj(s);s.evento=e.id;return e}}
  if(s.fecha===0&&s.edad===14||Math.random()>.62*paso(s))return null;
  const l=EVENTOS.filter(e=>!e.solo&&pasaAca(s,e)&&!traba(s,e)&&s.edad>=e.e[0]&&s.edad<=e.e[1]&&(!e.u||!s.vistos[e.id])&&(s.vistos[e.id]===undefined||reloj(s)-s.vistos[e.id]>40)&&(!e.c||e.c(s)));
  if(!l.length)return null;
  const urg=l.filter(e=>/2$/.test(e.id)&&e.u);
  // lo que todavía no viviste tiene prioridad sobre lo repetido
  const nu=l.filter(e=>s.vistos[e.id]===undefined),e=urg.length&&Math.random()<.25?pick(urg):pick(nu.length&&Math.random()<.75?nu:l);
  s.vistos[e.id]=reloj(s);s.evento=e.id;return e;
}
function resolver(s,e,i){
  const o=e.o[i],bien=o.p===undefined||Math.random()<o.p;
  s.evento=null;
  const fx=aplicar(s,bien?o.f:(o.mf||{}));if(bien&&o.rf)fx.push(...aplicar(s,o.rf));
  return{txt:nombra(s,bien?o.r:o.m),fx};
}

// ---- Partido ----
function prepararPartido(s){const r=rival(s),su=CLUB[r.id].niv;return armarPartido(s,{rival:r.id,local:r.local,rol:rol(s),lvl:need(s.cat,su)+(enEuropa(s)?4.5:0)+(esClasico(s,r.id)?1+cl((60-s.a.cab)*.05,0,2.5):0),mio:CLUB[s.club].niv,su,cla:esClasico(s,r.id)})}
function armarPartido(s,{rival,local,rol:R,lvl,mio,su,cla}){
  const r={id:rival,local},juega=R.r==='tit'||R.r==='sup';
  const dif=mio-su-(CLUB[s.club].eu&&mio>4&&!CLUB[rival].ext?1.7:0); // afuera el promedio es más parejo y más alto
  const lam=((esCapi(s)?1.2:1.12)+dif*.15+(r.local?.18:-.08))*(R.r==='tit'?.72:R.r==='sup'?.9:1),lamR=1.12-dif*.15+(r.local?-.1:.15);
  const mins=n=>Array.from({length:n},()=>ri(3,89));
  const ev=[...mins(poisson(Math.max(.25,lam))).map(m=>({m,t:'mio'})),...mins(poisson(Math.max(.25,lamR))).map(m=>({m,t:'su'}))];
  const base=s.puesto==='nueve'?3:4;
  let n=R.r==='tit'?base+(s.ves>65?1:0)-(s.ves<25?1:0):R.r==='sup'?ri(1,2):0;
  const desde=R.r==='sup'?ri(58,70):1;
  for(let i=0;i<n;i++){const tr=(90-desde)/n;ev.push({m:Math.floor(desde+tr*i+rnd(2,tr-1)),t:'jug'})}
  ev.sort((a,b)=>a.m-b.m);
  return{rival:r.id,local:r.local,rol:R,lvl,ev,desde,cla,juega,gf:0,gc:0,g:0,as:0,ok:0,mal:0};
}
// resolución automática de una jugada (simulación)
function autoJugada(s,p){
  const q=cl(.24+(media(s)-p.lvl)*.011+(s.an-55)*.0012,.06,.62);
  if(Math.random()<q)return s.puesto==='enganche'?(Math.random()<.55?'as':'gol'):Math.random()<.7?'gol':'as';
  return Math.random()<.4?'ok':'mal';
}
function anotar(p,r){if(r==='gol'){p.g++;p.gf++}else if(r==='as'){p.as++;p.gf++}else if(r==='ok')p.ok++;else p.mal++}
const golDuo=(s,p)=>{if(conDuo(s)&&!esSel(p.cita)&&Math.random()<.34){p.dg=(p.dg||0)+1;return true}return false};
const golRiv=(s,p)=>{if(s.riv&&p.rival===s.riv.club&&!p.cita&&Math.random()<.45){p.rg=(p.rg||0)+1;return true}return false};
const PLUS_AFUERA=.7; // lo que suma al puntaje cada gol de afuera del área, aparte del gol
// en inferiores se mira distinto: a un pibe se le pide menos que a uno de Primera
const vara=s=>s?.55*Math.max(0,1-s.cat/6):0;
function notaDe(p,s){return cl(5.7+vara(s)+p.g*1.45+p.as*1.05+p.ok*.4-p.mal*.38+(p.gaf||0)*PLUS_AFUERA+cl(p.gf-p.gc,-2,2)*.2+(p.def||0)*.35+Math.min(3,p.fil||0)*.12+(p.con||0)*.15-(p.roja?1.6:0)-(p.am||0)*.1+rnd(-.2,.3),2,10)}
function simPartido(s,p){if(p.juega&&Math.random()<.1)p.am=1;for(const e of p.ev){if(e.t==='mio'){p.gf++;golDuo(s,p)}else if(e.t==='su'){p.gc++;golRiv(s,p)}else{const r=autoJugada(s,p);anotar(p,r);if(r==='gol'&&Math.random()<.14)p.gaf=(p.gaf||0)+1;if((r==='gol'||r==='as')&&conDuo(s)&&Math.random()<.4){p.juntos=(p.juntos||0)+1;if(r==='as')p.dg=(p.dg||0)+1;else p.da=(p.da||0)+1}}}return p}

function terminarPartido(s,p){
  const dif=p.gf-p.gc,q=paso(s);
  let nota=null;
  s.nuevas=[];
  if(p.juega){
    nota=notaDe(p,s);
    s.t.pj++;s.t.g+=p.g;s.t.as+=p.as;s.t.sum+=nota;(s.fo??=[]).push(nota);if(s.fo.length>5)s.fo.shift();s.tot.pj++;s.tot.g+=p.g;s.tot.as+=p.as;
    const k=s.clubes[s.club];k.pj++;k.g+=p.g;
    s.cf=cl(s.cf+((nota-6.35)*3.6+(p.con||0)*1.2)*q);
    let an=(nota-6)*4.5+dif*1.2;if(an<0)an*=s.tiene.psico?.5:1-s.a.cab/250;
    s.an=cl(s.an+an*q);
    s.en=cl(s.en-(p.rol.r==='tit'?21:9)*q);
    s.a.cab=cl(s.a.cab+.16*q,1,99);const w=(p.rol.r==='tit'?.3:.13)*q;for(const k of['def','gam','pas','vel','fis'])s.a[k]=cl(s.a[k]+w*(k==='vel'||k==='fis'?.5:1)*ganancia(s,k)/1.4,1,99);
    if(p.g)meta(s,'primergol');if(p.rol.r==='tit')meta(s,'titular');
    if(p.cla&&p.g)meta(s,'clasico');
    if(s.cat===7){
      if(!s.tot.pjP)s.debut=1;
      s.tot.pjP++;s.tot.gP+=p.g;meta(s,'debut');if(p.g)meta(s,'golprimera');
      s.hin=cl(s.hin+((nota-6.6)*1.1+p.g*.6*(1-s.hin/130))*q+(p.cla?p.g*4:0));k.hin=s.hin;
      if(s.hin>=88&&k.pj>=150)meta(s,'idolo');
      if(media(s)>=80&&nota>7.5&&s.edad>=18)meta(s,'seleccion');
    }
    if(s.rie>0&&Math.random()<.24){lesionar(s,largo(s,ri(4,7))+1);s.a.fis=cl(s.a.fis-1.2,1,99);p.les=s.les-1;p.rec=1}
    else if(Math.random()<(s.en<20?.06:.012)*q*(s.tiene.kine?.55:1)&&!s.les){lesionar(s,largo(s,Math.random()<.07&&s.edad>=17?ri(8,11):ri(1,4))+1);p.les=s.les-1}
  }else if(p.rol.r==='afu'){s.an=cl(s.an-5*q);s.cf=cl(s.cf+(s.hecho.some(h=>h in ATR)?4.2:-1)*q)}
  // resto de la fecha
  for(const[a,b]of cruces(s)){
    let ga,gb;
    if(a===s.club||b===s.club){ga=a===s.club?p.gf:p.gc;gb=a===s.club?p.gc:p.gf}
    else{const d=(CLUB[a].niv-CLUB[b].niv)*.16;ga=poisson(1.3+d);gb=poisson(Math.max(.3,1.05-d))}
    const A=s.liga.find(x=>x.id===a),B=s.liga.find(x=>x.id===b);
    A.j++;B.j++;A.gf+=ga;A.gc+=gb;B.gf+=gb;B.gc+=ga;if(ga>gb)A.p+=3;else if(gb>ga)B.p+=3;else{A.p++;B.p++}
  }
  p.nota=nota;finClasico(s,p);cobrarPrima(s,p);hitos(s,p);s.ult={rival:p.rival,gf:p.gf,gc:p.gc,nota,g:p.g,as:p.as};
  const av=avanzar(s,p);despues(s,p);return av;
}
function cobrarPrima(s,p){if(p.juega&&p.g&&conVig(s)&&s.con.pr){p.prima=p.g*s.con.pr;s.pl+=p.prima}}
function avanzar(s,p){
  const av=[],q=paso(s);
  fechaMundo(s,p);
  if(tramo(s,3)||s.fecha>=nFechas(s)-1)punto(s);
  s.fecha++;s.ratos=ratosDe(s);s.hecho=[];
  if(s.les>0)s.les--;
  s.en=cl(s.en+(19+(s.tiene.nutri?6:0)+(s.flags.pension?4:0)+(s.tiene.auto?4:0)-(s.edad>30?5:0))*q);
  s.fam=cl(s.fam-2.2*q);s.ami=cl(s.ami-2.6*q);s.ves=cl(s.ves-(1.5+(esCapi(s)?.4:0))*q);if(s.pareja)s.par=cl(s.par-3.5*q);
  if(enEscuela(s))s.esc=cl(s.esc-4.4*q);
  s.an=cl(s.an+((55-s.an)*.05-(s.fam<30?3:0)-(s.ami<20?2:0))*q);
  const viaje=s.cat<6?5:0;s.pl=Math.max(0,s.pl+sueldo(s)-(viaje+(s.flags.deuda?4:0))*q);
  if(s.tiene.kiosco)s.pl+=900*q;
  if(enEuropa(s)){s.cer=cl((s.cer??60)+((conDuo(s)?1:0)-(s.tiene.traer?2:4.2))*q);s.idi=cl((s.idi??100)+1.3*q);s.idis[CLUB[s.club].eu]=s.idi;if(s.cer<30)s.an=cl(s.an-4*q);if(s.idi<40){s.ves=cl(s.ves-q);s.cf=cl(s.cf-.8*q)}}
  if(s.cat>=6)meta(s,'contrato');
  if(s.edad>=30){s.a.vel=cl(s.a.vel-.14*(s.edad-28)*q,1);s.a.fis=cl(s.a.fis-.08*(s.edad-28)*q,1)}
  // ascenso en plena temporada
  if(s.fecha<nFechas(s)&&tramo(s,4)&&merece(s,s.cat+1)){
    s.cat++;s.cf=56;s.fo=[];s.dt=elegirDT(s);s.an=cl(s.an+12);av.push({k:'sube',cat:s.cat});
  }
  verCinta(s);
  if(s.fecha>=nFechas(s))s.fin=cierre(s);else ponerCita(s);
  return av;
}
// ---- Fin de temporada ----
function cierre(s){
  const T=tabla(s),pos=T.findIndex(x=>x.id===s.club)+1,prom=s.t.pj?s.t.sum/s.t.pj:0,m=media(s);
  const r={pos,n:T.length,prom,edad:s.edad,cat:s.cat,club:s.club,pj:s.t.pj,g:s.t.g,as:s.t.as,notas:[]};
  s.hist.push({edad:s.edad,cat:s.cat,club:s.club,pj:s.t.pj,g:s.t.g,as:s.t.as,prom,pos,l:s.cat===7&&!enEuropa(s)&&!CLUB[s.club].pri?'Primera Nacional':undefined});
  if(pos===1){s.an=cl(s.an+15);if(s.cat===7&&(CLUB[s.club].pri||enEuropa(s))&&s.t.pj>4){s.tot.tit++;meta(s,enEuropa(s)?'ligaeu':'campeon');s.hin=cl(s.hin+12)}r.notas.push(enEuropa(s)?`¡Campeones de la ${nomCat(7,s.club)}!`:`¡Campeones con la ${CATS[s.cat]}!`)}
  cierreMundo(s,r);movidas(s,r);abrirTorneo(s,r);
  if(enEscuela(s)){
    if(s.esc<35){s.flags.repitio=(s.flags.repitio||0)+1;s.fam=cl(s.fam-15);s.cf=cl(s.cf-10);r.notas.push('Repetiste el año. En tu casa no hubo gritos. Hubo silencio.')}
    else if(s.edad>=17){if(s.flags.repitio){r.notas.push('Te quedaron materias colgadas. El título del secundario va a tener que esperar.')}else{meta(s,'secundario');r.notas.push('Terminaste el secundario. Tu familia lloró más que con cualquier gol.')}}
    else{s.esc=62;r.notas.push('Pasaste de año.')}
  }
  s.edad++;
  if(s.edad===18&&s.flags.repitio&&s.esc>=55){meta(s,'secundario');r.notas.push('Rendiste las previas de noche y te recibiste igual.')}
  let cat=s.cat<6?Math.max(s.cat,catEdad(s.edad)):s.cat;const base=cat;
  // si la rompiste, te saltean categorías
  while(cat<7&&cat<base+2&&merece(s,cat+1))cat++;
  if(cat>base);
  else if(s.cat===6&&(s.edad>=23||m>=nec(s,7)-1&&s.cf>=50))cat=7;
  else if(s.cat===5&&m>=nec(s,6)-1&&s.cf>=50)cat=6;
  const piso=nec(s,cat)-(cat>=6?5:7);
  r.libre=m<piso||s.cf<20;r.salto=cat>base;
  // al que subieron antes de tiempo no lo dejan libre: si no hizo pie, vuelve a jugar con los suyos
  if(cat===s.cat&&(cat===7?s.edad<23&&!enEuropa(s):cat>catEdad(s.edad))){r.libre=false;if(s.cf<30||m<piso&&prom<6.3){cat=cat===7?6:catEdad(s.edad);r.baja=true;s.cf=Math.max(s.cf,50)}}
  else if(r.salto)r.libre=false;
  r.cat2=cat;r.motivo=m<piso?`Tu nivel es ${Math.round(m)} y para la ${nomCat(cat,s.club)} esperan al menos ${Math.ceil(piso)}.`:'El cuerpo técnico no confía en vos.';
  if(s.rep?.ch&&s.pl>400&&Math.random()<.5){s.robo=Math.round(s.pl*.3);s.pl-=s.robo;s.pend.push({id:'repfalla',t:reloj(s)})}
  s.fin0=r;r.of=enEuropa(s)?ofertasAlla(s,r.libre,prom):ofertas(s,r.libre,prom);
  delete s.fin0;if(r.libre&&!r.of.length)r.fin='sin';
  if(s.edad>=36)r.fin='retiro';
  if(!r.fin&&!enEuropa(s)&&s.cat===7&&m>=75-(repDe(s)?.eur?1.5:0)&&prom>=6.8&&s.edad<31){r.oe=ofertasEuropa(s);r.europa=r.oe.length>0}
  return r;
}
function ofertas(s,libre,prom){
  const m=media(s),o=[];
  const catPara=c=>{
    if(s.edad>=23)return m>=need(7,c.niv)-5?7:-1;
    let k=libre?catEdad(s.edad):Math.max(s.fin0?.cat2??0,catEdad(s.edad));const A=libre?0:alza(s);if(m+A>=need(7,c.niv)-1&&s.edad>=17)k=7;
    return m+A>=need(k,c.niv)-(k>=6?4:5)?k:-1;
  };
  for(const c of mezcla(CLUBES)){
    if(c.id===s.club)continue;
    const k=catPara(c);if(k<0)continue;
    if(!libre&&(c.niv<CLUB[s.club].niv&&k<=s.cat||!s.con?.cla&&!s.fin0?.desc&&(s.cf<45||prom<6.5)))continue;
    if(c.id===s.sueno&&m+(s.edad>=17?alza(s)*.4:0)<need(k,c.niv)+1)continue;
    o.push({club:c.id,cat:k});
  }
  o.sort((a,b)=>(b.club===s.sueno)-(a.club===s.sueno)||(b.club===s.hincha)-(a.club===s.hincha)||CLUB[b.club].niv-CLUB[a.club].niv);
  const top=o.slice(0,1),resto=mezcla(o.slice(1)).slice(0,(libre?2:1)+(s.con?.cla?1:0));
  return[...top,...resto];
}
function seguir(s){const c=s.fin.cat2,sub=c!==s.cat;s.cat=c;s.cf=cl(s.cf*.55+(s.fin.salto?26:20));if(sub){s.fo=[];s.dt=elegirDT(s);s.comp=pick(COMPAS)}if(c>=6)meta(s,'contrato');s.en=90;temporada(s)}
function cambiar(s,o){s.en=90;fichar(s,o.club,o.cat)}
function comprar(s,id){const i=TIENDA.find(x=>x.id===id);if(s.pl<i.p||s.tiene[id]&&!i.rep||i.rep&&s.usado?.[id]===s.edad)return false;s.pl-=i.p;if(i.rep)(s.usado??={})[id]=s.edad;s.tiene[id]=1;if(id==='casa'){s.nuevas=[];meta(s,'casa');s.fam=100;s.an=100}if(id==='auto')s.ami=cl(s.ami-4);return i.fx?aplicar(s,i.fx):[]}
