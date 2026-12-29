// El mundo alrededor de la carrera: el amigo del dúo, el rival, copas, Selección, goleadores y habilidades.
// Igual que motor.js, no toca la pantalla: se puede simular con node.
[['ar','Argentina','bastones','#7cc3ee','#ffffff',5],['br','Brasil','liso','#f5cf00','#0f7a41',5],['uy','Uruguay','liso','#6fbbe8','#1a1a1f',4],['co','Colombia','liso','#f5cf00','#14295c',4],['ec','Ecuador','liso','#f5cf00','#1b3f94',4],['py','Paraguay','bastones','#d8102a','#ffffff',3],['cl','Chile','liso','#d5121e','#ffffff',3],['pe','Perú','cruzada','#ffffff','#d8102a',3],['ve','Venezuela','liso','#6e1229','#ffffff',3],['bo','Bolivia','liso','#0f7a41','#ffffff',2],
['flamengo','Flamengo','banda','#d5121e','#15151a',5],['palmeiras','Palmeiras','liso','#0f7a41','#ffffff',5],['saopaulo','São Paulo','banda','#ffffff','#d8102a',4],['penarol','Peñarol','bastones','#f5cf00','#15151a',4],['nacional','Nacional','liso','#ffffff','#14295c',4],['colocolo','Colo-Colo','liso','#ffffff','#15151a',3],['olimpia','Olimpia','banda','#ffffff','#15151a',3],['cerro','Cerro Porteño','bastones','#d8102a','#14295c',3],['ldu','LDU Quito','liso','#ffffff','#1b3f94',4],['atlnacional','Atlético Nacional','bastones','#0f7a41','#ffffff',4],['bolivar','Bolívar','liso','#6fbbe8','#ffffff',3],['alianza','Alianza Lima','bastones','#14295c','#ffffff',3]]
.forEach(([id,n,dib,c1,c2,niv])=>CLUB[id]={id,n,dib,c1,c2,niv,ciudad:'',ext:1});
const PAISES=['br','uy','co','ec','py','cl','pe','ve','bo'],COPEROS=['flamengo','palmeiras','saopaulo','penarol','nacional','colocolo','olimpia','cerro','ldu','atlnacional','bolivar','alianza'];
const COPAS={copa:{n:'Copa Argentina',r:['Dieciseisavos','Octavos','Cuartos','Semifinal','Final'],f:[2,5,8,11,13]},lib:{n:'Libertadores',r:['Octavos','Cuartos','Semifinal','Final'],f:[3,6,9,12]},sel:{n:'Eliminatorias',f:[4,7,10]}};
const HABS={
 cano:{n:'Caño',d:'Encarás de frente con mucho menos riesgo y el que queda en el piso tarda más en volver.',q:'gambetas que salgan bien',m:15},
 rosca:{n:'Rosca',d:'La pelota dobla más. Los tiros con curva y los tiros libres salen más precisos.',q:'tiros con curva',m:12},
 cabeza:{n:'Cabezazo',d:'Barra más fácil por arriba y mejor puntería de aire.',q:'pelotas aéreas ganadas',m:12},
 rabona:{n:'Rabona',d:'Tus pases altos caen justo donde querés.',q:'pases altos que lleguen',m:15},
 pared:{n:'Pared de memoria',d:'Los pases con tu amigo son casi imposibles de cortar.',q:'pases con tu amigo',m:25},
 bomba:{n:'Bombazo',d:'Le pegás mucho más fuerte.',q:'tiros desde afuera del área',m:12},
 ritmo:{n:'Cambio de ritmo',d:'Corrés más rápido y más lejos en cada trazo.',q:'corridas con la pelota',m:60},
 frio:{n:'Sangre fría',d:'Los penales salen mucho más precisos.',q:'penales convertidos',m:4}};
