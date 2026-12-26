// Datos del juego: clubes, atributos, orígenes, tienda.
// Club: [id, nombre, ciudad, dibujo, color1, color2, nivel 1-5, Primera?]
const CLUBES = [
['boca','Boca Juniors','La Boca','banda','#0b2c6b','#f7c600',5,1],
['river','River Plate','Núñez','cruzada','#ffffff','#d8102a',5,1],
['racing','Racing Club','Avellaneda','bastones','#7cc3ee','#ffffff',5,1],
['independiente','Independiente','Avellaneda','liso','#d5121e','#ffffff',4,1],
['sanlorenzo','San Lorenzo','Boedo','bastones','#1b2a63','#c8142c',4,1],
['huracan','Huracán','Parque Patricios','liso','#ffffff','#d8102a',3,1],
['velez','Vélez Sarsfield','Liniers','ve','#ffffff','#1746a2',4,1],
['estudiantes','Estudiantes','La Plata','bastones','#d8102a','#ffffff',4,1],
['gimnasia','Gimnasia y Esgrima','La Plata','banda','#ffffff','#14295c',3,1],
['argentinos','Argentinos Juniors','La Paternal','liso','#d5121e','#ffffff',4,1],
['lanus','Lanús','Lanús','liso','#6e1229','#ffffff',4,1],
['banfield','Banfield','Banfield','bastones','#12813f','#ffffff',3,1],
['newells','Newell\'s Old Boys','Rosario','mitades','#c8102e','#15151a',3,1],
['central','Rosario Central','Rosario','bastones','#12307a','#f7c600',4,1],
['talleres','Talleres','Córdoba','bastones','#14295c','#ffffff',4,1],
['belgrano','Belgrano','Córdoba','liso','#5fb4e5','#15151a',3,1],
['instituto','Instituto','Córdoba','bastones','#d8102a','#ffffff',3,1],
['union','Unión','Santa Fe','bastones','#d8102a','#ffffff',3,1],
['tigre','Tigre','Victoria','banda','#1b3f94','#d8102a',3,1],
['platense','Platense','Vicente López','banda','#ffffff','#5a3420',3,1],
['defensa','Defensa y Justicia','Florencio Varela','liso','#f5cf00','#0d7a3b',3,1],
['barracas','Barracas Central','Barracas','bastones','#d8102a','#ffffff',2,1],
['riestra','Deportivo Riestra','Villa Soldati','liso','#1a1a1f','#ffffff',2,1],
['sarmiento','Sarmiento','Junín','liso','#0f7a41','#ffffff',2,1],
['centralcba','Central Córdoba','Santiago del Estero','bastones','#1a1a1f','#ffffff',2,1],
['atucuman','Atlético Tucumán','Tucumán','bastones','#6fbbe8','#ffffff',3,1],
['aldosivi','Aldosivi','Mar del Plata','bastones','#0f8a45','#f5cf00',2,1],
['indrivadavia','Independiente Rivadavia','Mendoza','liso','#173a8c','#ffffff',3,1],
['gimnasiamza','Gimnasia y Esgrima','Mendoza','bastones','#1a1a1f','#ffffff',2,1],
['estudiantesrc','Estudiantes','Río Cuarto','liso','#6fbbe8','#ffffff',2,1],
['godoycruz','Godoy Cruz','Mendoza','liso','#1d4fa3','#ffffff',2,0],
['sanmartinsj','San Martín','San Juan','bastones','#0f7a41','#1a1a1f',2,0],
['sanmartint','San Martín','Tucumán','bastones','#d8102a','#ffffff',2,0],
['colon','Colón','Santa Fe','mitades','#d8102a','#1a1a1f',2,0],
['quilmes','Quilmes','Quilmes','liso','#ffffff','#14295c',2,0],
['chacarita','Chacarita Juniors','San Martín','bastones','#c8102e','#1a1a1f',2,0],
['ferro','Ferro Carril Oeste','Caballito','liso','#0f7a41','#ffffff',2,0],
['allboys','All Boys','Floresta','liso','#ffffff','#1a1a1f',1,0],
['chicago','Nueva Chicago','Mataderos','bastones','#0f7a41','#1a1a1f',1,0],
['atlanta','Atlanta','Villa Crespo','bastones','#1b3f94','#f5cf00',1,0],
['almirante','Almirante Brown','Isidro Casanova','bastones','#f5cf00','#1a1a1f',1,0],
['temperley','Temperley','Temperley','liso','#6fbbe8','#ffffff',1,0],
['losandes','Los Andes','Lomas de Zamora','bastones','#d8102a','#ffffff',1,0],
['moron','Deportivo Morón','Morón','liso','#ffffff','#d8102a',1,0],
['almagro','Almagro','José Ingenieros','bastones','#1b3f94','#1a1a1f',1,0],
['defbelgrano','Defensores de Belgrano','Núñez','bastones','#d8102a','#1a1a1f',1,0],
['santelmo','San Telmo','Isla Maciel','bastones','#6fbbe8','#14295c',1,0],
['tristan','Tristán Suárez','Ezeiza','liso','#1b3f94','#ffffff',1,0],
['patronato','Patronato','Paraná','bastones','#d8102a','#1a1a1f',1,0],
['chaco','Chaco For Ever','Resistencia','bastones','#1a1a1f','#ffffff',1,0],
['jujuy','Gimnasia y Esgrima','Jujuy','bastones','#6fbbe8','#ffffff',1,0],
['mitre','Mitre','Santiago del Estero','bastones','#f5cf00','#1a1a1f',1,0],
['racingcba','Racing','Córdoba','bastones','#6fbbe8','#ffffff',1,0],
['madryn','Deportivo Madryn','Puerto Madryn','bastones','#f5cf00','#1a1a1f',1,0],
].map(([id,n,ciudad,dib,c1,c2,niv,pri])=>({id,n,ciudad,dib,c1,c2,niv,pri}));
const CLUB = Object.fromEntries(CLUBES.map(c=>[c.id,c]));
const REPES = CLUBES.map(c=>c.n).filter((n,i,a)=>a.indexOf(n)!==i).concat('Estudiantes');
const nomClub = id => { const c=CLUB[id]; return REPES.includes(c.n) ? `${c.n} (${c.ciudad})` : c.n };
const CLASICOS = {};
[['boca','river'],['racing','independiente'],['sanlorenzo','huracan'],['estudiantes','gimnasia'],['newells','central'],['talleres','belgrano'],['union','colon'],['lanus','banfield'],['tigre','platense'],['atucuman','sanmartint'],['instituto','racingcba'],['velez','ferro'],['chacarita','atlanta'],['chicago','almirante'],['losandes','temperley'],['indrivadavia','gimnasiamza'],['centralcba','mitre']]
.forEach(([a,b])=>{CLASICOS[a]=b;CLASICOS[b]=a});

