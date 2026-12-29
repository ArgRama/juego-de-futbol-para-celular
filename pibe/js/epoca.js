// Lo que pasa alrededor: ascensos y descensos, Mundial y Copa América, lesiones, rivales con memoria, redes, prensa y el después del retiro.
// Igual que motor.js, no toca la pantalla: se puede simular con node.
for(const c of CLUBES)c.pri0=c.pri;
const esSel=c=>!!c&&(c.t==='sel'||!!c.tor);

// ---------- ascenso y descenso ----------
function aplicaDiv(s){for(const c of CLUBES)c.pri=s.div?.[c.id]??c.pri0}
function movidas(s,r){if(s.cat!==7||enEuropa(s))return;const T=tabla(s).map(x=>CLUB[x.id]),pri=CLUB[s.club].pri,esta=new Set(T.map(c=>c.id)),d=s.div??={},otra=CLUBES.filter(c=>c.pri!==pri&&!esta.has(c.id));
  const van=pri?T.slice(-2):T.slice(0,2),vienen=(pri?otra.map(c=>[c.niv+rnd(0,2),c]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]):mezcla(otra.filter(c=>c.niv<=3))).slice(0,2);
  if(pri){if(r.pos>r.n-2)r.desc=1;else r.notas.push(`Descendieron ${van.map(c=>c.n).join(' y ')}.`)}else if(r.pos<=2)r.asc=1;
  for(const c of van)d[c.id]=pri?0:1;for(const c of vienen)d[c.id]=pri?1:0;aplicaDiv(s);
  if(r.desc){s.hin=cl(s.hin-12);s.an=cl(s.an-18);s.ves=cl(s.ves-6);s.flags.bajo=s.club;r.notas.push('Se fueron al descenso. En el vestuario nadie prende la luz.')}
  if(r.asc){s.an=cl(s.an+20);s.hin=cl(s.hin+(s.flags.bajo===s.club?30:14));meta(s,'ascenso');r.notas.push(s.flags.bajo===s.club?'¡Ascendieron! Te quedaste cuando se fueron todos, y la gente lo canta.':'¡Ascendieron a Primera! La caravana llega hasta la ruta.');delete s.flags.bajo}}
const enPeligro=s=>s.cat===7&&!enEuropa(s)&&CLUB[s.club].pri&&s.fecha>=nFechas(s)*.6&&tabla(s).findIndex(x=>x.id===s.club)>=s.liga.length-4;

// ---------- Mundial y Copa América ----------
[['fr','Francia','liso','#1b3a8c','#ffffff',5],['esp','España','liso','#c8102e','#14295c',5],['ing','Inglaterra','liso','#ffffff','#14295c',5],['por','Portugal','liso','#a8142c','#0f6b3f',5],['ale','Alemania','liso','#ffffff','#15151a',4],['hol','Países Bajos','liso','#f07a1a','#ffffff',4],['cro','Croacia','bastones','#d8102a','#ffffff',4],['bel','Bélgica','liso','#c8102e','#15151a',4],['mar','Marruecos','liso','#a8142c','#0f6b3f',4],['sen','Senegal','liso','#ffffff','#0f7a41',3],['jap','Japón','liso','#1b3a8c','#ffffff',3],['mex','México','liso','#0f6b3f','#ffffff',3],['eeuu','Estados Unidos','liso','#ffffff','#1b3a8c',3],['cor','Corea del Sur','liso','#d8102a','#ffffff',3],['nig','Nigeria','liso','#0f7a41','#ffffff',3],['aus','Australia','liso','#0f6b3f','#ffffff',2],['cri','Costa Rica','liso','#c8102e','#ffffff',2],['pan','Panamá','liso','#c8102e','#ffffff',2]].forEach(([id,n,dib,c1,c2,niv])=>CLUB[id]={id,n,dib,c1,c2,niv,ciudad:'',ext:1});
const TORS={mun:{n:'Mundial',ko:['Octavos','Cuartos','Semifinal','Final'],eq:['br','uy','co','ec','fr','esp','ing','por','ale','hol','cro','bel','mar','sen','jap','mex','eeuu','cor','nig','aus','cri','pan']},cam:{n:'Copa América',ko:['Cuartos','Semifinal','Final'],eq:['br','uy','co','ec','py','cl','pe','ve','bo','mex','eeuu','pan','cri']}};
Object.assign(METAS,{ascenso:'Ascender con tu club',jugarmundial:'Jugar un Mundial',mundial:'Ser campeón del mundo',america:'Ganar la Copa América'});
const torneoDe=e=>e>=18&&e%4===2?'mun':e>=20&&e%4===0?'cam':null;
function abrirTorneo(s,r){const t=torneoDe(s.edad);if(!t||s.cat!==7)return;const m=media(s),va=!s.les&&r.pj>=5&&r.prom>=6.2&&(m>=75||s.sel.pj>=2&&m>=72);
  if(!va){if(m>=66||s.sel.pj)r.notas.push(`No entraste en la lista del ${t==='mun'?'Mundial':'seleccionado para la Copa América'}. Lo viste en la tele, de pie.`);return}
  const E=TORS[t].eq,g=[];for(const n of[[2,3],[3,4],[4,5]])g.push(pick(E.filter(i=>CLUB[i].niv>=n[0]&&CLUB[i].niv<=n[1]&&!g.includes(i))));
  s.tor={t,edad:s.edad,f:0,ko:-1,gr:['ar',...mezcla(g)].map(id=>({id,p:0,gf:0,gc:0})),vis:[...g],g:0,as:0,pj:0,camino:[]};s.en=88;meta(s,'seleccion');if(t==='mun')meta(s,'jugarmundial');ponerTor(s)}
