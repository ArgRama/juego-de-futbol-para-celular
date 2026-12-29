// La carrera larga: Europa, contratos y representante, capitanía, clásicos, charla del entretiempo, el barrio y el álbum.
// Igual que motor.js, no toca la pantalla: se puede simular con node.
const EUROS=[
['realmadrid','Real Madrid','es','liso','#ffffff','#1b2a63',9],['barcelona','Barcelona','es','bastones','#1b2f7a','#a31235',9],['atletico','Atlético de Madrid','es','bastones','#d0102a','#ffffff',8],['betis','Betis','es','bastones','#0f8a45','#ffffff',7],['villarreal','Villarreal','es','liso','#f5dc00','#14295c',7],['athletic','Athletic Club','es','bastones','#d0102a','#ffffff',7],['sevilla','Sevilla','es','liso','#ffffff','#d0102a',6],['valencia','Valencia','es','liso','#ffffff','#15151a',6],['rsociedad','Real Sociedad','es','bastones','#1b4fa8','#ffffff',6],['girona','Girona','es','bastones','#d0102a','#ffffff',6],['celta','Celta','es','liso','#8fc6ea','#c8142c',6],['getafe','Getafe','es','liso','#1b3f94','#ffffff',5],['osasuna','Osasuna','es','liso','#b5122b','#14295c',5],['mallorca','Mallorca','es','liso','#c8102e','#15151a',5],['espanyol','Espanyol','es','bastones','#1d6fc0','#ffffff',5],['rayo','Rayo Vallecano','es','cruzada','#ffffff','#d0102a',5],['alaves','Alavés','es','bastones','#1b4fa8','#ffffff',5],['elche','Elche','es','banda','#ffffff','#0f7a41',5],['levante','Levante','es','bastones','#1b3a8c','#a31235',5],['oviedo','Real Oviedo','es','liso','#1b4fc0','#ffffff',5],
['inter','Inter','it','bastones','#10389a','#15151a',9],['milan','Milan','it','bastones','#c8102e','#15151a',8],['juventus','Juventus','it','bastones','#ffffff','#15151a',8],['napoli','Napoli','it','liso','#2f8fd8','#ffffff',8],['roma','Roma','it','liso','#8e1730','#f0a020',7],['lazio','Lazio','it','liso','#8fcdf0','#ffffff',7],['atalanta','Atalanta','it','bastones','#1b4fa8','#15151a',7],['fiorentina','Fiorentina','it','liso','#5b2a86','#ffffff',6],['bologna','Bologna','it','bastones','#a8142c','#14295c',6],['torino','Torino','it','liso','#7a1a2a','#ffffff',6],['udinese','Udinese','it','bastones','#ffffff','#15151a',5],['genoa','Genoa','it','mitades','#a8142c','#14295c',5],['parma','Parma','it','liso','#ffffff','#14295c',5],['lecce','Lecce','it','bastones','#f0c800','#c8102e',5],['cagliari','Cagliari','it','mitades','#a8142c','#14295c',5],['verona','Verona','it','liso','#14295c','#f0c800',5],['como','Como','it','liso','#1b5fc0','#ffffff',6],['sassuolo','Sassuolo','it','bastones','#0f8a45','#15151a',5],['pisa','Pisa','it','bastones','#15151a','#1b4fa8',5],['cremonese','Cremonese','it','bastones','#8d99a6','#c8102e',5],
['mcity','Manchester City','en','liso','#7cc3ee','#ffffff',9],['liverpool','Liverpool','en','liso','#c8102e','#ffffff',9],['arsenal','Arsenal','en','liso','#d8102a','#ffffff',9],['munited','Manchester United','en','liso','#d0102a','#15151a',8],['chelsea','Chelsea','en','liso','#1b3fa8','#ffffff',8],['tottenham','Tottenham','en','liso','#ffffff','#14224f',8],['newcastle','Newcastle','en','bastones','#15151a','#ffffff',7],['villa','Aston Villa','en','liso','#7a1a3a','#8fc6ea',7],['brighton','Brighton','en','bastones','#1b5fc0','#ffffff',7],['westham','West Ham','en','liso','#7a1a3a','#8fc6ea',6],['everton','Everton','en','liso','#1b3f9e','#ffffff',6],['palace','Crystal Palace','en','bastones','#1b4fa8','#c8102e',6],['fulham','Fulham','en','liso','#ffffff','#15151a',6],['forest','Nottingham Forest','en','liso','#d0102a','#ffffff',6],['bournemouth','Bournemouth','en','bastones','#c8102e','#15151a',6],['wolves','Wolverhampton','en','liso','#f0a020','#15151a',5],['brentford','Brentford','en','bastones','#d0102a','#ffffff',6],['leeds','Leeds United','en','liso','#ffffff','#1b3f94',5],['sunderland','Sunderland','en','bastones','#d8102a','#ffffff',5],['burnley','Burnley','en','liso','#6e1229','#8fc6ea',5]
].map(([id,n,eu,dib,c1,c2,niv])=>({id,n,eu,dib,c1,c2,niv,ciudad:''}));
for(const c of EUROS)CLUB[c.id]=c;
const LIGAS={
 es:{n:'Liga de España',pais:'España',dts:['Julián Arrieta','Paco Salmerón','Iker Mendoza','Rafael Cuesta'],nom:['Álvaro','Iker','Sergio','Hugo','Pau','Unai'],ape:['Navas','Ortuño','Etxebarria','Ferrer','Molina','Carrasco','Vidal','Roca']},
 it:{n:'Liga de Italia',pais:'Italia',dts:['Massimo Ferrante','Carlo Bertini','Luigi Sartori','Paolo Greco'],nom:['Marco','Luca','Matteo','Davide','Andrea','Nicolò'],ape:['Ricci','Moretti','Galli','Conti','Ferrara','Marchetti','Villa','Serra']},
 en:{n:'Liga de Inglaterra',pais:'Inglaterra',dts:['Graham Whitlock','Neil Harcourt','Stuart Bexley','Alan Prescott'],nom:['Jack','Harry','Callum','Mason','Ollie','Reece'],ape:['Walker','Hughes','Barnes','Fletcher','Marsh','Dawson','Whitby','Cole']}};