Object.assign(METAS,{duo:'35 goles entre vos y tu amigo',debutduo:'Debutar en Primera los dos',goleador:'Ser goleador del torneo en Primera',copa:'Ganar la Copa Argentina',libertadores:'Ganar la Libertadores'});
ACTS.push({id:'duo',g:'vida',n:'Tu amigo',d:'Paredes hasta que se corta la luz',en:-6});
const NOMB=['Tomás','Franco','Matías','Lucas','Agustín','Valentín','Ramiro','Facundo','Ian','Gonzalo','Luciano','Elías','Emiliano','Dylan','Maximiliano','Alan','Iván','Leandro'],APE=['Acuña','Bustos','Cáceres','Domínguez','Escobar','Farías','Godoy','Herrera','Ibarra','Juárez','Leiva','Maidana','Navarro','Ocampo','Pereyra','Quiroz','Ríos','Sandoval','Toledo','Villalba'];
const nombreAzar=eu=>eu?pick(LIGAS[eu].nom)+' '+pick(LIGAS[eu].ape):pick(NOMB)+' '+pick(APE);
const lookAzar=()=>({piel:pick(PIEL),pelo:pick(PELO.slice(0,5)),peinado:pick(Object.keys(PEINADOS)),extra:pick(['nada','nada','nada','pecas','arito','vincha']),botin:pick(BOTINES)});
const reloj=s=>Math.round((s.edad*ANIO+s.fecha*paso(s))*100)/100;
const conDuo=s=>!!s.duo&&s.duo.club===s.club;
const rivalAca=s=>!!s.riv&&s.riv.club===s.club;
const apoRiv=s=>s.riv.apodo||s.riv.nom.split(' ').at(-1);
// {duo} y {riv} en los textos de las historias
const nombra=(s,t)=>String(typeof t==='function'?t(s):t).replace(/\{duo\}/g,s.duo?.apodo||'tu amigo').replace(/\{riv\}/g,s.riv?apoRiv(s):'el otro').replace(/\{par\}/g,s.pareja||'tu pareja').replace(/\{dt\}/g,()=>s.dt||'El DT').replace(/\{ex\}/g,()=>exClub(s)).replace(/\{pad\}/g,s.pad?.n||'tu padrino').replace(/\{pibe\}/g,()=>s.apodo||s.nom);
// el ex club del que se habla: el que viene o el que acabás de enfrentar
const exClub=s=>{const v=i=>i&&i!==s.club&&s.clubes[i]?.pj>=20,a=s.fin||!s.liga?null:rival(s).id,i=v(a)&&s.evento!=='mo_ex'?a:v(s.ult?.rival)?s.ult.rival:v(a)?a:null;return i?nomClub(i):'tu ex club'};
const avisa=(s,h,t,x)=>(s.avisos??=[]).push({h,t,...x});

// completa lo que falta en partidas viejas o nuevas
function ponerAlDia(s){
  if(s.pareja==='Cami')s.pareja='Cande';
  s.xp??={};s.eq??=[];s.pend??=[];s.avisos??=[];s.am??=0;s.sus??=0;s.sel??={pj:0,g:0};s.tar??={am:0,ro:0};
  if(s.club&&!s.riv)s.riv={nom:pick(COMPAS),look:lookAzar(),m:Math.min(80,media(s)+rnd(1,4)),tal:rnd(.93,1.12),rel:45,club:s.club,cat:s.cat,num:9,deb:s.edad>=21&&s.cat===7?s.edad:0,duelo:[0,0],t:{g:0}};
  if(s.duo){s.duo.m0??=s.duo.m;s.duo.jd??={};s.duo.ent??=0}if(s.club&&!s.prog?.length)punto(s);
  aplicaDiv(s);completaLiga(s);if(s.dtm?.modo==='bar')dtClub(s)
  if(s.club&&s.liga&&!s.gole)armarGoleadores(s);
  if(s.cat===7&&s.copa===undefined)s.copa=null;
  return s;
}
// gambetas: hacia dónde deslizás al tocar; g es la Gambeta que piden
const GAMB={enganche:{n:'Enganche',s:'Para un costado',d:'Salís limpio hacia ese lado.'},pisada:{n:'Pisada',g:30,s:'Para atrás',d:'La más segura, pero te frena.'},cano:{n:'Caño',g:45,s:'Hacia el rival',d:'La más difícil. Lo deja tirado más tiempo.'},amague:{n:'Amague',s:'Solo tocar',d:'Lo esquivás y seguís.'}};
// jugadas que salen de entrenar juntos: hacen falta sesiones y química
const DUOJ={pared:{n:'Pared corrida',e:4,q:30,d:'Se la tocás y seguís corriendo: tu marcador se queda mirando y la devolución es más difícil de cortar.'},desmarque:{n:'Desmarque',e:12,q:45,d:'Su marcador reacciona más tarde y tenés un pique más por partido.'},cabeza:{n:'Centro de memoria',e:22,q:60,d:'En los centros entre ustedes, la zona verde del salto es más ancha.'},arrastre:{n:'Arrastra marcas',e:35,q:75,d:'Cuando pica, el que sale a tapar el hueco llega tarde.'}};
function entrenaDuo(s){const d=s.duo;d.ent=(d.ent||0)+1;d.m=cl(d.m+.35,10,93);d.jd??={};for(const k in DUOJ)if(!d.jd[k]&&d.ent>=DUOJ[k].e&&d.q>=DUOJ[k].q){d.jd[k]=s.edad;return DUOJ[k]}return null}
function crearDuo(s,d){s.duo={nom:d.nom,apodo:d.apodo||d.nom.split(' ')[0],puesto:d.puesto,num:s.num===7?11:7,look:d.look,m:media(s)+rnd(-1,2),ent:0,jd:{},q:18,am:50,club:s.club,t:{pj:0,g:0,as:0},tot:{pj:0,g:0,as:0,deb:0}}}