function ponerTor(s){const T=s.tor,ko=T.ko>=0;let riv;if(!ko)riv=T.gr[T.f+1].id;else{const n=TORS[T.t].ko.length,min=[2,3,4,4][T.ko+4-n];const l=TORS[T.t].eq.filter(i=>!T.camino.some(c=>c.r===i)&&CLUB[i].niv>=Math.min(min,4));riv=pick(l.length?l:TORS[T.t].eq.filter(i=>i!==T.camino.at(-1).r))}
  T.con=0;s.cita={t:T.t,tor:1,rival:riv,elim:ko?1:0,fase:ko?TORS[T.t].ko[T.ko].toLowerCase():`fecha ${T.f+1} del grupo`}}
const tablaTor=T=>[...T.gr].sort((a,b)=>b.p-a.p||(b.gf-b.gc)-(a.gf-a.gc)||b.gf-a.gf||(b.id==='ar')-(a.id==='ar'));
function avanzaTor(s,p,gana){const T=s.tor,q=p.cita.rival;if(!T)return;T.pj+=p.juega?1:0;T.g+=p.g;T.as+=p.as;T.camino.push({r:q,gf:p.gf,gc:p.gc,pen:p.pen,f:p.cita.fase});
  if(T.ko<0){const X=(a,b,x,y)=>{const A=T.gr.find(z=>z.id===a),B=T.gr.find(z=>z.id===b);A.gf+=x;A.gc+=y;B.gf+=y;B.gc+=x;if(x>y)A.p+=3;else if(y>x)B.p+=3;else{A.p++;B.p++}};X('ar',q,p.gf,p.gc);const[a,b]=T.gr.slice(1).map(z=>z.id).filter(i=>i!==q),d=(CLUB[a].niv-CLUB[b].niv)*.2;X(a,b,poisson(1.2+d),poisson(Math.max(.3,1.2-d)));
    if(++T.f>=3){if(tablaTor(T).findIndex(z=>z.id==='ar')<2)T.ko=0;else T.fin='grupo'}}
  else if(gana){if(++T.ko>=TORS[T.t].ko.length){T.fin='campeon';s.tot.tit++;s.an=100;s.hin=cl(s.hin+20);s.pl+=T.t==='mun'?60000:20000;meta(s,T.t==='mun'?'mundial':'america');p.titulo=TORS[T.t].n}}
  else T.fin=p.cita.fase;
  s.en=cl(s.en+12);if(!T.fin)ponerTor(s);else s.fin?.notas.push(T.fin==='campeon'?`¡Campeón ${T.t==='mun'?'del mundo':'de América'} con Argentina! ${T.g} ${T.g===1?'gol tuyo':'goles tuyos'}.`:`${TORS[T.t].n}: Argentina quedó afuera en ${T.fin==='grupo'?'la fase de grupos':T.fin}.`)}