const enEuropa=s=>!!CLUB[s.club]?.eu;
const nomCat=(cat,club)=>CLUB[club]?.eu?LIGAS[CLUB[club].eu].n:cat===7&&CLUB[club]&&!CLUB[club].pri?'Primera Nacional':CATS[cat];
const elegirDT=s=>pick(enEuropa(s)?LIGAS[CLUB[s.club].eu].dts:DTS);
[['realmadrid','barcelona'],['sevilla','betis'],['athletic','rsociedad'],['inter','milan'],['roma','lazio'],['juventus','torino'],['liverpool','everton'],['arsenal','tottenham'],['mcity','munited']].forEach(([a,b])=>{CLASICOS[a]=b;CLASICOS[b]=a});
const NOMCLA={boca:'El Superclásico',racing:'El clásico de Avellaneda',sanlorenzo:'El clásico porteño',estudiantes:'El clásico platense',newells:'El clásico rosarino',talleres:'El clásico cordobés',union:'El clásico santafesino',lanus:'El clásico del sur',realmadrid:'El clásico español',sevilla:'El derbi sevillano',inter:'El derbi de Milán',roma:'El derbi de Roma',liverpool:'El derbi de Liverpool',arsenal:'El derbi del norte de Londres',mcity:'El derbi de Mánchester'};
const nomCla=(a,b)=>NOMCLA[a]||NOMCLA[b]||'El clásico';

COPAS.champ={n:'Champions',r:['Octavos','Cuartos','Semifinal','Final'],f:[3,6,9,12]};
Object.assign(METAS,{capitan:'Llevar la cinta de capitán',europa:'Jugar en Europa',ligaeu:'Salir campeón en Europa',champions:'Ganar la Champions',volver:'Volver de Europa a jugar acá'});
Object.assign(NOMFX,{cer:'Cerca de los tuyos',idi:'Idioma'});

// ---------- representante y contrato ----------
const REPS={
 marta:{n:'Marta Quiroga',d:'Abogada. Creció a seis cuadras de tu casa y lee todo dos veces.',com:.08,hab:.08,eur:0,look:{piel:PIEL[2],pelo:PELO[1],peinado:'largo',extra:'arito'}},
 rinaldi:{n:'Gustavo Rinaldi',d:'Traje, dos teléfonos y fotos con jugadores. Te promete Europa.',com:.18,hab:.24,eur:1,look:{piel:PIEL[1],pelo:PELO[0],peinado:'degrade',extra:'nada'}},
 sosa:{n:'Estudio Sosa',d:'Manejan a cuarenta jugadores. Sos un número, pero tienen llegada afuera.',com:.15,hab:.14,eur:1,look:{piel:PIEL[3],pelo:PELO[6],peinado:'corto',extra:'nada'}},
 familia:{n:'Tu familia',d:'No te cobran y te cuidan. Nunca negociaron un contrato.',com:0,hab:-.08,eur:0,look:null}};
const repDe=s=>s.rep?REPS[s.rep.id]:null;
function elegirRep(s,id){s.rep={id,ch:id==='rinaldi'&&Math.random()<.6?1:0,desde:s.edad};if(id==='familia')s.fam=cl(s.fam+8)}
const baseSueldo=s=>{const c=CLUB[s.club];return ANIO/(deLiga(c).length-1)*(s.cat===7?900*Math.pow(1.75,c.niv)*(c.pri||c.eu?1:.6)*(1+s.hin/120):s.cat===6?420:s.cat>=3?14:6)};
const conVig=s=>s.con&&s.con.club===s.club&&s.con.cat===s.cat;
const sueldo=s=>Math.round(baseSueldo(s)*(conVig(s)?s.con.m:1)*(s.cat>=6?1-(repDe(s)?.com||0):1));
// qué papel falta firmar antes de seguir
const pendiente=s=>!s.club||s.fin?null:s.cat>=5&&!s.rep?'rep':s.cat>=6&&(!conVig(s)||s.edad>=s.con.hasta)?'con':null;
const PEDIDOS={plata:{n:'Más sueldo',d:'15% más por fecha'},prima:{n:'Prima por gol',d:'Cobrás aparte cada gol'},clausula:{n:'Cláusula baja',d:'Más ofertas cada fin de año'}};
const negoNueva=s=>({m:1,pr:0,cla:0,pac:2,si:0,pal:cl(.5+(media(s)-nec(s))*.025+s.hin*.0015+(repDe(s)?.hab||0)+(s.cf-50)*.002,.15,.88)});
function pedir(s,n,k){if(n.pac<=0)return false;const ok=Math.random()<n.pal-n.si*.11;if(ok){n.si++;if(k==='plata')n.m*=1.15;else if(k==='prima')n.pr=Math.round(baseSueldo(s)*.4);else n.cla=1}else if(--n.pac<=0)n.m*=.92;return ok}
function firmar(s,n){s.con={club:s.club,cat:s.cat,m:n.m,pr:n.pr,cla:n.cla,hasta:s.edad+2}}