// ---------- goleadores ----------
function armarGoleadores(s){const ids=s.liga.map(x=>x.id).filter(i=>i!==s.club);s.gole=Array.from({length:12},()=>{const c=pick(ids);return{n:nombreAzar(CLUB[c].eu),club:c,g:0,r:rnd(.22,.5)+CLUB[c].niv*.045}})}
function goleadores(s){const l=s.gole.map(x=>({...x}));l.push({n:s.nom,club:s.club,g:s.t.g,yo:1});if(conDuo(s))l.push({n:s.duo.nom,club:s.club,g:s.duo.t.g,duo:1});if(s.riv&&s.riv.cat===s.cat&&s.liga.some(x=>x.id===s.riv.club))l.push({n:s.riv.nom,club:s.riv.club,g:s.riv.t.g,riv:1});return l.sort((a,b)=>b.g-a.g)}

// ---------- copas y Selección ----------
function ponerCita(s){
  s.cita=null;if(s.cat!==7||s.fin)return;const f=s.fecha;
  for(const t of['champ','lib','copa']){const c=s[t],r=fCopa(s,t).indexOf(f);if(r<0||!c?.viva||c.r!==r)continue;
    const fuerza=t==='champ'?[6,7,8,9][r]:[2,3,3,4,4][r+(t==='lib'?1:0)],l=(t==='champ'?EUROS.filter(c=>c.eu!==CLUB[s.club].eu).map(c=>c.id):t==='lib'?COPEROS:CLUBES.map(c=>c.id)).filter(i=>i!==s.club&&!c.v.includes(i)&&Math.abs(CLUB[i].niv-fuerza)<=1);
    s.cita={t,r,rival:pick(l),elim:1};return}
  if(fCopa(s,'sel').includes(f)&&(media(s)>=76||s.sel.pj&&media(s)>=73)&&s.t.pj&&s.t.sum/s.t.pj>=6.3&&!s.les){s.cita={t:'sel',rival:pick(PAISES),elim:0};meta(s,'seleccion')}
}
// las fechas de copa están pensadas sobre 15: acá se reparten en las del torneo
const fCopa=(s,t)=>COPAS[t].f.map(f=>Math.round(f/paso(s)));
const nomCita=c=>c.tor?`${TORS[c.t].n}, ${c.fase}`:COPAS[c.t].n+(c.t==='sel'?'':', '+COPAS[c.t].r[c.r].toLowerCase());
function rolCita(s){const c=s.cita;if(s.les>0)return rol({...s,sus:0});if(esSel(c))return media(s)>=81?{r:'tit',n:'Titular',d:'La celeste y blanca, de entrada'}:{r:'sup',n:'Suplente',d:'Entrás en el segundo tiempo'};const r=rol({...s,sus:0});return r.r==='afu'?{r:'sup',n:'Suplente',d:'Rotan todos: vas al banco'}:r}
function prepararCita(s){const c=s.cita,R=rolCita(s),sel=esSel(c),mio=sel?c.tor?4.2:5:CLUB[s.club].niv,su=CLUB[c.rival].niv,p=armarPartido(s,{rival:c.rival,local:sel?Math.random()<.5:true,rol:R,lvl:(sel?c.tor?79:72:c.t==='champ'?71:c.t==='lib'?70:67)+(su-3)*2.6,mio,su,cla:false});p.cita=c;p.elim=c.elim;p.neutral=!sel;p.mio=sel?'ar':s.club;return p}
function terminarCita(s,p){const c=p.cita;s.nuevas=[];p.nota=null;
  if(p.elim&&p.gf===p.gc&&p.pen===undefined)p.pen=Math.random()<.5;const gana=p.gf>p.gc||p.elim&&p.gf===p.gc&&p.pen;
  if(p.juega){p.nota=notaDe(p,s);s.tot.pj++;s.tot.g+=p.g;s.tot.as+=p.as;s.tot.pjP++;s.tot.gP+=p.g;s.en=cl(s.en-(p.rol.r==='tit'?15:7));s.an=cl(s.an+(p.nota-6)*4+(gana?4:-3));s.hin=cl(s.hin+p.g*2+(gana?1:0));if(!esSel(c)){s.cf=cl(s.cf+(p.nota-6.35)*2+(p.con||0)*1.2);const k=s.clubes[s.club];k.pj++;k.g+=p.g;k.hin=s.hin}tarjetas(s,p,false);duoPartido(s,p);for(const[k,v]of Object.entries(p.xp||{}))sumaXp(s,k,v)}
  if(esSel(c)){if(p.juega){s.sel.pj++;s.sel.g+=p.g}}
  else{const k=s[c.t];k.v.push(c.rival);if(gana){k.r++;s.pl+=c.t==='champ'?25000:c.t==='lib'?900:300;if(k.r>=COPAS[c.t].r.length){k.viva=0;k.camp=1;s.tot.tit++;s.an=cl(s.an+18);s.hin=cl(s.hin+(c.t==='copa'?10:20));meta(s,{lib:'libertadores',champ:'champions',copa:'copa'}[c.t]);p.titulo=COPAS[c.t].n}}else k.viva=0}
  p.gana=gana;s.cita=null;if(c.tor)avanzaTor(s,p,gana);despues(s,p);cobrarPrima(s,p);hitos(s,p);return[];
}
// ---------- tarjetas ----------
function tarjetas(s,p,liga){if(!p.am&&!p.roja)return;s.tar.am+=p.am||0;if(p.roja){s.tar.ro++;s.cf=cl(s.cf-7);if(liga){s.sus=p.roja===2?1:ri(1,2);avisa(s,'Fecha de suspensión',`La roja te cuesta ${s.sus} fecha${s.sus>1?'s':''} afuera.`)}}else if(liga){s.am+=p.am;if(s.am>=5){s.am-=5;s.sus=1;avisa(s,'Quinta amarilla','Llegaste al límite. Una fecha afuera.')}}}