const CONCEN={dormir:{n:'Descansar',d:'Teléfono apagado',f:{en:14}},cartas:{n:'Truco con el plantel',d:'El utilero hace trampa',f:{an:9,en:4}},penales:{n:'Quedarte a practicar',d:'Diez penales más',f:{def:.35,cab:.35,en:-5}}};
function concentrar(s,k){if(!s.tor||s.tor.con)return[];s.tor.con=k;return aplicar(s,CONCEN[k].f)}

// ---------- lesiones ----------
const nomLes=n=>n<=2?pick(['Contractura','Golpe en el tobillo','Sobrecarga en el gemelo']):n<=4?pick(['Esguince de tobillo','Desgarro']):n<=8?'Desgarro grande':'Rotura de ligamentos';
function lesionar(s,n){s.les=Math.max(s.les,n);const u=(n-1)*paso(s);s.lesn=nomLes(Math.round(u));s.reh=0;s.rie=0;if(u>=7.5)s.pend.push({id:'cruzados',t:reloj(s)+2});else if(u>=1.5)s.pend.push({id:'antes',t:reloj(s)+1})}
ACTS.push({id:'rehab',g:'vida',n:'Rehabilitación',d:'Bici fija, bandas y paciencia',en:-8});
LINEAS.rehab=['Veinte minutos de bici mirando la pared. Hoy dolió menos.','El kinesiólogo aprieta donde duele. Siempre sabe dónde.'];
EVENTOS.push(
{id:'antes',q:'El partido del domingo',e:[14,40],solo:1,rep:1,es:'club',c:s=>s.les>0,t:s=>`${s.lesn||'Lesión'}. Te ${s.les>1?`faltan ${s.les} fechas`:'falta una fecha'}. El DT asoma la cabeza en la camilla: "¿Y? ¿Llegás?"`,o:[
 {t:'"Llego." Volver antes de tiempo',f:{alta:1,cf:7},r:'Te vendan fuerte. Podés jugar, pero durante tres partidos cualquier pique te puede romper de nuevo.'},
 {t:'Esperar el alta',f:{cab:.5,cf:-2},r:'"Mejor uno entero que medio ahora", dice el médico. El DT ya se fue.'},
 {t:'Doble turno de rehabilitación',f:{reh:2,en:-18},r:'A la mañana y a la noche. Ganás una semana y perdés las ganas de ver una bicicleta.'}]},
{id:'cruzados',q:'La rodilla',e:[14,40],solo:1,rep:1,es:'casa',c:s=>s.les>4,t:'Aprendiste a bañarte con una silla. Los partidos los mirás sin volumen. Son meses.',o:[
 {t:'Ir igual al vestuario todos los días',f:{ves:14,an:4},r:'Cebás mate, cargás a los pibes, juntás pecheras. Nadie te deja afuera de nada.'},
 {t:'Estudiar partidos desde la cama',f:{cab:2.6,pas:.6},r:'Desde afuera se ven los espacios. Ahora no podés dejar de verlos.'},
 {t:'Apurar todo: dos turnos por día',f:{reh:4,en:-25,an:-4},r:'El kinesiólogo te pide que bajes un cambio. No bajás.'}]});