const ATR = {def:'Definición',gam:'Gambeta',pas:'Pase',vel:'Velocidad',fis:'Físico',cab:'Cabeza'};
const CATS = ['Novena','Octava','Séptima','Sexta','Quinta','Cuarta','Reserva','Primera'];
const PUESTOS = {
 extremo:{n:'Extremo',d:'Pegado a la raya, a encarar. Vivís del desborde y el uno contra uno.',b:{gam:5,vel:5},w:{def:.15,gam:.3,pas:.15,vel:.25,fis:.05,cab:.1}},
 nueve:{n:'Delantero centro',d:'El área es tu casa. Pocas pelotas, y se te juzga por los goles.',b:{def:6,fis:4},w:{def:.35,gam:.13,pas:.08,vel:.12,fis:.2,cab:.12}},
 enganche:{n:'Enganche',d:'La 10 en la espalda. Pensás antes que los demás y ponés el pase.',b:{pas:6,gam:4},w:{def:.18,gam:.22,pas:.35,vel:.05,fis:.07,cab:.13}}};
const ORIGENES = {
 vieja:{n:'Tu vieja te crió sola',d:'Labura doble turno y no se pierde un partido. La plata no alcanza.',fx:{fam:78,pl:12,b:{cab:4}}},
 laburo:{n:'Familia laburante',d:'Tu viejo es albañil y tu vieja cose en casa. Se come, y no sobra nada.',fx:{fam:66,pl:30,b:{fis:4}}},
 ex:{n:'Tu viejo casi llegó',d:'Jugó en Reserva y se rompió la rodilla. Sabe mucho y te exige más.',fx:{fam:50,pl:40,b:{def:2,pas:2}}},
 abuela:{n:'Te criaron tus abuelos',d:'Jugaste en la calle desde los cuatro años. Tu abuelo te hizo hincha.',fx:{fam:72,pl:15,b:{gam:4}}}};