// ---------- cada fecha ----------
function duoPartido(s,p){const d=s.duo;if(!conDuo(s)||esSel(p.cita))return;d.t.pj++;d.tot.pj++;const g=p.dg||0,a=p.da||0,w=p.cita?1:paso(s);d.t.g+=g;d.tot.g+=g;d.t.as+=a;d.tot.as+=a;
  const j=p.juntos||0;d.j=(d.j||0)+j;d.q=cl(d.q+((p.juega?1.1:.2)+j*2.2+(p.gf>p.gc?.6:0))*w);d.am=cl(d.am+(j?2:.4)*w);
  if(s.cat===7&&!d.tot.deb){d.tot.deb=s.edad;if(s.tot.pjP)meta(s,'debutduo')}if((d.j||0)>=35)meta(s,'duo')}
function fechaMundo(s,p){
  const d=s.duo,r=s.riv,w=paso(s);
  if(d){d.m+=(((media(s)+2+Math.min(4,(d.ent||0)*.15))-d.m)*.06+.05)*w;d.m=cl(d.m,10,93);d.am=cl(d.am-(conDuo(s)?1.1:1.8)*w);d.q=cl(d.q-.5*w)}
  if(!p.cita)duoPartido(s,p);
  if(r){const e=s.edad,ed=e<18?1.2:e<23?1:e<28?.5:e<31?.1:-.35;r.m=cl(r.m+(ed>0?.64*r.tal*Math.pow(1-r.m/104,1.25)*ed*1.15:ed)*w,10,92);
    const frente=p.rival===r.club&&!p.cita;if(!frente){const j=r.club===s.club?s.cf<50:Math.random()<.8;if(j)r.t.g+=poisson(.12+r.m*.004)}else{r.t.g+=p.rg||0;if(p.juega){const x=p.g+p.as*.5-(p.rg||0);if(x>0){r.duelo[0]++;s.an=cl(s.an+4)}else if(x<0){r.duelo[1]++;s.an=cl(s.an-4)}}}
    if(rivalAca(s)&&s.cat<7)r.cat=s.cat;
    if(!r.deb&&e>=17&&r.m>=need(7,CLUB[r.club].niv)-1&&Math.random()<.16*w){r.deb=e;r.cat=7;const antes=!s.tot.pjP;avisa(s,`Debutó ${apoRiv(s)}`,antes?`${r.nom} jugó en la Primera de ${nomClub(r.club)}. Te enterás por el teléfono, sentado en la cama. ${r.rel>=65?'Le escribís "te lo merecés". Lo decís en serio, y duele igual.':'Llegó antes que vos.'}`:`${r.nom} jugó en la Primera de ${nomClub(r.club)}. Vos ya estabas ahí para esperarlo.`,{es:'prensa'});if(antes){s.an=cl(s.an-7);s.a.cab=cl(s.a.cab+.8,1,99)}else s.an=cl(s.an+4)}}
  for(const g of s.gole||[])g.g+=poisson(g.r);
  if(s.sus>0&&p.rol.r==='sus')s.sus--;
  if(p.juega)tarjetas(s,p,true);
  for(const[k,v]of Object.entries(p.xp||{}))sumaXp(s,k,v*w);
}
function sumaXp(s,k,v){if(!HABS[k])return;const a=s.xp[k]||0;s.xp[k]=a+v;if(a<HABS[k].m&&a+v>=HABS[k].m){avisa(s,`Aprendiste: ${HABS[k].n}`,HABS[k].d+(s.eq.length<3?'':' Podés llevar tres a la vez: elegilas en Jugador.'),{hab:k});if(s.eq.length<3)s.eq.push(k)}}
const sabe=(s,k)=>(s.xp[k]||0)>=HABS[k].m;