// ---------- rivales con nombre y memoria ----------
const TIPOS={pega:{n:'el que pega',d:'Buscá el foul.'},charla:{n:'el que habla',d:'No le des bola.'},vivo:{n:'el veterano',d:'Ganale en velocidad.'},perro:{n:'el que no te suelta',d:'Soltala rápido.'},penales:{n:'ataja penales',d:'Se tira al lado correcto más que nadie.'},salidor:{n:'sale a achicar',d:'Se adelanta mucho. Pasala o pateá antes.'},seguro:{n:'el de siempre',d:'Sin sorpresas.'}};
const APX={br:['Souza','Ferreira','Nogueira','Tavares','Moreira'],por:['Teixeira','Lobo','Pinheiro','Sequeira'],fr:['Moreau','Girard','Lefort','Mercier'],bel:['Claes','Peeters','Wouters'],mar:['Bennani','Alaoui','Tazi'],sen:['Diop','Sarr','Faye'],ing:['Whitmore','Barnes','Holloway'],eeuu:['Miller','Hayes','Brooks'],aus:['Dawson','Reid','Walsh'],ale:['Krüger','Brandt','Vogel'],hol:['De Wit','Bakker','Visser'],cro:['Horvat','Babic','Juric'],jap:['Mori','Fujita','Okada'],cor:['Yoon','Kang','Seo'],nig:['Okoro','Bello','Eze']};
const apeDe=id=>pick(APX[id]||(CLUB[id]?.eu?LIGAS[CLUB[id].eu].ape:APE));
function marcas(s,id){const m=s.mem??={};return m[id]??={cen:{n:apeDe(id),num:pick([2,3,4,5,6]),t:pick(['pega','charla','vivo','perro'])},arq:{n:apeDe(id),t:pick(['penales','salidor','seguro'])},pj:0,g:0,hum:0}}
function finMarcas(s,p){if(!p.juega)return;const m=marcas(s,p.rival);m.pj++;m.g+=p.g;m.hum+=p.hum||0;m.cen.odio=m.hum>=2||p.pica>0?1:0;if(m.pj>=8&&Math.random()<.3)delete s.mem[p.rival];
  const k=Object.keys(s.mem);if(k.length>40)delete s.mem[k.find(i=>i!==p.rival)]}
function fichaMarca(s,id){const m=marcas(s,id),c=m.cen,a=m.arq;return m.pj&&c.odio?`Te marca ${c.n}. La última vez lo dejaste mal parado y te la juró.`:m.g>1&&(s.edad+s.fecha)%2?`Ya le hiciste ${m.g} goles a este equipo. Te marca ${c.n}, ${TIPOS[c.t].n}.`:a.t==='penales'&&(s.edad+s.fecha)%3===0?`En el arco, ${a.n}: ataja penales.`:`Te marca ${c.n}, ${TIPOS[c.t].n}. ${TIPOS[c.t].d}`}

// ---------- redes ----------
const USU=['lamartina_10','el_colo_viejo','tribuna.sur','Doña_Norma','pibe_de_la_5','relatosdelalma','elprofe.ok','vecino_del_4B','unaborrachera','tactico_de_sillon','la.prima.caro','trapoybombo'];
const RED={bien:['La agarra y se para el barrio.','No lo vendan nunca, por favor.','Mi abuela, que no mira fútbol, preguntó quién era.','Yo lo vi en la canchita. Yo sabía.'],gol:['Lo grité tan fuerte que se despertó el perro del vecino.','Ese gol lo pongo de fondo de pantalla.','El arquero todavía la está buscando.'],mal:['Hoy jugó con los botines al revés.','Dejen descansar al pibe, que no la vio.','Prefiero ver secar la pintura.','Mi sobrino de seis la paraba mejor.'],cla:['Esta semana en el laburo entro pateando la puerta.','Nos vemos el lunes, sin rencores. Bueno, con algunos.'],roja:['Diez contra once por una calentura. Gracias, eh.'],nada:['¿Alguien sabe si juega el domingo?','Lo crucé en la panadería. Pidió dos facturas y dio las gracias.'],tit:['Campeones. Lo escribo de nuevo porque puedo: campeones.']};
const seg=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' M':n>=1000?Math.round(n/1000)+' mil':String(Math.round(n));
function posteos(s,p){if(s.cat<4||!p.juega&&Math.random()<.6)return;s.seg??=60+s.cat*30;const n=p.nota??5.5,k=!p.juega?'nada':p.titulo?'tit':p.roja?'roja':p.cla&&p.gf!==p.gc?'cla':p.g?'gol':n>=7.2?'bien':n<5.6?'mal':pick(['bien','nada','mal']);
  const w=p.cita?1:paso(s);s.seg=Math.max(30,s.seg*(1+(p.juega?(n-6)*.004+p.g*.003:0)*w+(p.titulo?.2:0))+(s.cat===7?(p.g*900+Math.max(0,n-6)*400)*w+(s.tot.pjP===1?4000:0):4*w));if(s.seg>4e7)s.seg=4e7;
  const L=s.red??=[];const u=mezcla(USU);L.unshift({u:u[0],x:pick(RED[k]),k,mg:Math.round(s.seg*rnd(.01,.09)+3)});if(Math.random()<.5)L.unshift({u:u[1],x:pick(RED[n>=6.3?'bien':'mal']),k:n>=6.3?'bien':'mal',mg:Math.round(s.seg*rnd(.005,.04)+2)});L.length=Math.min(7,L.length);s.resp=1;
  if(s.seg>=5000)s.pl+=Math.min(400,s.seg/10000)*w}