const BARRIOS = ['Villa Fiorito','La Matanza','Ciudad Oculta','Florencio Varela','Isla Maciel','José C. Paz','Dock Sud','Villa Lugano','Rosario','Santa Fe','Córdoba capital','Tucumán','Mendoza','Santiago del Estero','Resistencia','Mar del Plata','Bahía Blanca','Jujuy'];
const PIEL = ['#f6d3b3','#e8b98f','#d29a6b','#b57a4c','#8d5a36','#5f3b24'];
const PELO = ['#17120f','#3d2415','#7a4a22','#c99a45','#ead9a0','#b23b1e','#8fa4b5'];
const PEINADOS = {corto:'Corto',degrade:'Degradé',rulos:'Rulos',largo:'Largo',mohicano:'Cresta',rapado:'Rapado',flequillo:'Flequillo',trenzas:'Trenzas'};
const EXTRAS = {nada:'Nada',pecas:'Pecas',vincha:'Vincha',arito:'Arito',cicatriz:'Ceja cortada',curita:'Curita'};
const BOTINES = ['#15151a','#ffffff','#1fa56b','#ff2d55','#22c1e8','#ff7a00'];

// Actividades de la semana. tipo e = entrena atributo
const ACTS = [
 {id:'def',g:'ent',n:'Definición',d:'Pelotas al arco hasta que se haga de noche',en:-17},
 {id:'gam',g:'ent',n:'Gambeta',d:'Conos y uno contra uno en el potrero',en:-16},
 {id:'pas',g:'ent',n:'Pase',d:'Pared contra la pared, dos perfiles',en:-13},
 {id:'vel',g:'ent',n:'Velocidad',d:'Piques en cuesta',en:-20},
 {id:'fis',g:'ent',n:'Físico',d:'Gimnasio del club',en:-19},
 {id:'cab',g:'ent',n:'Cabeza',d:'Mirar partidos y charlar con el psicólogo',en:-6},
 {id:'descanso',g:'vida',n:'Descansar',d:'Dormir la siesta en serio',en:32},
 {id:'escuela',g:'vida',n:'Estudiar',d:'El secundario no se aprueba solo',en:-7},
 {id:'familia',g:'vida',n:'Familia',d:'Mates y una mano en casa',en:5},
 {id:'amigos',g:'vida',n:'Amigos',d:'La esquina, la play, el fulbito',en:-4},
 {id:'changa',g:'vida',n:'Changa',d:'Descargar camiones por unos pesos',en:-20},
 {id:'dt',g:'vida',n:'Hablar con el DT',d:'Quedarte después y preguntar qué te falta',en:-5},
 {id:'grupo',g:'vida',n:'Vestuario',d:'Asado con los compañeros',en:-5},
 {id:'pareja',g:'vida',n:'Pareja',d:'Una salida tranquila',en:3},
];
const TIENDA = [
 {id:'bot1',n:'Botines usados, buenos',p:45,d:'Dejás de patinarte. Mejora un poco cada entrenamiento.'},
 {id:'bot2',n:'Botines de primera marca',p:320,d:'Mejora bastante cada entrenamiento.',req:'bot1'},
 {id:'nutri',n:'Nutricionista',p:180,d:'Recuperás más energía cada semana.'},
 {id:'kine',n:'Kinesiólogo propio',p:450,d:'Te lesionás menos y volvés antes.'},
 {id:'psico',n:'Psicólogo deportivo',p:260,d:'El ánimo te cae menos después de un mal partido.'},
 {id:'auto',n:'Un auto usado',p:9000,d:'Chau bondi: más energía. El barrio lo va a comentar.'},
 {id:'casa',n:'La casa para tu familia',p:90000,d:'La promesa que hiciste a los 14.'},
];
const METAS = {
 titular:'Ganarte la titularidad',primergol:'Tu primer gol en inferiores',contrato:'Firmar tu primer contrato',secundario:'Terminar el secundario',debut:'Debutar en Primera',golprimera:'Gol en Primera',clasico:'Gol en un clásico',sueno:'Jugar en el club de tus sueños',campeon:'Salir campeón en Primera',casa:'Comprarle la casa a tu familia',seleccion:'Que te llame la Selección',idolo:'Ser ídolo de un club'};
const DTS = ['Horacio "Tano" Bertolli','Rubén Quiroga','Marcelo Iriarte','Julio "Pampa" Sosa','Daniel Fretes','Oscar Mansilla','Walter Peralta','Néstor "Flaco" Aguiar'];
const COMPAS = ['Lautaro Benítez','Thiago Ledesma','Brian Coronel','Santino Vera','Ezequiel Rolón','Joaquín Paz','Uriel Medina','Kevin Ojeda','Bautista Luna','Nahuel Ferreyra'];