// ---------- capitanía ----------
const llaveCapi=s=>s.club+s.cat;
const esCapi=s=>!!s.capi&&s.capi===llaveCapi(s);
function verCinta(s){
  if(esCapi(s)){if(s.ves<20){s.capi=null;s.an=cl(s.an-8);avisa(s,'Perdiste la cinta','Entrás al vestuario y la tiene otro. Nadie te dijo nada, y eso dice bastante.',{es:'club'})}return}
  if(s.edad>=16&&s.clubes[s.club].pj>=30&&s.cf>=66&&s.ves>=56&&!s.pend.some(x=>x.id==='cinta')&&reloj(s)-(s.vistos.cinta??-99)>18&&Math.random()<.35*paso(s))s.pend.push({id:'cinta',t:reloj(s)});
}

// ---------- Europa ----------
const mejores=(l,n)=>{const o=[],y=[...l].sort((a,b)=>b.niv-a.niv||Math.random()-.5);if(y.length)o.push(y.shift());for(const c of mezcla(y)){if(o.length>=n)break;o.push(c)}return o};
const ofertasEuropa=s=>mejores(EUROS.filter(c=>c.id!==s.club&&need(7,c.niv)<=media(s)+1+(repDe(s)?.eur?1.5:0)),3).map(c=>({club:c.id,cat:7}));
function vueltas(s){const m=media(s),ids=[s.hincha,s.sueno,s.hist[0]?.club,...mezcla(CLUBES.filter(c=>c.pri)).slice(0,6).map(c=>c.id)];return[...new Set(ids)].filter(i=>i&&CLUB[i]&&!CLUB[i].eu&&m>=need(7,CLUB[i].niv)-6).slice(0,2).map(i=>({club:i,cat:7,vuelta:1}))}
function ofertasAlla(s,libre,prom){const m=media(s),niv=CLUB[s.club].niv;let o=[];if(libre||prom>=6.5||s.con?.cla)o=mejores(EUROS.filter(c=>c.id!==s.club&&m>=need(7,c.niv)-2&&(libre||s.con?.cla||c.niv>=niv)),s.con?.cla?3:2).map(c=>({club:c.id,cat:7}));return[...o,...vueltas(s)]}
function mudanza(s,antes){
  const e=CLUB[s.club].eu,a=CLUB[antes]?.eu;
  if(e&&e!==a){(s.idis??={es:100});s.idi=s.idis[e]??12;s.cer=a?Math.max(45,s.cer||45):64;s.eur??=s.edad;meta(s,'europa')}
  if(!e&&a){meta(s,'volver');s.hin=cl(Math.max(s.hin,30)+(s.club===s.hincha?25:10));s.an=cl(s.an+15);s.cer=100;s.ami=cl(s.ami+15);s.fam=cl(s.fam+15);avisa(s,'Volviste',`En Ezeiza hay bombos. Un nene tiene tu camiseta de ${nomClub(antes)} y la de ${nomClub(s.club)}, una arriba de la otra.`,{es:'avion'})}
}
ACTS.push({id:'llamar',g:'vida',n:'Llamar a casa',d:'Mate de los dos lados de la pantalla',en:4},{id:'asadoeu',g:'vida',n:'Asado argentino',d:'Cinco argentinos y una parrilla prestada',en:-5},{id:'idioma',g:'vida',n:'Clases de idioma',d:'Para entender lo que grita el DT',en:-6});
Object.assign(LINEAS,{llamar:['Se ponen todos en la cocina y hablan a la vez. No entendés nada. Es perfecto.','Te muestran el perro, la vereda y el cielo. Pedís que lo dejen ahí un rato.'],asadoeu:['La carne no es igual. Nadie lo dice. Cantan hasta que toca el timbre la vecina.','Un arquero suplente de otro equipo trae dulce de leche. Lo aplauden de pie.'],idioma:['Aprendés a pedir pan, perdón y pelota al pie.','Hoy entendiste un chiste del vestuario. Te reís tarde, pero te reís.']});