const RESP={humilde:'Agradecer',picante:'Contestar picante',nada:'No contestar'};
function responder(s,k){const P=s.red?.[0];if(!P||!s.resp)return null;s.resp=0;const malo=P.k==='mal'||P.k==='roja';let r;
  if(k==='humilde')r=[malo?'"Tenés razón, el domingo vamos por más." La captura la comparte hasta el que te criticó.':'Un corazón y un gracias. Con eso le arreglaste la semana a alguien.',{hin:malo?3:2,cf:1}];
  else if(k==='picante')r=Math.random()<.52?['"Vení a la canchita y lo hablamos." Tres mil respuestas, casi todas riéndose con vos.',{hin:4,an:5}]:['Lo borraste a los cuatro minutos. Ya estaba en todos los programas.',{cf:-4,ves:-3,an:-5}];
  else r=['Dejás el teléfono boca abajo y salís a caminar.',{cab:.35,an:1}];
  if(k==='picante')s.seg*=1.06;P.mia=k;return{txt:r[0],fx:aplicar(s,r[1])}}

// ---------- prensa ----------
const PR=(id,q,c,t,o)=>({id,q,e:[15,40],solo:1,rep:1,es:'prensa',c,t,o});
EVENTOS.push(
PR('pr_bien','Conferencia de prensa',null,'"Fuiste la figura. ¿Este equipo depende de vos?" Hay once micrófonos y una botella de agua que no abre nadie.',[{t:'"Sin mis compañeros no toco una"',f:{ves:8,cf:3},r:'En el vestuario te aplauden cargándote. Pero te aplauden.'},{t:'"Me siento en mi mejor momento"',f:{hin:6,an:5,ves:-3},r:'Es tapa. La foto te favorece.'},{t:'"Nos falta mucho todavía"',f:{cf:6,cab:.4},r:'El DT, al fondo, asiente sin darse cuenta.'}]),
PR('pr_mal','Preguntas incómodas',null,'"Hoy no se te vio. ¿Qué te pasa?" Lo pregunta uno que nunca jugó ni al metegol.',[{t:'"Jugué mal. La próxima será mejor"',f:{hin:5,cf:3,an:-1},r:'Nadie sabe cómo seguir la nota. Eso era todo.'},{t:'Levantarte e irte',f:{hin:-5,an:4,cf:-3},r:'La silla se cae. La silla es tendencia.'},{t:'"Pregúntenle al DT dónde me pone"',f:{cf:-11,ves:3},r:'Se lo preguntaron.'}]),
PR('pr_cla','Se viene el clásico',s=>s.club&&s.cat>=5,'"Un mensaje para los de enfrente." Te acercan tanto el micrófono que te toca la pera.',[{t:'"Respeto, y que gane el mejor"',f:{cf:3,cab:.4},r:'Un título aburrido. Justo lo que quería el DT.'},{t:'"Que vayan preparando los pañuelos"',f:{hin:9,an:4,ves:-2},r:'Empapelaron la ciudad con tu cara. Las dos hinchadas.'}]),
PR('pr_pase','¿Te vas?',s=>s.cat===7,'"Se habla de una oferta. ¿Te quedás o te vas?" Tu representante te hace señas desde el fondo.',[{t:'"De acá no me mueve nadie"',f:{hin:8,cf:2},r:'La gente lo canta el domingo. Tu representante mira el piso.'},{t:'"Hoy estoy acá. Mañana no sé"',f:{hin:-5,an:2,cab:.3},r:'Sincero. Lo repiten en cuatro canales sin la palabra "hoy".'}]),
{id:'padrino1',q:'Llama {pad}',e:[14,17],u:1,es:'casa',c:s=>!!s.pad,t:'"¿Dormiste? ¿Comiste? ¿Te trataron bien?" Hace las preguntas que le hubiera gustado que le hagan.',o:[{t:'Contarle la verdad',f:{an:10,cab:1},r:'"A mí también me pasó", dice. Y te cuenta algo que no salió en ningún diario.'},{t:'"Todo bien, todo bien"',f:{cab:.4},r:'Se queda callado un segundo. "Bueno. Mañana te llamo de nuevo."'}]},
{id:'padrino2',q:'{pad} vino a verte',e:[15,21],u:1,es:'cancha',c:s=>!!s.pad&&s.cat>=2,t:'Está contra el alambrado, con gorra. Lo reconocieron igual. Hay una fila para la foto y él te mira a vos.',o:[{t:'Pedirle que te corrija',f:{def:1.2,gam:1.2,pas:1.2,en:-8},r:'Se quedan hasta que apagan la luz. Todavía le pega mejor que vos.'},{t:'Presentarle a tus compañeros',f:{ves:14,an:4},r:'Los pibes lo escuchan sin pestañear. Cuando se va, juegan veinte minutos en serio.'}]},
{id:'padrino3',q:'La camiseta de {pad}',e:[16,30],u:1,es:'casa',c:s=>!!s.pad&&s.tot.pjP>0,t:'Te da una bolsa de supermercado. Adentro está la camiseta con la que debutó. Tiene barro de hace veinte años.',o:[{t:'Ponerla en un cuadro',f:{an:12,fam:8},r:'La cuelgan en la cocina. Es lo primero que ve el que entra.'},{t:'Darle la tuya a cambio',f:{an:14,hin:5},r:'Se la prueba. Le queda chica y no le importa.'}]});
for(const i of['antes','cruzados','pr_bien','pr_mal','pr_cla','pr_pase','padrino3'])EU_OK.add(i);
function prensa(s,p){if(s.cat<5||s.pend.some(x=>x.id.startsWith('pr_')))return;const v=(k,q)=>{const e=s.vistos[k];if((e===undefined||reloj(s)-e>9)&&Math.random()<q*(k==='pr_cla'?1:paso(s)))s.pend.push({id:k,t:reloj(s)})};
  if(!s.fin&&esClasico(s,rival(s).id))v('pr_cla',.7);else if(p.juega&&p.nota>=8.3)v('pr_bien',.4);else if(p.juega&&p.nota<5)v('pr_mal',.35);else if(s.cat===7&&s.fecha>=nFechas(s)*.73&&media(s)>=nec(s)+3)v('pr_pase',.2)}