// ---------- temporadas y pases ----------
function temporadaMundo(s){armarGoleadores(s);s.am=0;s.cita=null;if(s.duo)s.duo.t={pj:0,g:0,as:0};if(s.riv)s.riv.t={g:0};
  s.copa=s.cat===7&&!enEuropa(s)?{viva:1,r:0,v:[]}:null;s.lib=s.cat===7&&!enEuropa(s)&&s.clasif===s.club?{viva:1,r:0,v:[]}:null;s.champ=enEuropa(s)&&s.clasif===s.club?{viva:1,r:0,v:[]}:null;s.clasif=null}
function cierreMundo(s,r){
  const G=goleadores(s);if(G[0].yo||G.find(x=>x.yo).g===G[0].g&&G[0].g>0){r.notas.push(`Goleador del torneo, con ${s.t.g} goles.`);s.hin=cl(s.hin+(s.cat===7?8:0));if(s.cat===7)meta(s,'goleador')}
  if(s.cat===7&&r.pos<=6&&CLUB[s.club].pri){s.clasif=s.club;r.notas.push('Clasificaron a la Libertadores.')}
  if(enEuropa(s)&&r.pos<=4){s.clasif=s.club;r.notas.push('Clasificaron a la Champions.')}
  const d=s.duo,v=s.riv;
  if(d&&conDuo(s)&&d.t.pj)r.notas.push(`${d.apodo} terminó con ${d.t.g} ${d.t.g===1?'gol':'goles'} y ${d.t.as} ${d.t.as===1?'asistencia':'asistencias'} a tu lado.`);
  if(d&&!conDuo(s)&&d.am>=45&&llega(s,d)&&Math.random()<.55){d.club=s.club;r.notas.push(`${d.apodo} firmó en tu club. Otra vez juntos.`)}
  if(v){const j=enEuropa(s)?EUROS.filter(c=>c.eu===CLUB[s.club].eu&&c.id!==s.club&&c.id!==v.club&&v.m>=need(7,c.niv)-4):CLUBES.filter(c=>c.id!==s.club&&c.id!==v.club&&(s.edad<20||v.m>=need(7,c.niv)-6)&&(s.cat<7||c.pri===CLUB[s.club].pri));
    if(v.club===s.club?(s.edad>15&&Math.random()<.4):Math.random()<.22){const vuelve=v.club!==s.club&&llega(s,v)&&Math.random()<.3,c=vuelve?CLUB[s.club]:pick(j);if(c){const ido=v.club===s.club;v.club=c.id;v.cat=s.cat;if(ido)r.notas.push(`${v.nom}, el que peleaba tu puesto, se fue a ${nomClub(c.id)}. Se van a volver a cruzar.`);else if(vuelve)r.notas.push(`${v.nom} vuelve a tu club. Otra vez a pelear el puesto.`)}}
    if(!v.deb&&s.edad>=23){v.deb=-1}}
}
// si cambiás de club, tu amigo va con vos cuando la amistad aguanta
const llega=(s,d)=>!enEuropa(s)||d.m>=need(7,CLUB[s.club].niv)-5;
function paseDuo(s,antes){const d=s.duo;if(!d||d.club===s.club)return;if(d.club===antes&&d.am>=40&&llega(s,d)){d.club=s.club;avisa(s,'Los dos o ninguno',`${d.apodo} hizo la valija la misma noche. El club quería a uno y se llevó a dos.`,{es:'viaje'})}else if(d.club===antes)avisa(s,'Caminos distintos',`${d.apodo} se queda en ${nomClub(antes)}. Se abrazan en el estacionamiento. Si no lo llamás, esto se enfría.`,{es:'viaje'})}