// ---------- charla del entretiempo ----------
function charlaDT(p,entra){const d=p.gf-p.gc;return entra?(d<0?{k:'patea',t:'"Entrás y pateás. No quiero toques al costado."'}:d>0?{k:'aguanta',t:'"Entrás y me aguantás la pelota. Que no la vean."'}:{k:'encara',t:'"Entrás y encarás. Están cansados."'}):d<0?{k:'patea',t:pick(['"¡Ese arquero está regalado! Quiero que le pegues de donde estés."','"Así no. Pateá, aunque salga feo."'])}:d>0?{k:'aguanta',t:pick(['"Vamos ganando. La pelota es tuya y no se la das a nadie."','"Frialdad. Aguantala y que corran ellos."'])}:{k:pick(['encara','toca']),t:'"Falta un poco. Vos tenés que romper el partido."'}}
// arenga: sale mejor con vestuario, cabeza y cinta. Si sale, puede caer un gol del equipo
function arengar(s,p){const ok=Math.random()<cl(.2+s.ves*.005+s.a.cab*.0025+(esCapi(s)?.2:0),.1,.92);if(ok){s.ves=cl(s.ves+4);if(Math.random()<.5)p.ev.push({m:ri(50,88),t:'mio'});p.ev.sort((a,b)=>a.m-b.m)}else s.ves=cl(s.ves-5);return ok}

// ---------- barrio ----------
Object.assign(TIENDA.find(x=>x.id==='casa'),{g:'flia'});
TIENDA.push(
 {id:'heladera',g:'flia',n:'Una heladera nueva',p:110,fx:{fam:14,an:4},d:'La de tu casa hace ruido de avión desde 2009.'},
 {id:'kiosco',g:'flia',n:'Un kiosco para tu familia',p:36000,fx:{fam:12},d:'Deja buena plata todas las fechas y tu familia labura para ella.'},
 {id:'viaje',g:'flia',n:'Vacaciones en la costa',p:8000,rep:1,fx:{fam:24,an:10},d:'Una vez por temporada. Nunca habían visto el mar.'},
 {id:'traer',g:'flia',n:'Traer a tu familia',p:60000,eu:1,fx:{cer:35,fam:15},d:'Se vienen a vivir con vos. Vas a extrañar la mitad.'},
 {id:'pelotas',g:'barrio',n:'Pelotas y redes',p:85,fx:{ami:12,an:4},d:'Los pibes juegan con una pinchada y dos buzos de arco.'},
 {id:'canchita',g:'barrio',n:'Arreglar la canchita',p:28000,req:'pelotas',fx:{ami:20,an:8},d:'Césped, alambrado y luces para jugar de noche.'},
 {id:'comedor',g:'barrio',n:'Un comedor para el barrio',p:70000,fx:{ami:16,fam:6,an:10},d:'Sesenta platos por noche, de lunes a lunes.'});