// se llama después de cada partido, de liga o de copa
function despues(s,p){finMarcas(s,p);if(p.juega&&s.rie>0&&!p.rec)s.rie--;posteos(s,p);if(!p.cita)prensa(s,p);momentos(s,p)}

// ---------- después del retiro ----------
// una temporada dirigiendo: todos contra todos, un trabajo por semana, un plan por partido y un cambio en el entretiempo
const NBAR=['Los Pibes de la Vía','Unidos del Fondo','La Terraza','Defensores de la Plaza','El Tanque','Sacachispas del Sur','Barrio Obrero','La Cortada','Villa Esperanza','Los Primos','El Alambrado','Juventud del Bajo','Atlético Kiosco','La Curva','El Potrerito'];
NBAR.forEach((n,i)=>{const c=['#1b5fc0','#c8102e','#0f7a41','#15151a','#6e1229','#7cc3ee','#f07a1a','#5b2a86'];CLUB['bar'+i]={id:'bar'+i,n,ciudad:'',dib:['liso','bastones','banda','mitades','cruzada','ve'][i%6],c1:c[i%8],c2:i%3?'#ffffff':'#14295c',niv:1+i%4,ext:1}});
const PLANES={atacar:{n:'Salir a ganar',d:'Más goles para los dos',a:.4,b:.42,fis:-10,gana:'cerrado'},parejo:{n:'Jugar parejo',d:'Presión y pelota al piso',a:.08,b:0,fis:-7,gana:'parejo'},cuidar:{n:'Esperar y salir de contra',d:'Pocos goles y piernas frescas',a:-.3,b:-.42,fis:-4,gana:'ofensivo'}};
const ESTILO={cerrado:'Se meten todos atrás',parejo:'Presionan arriba',ofensivo:'Atacan con todos y dejan espacio'};
const LABUR={fis:{n:'Físico',d:'Doble turno',f:{fis:16,ani:-4}},tac:{n:'Táctica',d:'Pizarra y video',f:{tac:9,fis:-3}},ani:{n:'Asado',d:'Sin hablar de fútbol',f:{ani:13,fis:2}}};
const CAMBIOS={nueve:{n:'Meter un delantero',a:.45,b:.3},cinco:{n:'Meter un cinco',a:-.25,b:-.45},grito:{n:'Dejar a los mismos y hablarles fuerte',a:0,b:0}};
function dtClub(s){CLUB.barr={id:'barr',n:'La Canchita',ciudad:'',dib:CLUB[s.hincha].dib,c1:CLUB[s.hincha].c1,c2:CLUB[s.hincha].c2,niv:2,ext:1}}
// el puesto que te piden: a los grandes, casi lo mismo de siempre; a los chicos, más abajo cuanto más larga es la tabla
function pideDT(c,n){const b=Math.max(1,11.5-(c.eu?c.niv-4:c.niv)*1.9);return Math.round(b*(c.eu||c.pri?1+(n-16)*.047*cl((b-2)/6,0,1)**3:1))}
function dtNuevo(s,modo,club){const yo=modo==='bar'?'barr':club;dtClub(s);
  const c=CLUB[yo],ids=modo==='bar'?NBAR.map((_,i)=>'bar'+i):mezcla(deLiga(c)).map(x=>x.id).filter(i=>i!==yo),v=s.dtm;
  s.dtm={modo,club:yo,temp:(v?.temp||0)+1,tit:v?.tit||0,pj:v?.pj||0,pg:v?.pg||0,fecha:0,liga:mezcla([yo,...ids]).map(id=>({id,p:0,j:0,gf:0,gc:0})),ani:62,fis:78,tac:40,dir:58,lab:null,est:null,ult:null,joya:modo==='bar'?{n:pick(NOMB),look:lookAzar(),g:0}:null,ex:modo==='bar'?6:pideDT(c,ids.length+1)};dtSemana(s);return s.dtm}
function dtSemana(s){const D=s.dtm;D.lab=null;D.est=pick(Object.keys(ESTILO))}
const dtRival=s=>rival({...s,liga:s.dtm.liga,fecha:s.dtm.fecha,club:s.dtm.club});
function dtTrabajo(s,k){const D=s.dtm;if(D.lab)return;D.lab=k;for(const[q,v]of Object.entries(LABUR[k].f))D[q]=cl(D[q]+v)}
function dtTiempo(s,M,extra){const D=s.dtm,r=dtRival(s),P=PLANES[M.plan],f=(CLUB[D.club].niv-CLUB[r.id].niv)*.1+(D.ani-60)*.003+(D.fis-68)*.004+(D.tac-50)*.004+(P.gana===D.est?.1:-.13)+(r.local?.05:-.09)-.05+(s.a.cab-60)*.002;
  const a=poisson(Math.max(.08,.6+P.a/2+f+(extra?.a||0)/2)),b=poisson(Math.max(.08,.62+P.b/2-f*.8+(extra?.b||0)/2));M.gf+=a;M.gc+=b;return[a,b]}
function dtArranca(s,plan){const M={plan,gf:0,gc:0};dtTiempo(s,M);return M}
function dtTermina(s,M,cam){const D=s.dtm,r=dtRival(s),x={...CAMBIOS[cam]};let grito=null;if(cam==='grito'){grito=Math.random()<.35+D.ani*.005;x.a=grito?.35:-.2;x.b=grito?-.05:.3;D.ani=cl(D.ani+(grito?4:-7))}dtTiempo(s,M,x);
  const d=M.gf-M.gc;D.pj++;if(d>0)D.pg++;D.ani=cl(D.ani+(d>0?6:d<0?-7:0));D.fis=cl(D.fis+PLANES[M.plan].fis+3);D.tac=cl(D.tac-1.5);D.dir=cl(D.dir+(d>0?5:d<0?-6:-.5)*paso(D));
  if(D.joya&&M.gf)D.joya.g+=poisson(M.gf*.38);
  for(const[a,b]of cruces({liga:D.liga,fecha:D.fecha})){let x,y;if(a===D.club||b===D.club){x=a===D.club?M.gf:M.gc;y=a===D.club?M.gc:M.gf}else{const k=(CLUB[a].niv-CLUB[b].niv)*.16;x=poisson(1.3+k);y=poisson(Math.max(.3,1.05-k))}const A=D.liga.find(z=>z.id===a),B=D.liga.find(z=>z.id===b);A.j++;B.j++;A.gf+=x;A.gc+=y;B.gf+=y;B.gc+=x;if(x>y)A.p+=3;else if(y>x)B.p+=3;else{A.p++;B.p++}}
  D.ult={rival:r.id,gf:M.gf,gc:M.gc};D.fecha++;s.nuevas=[];const pos=tabla(D).findIndex(z=>z.id===D.club)+1;
  if(D.modo==='dt'&&D.dir<12&&D.fecha<nFechas(D))D.fin={echado:1,pos};else if(D.fecha>=nFechas(D)){D.fin={pos,ok:pos<=D.ex};if(pos===1){D.tit++;meta(s,'dtcampeon')}}
  if(D.fin){if(D.modo==='dt'){const n=CLUB[D.club].niv,q=c=>c.id!==D.club&&!c.eu;D.fin.of=mezcla(CLUBES.filter(c=>q(c)&&(D.fin.ok?c.niv>=n&&c.niv<=n+1:D.fin.echado?c.niv<n||n===1&&c.niv===1:c.niv===n))).slice(0,2).map(c=>c.id);if(!D.fin.of.length)D.fin.of=[pick(CLUBES.filter(q)).id]}else D.fin.prueba=pick(CLUBES.filter(c=>c.pri&&c.niv>=3)).id}else dtSemana(s);
  return{grito,pos}}