const cuesta=(s,i)=>i.rep&&s.usado?.[i.id]===s.edad?'Ya fueron este año':s.tiene[i.id]&&!i.rep?'Ya es tuyo':s.pl<i.p?`${plata(i.p)} (no te alcanza)`:plata(i.p);
const enVenta=s=>TIENDA.filter(i=>(!i.req||s.tiene[i.req])&&(!i.eu||enEuropa(s)||s.tiene[i.id])&&(s.tiene[i.id]||i.p<=Math.max(600,s.pl*8,sueldo(s)*40/paso(s))||i.id==='casa'));
// lo que se ve distinto en tu calle
function estadoBarrio(s){const t=s.tiene;return{redes:!!t.pelotas,cancha:!!t.canchita,mural:s.tot.pjP>0,bandera:s.hin>=45||!!s.metas.idolo,kiosco:!!t.kiosco,comedor:!!t.comedor,casa:!!t.casa,auto:!!t.auto,sel:s.sel?.pj>0,titulo:s.tot.tit>0,pibes:Math.min(5,(s.cat>=5?1:0)+(s.tot.pjP>0?1:0)+(s.tot.gP>=10?1:0)+(s.hin>=50?1:0)+(s.sel?.pj>0?1:0))}}
function cambiosBarrio(s){const e=estadoBarrio(s),n=esc0(s.apodo||s.nom);return[[e.redes,'La canchita tiene pelotas y redes.','Los pibes juegan con dos buzos de arco.'],[e.cancha,'Hay césped y luz: se juega hasta la medianoche.','La canchita es de tierra.'],[e.mural,`En la esquina te pintaron un mural.`,'La pared de la esquina está vacía. Dicen que es para el que debute en Primera.'],[e.pibes>0,`${e.pibes===1?'Un pibe anda':`${e.pibes} pibes andan`} con tu camiseta.`,''],[e.bandera,`Una bandera con tu nombre cruza la calle.`,''],[e.kiosco,`El kiosco de tu familia abre a las siete.`,''],[e.comedor,'En el comedor cenan sesenta por noche.',''],[e.casa,'La casa nueva tiene la luz de la puerta prendida.',''],[e.sel,'Colgaron guirnaldas celestes y blancas.',''],[e.titulo,'Pintaron el cordón con los colores del club campeón.','']].map(([v,a,b])=>v?a:b).filter(Boolean)}
const esc0=t=>String(t).replace(/[<>&"']/g,'');

// ---------- álbum de figuritas ----------
const PAGS={vos:'Tu carrera',goles:'Goles y jugadas',gente:'Tu gente',barrio:'El barrio',titulos:'Títulos',rivales:'Goles por club'};
const h=(s,k)=>s.hito?.[k]||0;
const FIGUS=[
 ...CATS.map((n,i)=>({id:'cat'+i,p:'vos',t:'cara',n,d:i?`Jugá en ${n}`:'Entrá a un club',c:s=>s.club&&(s.cat===i||s.hist.some(x=>x.cat===i)),br:i===7})),
 {id:'europa',p:'vos',t:'cara',n:'En Europa',d:'Fichá en un club europeo',c:s=>s.metas.europa,br:1},{id:'argentina',p:'vos',t:'cara',sel:1,n:'La celeste y blanca',d:'Jugá con la Selección',c:s=>s.sel?.pj>0,br:1},{id:'cinta',p:'vos',t:'cara',n:'Capitán',d:'Aceptá la cinta',c:s=>s.metas.capitan},{id:'adios',p:'vos',t:'cara',n:'Último partido',d:'Retirate con toda la carrera hecha',c:s=>s.fin?.fin==='retiro',br:1},
 {id:'g1',p:'goles',t:'num',v:'1',n:'El primero',d:'Meté tu primer gol',c:s=>s.tot.g>0},{id:'g10',p:'goles',t:'num',v:'10',n:'Diez goles',d:'Llegá a 10 goles',c:s=>s.tot.g>=10},{id:'g50',p:'goles',t:'num',v:'50',n:'Cincuenta goles',d:'Llegá a 50 goles',c:s=>s.tot.g>=50},{id:'g100',p:'goles',t:'num',v:'100',n:'Cien goles',d:'Llegá a 100 goles',c:s=>s.tot.g>=100},{id:'g250',p:'goles',t:'num',v:'250',n:'Doscientos cincuenta',d:'Llegá a 250 goles',c:s=>s.tot.g>=250},{id:'g500',p:'goles',t:'num',v:'500',n:'Quinientos goles',d:'Llegá a 500 goles',c:s=>s.tot.g>=500,br:1},{id:'a25',p:'goles',t:'num',v:'25',n:'El que la da',d:'Llegá a 25 asistencias',c:s=>s.tot.as>=25},
 {id:'afuera',p:'goles',t:'ico',ic:'def',n:'De afuera',d:'Gol de afuera del área',c:s=>h(s,'afuera')>0},{id:'afuera5',p:'goles',t:'ico',ic:'def',n:'Francotirador',d:'5 goles de afuera del área',c:s=>h(s,'afuera')>=5,br:1},{id:'tl',p:'goles',t:'ico',ic:'pas',n:'Al ángulo',d:'Gol de tiro libre',c:s=>h(s,'libre')>0},{id:'penal',p:'goles',t:'ico',ic:'club',n:'Desde los doce pasos',d:'Convertí un penal',c:s=>h(s,'penal')>0},{id:'hat',p:'goles',t:'num',v:'3',n:'La pelota a casa',d:'3 goles en un partido',c:s=>h(s,'hat')>0,br:1},{id:'clasg',p:'goles',t:'ico',ic:'vel',n:'Gol de clásico',d:'Metela en un clásico',c:s=>s.metas.clasico},{id:'diez',p:'goles',t:'num',v:'9+',n:'Tarde perfecta',d:'Sacá 9 o más de puntaje',c:s=>h(s,'nueve')>0},
 {id:'flia',p:'gente',t:'ico',ic:'familia',n:'Tu familia',d:'Llevá a tu familia arriba de 80',c:s=>s.fam>=80},{id:'duo',p:'gente',t:'duo',n:'Tu amigo',d:'Conocé al del banco de al lado',c:s=>s.duo},{id:'duoq',p:'gente',t:'duo',n:'De memoria',d:'Química del dúo en 60',c:s=>s.duo?.q>=60},{id:'duog',p:'gente',t:'duo',n:'De a dos',d:'35 goles armados entre ustedes',c:s=>s.metas.duo,br:1},{id:'riv',p:'gente',t:'riv',n:'El otro',d:'Ganale un mano a mano a tu rival',c:s=>s.riv?.duelo[0]>0},{id:'rivr',p:'gente',t:'riv',n:'Respeto',d:'Relación con tu rival en 65',c:s=>s.riv?.rel>=65},{id:'pareja',p:'gente',t:'ico',ic:'pareja',n:'Alguien en la tribuna',d:'Empezá una pareja',c:s=>s.pareja},{id:'dt',p:'gente',t:'ico',ic:'dt',n:'Fija del DT',d:'Confianza del DT en 85',c:s=>s.cf>=85},{id:'ves',p:'gente',t:'ico',ic:'grupo',n:'Dueño del asado',d:'Vestuario en 80',c:s=>s.ves>=80},{id:'idolo',p:'gente',t:'cara',n:'Ídolo',d:'Que la hinchada te haga ídolo',c:s=>s.metas.idolo,br:1},
 {id:'esquina',p:'barrio',t:'ico',ic:'amigos',n:'Los de la esquina',d:'Pibes del barrio en 85',c:s=>s.ami>=85},{id:'secu',p:'barrio',t:'ico',ic:'escuela',n:'Con título',d:'Terminá el secundario',c:s=>s.metas.secundario},{id:'redes',p:'barrio',t:'ico',ic:'pelotas',n:'Redes nuevas',d:'Comprá pelotas y redes',c:s=>s.tiene.pelotas},{id:'canchita',p:'barrio',t:'ico',ic:'cancha',n:'La canchita',d:'Arreglá la canchita',c:s=>s.tiene.canchita,br:1},{id:'mural',p:'barrio',t:'cara',n:'El mural',d:'Debutá en Primera',c:s=>s.tot.pjP>0},{id:'kiosco',p:'barrio',t:'ico',ic:'kiosco',n:'El kiosco',d:'Ponele un kiosco a tu familia',c:s=>s.tiene.kiosco},{id:'comedor',p:'barrio',t:'ico',ic:'grupo',n:'El comedor',d:'Abrí el comedor del barrio',c:s=>s.tiene.comedor},{id:'casa',p:'barrio',t:'ico',ic:'familia',n:'La llave',d:'Comprá la casa para tu familia',c:s=>s.metas.casa,br:1},
 {id:'cinf',p:'titulos',t:'ico',ic:'copa',n:'Campeón de inferiores',d:'Ganá un torneo antes de Primera',c:s=>s.hist.some(x=>x.pos===1&&x.cat<7)},{id:'cpri',p:'titulos',t:'ico',ic:'copa',n:'Campeón en Primera',d:'Ganá el torneo de Primera',c:s=>s.metas.campeon,br:1},{id:'ccopa',p:'titulos',t:'ico',ic:'copa',n:'Copa Argentina',d:'Ganá la Copa Argentina',c:s=>s.metas.copa},{id:'clib',p:'titulos',t:'ico',ic:'copa',n:'Libertadores',d:'Ganá la Libertadores',c:s=>s.metas.libertadores,br:1},{id:'ceu',p:'titulos',t:'ico',ic:'copa',n:'Campeón en Europa',d:'Ganá una liga europea',c:s=>s.metas.ligaeu,br:1},{id:'cch',p:'titulos',t:'ico',ic:'copa',n:'Champions',d:'Ganá la Champions',c:s=>s.metas.champions,br:1},{id:'gole',p:'titulos',t:'ico',ic:'def',n:'Goleador',d:'Sé goleador en Primera',c:s=>s.metas.goleador},{id:'gsel',p:'titulos',t:'cara',sel:1,n:'Gol de Selección',d:'Gol con Argentina',c:s=>s.sel?.g>0,br:1},
 ...CLUBES.filter(c=>c.pri).map(c=>({id:'v_'+c.id,p:'rivales',t:'cam',club:c.id,n:c.n,d:`Hacele un gol a ${nomClub(c.id)}`,c:s=>s.vic?.[c.id]>0}))];
function revisaAlbum(s){s.alb??={};for(const f of FIGUS)if(!s.alb[f.id]&&f.c(s)){s.alb[f.id]=s.edad;(s.figN??=[]).push(f.id)}}
function hitos(s,p){if(!p.juega)return;const H=s.hito??={},V=s.vic??={},m=(k,n=1)=>H[k]=(H[k]||0)+n;if(p.gaf)m('afuera',p.gaf);if(p.gtl)m('libre',p.gtl);if(p.gpe)m('penal',p.gpe);if(p.g>=3)m('hat');if(p.nota>=9)m('nueve');if(p.def)m('robo',p.def);if(p.tpen)m('tanda');if(p.g)V[p.rival]=(V[p.rival]||0)+p.g}

// ---------- clásicos ----------
function finClasico(s,p){if(!p.cla)return;const d=Math.sign(p.gf-p.gc),k=s.cat>=6?1:.4;(s.clas??=[0,0,0])[1-d]++;
  s.hin=cl(s.hin+d*6*k);s.an=cl(s.an+(d>0?8:d<0?-8:-1));s.ves=cl(s.ves+d*4);s.ami=cl(s.ami+d*3);p.clas=d;
  if(d&&s.edad>=15)s.pend.push({id:d>0?'clasg':'clasp',t:reloj(s)+1})}

EVENTOS.push(
{id:'clasg',q:'El lunes después del clásico',e:[15,40],solo:1,rep:1,es:'calle',t:'Ganaron el clásico. Hay uno del otro equipo que te viene cargando desde chico y hoy cruza de vereda.',o:[
 {t:'Cruzar vos también',f:{ami:9,an:6},r:'No decís nada. Silbás. Toda la cuadra entiende.'},
 {t:'Guardártelo',f:{cab:.7,cf:3},r:'El DT se entera de que no saliste a festejar. Lo anota.'},
 {t:'Subir una foto con el resultado',f:{hin:6,an:4},p:.7,r:'Miles de corazones de un solo color.',m:'La del vestuario rival la imprimió y la pegó en la pared. Para la revancha.',mf:{hin:5,ves:-5}}]},
{id:'clasp',q:'No se puede ni ir al kiosco',e:[15,40],solo:1,rep:1,es:'calle',t:'Perdieron el clásico. En la puerta de tu casa dejaron un cartel. Con buena letra, encima.',o:[
 {t:'Dejarlo colgado hasta la revancha',f:{cab:1.1,an:-2},r:'Lo ves todas las mañanas. Entrenás distinto.'},
 {t:'Sacarlo antes de que lo vea tu familia',f:{fam:4,an:-3},r:'Lo habían visto. Estaban haciendo tiempo para que no lo vieras vos.'},
 {t:'Pedirle disculpas a la gente',f:{hin:7,ves:-3},p:.65,r:'"Esto duele igual que a ustedes." Lo escribís sin que te lo corrija nadie.',m:'"Menos perdón y más goles", te contestan.',mf:{hin:-3,an:-5}}]},
{id:'cinta',q:'La cinta',e:[16,40],solo:1,rep:1,es:'club',c:s=>!esCapi(s),t:'El DT cierra la puerta y pone la cinta arriba del escritorio. "Hablé con el grupo. Te quieren a vos."',o:[
 {t:'Ponértela',f:{capi:1,ves:6,an:8},r:'Te queda grande. Le das dos vueltas. Desde hoy, los problemas del vestuario son tuyos.'},
 {t:'Decir que todavía no',f:{cf:-3,cab:.6},r:'"El que dice que no está listo suele estarlo", te contesta. Guarda la cinta en el cajón.'}]},
{id:'capprem',q:'Los premios que no llegan',e:[16,40],es:'club',c:esCapi,t:'El club debe dos meses. El plantel te mira a vos: sos el capitán.',o:[
 {t:'Ir a hablar con el presidente',f:{ves:12,cf:-3},p:.6,r:'Salís con una fecha de pago escrita en una servilleta firmada. Se cumple.',m:'Te da la mano, te da un café y no te da nada más.',mf:{ves:-4,an:-4}},
 {t:'No entrenar hasta que paguen',f:{ves:15,cf:-11,hin:-4},r:'Se sientan en el círculo central. A las dos horas aparece la plata.'},
 {t:'Pedirles paciencia',f:{ves:-8,cf:7},r:'El DT te lo agradece. Los que alquilan, no.'}]},
{id:'cappelea',q:'Se agarraron en la ducha',e:[16,40],es:'club',c:esCapi,t:'El 2 y el 5 no se hablan. Bueno, hoy se hablaron. A los gritos.',o:[
 {t:'Sentarlos juntos a comer',f:{ves:11},p:.65,r:'Un silencio de tres platos. Al postre se ríen de vos. Funcionó.',m:'Vuela un pan. Después vuela otra cosa.',mf:{ves:-7}},
 {t:'Contárselo al DT',f:{cf:6,ves:-9},r:'Los multa a los dos. Los dos saben quién habló.'},
 {t:'Que se arreglen solos',f:{ves:-5,en:4},r:'No se arreglan. El domingo ninguno le cubre la espalda al otro.'}]},
{id:'cappibe',q:'El que debuta mañana',e:[18,40],es:'club',c:esCapi,t:'Tiene diecisiete años y vomitó dos veces. Te acordás perfecto de esa cara.',o:[
 {t:'Contarle tu debut, con lo feo incluido',f:{ves:9,cab:1,an:4},r:'Se ríe donde había que reírse. Mañana entra y la primera la pide él.'},
 {t:'Regalarle tus botines',f:{ves:7,hin:4,pl:-60},r:'Le quedan un número grandes. No se los saca ni para dormir.'},
 {t:'"A todos nos pasó"',f:{ves:-2},r:'Asiente. Vuelve al baño.'}]},
{id:'capdt',q:'Quieren que se vaya el técnico',e:[19,40],es:'club',c:esCapi,t:'Seis compañeros te encierran en el gimnasio. Si vos firmás, firman todos.',o:[
 {t:'Bancar al DT',f:{cf:16,ves:-11},r:'Se corre la voz. El DT no dice gracias: te pone una mano en el hombro.'},
 {t:'Firmar con ellos',f:{ves:13,cf:-17},r:'La carta llega a la oficina. Tu nombre es el primero.'},
 {t:'Juntar a todos y hablarlo de frente',f:{ves:9,cf:7,cab:.8},p:.55,r:'Tres horas. Gritos, dos sillas en el piso y un acuerdo.',m:'Cada uno escucha lo que quiere. Quedás mal con todos.',mf:{ves:-6,cf:-6}}]},
{id:'repfalla',q:'Los números no cierran',e:[16,40],solo:1,rep:1,es:'prensa',c:s=>s.rep?.ch,t:'Tu contador hace la cuenta tres veces. Falta plata, y la firma del papel es la de tu representante.',o:[
 {t:'Echarlo',f:{rep:'x',an:-4},r:'Te devuelve las carpetas. La plata, no.'},
 {t:'Echarlo y hacerle juicio',f:{rep:'x',pl:0,cab:.8},p:.55,rf:{devuelve:1},r:'Ocho meses de abogados. Recuperás casi todo.',m:'Ocho meses de abogados. Los abogados sí cobraron.',mf:{rep:'x',an:-9}},
 {t:'Darle otra oportunidad',f:{an:-3},r:'"Fue un error administrativo, crack." Te abraza demasiado fuerte.'}]},
{id:'eufrio',q:'Las cuatro de la tarde y es de noche',e:[17,40],eu:1,u:1,es:'ciudad',t:'Entrenaste con dos camisetas térmicas. Volvés al departamento, prendés la luz y nadie pregunta cómo te fue.',o:[
 {t:'Llamar aunque allá estén durmiendo',f:{cer:15,fam:6},r:'Atienden al segundo tono. Nadie estaba durmiendo.'},
 {t:'Salir a caminar',f:{idi:7,an:4},r:'Te perdés. Preguntás en un idioma inventado. Un señor te acompaña doce cuadras.'},
 {t:'Dormir',f:{en:14,cer:-8},r:'Soñás con la parada del bondi.'}]},
{id:'euidioma',q:'Entendiste al revés',e:[17,40],eu:1,es:'cancha',c:s=>(s.idi??100)<55,t:'El DT te dio una indicación. Hiciste exactamente lo contrario, con mucho entusiasmo.',o:[
 {t:'Reírte de vos mismo',f:{ves:11,an:3},r:'Desde hoy te dicen "Al revés". Te lo dicen con cariño.'},
 {t:'Pedir un traductor',f:{cf:6,idi:-3},r:'El traductor es muy bueno. Tan bueno que dejás de estudiar.'},
 {t:'Anotar todo en un cuaderno',f:{idi:13,en:-6},r:'"Achicar", "relevo", "diagonal". Lo repasás en el micro.'}]},
{id:'eumate',q:'Se terminó la yerba',e:[17,40],eu:1,u:1,es:'casa',t:'Queda un puñado. En el supermercado te ofrecieron té verde.',o:[
 {t:'Compartir el último con el arquero',f:{ves:10,cer:5},r:'Lo prueba, hace una cara y pide otro. Ya son dos.'},
 {t:'Pedirle al barrio que te mande',f:{cer:14,ami:9,pl:-90},r:'Llega una caja con doce kilos, una carta y un alfajor aplastado.'},
 {t:'Probar el té',f:{idi:5,cer:-6},r:'Es té.'}]},
{id:'eucumple',q:'El cumpleaños por pantalla',e:[17,40],eu:1,es:'casa',t:'Cumple años alguien de tu casa. Te ponen en la punta de la mesa, apoyado contra una botella.',o:[
 {t:'Quedarte hasta que corten la torta',f:{fam:13,cer:10,en:-12},r:'Son las cinco de la mañana. Soplás vos también.'},
 {t:'Saludar y cortar: mañana hay partido',f:{fam:-8,cf:3,en:4},r:'"Andá, andá, descansá." Lo dicen todos juntos, muy rápido.'},
 {t:'Mandar un regalo enorme',f:{fam:5,pl:-900,cer:-3},r:'No entra por la puerta. Igual miran la pantalla.'}]},
{id:'euofrenda',q:'Una bufanda en el buzón',e:[18,40],eu:1,u:1,es:'ciudad',c:s=>s.hin>=35,t:'La tejió una vecina. Tiene tus colores, tu número y tu apellido con una letra mal.',o:[
 {t:'Usarla en la entrada en calor',f:{hin:12,an:6},r:'La señora sale en el diario. Le corrigen la letra y ella dice que así está bien.'},
 {t:'Ir a agradecerle',f:{hin:5,cer:9,idi:6},r:'Te sirve sopa. Hablan una hora sin compartir ni diez palabras.'}]},
{id:'eupibe',q:'Llegó otro argentino',e:[19,40],eu:1,es:'club',t:'Tiene dieciocho años y una valija con más yerba que ropa. Se sienta al lado tuyo sin preguntar.',o:[
 {t:'Llevártelo a vivir con vos un mes',f:{cer:15,ves:7,en:-5},r:'Deja las toallas en el piso. La casa, por fin, hace ruido.'},
 {t:'Enseñarle lo que nadie te enseñó',f:{ves:8,cab:.8,cf:3},r:'"Primero aprendé a putear. Después, a pedir perdón."'}]},
{id:'euvuelve',q:'Suena un número de allá',e:[26,40],eu:1,u:1,es:'casa',t:s=>`Es alguien de ${nomClub(s.hincha)}. No habla de plata. Pregunta si todavía te acordás de la cancha.`,o:[
 {t:'"Guardame la diez"',f:{an:8,cer:12,si:'vuelta'},r:'Cortás y te quedás mirando la ventana. Ya empezaste a volver.'},
 {t:'"Todavía me falta algo acá"',f:{cf:6,cab:.8},r:'"Cuando quieras", te dice. "La puerta está sin llave."'}]}
);
// en Europa solo pasan historias que tienen sentido lejos del barrio
const EU_OK=new Set(['dolor','periodista','banca','pareja1','dtduro','dieta','juntada','duo2','duo3','duo3b','duo4','duo5','duocelos','riv3a','riv3b','riv4','riv4b','relesion','clasg','clasp','cinta','capprem','cappelea','cappibe','capdt','repfalla','promesa2','profe2','trucho3','trucho4']);
const pasaAca=(s,e)=>enEuropa(s)?!!e.eu||EU_OK.has(e.id):!e.eu;