Object.assign(METAS,{dtcampeon:'Salir campeón como DT',padrino:'Apadrinar a un pibe del barrio'});
const dtClubes=s=>{const ids=Object.entries(s.clubes).filter(([i,c])=>CLUB[i]&&!CLUB[i].eu&&c.pj>=20).sort((a,b)=>b[1].pj-a[1].pj).map(x=>x[0]),n=s.metas.idolo||s.tot.pjP>380?4:3;return[...new Set([...ids.filter(i=>CLUB[i].niv<=n),...mezcla(CLUBES.filter(c=>c.niv<=2)).map(c=>c.id)])].slice(0,3)};

// ---------- figuritas nuevas ----------
FIGUS.splice(FIGUS.findIndex(f=>f.p==='rivales'),0,
 {id:'robo',p:'goles',t:'ico',ic:'vel',n:'También defiende',d:'Recuperá 10 pelotas defendiendo',c:s=>h(s,'robo')>=10},{id:'tanda',p:'goles',t:'ico',ic:'club',n:'Sangre fría',d:'Convertí en una definición por penales',c:s=>h(s,'tanda')>0},
 {id:'mun',p:'titulos',t:'cara',sel:1,n:'Mundialista',d:'Jugá un Mundial',c:s=>s.metas.jugarmundial,br:1},{id:'cmun',p:'titulos',t:'ico',ic:'copa',n:'Campeón del mundo',d:'Ganá el Mundial',c:s=>s.metas.mundial,br:1},{id:'cam',p:'titulos',t:'ico',ic:'copa',n:'Copa América',d:'Ganá la Copa América',c:s=>s.metas.america,br:1},{id:'asc',p:'titulos',t:'ico',ic:'copa',n:'El ascenso',d:'Ascendé con tu club',c:s=>s.metas.ascenso},{id:'dtc',p:'titulos',t:'ico',ic:'dt',n:'Campeón de traje',d:'Salí campeón como DT',c:s=>s.metas.dtcampeon},
 {id:'red',p:'gente',t:'num',v:'1M',n:'Un millón',d:'Llegá a un millón de seguidores',c:s=>s.seg>=1e6},{id:'apadri',p:'barrio',t:'ico',ic:'amigos',n:'El que sigue',d:'Apadriná a un pibe del barrio',c:s=>s.metas.padrino,br:1});
