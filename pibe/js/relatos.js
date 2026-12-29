// Más historias. Tres clases: largas (vuelven años después), las que nacen de lo que hiciste en la cancha,
// y las promesas, que se cumplen o no en el próximo partido. Tampoco toca la pantalla.

// ---------- promesas ----------
// c = se cumplió en un solo partido. Con 'q' se va sumando durante 'en' partidos hasta llegar a 'meta'.
const GOL=p=>p.g>0,PART=p=>p.g+p.as>0;
const RETOS={
 abuela:{n:'Un gol para tu abuela',c:GOL,es:'casa',r:'No mirás al cielo: mirás a la platea. Está ahí, con la radio pegada a la oreja aunque lo esté viendo.',f:{fam:14,an:10},m:'Te espera con la comida igual. "El domingo que viene", dice. Y te sirve el doble.',mf:{an:-4,fam:3}},
 nene:{n:'Un gol para el pibe del hospital',c:GOL,es:'casa',r:'Hacés la letra T con los dedos, como te pidió. En la sala once se despiertan todos.',f:{an:15,hin:6,cab:.4},m:'Lo llamás para pedirle perdón. "No importa", te dice. "¿El otro domingo jugás?"',mf:{an:-7}},
 hincha:{n:'Un gol para el que viajó a verte',c:GOL,es:'cancha',r:'Corrés hasta la bandera y la besás. En tu barrio son las diez de la mañana y ya están descorchando.',f:{cer:14,an:13,hin:5},m:'"¿Y qué? Si vine a verte a vos", te dice. Y te da un abrazo de doce mil kilómetros.',mf:{cer:7,an:-2}},
 dt:{n:'Aprovechar la oportunidad que te dio el DT',c:p=>p.nota>=6.7,es:'club',r:'Sale el último del banco y pasa al lado tuyo. "El jueves, con los titulares."',f:{cf:16,an:7},m:'No te dice nada. Al otro día la pechera es la de siempre.',mf:{cf:-6,an:-5}},
 asado:{n:'Meter más goles que {duo}',c:p=>p.g>(p.dg||0),es:'casa',r:'{duo} paga, prende el fuego y lava los platos. Se queja de las tres cosas.',f:{adu:10,qui:4,an:9},m:'Te toca pagar. {duo} pide achuras, dos postres y una foto de la cuenta.',mf:{adu:8,pl:-15}},
 medias:{n:'Jugar con las medias de la suerte',c:p=>p.gf>p.gc,es:'cancha',r:'Funcionan. No tiene explicación y nadie la pide. No se lavan más.',f:{an:10,ves:6},m:'Van a la basura en una ceremonia corta. El utilero dice unas palabras.',mf:{an:-3,ves:4}},
 marca:{n:'Tres goles en cinco partidos',q:p=>p.g,meta:3,en:5,es:'prensa',r:'Cumpliste el contrato entero. Los botines llevan tu apodo en la lengüeta.',f:{pl:1400,hin:5,an:6},m:'La marca te manda un mail muy amable. El afiche ya es de otro.',mf:{hin:-2,an:-5}},
 callar:{n:'Contestarles en la cancha',c:p=>p.nota>=6.9,es:'cancha',r:'Los mismos que silbaban se paran. No hacés ningún gesto. No hace falta.',f:{hin:13,cab:.5,an:9},m:'Silban de nuevo. Esta vez agachás la cabeza y seguís corriendo.',mf:{hin:-5,an:-8,cab:.25}},
 hermana:{n:'Un gol con el festejo de Juli',c:GOL,es:'cancha',r:'Hacés la vueltita ridícula que inventó. En la platea hay una nena que la hace al mismo tiempo.',f:{fam:13,an:11},m:'"Te salió mejor en la cocina", te dice. Tiene razón.',mf:{fam:4,an:-2}},
 hija:{n:'Un gol para Lola',c:GOL,es:'cancha',r:'Te ponés la pelota abajo de la camiseta y después el pulgar en la boca. Lo hacen todos. Hoy lo entendés.',f:{an:16,fam:8,hin:3},m:'Se durmió en el primer tiempo. No se perdió nada, y no te lo va a reprochar nunca.',mf:{an:3}},
 barrio:{n:'Una victoria para los que perdieron todo',c:p=>p.gf>p.gc,es:'calle',r:'En el centro de evacuados alguien enganchó una tele. Por un rato, el agua no existe.',f:{ami:14,an:10,hin:4},m:'Perdiste y a la noche igual vas a repartir colchones. Te abrazan más que si hubieras ganado.',mf:{ami:9,an:-3}},
 capi:{n:'Jugar un partidazo por el grupo',c:p=>p.nota>=7&&p.gf>=p.gc,es:'club',r:'Entran a la ducha cantando. Hacía dos meses que no cantaba nadie.',f:{ves:15,cf:6,an:7},m:'Lo intentaste. El grupo lo vio. Eso también junta.',mf:{ves:5,an:-5}},
 exclub:{n:'Hacerle un gol a tu ex club',c:GOL,es:'cancha',r:'Lo gritás con los puños cerrados. Media cancha te insulta y la otra media aprende tu apellido.',f:{hin:11,an:13},m:'Se van cantándote. Es una canción pegadiza, encima.',mf:{an:-9,hin:-2}},
 aguante:{n:'Cuatro goles o asistencias en seis partidos',q:p=>p.g+p.as,meta:4,en:6,es:'cancha',r:'Cerrás el cuaderno. La última hoja dice "volví", subrayado dos veces.',f:{cab:1,cf:9,an:12},m:'No llegaste al número. Pero hace seis semanas que nadie corre más que vos.',mf:{cab:.6,cf:4,an:-3}},
 viejo:{n:'Demostrar que todavía estás',c:PART,es:'cancha',r:'"¿Cuántos años tenés?", te pregunta el pibe que te marcaba. No lo puede creer.',f:{an:15,cf:10,hin:7},m:'Las piernas llegan medio segundo después que la cabeza. La cabeza llega siempre.',mf:{an:-7,cab:.3}}
};
function cumplir(s,p){const R=s.reto,T=RETOS[R?.id];if(!T){delete s.reto;return}if(!p.juega||p.nota==null||esSel(p.cita)&&T.c!==GOL)return;let ok;
  // la promesa contra tu ex club vale solo ese día, y la del asado necesita a tu amigo en la cancha
  if(R.id==='exclub'&&!(s.clubes[p.rival]?.pj>=20)||R.id==='asado'&&!conDuo(s)){delete s.reto;return}
  if(T.q){R.a+=T.q(p);R.j++;if(R.a>=T.meta)ok=true;else if(R.j>=T.en)ok=false;else return}else ok=!!T.c(p);
  delete s.reto;avisa(s,ok?'Promesa cumplida':'No se pudo',nombra(s,ok?T.r:T.m),{es:T.es,fx:aplicar(s,ok?T.f:T.mf)})}
const textoReto=s=>{const T=RETOS[s.reto?.id];return T?nombra(s,T.n)+(T.q?`. Llevás ${s.reto.a}, ${T.en-s.reto.j===1?'queda uno':'quedan '+(T.en-s.reto.j)}`:''):''};
const traba=(s,e)=>!!s.reto&&e.o.some(o=>o.f?.reto);

// ---------- lo que pasa en la cancha trae cola ----------
function momentos(s,p){
  cumplir(s,p);
  if(p.juega){s.seca=p.g||p.as?0:(s.seca||0)+1;s.rac=p.g?(s.rac||0)+1:0}
  if(s.edad<15||s.pend.some(x=>x.id.startsWith('mo_')))return;
  const ya=(k,esp=30)=>s.vistos[k]!==undefined&&reloj(s)-s.vistos[k]<esp,va=(k,q=1,esp)=>{if(ya(k,esp)||Math.random()>q)return false;s.pend.push({id:k,t:reloj(s)});return true};
  const ant=s.tot.g-(p.g||0),pasa=n=>ant<n&&s.tot.g>=n;
  if(p.juega){
    if(s.tot.pjP===1&&!p.cita&&!s.vistos.mo_debut&&va('mo_debut'))return;
    if(pasa(100)&&va('mo_cien'))return;
    if(p.g>=3&&va('mo_tres'))return;
    if(p.roja&&va('mo_roja',.8))return;
    if(p.g&&s.clubes[p.rival]?.pj>=20&&va('mo_ex',1,14))return;
    if(p.pen===false&&p.elim&&va('mo_penales',.7))return;
    if(p.gc-p.gf>=3&&va('mo_goleada',.7))return;
    if(s.rac>=4&&va('mo_racha',.8))return;
    if(s.seca>=5&&va('mo_seca',.8))return;
    if(p.am&&p.g&&va('mo_quitar',.35))return;
  }
  if(!s.fin&&!s.cita&&s.clubes[rival(s).id]?.pj>=20&&va('mo_vuelta',1,14))return;
}
const MO=(id,q,es,t,o,x)=>({id,q,e:[14,45],solo:1,rep:1,es,t,o,...x});
EVENTOS.push(
MO('mo_debut','La noche después del debut','casa','No podés dormir. Tenés la camiseta en la silla y la mirás cada tanto, por si alguien vino a buscarla.',[
 {t:'Regalársela a tu familia',f:{fam:16,an:8},r:'La planchan. Te enterás a los años de que nunca la lavaron.'},
 {t:'Llevársela a tu primer entrenador',f:{cab:.65,an:9,ami:4},r:'La agarra con dos dedos, como si quemara. "Yo te ponía de 4", dice. Se ríen hasta llorar.'},
 {t:'Mirar el partido grabado',f:{pas:.25,cab:.3,en:-6},r:'Tocaste la pelota nueve veces. Te acordás de once.'}]),
MO('mo_cien','Cien','cancha','Te frenan en el túnel con una torta en forma de pelota. Son cien goles. Alguien los contó desde la Novena.',[
 {t:'Dedicárselos a los que no llegaron',f:{an:10,cab:.6,ami:9},r:'Nombrás a siete. Uno lo está escuchando en la radio de un taxi.'},
 {t:'"El que quiero es el ciento uno"',f:{hin:8,cf:5},r:'Lo ponen en una bandera, con una falta de ortografía hermosa.'}]),
MO('mo_tres','La pelota es tuya','club','Metiste tres. El árbitro te da la pelota y el plantel la firma. Uno escribió "de nada", y ni la tocó en todo el partido.',[
 {t:'Dejarla en el club del barrio',f:{ami:12,an:6},r:'Dura cuatro días en la vitrina. Al quinto la están usando.'},
 {t:'Guardarla en tu pieza',f:{an:10,fam:4},r:'Duerme en un estante. Los primeros días, en la almohada.'},
 {t:'Dársela al que te dio los pases',f:{ves:13},r:'"No hacía falta", dice, mientras ya la está guardando en el bolso.'}]),
MO('mo_roja','Solo en el vestuario','club','Te echaron. Escuchás la cancha a través de la pared y tratás de adivinar qué pasa por el ruido.',[
 {t:'Esperarlos en la puerta para pedir perdón',f:{ves:9,cf:4},r:'Pasan de a uno. El último te revuelve el pelo.'},
 {t:'Ir a hablar con el árbitro',f:{cab:.3},p:.5,r:'"Yo a tu edad también era así", te dice. En el informe pone la mitad.',m:'Pone todo. Y una palabra que no habías dicho.',mf:{an:-6,cf:-4}},
 {t:'Irte antes de que lleguen',f:{ves:-9,an:-4},r:'El remisero no te pregunta nada. Ya lo escuchó por la radio.'}]),
MO('mo_ex','Le hiciste un gol a {ex}','cancha','Te conocen todos: el utilero, la señora del buffet, el que corta el pasto. Hoy no te saluda nadie. Bueno, la señora sí.',[
 {t:'Pasar a saludar uno por uno',f:{an:9,cab:.4,ami:3},r:'"Ingrato", te dicen, y te preparan un sánguche para el viaje.'},
 {t:'Mandarles una foto del gol',f:{an:6,ves:5,hin:3},r:'La mandás al grupo viejo. Te echan del grupo. Te vuelven a agregar para insultarte mejor.'}],{c:s=>s.ult?.rival!==s.club&&s.clubes[s.ult?.rival]?.pj>=20}),
MO('mo_vuelta','Volvés a la cancha de {ex}','viaje','El próximo partido es contra tu ex club. Ya hay una bandera con tu nombre, y no es de bienvenida.',[
 {t:'Prometer que el gol lo gritás',f:{reto:'exclub'},r:'Lo decís en la radio. A los diez minutos ya cambiaron la bandera por una más grande.'},
 {t:'Decir que no vas a festejar',f:{an:3,cab:.35,hin:-2},r:'"Ahí me hice jugador", contestás. La bandera sigue, pero más chica.'}],{c:s=>!s.fin&&s.clubes[rival(s).id]?.pj>=20}),
MO('mo_penales','El que erró','viaje','Quedaron afuera por penales. En el micro, el que falló va solo en el primer asiento, con la capucha puesta.',[
 {t:'Sentarte al lado sin hablar',f:{ves:13,cab:.4},r:'Trescientos kilómetros en silencio. Al bajar te dice gracias.'},
 {t:'Contarle un penal que erraste vos',f:{ves:9,an:4},r:'Lo exagerás un poco. En tu versión la pelota rompe un vidrio.'},
 {t:'Dejarlo tranquilo',f:{en:5,ves:-2},r:'Puede que fuera lo mejor. Puede que no.'}]),
MO('mo_goleada','Una de esas tardes','club','Les hicieron de todos los colores. El vestuario huele a pomada y nadie se saca los botines.',[
 {t:'Hablar vos primero',f:{ves:8,cab:.4},p:.65,r:'Decís poco: "El martes, media hora antes". El martes están todos.',m:'"¿Y vos qué hiciste?", te contesta uno. Silencio largo.',mf:{ves:-6,an:-4}},
 {t:'Poner música',f:{an:7,ves:3,cf:-4},r:'Primero te quieren matar. Al segundo tema, uno mueve el pie.'},
 {t:'Ver el video completo con el DT',f:{cf:9,pas:.25,an:-5},r:'Se ve peor que en la cancha. Aprendés más que en un mes.'}]),
MO('mo_racha','Todo lo que tocás','calle','Metés goles hace cuatro partidos. En la panadería no te cobran. En la carnicería te piden que toques una rifa.',[
 {t:'Tocar la rifa',f:{ami:9,an:5},r:'Sale. Un lechón. Ahora te esperan todos los viernes.'},
 {t:'Entrenar como si no pasara nada',f:{def:.35,en:-10,cf:5},r:'El profe te anota la hora de llegada: siete y cuarto. La práctica era a las nueve.'},
 {t:'Creértela un ratito',f:{an:13,cf:-5,hin:3},r:'Anteojos de sol adentro del predio. {duo} te sacó una foto y ahora es un sticker.'}]),
MO('mo_seca','El arco se achicó','cancha','Cinco partidos sin gol ni asistencia. Los que antes te decían "crack" ahora te dicen "fuerza".',[
 {t:'Prometerte salir de esta',f:{reto:'aguante'},r:'Empezás un cuaderno. En la primera hoja escribís solamente la fecha.'},
 {t:'Volver a jugar al potrero un rato',f:{an:14,ami:7,en:-9},r:'Sin camiseta y sin puntaje. Metés seis. Te vas silbando.'},
 {t:'Quedarte pateando hasta que se haga de noche',f:{def:.5,en:-18},r:'Doscientos tiros. Los últimos veinte ya no los ves, los escuchás.'}]),
MO('mo_quitar','Te la sacaste','prensa','Gol, camiseta al aire y amarilla. Tenías un mensaje escrito en la remera de abajo. Todo el país quiere saber para quién era.',[
 {t:'Contar la verdad',f:{fam:9,an:5,hin:3},r:'Era para tu familia: "Ya voy a comer". Tu casa se llenó de periodistas y nadie comió.'},
 {t:'"Es privado"',f:{cab:.25,hin:4},r:'Tres días de teorías. La mejor dice que era la lista del supermercado.'}])
);

// ---------- historias largas ----------
EVENTOS.push(
// --- Juli, tu hermana ---
{id:'juli1',q:'Juli también quiere',e:[14,19],u:1,es:'calle',t:'Tu hermana menor tiene ocho años y te sacó los botines viejos. Les puso papel de diario en la punta. "Pateame", te dice.',o:[
 {t:'Patearle toda la tarde',f:{fam:9,en:-9,an:7,ag:['juli2',40]},r:'Se tira para todos lados. Vuelve a casa con las rodillas peladas y la cena no le importa a nadie.'},
 {t:'"Después, que mañana juego"',f:{fam:-3,en:5,ag:['juli2',52]},r:'Patea sola contra el portón hasta que se hace de noche. Lo escuchás desde la cama.'}]},
{id:'juli2',q:'No hay equipo de nenas',e:[16,26],u:1,solo:1,es:'club',t:'En el club del barrio le dijeron a Juli que con los varones no puede más. Ella no llora. Pregunta cuántas hacen falta para armar uno.',o:[
 {t:'Ayudarla a juntar once',f:{fam:11,ami:8,en:-10,ag:['juli3',45]},r:'Van casa por casa. Consiguen catorce, dos perros y una madre que quiere atajar.'},
 {t:'Pagarle una escuelita lejos',f:{pl:-45,fam:7,ag:['juli3',45]},r:'Dos colectivos de ida, dos de vuelta. No falta nunca, ni cuando hay paro.'},
 {t:'Decirle que busque otra cosa',f:{fam:-13,an:-7},r:'"A vos nadie te dijo eso", te contesta. Es cierto. Te lo dijeron todos, y no le hiciste caso a ninguno.'}]},
{id:'juli3',q:'La final de Juli',e:[18,32],u:1,solo:1,es:'cancha',t:'Juli juega una final el mismo día de tu entrenamiento. No te lo pidió. Lo pegó en la heladera, nada más.',o:[
 {t:'Pedir permiso e ir',f:{fam:14,cf:-4,an:8,ag:['juli4',60]},r:'Gritás tanto que el juez de línea te pide que bajes la voz. Pierden. Ella te busca primero a vos.'},
 {t:'Prometerle un gol con su festejo',f:{fam:4,reto:'hermana',ag:['juli4',60]},r:'Te lo hace ensayar tres veces en la cocina. Es una vueltita ridícula. Lo ensayás.'},
 {t:'Mandarle un audio',f:{fam:-6,ag:['juli4',75]},r:'Lo escucha después del partido. Metió dos goles y te enterás por tu familia.'}]},
{id:'juli4',q:'La camiseta de Juli',e:[21,40],u:1,solo:1,es:'casa',t:'Llega un sobre a tu casa y por primera vez no es para vos. Juli fichó en Primera. Pide la diez. La tuya, le dicen.',o:[
 {t:'Ir al debut con toda la familia',f:{fam:20,an:15},r:'En la platea alguien pregunta si vos sos el hermano de Juli. Decís que sí. Es lo más lindo que dijiste en el año.'},
 {t:'Darle tus canilleras',f:{fam:13,an:10,cab:.5},r:'Las usa con la foto de ustedes dos adentro. Le quedan bien. Ya no hace falta el papel de diario.'}]},
// --- Cholo, el utilero ---
{id:'cholo1',q:'Cholo',e:[14,17],u:1,es:'club',t:'El utilero lleva cuarenta años en el club. Te ve limpiar los botines con agua caliente y casi se desmaya. "Dame eso, animal."',o:[
 {t:'Pedirle que te enseñe',f:{ves:6,cab:.3,ag:['cholo2',50]},r:'Betún, trapo, paciencia. "El botín te cuida si vos lo cuidás." Te da una latita. Es la mitad de la suya.'},
 {t:'Quedarte a ayudarlo',f:{ves:9,en:-6,ag:['cholo2',50]},r:'Doblan treinta camisetas. Te cuenta quién lloraba antes de cada partido. Son nombres de estadios.'}]},
{id:'cholo2',q:'Quieren jubilar a Cholo',e:[17,32],u:1,solo:1,es:'club',t:'Te llama aquel utilero de tu primer club. No se queja. Cuenta que contrataron una empresa y que él ya no sabe qué hacer con las manos.',o:[
 {t:'Mover cielo y tierra para que se quede',f:{en:-8,cf:-2,cab:.5,ag:['cholo3',45]},r:'Juntás firmas de seis planteles. El club da marcha atrás. Cholo dice que él no pidió nada y se le quiebra la voz.'},
 {t:'Ofrecerle trabajar con vos',f:{pl:-140,an:9,ag:['cholo3',45]},r:'Ahora tus botines brillan de lejos. También los de tu familia, los del vecino y los del cartero.'},
 {t:'Escucharlo un rato largo',f:{an:4,cab:.25,ag:['cholo3',60]},r:'Hablan una hora. Al final dice: "Bueno, te dejo, que tenés cosas". Vos no tenías cosas.'}]},
{id:'cholo3',q:'La caja de Cholo',e:[20,42],u:1,solo:1,es:'casa',t:'Te llega una caja de zapatos. Adentro están los primeros botines que te limpió, los rotos. Los guardó. Hay una nota: "Para que no te olvides del barro".',o:[
 {t:'Ir a verlo con facturas',f:{an:14,cab:.7,fam:3},r:'Vive en dos piezas llenas de fotos. En la del medio estás vos, a los catorce, con cara de susto.'},
 {t:'Usarlos en un entrenamiento',f:{an:9,ves:7},r:'Duran once minutos. El grupo aplaude cada pedazo que se sale.'}]},
// --- la canchita ---
{id:'potre1',q:'Un cartel en el potrero',e:[16,26],u:1,es:'calle',t:'Donde estaba el arco de los buzos ahora hay un cartel: "Próximamente, torre con amenities". Los pibes te preguntan qué es un amenity.',o:[
 {t:'Juntar al barrio y pelearla',f:{ami:12,en:-12,ag:['potre2',32]},r:'Doscientas personas, un megáfono que anda cuando quiere y una torta frita solidaria.'},
 {t:'Hablarlo en la tele',f:{hin:4,ami:7,cf:-3,ag:['potre2',32]},r:'Te preguntan por el partido. Contestás por el potrero. Tres veces.'},
 {t:'"No se puede parar todo"',f:{ami:-13,an:-6,ag:['potre2b',40]},r:'Ponen un alambrado. La pelota sigue estando del otro lado.'}]},
{id:'potre2',q:'El potrero, segunda parte',e:[18,34],u:1,solo:1,es:'calle',t:'La empresa frena la obra, pero no para siempre: le vende el terreno al barrio, si el barrio junta la plata.',o:[
 {t:'Poner lo que falta',f:{pl:-380,ami:20,an:12,hin:5,si:'potrero',ag:['potre3',50]},r:'Firman en una mesa de plástico, en el círculo central. El escribano se embarra los zapatos.'},
 {t:'Organizar un partido a beneficio',f:{ami:12,en:-18,ves:5},p:.7,r:'Viene medio plantel. Se llena. Sobra para las redes.',rf:{si:'potrero',ag:['potre3',50]},m:'Llueve como nunca. No alcanza. Queda la mitad de la cancha, y la mitad es bastante.',mf:{ami:7,an:-6,en:-10}}]},
{id:'potre2b',q:'La torre',e:[19,38],u:1,solo:1,es:'ciudad',t:'La terminaron. Tiene pileta, parrilla y un salón con una mesa de ping pong. Los pibes juegan en la calle, entre los autos.',o:[
 {t:'Conseguirles otro terreno',f:{pl:-420,ami:17,an:8},r:'Queda atrás de las vías. El pasto lo plantan ellos. Le ponen tu nombre y vos pedís que lo saquen.'},
 {t:'Pasar por enfrente y no mirar',f:{an:-8,cab:.2},r:'En el portero eléctrico hay un piso que se llama "Potrero". Por el estilo, seguramente.'}]},
{id:'potre3',q:'El torneo del potrero',e:[20,42],u:1,solo:1,es:'cancha',t:'Se juega por un trofeo hecho con un termo. Hay dieciséis equipos y te piden que elijas: jugar, dirigir o ser el árbitro.',o:[
 {t:'Ser el árbitro',f:{ami:12,an:9,cab:.4},r:'Te insultan cuatro generaciones de una misma familia. No cobraste un penal clarísimo.'},
 {t:'Jugar descalzo, como antes',f:{ami:14,an:13,en:-12},p:.8,r:'Perdés la final contra unos de trece años. Festejan como si hubieran ganado el Mundial. Un poco lo ganaron.',m:'Pisás un vidrio. El médico del club te mira sin decir nada, que es peor.',mf:{ami:10,les:1,cf:-6}}]},
// --- {duo} y las apuestas ---
{id:'timba1',q:'{duo} necesita plata',e:[18,32],u:1,es:'club',c:conDuo,t:'Es la tercera vez este mes. Siempre hay un motivo distinto. Hoy tenía el teléfono boca abajo y vibraba solo.',o:[
 {t:'Preguntarle qué está pasando de verdad',f:{adu:6,cab:.4,ag:['timba2',10]},r:'"Nada." Y después de un rato: "Estoy apostando. No puedo parar."'},
 {t:'Prestarle y no preguntar',f:{pl:-160,adu:5,ag:['timba2b',16]},r:'"Sos un hermano." No te mira cuando lo dice.'},
 {t:'Decirle que no',f:{adu:-9,ag:['timba2b',16]},r:'"Ya fue, me arreglo." Se va caminando rápido.'}]},
{id:'timba2',q:'Las once de la noche',e:[18,34],u:1,solo:1,es:'casa',c:s=>!!s.duo,t:'{duo} aceptó ir a un grupo donde se juntan otros que pasaron por lo mismo. Está en la vereda de enfrente y no se anima a cruzar.',o:[
 {t:'Cruzar con {duo}',f:{adu:20,qui:6,an:5,cab:.5,ag:['timba3',42]},r:'Son nueve sillas de plástico y un termo. Nadie pide autógrafos. Salen a la una, más livianos.'},
 {t:'Pedirle el teléfono y bloquear todo',f:{adu:9,ag:['timba3',42]},r:'Borran las aplicaciones de a una. Hay siete. A la última le cuesta.'}]},
{id:'timba2b',q:'Los que lo buscan',e:[18,34],u:1,solo:1,es:'club',c:s=>!!s.duo,t:'Hay dos tipos preguntando por {duo} en la puerta del predio. Debe más de lo que gana en un año.',o:[
 {t:'Hablar con el club y con su familia',f:{adu:8,cf:3,cab:.5,ag:['timba3',46]},r:'Te odia tres días. El cuarto te manda un mensaje: "Fui a hablar con alguien. Gracias".'},
 {t:'Pagar la deuda, con una condición',f:{pl:-420,adu:13,ag:['timba3',46]},r:'La condición es que pida ayuda. Van juntos el lunes. Y el otro lunes también.'},
 {t:'No meterte',f:{adu:-22,qui:-14,an:-9},r:'Falta a entrenar dos semanas. Cuando vuelve, saluda a todos menos a vos.'}]},
{id:'timba3',q:'Un año',e:[19,38],u:1,solo:1,es:'casa',c:s=>!!s.duo,t:'{duo} te muestra una ficha de madera. Se la dieron en el grupo: un año sin apostar. "La mitad es tuya", dice.',o:[
 {t:'"Toda tuya"',f:{adu:18,an:12},r:'La guarda en la canillera izquierda. Desde ese día, siempre se pone primero la izquierda.'},
 {t:'Acompañarlo a contarlo en las inferiores',f:{adu:15,cab:.7,hin:4},r:'Treinta pibes en silencio. Al final, uno se queda sentado. {duo} se sienta al lado.'}]},
// --- la familia que armás ---
{id:'flia1',q:'La prueba de la mesa',e:[18,33],u:1,es:'casa',c:s=>s.pareja&&s.par>=50,t:'{par} viene a comer a tu casa por primera vez. Tu familia sacó el mantel de Navidad. Es marzo.',o:[
 {t:'Cocinar vos',f:{par:14,fam:6},p:.5,r:'Milanesas a la napolitana. Las aplauden. Ni vos lo podés creer.',m:'Se te queman. Piden pizza y es la mejor noche en meses.',mf:{par:12,fam:8}},
 {t:'Dejar que tu familia cuente anécdotas',f:{par:11,fam:12,an:-2},r:'Aparece el álbum. La foto de la bañadera. Ya no hay nada que ocultar.'}]},
{id:'flia2',q:'Dos cepillos de dientes',e:[20,36],u:1,es:'casa',c:s=>s.pareja&&s.par>=58&&s.vistos.flia1!==undefined,t:'{par} se queda tan seguido que ya tiene un cajón. Hoy preguntó, mirando para otro lado, si no era más fácil vivir juntos.',o:[
 {t:'"Traé todo"',f:{par:20,an:12,pl:-90,si:'convive'},r:'"Todo" son tres cajas, una planta y un gato que nadie había mencionado.'},
 {t:'Pedirle un poco más de tiempo',f:{par:-9,cab:.2},r:'Dice que está bien. Se lleva la planta "para que tome sol".'}]},
{id:'flia3',q:'La pregunta',e:[22,38],u:1,es:'casa',c:s=>s.pareja&&s.par>=62&&s.flags.convive,t:'Llevás dos semanas con una cajita en el bolso del entrenamiento. El kinesiólogo ya la encontró. {duo} también. {par}, todavía no.',o:[
 {t:'En la cancha, con el estadio vacío',f:{par:24,an:18,si:'casado'},r:'Se prenden las luces una por una. El canchero llora atrás del arco. Dice que sí antes de que termines.'},
 {t:'En la cocina, un martes',f:{par:26,an:16,si:'casado'},r:'Estaba lavando los platos. Dice que sí con las manos llenas de espuma. No lo cambiarías por nada.'},
 {t:'Guardar la cajita un tiempo más',f:{an:-5},r:'Vuelve al bolso, adentro de una media. El kinesiólogo suspira.'}]},
{id:'flia4',q:'Van a ser tres',e:[23,38],u:1,es:'casa',c:s=>s.pareja&&s.par>=60&&s.flags.casado,t:'{par} pone una zapatilla sobre la mesa. Es del tamaño de tu pulgar. Tardás un rato largo en entender.',o:[
 {t:'Llorar',f:{par:16,fam:16,an:20,ag:['lola1',14]},r:'Lloran los dos. El gato se va a otra pieza.'},
 {t:'Salir a correr sin saber adónde',f:{par:10,fam:14,an:20,en:-10,ag:['lola1',14]},r:'Das tres vueltas a la manzana en ojotas. A la tercera, los vecinos ya aplauden.'}]},
{id:'lola1',q:'Lola',e:[23,40],u:1,solo:1,es:'casa',t:'Nació a las cinco de la mañana. Pesa menos que un bolso de entrenamiento. Se llama Lola y te agarró un dedo.',o:[
 {t:'Prometerle un gol',f:{an:16,fam:10,reto:'hija',si:'lola',ag:['lola2',50]},r:'Se lo decís al oído. Bosteza. Lo tomás como un sí.'},
 {t:'Pedir unos días y quedarte',f:{an:18,fam:16,par:14,cf:-6,en:-10,si:'lola',ag:['lola2',50]},r:'Aprendés a cambiar pañales. El primero, al revés. El segundo, también.'}]},
{id:'lola2',q:'La primera palabra',e:[25,42],u:1,solo:1,es:'casa',t:'Todos esperan "mamá" o "papá". Lola mira la tele, señala la pantalla y dice, clarito: "Gol".',o:[
 {t:'Grabarla y mandársela a todo el mundo',f:{fam:14,an:14,hin:3},r:'La repite en la guardería, en la plaza y en misa.'},
 {t:'Guardarte ese momento',f:{an:16,cab:.5,fam:8},r:'No la grabaste. La podés escuchar cuando quieras.'}]},
{id:'lola3',q:'De la mano',e:[27,45],u:1,es:'cancha',c:s=>s.flags.lola&&reloj(s)-(s.vistos.lola1??1e9)>58,t:'Lola tiene edad para entrar a la cancha con vos. Practicó saludar en el espejo del baño durante una semana.',o:[
 {t:'Entrar con ella a upa',f:{an:18,fam:12,hin:6},r:'Saluda a los dos equipos, al árbitro y a un señor que vendía garrapiñada.'},
 {t:'Dejarla patear al arco vacío',f:{an:16,hin:9,fam:10},r:'La pelota tarda veinte segundos en entrar. Cuarenta mil personas gritan el gol.'}]},
{id:'amor2',q:'Otra vez en una mesa para dos',e:[20,37],u:1,es:'ciudad',c:s=>!s.pareja&&reloj(s)-(s.vistos.amor??1e9)>40,t:'Pasó un tiempo. {duo} te arma una cita sin avisarte y se esconde atrás de una planta para ver cómo sale.',o:[
 {t:'Quedarte a cenar con Flor',f:{an:12,pareja:'Flor',par:52},r:'Es veterinaria. Te corrige la forma de acariciar al perro del bar. Se ríen toda la noche.'},
 {t:'Quedarte a cenar con Juani',f:{an:12,pareja:'Juani',par:52},r:'Trabaja en una librería. Te presta un libro. Es la primera vez que terminás uno en tres días.'},
 {t:'Irte a comer con {duo}',f:{adu:7,an:4},r:'Tenía hojas en el pelo. Terminan comiendo un pancho en la plaza.'}]},
// --- el DT que no te quería ---
{id:'dtno1',q:'"No sos mi jugador"',e:[18,31],u:1,es:'club',c:s=>s.cat>=6,t:'{dt} te llama aparte. No grita. Te explica con una pizarra por qué en su equipo no entra alguien como vos.',o:[
 {t:'"Deme un partido"',f:{cf:-6,an:3,reto:'dt',ag:['dtno2',26]},r:'Se queda mirándote. "Uno", dice, y levanta un dedo.'},
 {t:'Aprender lo que te pide',f:{cf:6,fis:.4,pas:.4,en:-14,ag:['dtno2',26]},r:'Corrés para atrás, que nunca te gustó. A la tercera semana ya no te lo tiene que pedir.'},
 {t:'Pedir que te vendan',f:{cf:-16,ves:-4,an:-5},r:'La noticia sale antes de que llegues al auto.'}]},
{id:'dtno2',q:'Un libro de tapa dura',e:[19,36],u:1,solo:1,es:'prensa',t:'Aquel técnico de la pizarra publicó un libro. En la página 112 dice que se equivocó con un solo jugador. No pone el nombre. Pone el número.',o:[
 {t:'Pedirle que te lo firme',f:{an:11,cab:.55,cf:4},r:'Escribe: "Para el de la página 112". Los dos se hacen los que tienen algo en el ojo.'},
 {t:'Dejarlo abierto en esa página en la mesa del comedor',f:{fam:9,an:9},r:'Tu familia lo lee en voz alta en cada cumpleaños. Con pausas.'}]},
// --- el documental ---
{id:'docu1',q:'Una cámara en la cocina',e:[23,36],u:1,es:'prensa',c:s=>s.cat===7&&s.hin>=45,t:'Una productora quiere hacer una serie sobre tu vida. Seis capítulos. Piden "acceso total". Tu familia ya se peinó.',o:[
 {t:'Aceptar, con todo adentro',f:{pl:1100,hin:9,ves:-6,en:-8,ag:['docu2',26]},r:'Filman hasta cómo untás la manteca. El vestuario habla más bajito cuando entrás.'},
 {t:'Aceptar, pero solo el barrio',f:{pl:450,ami:14,ag:['docu2',26]},r:'El protagonista termina siendo el kiosquero. Es buenísimo.'},
 {t:'Decir que no',f:{fam:6,cab:.35},r:'Tu familia queda peinada igual. Se sacan una foto.'}]},
{id:'docu2',q:'El estreno',e:[24,40],u:1,solo:1,es:'ciudad',t:'Hay alfombra, copas y un señor que te llama "el talento". En el capítulo dos aparece alguien contando algo tuyo que nunca le habías dicho a nadie.',o:[
 {t:'Quedarte hasta el final',f:{an:7,hin:8,cab:.5},r:'No era tan terrible. Tu familia te aprieta la mano en la oscuridad. Ya lo sabían.'},
 {t:'Irte a comer una pizza',f:{an:10,fam:6},r:'De traje, en la barra, con una porción de muzzarella. Esa foto le gana a toda la serie.'}]},
// --- el que viene atrás ---
{id:'here1',q:'Juega igual que vos',e:[29,38],u:1,es:'club',c:s=>s.cat===7,t:'Subieron a uno de diecisiete. Juega en tu puesto. Hace tu gambeta. La hace un poco más rápido que vos.',o:[
 {t:'Enseñarle todo',f:{ves:12,cab:.6,ag:['here2',28]},r:'Le mostrás el truco del cuerpo y el de los ojos. El de los ojos no se lo habías mostrado a nadie.'},
 {t:'Marcarlo fuerte en la práctica',f:{cf:4,ves:-6,fis:.2,ag:['here2b',28]},r:'Se levanta, se sacude el pasto y te la pide de nuevo. Te suena de algún lado.'}]},
{id:'here2',q:'El que aprendió',e:[30,42],u:1,solo:1,es:'cancha',t:'Hace el gol y corre hacia el banco. No abraza al DT. Te abraza a vos.',o:[
 {t:'Devolverle el abrazo',f:{ves:12,an:14,hin:8},r:'Pesa lo mismo que pesabas vos. La foto va a estar en una pared, algún día, en la pieza de alguien.'}]},
{id:'here2b',q:'El que aprendió igual',e:[30,42],u:1,solo:1,es:'club',t:'Ya es titular. Te encuentra en el gimnasio y te dice: "Gracias por pegarme. Nadie me había tomado en serio".',o:[
 {t:'Reírte y darle la mano',f:{ves:10,an:9,cab:.4},r:'Aprieta fuerte. Vos también. Ninguno afloja.'},
 {t:'"Mañana a la misma hora"',f:{en:-10,fis:.2,cf:6,an:6},r:'Llega antes que vos. Por un minuto. Lo dejás ganar esa.'}]}
);

// ---------- situaciones de una sola vez o que se repiten cada tanto ----------
EVENTOS.push(
// inferiores
{id:'alcanza',q:'Alcanzapelotas',e:[14,16],u:1,es:'cancha',c:s=>s.cat<5,t:'Hoy te toca juntar pelotas en el partido de la Primera. Van ganando uno a cero, faltan tres minutos y la pelota te cae a los pies.',o:[
 {t:'Devolverla caminando, muy despacio',f:{an:7,hin:2,cf:2},r:'El lateral rival te grita de todo. Tu cancha te aplaude. Es tu primera ovación.'},
 {t:'Devolverla rápido',f:{cab:.3},r:'El rival te dice "gracias, pibe". El 5 tuyo te mira como si hubieras vendido la casa.'},
 {t:'Pararla y hacer jueguitos',f:{an:9,cf:-5,gam:.2},r:'Hacés cuatro. El árbitro te saca amarilla. Nadie sabía que se podía.'}]},
{id:'estiron',q:'El estirón',e:[14,16],u:1,es:'casa',t:'Creciste ocho centímetros en cinco meses. Los pantalones te quedan de pescador y las piernas no te hacen caso.',o:[
 {t:'Trabajar la coordinación',f:{gam:.45,vel:.25,en:-12},r:'Escalera, soga, escalera. Al mes ya sos del tamaño de tu cuerpo.'},
 {t:'Aprovechar y ganar fuerza',f:{fis:.65,en:-12,gam:-.3},r:'Ahora el 2 rebota en vos. La primera vez le pediste perdón.'},
 {t:'Comer todo lo que haya',f:{fis:.3,fam:4,pl:-8,en:8},r:'"Este chico tiene un agujero", dicen en tu casa. Esconden los fideos.'}]},
{id:'calor',q:'Cuarenta grados a la sombra',e:[14,22],es:'cancha',t:'No hay sombra. La pretemporada arranca con quince vueltas y el profe tiene un reloj que, parece, no avanza.',o:[
 {t:'Terminarlas todas',f:{fis:.45,en:-20,cf:4},r:'La última la corrés con los ojos cerrados. Alguien te tira un balde. Era agua, por suerte.'},
 {t:'Esconderte atrás del árbol en tres',f:{en:-8},p:.5,r:'Impecable. Hasta te felicitan por lo entero que llegaste.',m:'Atrás del árbol estaba el profe. "Diez más, los dos árboles."',mf:{en:-24,cf:-3,ves:6}},
 {t:'Tirar del que viene último',f:{ves:10,en:-20,cab:.25},r:'Llegan juntos, doce minutos después. El grupo los espera de pie.'}]},
{id:'egresados',q:'El viaje de egresados',e:[17,17],u:1,es:'viaje',c:enEscuela,t:'Bariloche, diez días, todo el curso. Son las mismas fechas que un reducido donde va a mirar el DT de la Primera.',o:[
 {t:'Ir a Bariloche',f:{ami:20,an:18,cf:-10,en:-15},r:'Volvés sin voz, con un gorro ridículo y con recuerdos que vas a contar toda la vida.'},
 {t:'Quedarte a jugar',f:{cf:13,ami:-10,an:-6,cab:.5},r:'Mirás las fotos en el teléfono, en el vestuario. El DT de la Primera anotó tu apellido. Bien escrito.'},
 {t:'Ir los últimos tres días',f:{ami:9,cf:2,en:-12,pl:-35},p:.6,r:'Veintidós horas de micro para bailar dos noches. Valió cada una.',m:'Se rompe el micro en la ruta. Bailás en una estación de servicio.',mf:{ami:6,an:5,en:-20,pl:-35}}]},
{id:'turno',q:'El colegio llama a tu casa',e:[14,17],es:'casa',c:s=>enEscuela(s)&&s.esc<45,t:'Doce faltas y tres amonestaciones. Tu familia corta y te sirve la comida sin decir una palabra.',o:[
 {t:'Prometer que te ponés al día',f:{esc:16,fam:6,en:-12},r:'Estudiás en el bondi, parado, con el libro contra la ventana.'},
 {t:'"El fútbol es mi trabajo"',f:{fam:-11,cf:2,esc:-6},r:'"¿Y si te rompés la rodilla?" Nadie contesta. Se enfría la comida.'},
 {t:'Pedirle ayuda a {duo}',f:{adu:7,esc:9},r:'{duo} sabe menos que vos. Igual, entre los dos, sacan un siete.'}]},
{id:'internac',q:'Un torneo en otro país',e:[15,18],u:1,es:'avion',c:s=>media(s)>=nec(s)-2,t:'Primera vez en un avión. Te toca ventanilla y fingís que no es la primera vez. Se te nota en las manos.',o:[
 {t:'Preguntarle todo a la azafata',f:{an:12,cab:.3},r:'Te dan un pin con alas. Lo llevás en el bolso toda la carrera.'},
 {t:'Quedarte despierto mirando las nubes',f:{an:9,en:-6,gam:.3,pas:.3},r:'Jugás contra pibes que hablan cuatro idiomas. La pelota habla uno solo.'},
 {t:'Dormir y llegar entero',f:{en:12,def:.4},r:'Metés dos en el primer partido. Te piden la camiseta en un idioma que no conocés.'}]},
{id:'fiado',q:'La cuenta del kiosco',e:[14,18],u:1,es:'calle',t:'El kiosquero tiene un cuaderno con tu nombre. Hace dos años que anota alfajores. Hoy lo abre y lo mira.',o:[
 {t:'Empezar a pagarle',f:{pl:-14,ami:7,cab:.2},r:'Tacha tres renglones. "El resto me lo pagás con entradas", dice.'},
 {t:'Firmarle el cuaderno',f:{ami:10,an:6},r:'"Autógrafo a cuenta." Lo pone en un marco. Los alfajores siguen debiéndose.'}]},
{id:'relato',q:'El relator del barrio',e:[14,20],u:1,es:'cancha',t:'Hay un pibe que relata todos tus partidos desde atrás del alambrado, con una botella como micrófono. Hoy te inventó un gol que no hiciste.',o:[
 {t:'Pedirle que lo relate de nuevo',f:{an:11,ami:5},r:'Mejora con cada versión. En la tercera la clavás en el ángulo de mitad de cancha.'},
 {t:'Conseguirle un micrófono de verdad',f:{pl:-18,ami:12},r:'No tiene cable ni batería. No le importa. A los diez años trabaja en una radio, y va a contar esto.'}]},
{id:'numero',q:'Tu número',e:[14,24],u:1,es:'club',t:'Uno más grande quiere tu número. "Es de mi viejo", dice. No parece un chiste.',o:[
 {t:'Dárselo por un partido',f:{ves:12,cab:.3},r:'Mete un gol y señala el cielo. Te lo devuelve doblado y lavado.'},
 {t:'Jugárselo al truco',f:{ves:7,an:4},p:.5,r:'Le ganás con el ancho de espadas. Te lo quedás, y le regalás la camiseta igual.',m:'Perdés. Un domingo con el 23. Te queda bárbaro, encima.',mf:{ves:9,an:-1}},
 {t:'Decir que no',f:{ves:-7,an:2},r:'Asiente. Es peor que si se hubiera enojado.'}]},
// cualquier edad
{id:'abuela2',q:'La abuela y la radio',e:[15,34],u:1,es:'casa',t:'Tu abuela no mira los partidos: los escucha en la cocina, porque la tele "pone nerviosa a la sopa". Hoy te pide una sola cosa.',o:[
 {t:'Prometerle un gol',f:{reto:'abuela',fam:4},r:'"No me prometas pavadas", dice. Pero ya le está cambiando las pilas a la radio.'},
 {t:'Llevarla a la cancha',f:{fam:14,an:7,en:-4},r:'Va con almohadón, termo y opiniones. El DT se entera de tres.'}]},
{id:'hospital',q:'La sala once',e:[17,40],es:'casa',c:s=>s.cat>=6,t:'Visitás el hospital de niños con el plantel. Un pibe con suero y camiseta te pide un gol. Te enseña cómo tenés que festejarlo.',o:[
 {t:'Prometérselo',f:{reto:'nene'},r:'Chocan los puños. "Mirá que lo veo", te dice. Tiene seis años y no parpadea.'},
 {t:'"No te lo puedo prometer, pero voy a intentarlo"',f:{an:5,cab:.35,hin:2},r:'Lo piensa. "Bueno. Eso está bien también."'},
 {t:'Volver la semana que viene, sin cámaras',f:{an:9,cab:.5,en:-6},r:'Juegan al metegol. Te gana diez a cuatro. No le dejaste ninguno.'}]},
{id:'apuesta3',q:'El que hace menos goles, paga',e:[15,38],es:'casa',c:conDuo,t:'{duo} te tira el desafío en la mesa: el próximo partido, el que mete menos goles paga el asado. Ya eligió la carnicería.',o:[
 {t:'Aceptar',f:{reto:'asado',adu:4},r:'Se dan la mano muy serios. {duo} aprieta de más.'},
 {t:'Proponer que pague el que asista menos',f:{pas:.2,qui:7,adu:4},r:'Empiezan a darse pases hasta en la cola del supermercado.'}]},
{id:'cabala',q:'Las medias de la suerte',e:[15,38],es:'club',t:'Ganaron la última vez con esas medias. Tienen un agujero, un color dudoso y olor a victoria. El utilero las agarra con una pinza.',o:[
 {t:'Usarlas otra vez',f:{reto:'medias'},r:'El vestuario entero las toca antes de salir. Con la punta del dedo.'},
 {t:'Dejar que las laven',f:{cab:.35,ves:-2},r:'"La suerte no se lava", dice el 9. Te miran mal hasta el martes.'}]},
{id:'inunda',q:'Se inundó el barrio',e:[16,36],u:1,es:'calle',t:'Llovió dos días. El agua llegó a la altura de la mesa en la cuadra de abajo. Hay familias en la escuela con lo puesto.',o:[
 {t:'Ir a sacar agua toda la noche',f:{ami:16,en:-26,fam:5,cf:-3,cab:.4},r:'Nadie te pide una foto. Te piden que agarres de la otra punta del colchón.'},
 {t:'Juntar donaciones en el club',f:{ami:12,pl:-60,ves:7},r:'Llenan dos camiones. En uno viaja el utilero, dando órdenes.'},
 {t:'Prometerles una alegría el domingo',f:{ami:5,reto:'barrio'},r:'"Con eso no se seca nada", dice una señora. Después sonríe. "Pero ganá."'}]},
{id:'clonado',q:'No sos vos',e:[16,34],u:1,es:'prensa',t:'Alguien abrió una cuenta con tu cara y le está vendiendo entradas truchas a la gente. A una señora de tu barrio le sacaron todo.',o:[
 {t:'Devolverle la plata y denunciar',f:{pl:-40,ami:11,hin:4},r:'Hacés la denuncia sentado tres horas en una comisaría. El oficial te pide una entrada.'},
 {t:'Hacer un video avisando',f:{hin:5,en:-2},r:'La cuenta trucha comparte tu video diciendo que el trucho sos vos.'}]},
{id:'perro',q:'Un perro en la cancha',e:[14,40],u:1,es:'cancha',t:'Entra un perro en pleno entrenamiento, le roba la pelota al arquero y se sienta arriba. No la devuelve.',o:[
 {t:'Llevártelo a tu casa',f:{an:14,fam:5,pl:-6},r:'Le ponés Offside, porque siempre está donde no debe. Duerme en tu cama desde la primera noche.'},
 {t:'Proponer que sea del plantel',f:{ves:13,an:6},r:'Tiene carnet, chapita y mejor asistencia que el 8.'}]},
{id:'perro2',q:'Offside te espera',e:[15,42],es:'casa',c:s=>s.vistos.perro!==undefined&&reloj(s)-s.vistos.perro>20,t:'Perdiste, jugaste mal y no querés ver a nadie. Al perro del entrenamiento no le importa el resultado. Trajo una pelota.',o:[
 {t:'Jugar con él',f:{an:12,en:-3},r:'Te gambetea a la derecha, siempre. Caés siempre.'},
 {t:'Tirarte en el piso al lado',f:{an:8,en:7},r:'Se quedan mirando el techo los dos. Uno ronca. No sos vos.'}]},
{id:'ganas',q:'Hoy no',e:[17,38],es:'casa',c:s=>s.an<42,t:'Suena el despertador y no te levantás. No te duele nada. Eso es lo que te asusta.',o:[
 {t:'Hablarlo con el psicólogo del club',f:{an:19,cab:.8,cf:-1},r:'"¿Desde cuándo?", pregunta. Hacés la cuenta. Hacía mucho que nadie te preguntaba algo que no fuera de fútbol.'},
 {t:'Contárselo a alguien de tu familia',f:{an:15,fam:10},r:'No te da consejos. Se sienta en la punta de la cama y se queda. Alcanza.'},
 {t:'Ir igual y no decir nada',f:{cf:3,an:-8,en:-6},r:'Entrenás bien. Nadie nota nada. Eso también asusta.'}]},
{id:'redessal',q:'Mil mensajes a la noche',e:[18,36],es:'casa',c:s=>s.cat>=7&&s.an<60,t:'Leés comentarios a las tres de la mañana. Hay ochocientos buenos. Te aprendiste de memoria los once malos.',o:[
 {t:'Borrar la aplicación por un mes',f:{an:13,en:8,cab:.4},r:'Los primeros tres días buscás el teléfono en el bolsillo. Al cuarto terminás un rompecabezas.'},
 {t:'Contestarles a los once',f:{an:-7,hin:-3,en:-8},p:.7,r:'Contestan todos. Ahora son cuarenta.',m:'Uno te pide perdón. Tiene doce años y una prueba al otro día.',mf:{an:7,hin:2}},
 {t:'Dárselo a {duo} para que filtre',f:{adu:7,an:8},r:'Te lee solamente los que hacen reír. Inventa la mitad.'}]},
{id:'mano',q:'La tocaste con la mano',e:[16,38],es:'prensa',c:s=>s.ult?.g>0,t:'Nadie lo vio. Fue apenas un roce, justo antes del gol. Un periodista te pregunta si fue limpio.',o:[
 {t:'"La toqué con la mano"',f:{cab:.7,cf:-5,hin:-2,ves:-3},p:.75,r:'Se hace un silencio. Al otro día te escribe el arquero rival. Una sola palabra: "Gracias".',m:'En tu club te quieren colgar. En una escuela de Chaco lo usan para una clase.',mf:{cab:.9,cf:-9,hin:-5,an:5}},
 {t:'"Hay que verlo de nuevo"',f:{hin:2,cab:-.3},r:'Lo ven de nuevo. En cámara lenta, desde atrás, se ve clarísimo.'},
 {t:'"El árbitro lo cobró"',f:{hin:4,an:-4},r:'Es verdad. No es toda la verdad.'}]},
{id:'manzana',q:'La merienda del plantel',e:[14,28],es:'club',t:'Te toca llevar la merienda para todos. Son veintiséis. Hay uno que es celíaco, dos que son vegetarianos y uno que come por cuatro.',o:[
 {t:'Pedirle a tu familia que cocine',f:{ves:12,fam:-2,pl:-8},r:'Dos fuentes de pastelitos. El celíaco tiene la suya, aparte, con un cartelito y un corazón.'},
 {t:'Comprar facturas',f:{ves:4,pl:-14},r:'Duran cuarenta segundos. Hay una discusión por la última de crema.'},
 {t:'Olvidarte',f:{ves:-8,an:-2},r:'Te hacen cantar arriba de una silla. Cantás horrible y se la aguantan entera, por castigo.'}]},
{id:'sonambulo',q:'El que comparte la pieza',e:[15,34],es:'viaje',t:'Concentración. Tu compañero de habitación ronca, habla dormido y a las cuatro de la mañana pidió un cambio.',o:[
 {t:'Dormir en la bañadera',f:{en:-6,an:3},r:'Con almohada y todo. A las siete te despierta el DT, muy confundido.'},
 {t:'Contestarle',f:{ves:9,en:-9},r:'"¿Por quién?", preguntás. "Por el 8", dice, y sigue durmiendo. El 8 no se lo perdona.'},
 {t:'Tirarle una ojota',f:{en:4,ves:-2},r:'Silencio. Dos minutos de silencio. Después, más fuerte.'}]},
{id:'carta',q:'Una carta escrita a mano',e:[18,42],es:'casa',c:s=>s.cat>=7&&s.hin>=30,t:'Entre las facturas hay un sobre. Un hombre de ochenta años te cuenta que mira los partidos solo, desde que murió su mujer. Dice que ella te decía "el nene".',o:[
 {t:'Contestarle a mano',f:{an:9,cab:.45},r:'Tachás cuatro veces. Te contesta en dos días. Empiezan a escribirse.'},
 {t:'Invitarlo a la platea',f:{an:11,hin:5,pl:-10},r:'Va de corbata. Deja un saco en el asiento de al lado, y nadie se lo ocupa.'}]},
// Primera
{id:'sueldo1',q:'El primer sueldo de verdad',e:[16,26],u:1,es:'casa',c:s=>s.tot.pjP>0,t:'Mirás el número en la pantalla del cajero. Hay gente atrás esperando. Lo mirás otra vez.',o:[
 {t:'Llenar la heladera de tu casa',f:{pl:-35,fam:18,an:10},r:'No entra todo. Dejan la puerta abierta un rato, solamente para mirar.'},
 {t:'Saldar todas las deudas',f:{pl:-90,fam:14,ami:8,cab:.35},r:'La almacenera, el del gas, la tía. Dormís como un tronco.'},
 {t:'Comprarte algo que querías a los diez años',f:{pl:-50,an:16},r:'Es un autito a control remoto. Lo manejan todos menos vos.'}]},
{id:'auto',q:'El auto nuevo',e:[18,28],u:1,es:'ciudad',c:s=>s.cat===7&&s.pl>1200,t:'En el estacionamiento del predio todos tienen uno que hace ruido. Un vendedor te esperó a la salida con las llaves en la mano.',o:[
 {t:'Comprar el que hace ruido',f:{pl:-1000,an:10,cf:-5,ami:-4},r:'No entra en tu cuadra: hay un pozo. Lo dejás en lo de un vecino y volvés caminando.'},
 {t:'Comprar uno usado, normal',f:{pl:-320,an:6,cab:.4},r:'Anda. Tiene olor a perro y un casete trabado que no podés sacar. Te lo aprendés entero.'},
 {t:'Seguir yendo en colectivo',f:{hin:7,cf:3,en:-4},r:'El chofer frena en la puerta del predio aunque no haya parada. "Para el pasajero ilustre", dice.'}]},
{id:'botinera',q:'Una marca te quiere',e:[18,32],u:1,es:'prensa',c:s=>s.cat===7&&s.hin>=25,t:'Hay dos contratos sobre la mesa. Uno es de una marca enorme y paga según los goles. El otro es de una fábrica de tu barrio.',o:[
 {t:'La enorme: tres goles en cinco partidos',f:{pl:250,reto:'marca'},r:'Te sacan cuatrocientas fotos. En todas tenés cara de estar pensando en otra cosa.'},
 {t:'La del barrio',f:{pl:380,ami:12,hin:4},r:'Son feos y son durísimos. En un año los usa media Primera B.'}]},
{id:'mural',q:'Tu cara en una pared',e:[19,42],u:1,es:'calle',c:s=>s.cat===7&&s.hin>=70,t:'Pintaron un mural tuyo de tres pisos. Está muy bien hecho, salvo la nariz. La nariz es de otro.',o:[
 {t:'Ir a sacarte una foto con el pintor',f:{hin:7,ami:9,an:8},r:'"La nariz la pinté de noche", confiesa. Le pedís que no la toque.'},
 {t:'Pedir que pinten a los que te ayudaron',f:{ami:15,fam:10,cab:.5},r:'Ahora hay quince caras. La gente se para enfrente y va buscando a los suyos.'}]},
{id:'tatuaje',q:'Se tatuó tu cara',e:[20,42],u:1,es:'cancha',c:s=>s.cat===7&&s.hin>=55,t:'Un hincha se levanta la remera. Te tatuó en la espalda. Te hizo sonriendo, con más pelo y con un tigre.',o:[
 {t:'Firmarle abajo',f:{hin:8,an:7},r:'Al otro día se tatúa la firma. Ahora sos un documento.'},
 {t:'Preguntarle por el tigre',f:{hin:5,an:8,ves:4},r:'"El tigre ya estaba", explica. En el vestuario te dicen Tigre hasta fin de año.'}]},
{id:'doping',q:'Control antidoping',e:[18,40],u:1,es:'club',c:s=>s.cat===7,t:'Te toca el sorteo. Hace dos horas que tomás agua en un cuartito con un señor de guardapolvo. No sale nada.',o:[
 {t:'Abrir la canilla y pensar en el mar',f:{an:3,en:-4},r:'El micro del plantel se fue. El señor de guardapolvo te alcanza a tu casa. Es muy simpático.'},
 {t:'Jugar a las cartas con el rival que también espera',f:{an:7,cab:.25},r:'Una hora antes te pegaba patadas. Ahora te cuenta que va a ser papá.'}]},
{id:'silban',q:'Te silban los tuyos',e:[18,38],es:'cancha',c:s=>s.cat===7&&s.hin<38&&forma(s)!==null&&forma(s)<6.4,t:'Cada vez que la tocás baja un murmullo desde la popular. No son todos. Pero son los que se escuchan.',o:[
 {t:'Prometerte cerrarles la boca',f:{reto:'callar'},r:'No lo decís en voz alta. Lo escribís en la venda de la muñeca.'},
 {t:'Pedirla más que nunca',f:{hin:6,an:-3,cab:.5},r:'Perdés tres. La cuarta la ponés donde nadie la había visto. El murmullo cambia de tono.'},
 {t:'Hablar con uno de los que silban',f:{hin:8,an:4},p:.6,r:'"Es que nosotros sabemos lo que podés", dice. No se te había ocurrido.',m:'Habla él. Cuarenta minutos. Te explica cómo se cabecea.',mf:{an:-4,cab:.25}}]},
{id:'cambio',q:'Te sacaron a los treinta',e:[17,36],es:'club',c:s=>s.cat>=6&&s.cf<60,t:'Ves tu número en el cartel, en rojo, en el primer tiempo. Pasás al lado del DT y te ofrece la mano.',o:[
 {t:'Dársela y sentarte',f:{cf:8,cab:.4,an:-5},r:'Al otro día te llama antes del desayuno. Te explica todo. No estás de acuerdo, pero te lo explicó.'},
 {t:'Pasar de largo',f:{cf:-11,hin:2,an:3},r:'La cámara estaba ahí. La cámara siempre está ahí.'},
 {t:'Pedirle la revancha',f:{cf:2,reto:'dt'},r:'"El próximo", dice. "Uno solo."'}]},
{id:'himno',q:'El himno',e:[17,40],u:1,es:'cancha',c:s=>s.sel?.pj>0,t:'Te preguntan cómo fue cantar el himno con la celeste y blanca. No te acordás de nada. Te acordás del tipo de al lado, que desafinaba.',o:[
 {t:'Contarlo tal cual',f:{an:9,hin:6},r:'El que desafinaba era el capitán. Te lo agradece con un coscorrón.'},
 {t:'Decir que cantaste por tu barrio',f:{ami:13,fam:9},r:'En la esquina lo cantan esa noche. Entero, con la introducción y todo.'}]},
{id:'grupop',q:'El capitán se baja',e:[22,40],u:1,es:'club',c:s=>s.cat===7&&s.ves>=45&&!esCapi(s),t:'El grupo está partido en dos mesas. El capitán está cansado. "Hoy hablá vos", te dice, y se sienta al fondo.',o:[
 {t:'Hablar poco y prometer mucho',f:{reto:'capi',ves:3},r:'"El domingo corro por cualquiera de ustedes. Por cualquiera." Se miran entre las dos mesas.'},
 {t:'Juntar las mesas',f:{ves:12,an:4},r:'Literalmente. Las empujás. Hacen un ruido espantoso y alguien se ríe.'}]},
{id:'escuelita',q:'La escuelita de los dos',e:[26,40],u:1,es:'cancha',c:s=>conDuo(s)&&s.duo.am>=55&&s.pl>900,t:'{duo} tiene un cuaderno con un dibujo: dos canchas, un techo y un cartel con los dos apodos. "¿Y si la hacemos?"',o:[
 {t:'Hacerla, gratis para el barrio',f:{pl:-800,adu:16,ami:18,an:12,hin:5},r:'El primer día van doscientos. Hay que inventar horarios, pecheras y paciencia.'},
 {t:'Hacerla y cobrar una cuota',f:{pl:-400,adu:9,ami:3},r:'Anda bien. El que no puede pagar entra igual, por la puerta de atrás, que nunca cierra.'},
 {t:'"Cuando nos retiremos"',f:{adu:-5},r:'Cierra el cuaderno. No lo tira.'}]},
{id:'duoboda',q:'Se casa {duo}',e:[23,40],u:1,es:'casa',c:s=>!!s.duo&&s.duo.am>=50,t:'Te pide que digas unas palabras. Tenés una servilleta con tres ideas y las tres son impresentables.',o:[
 {t:'Leer la servilleta',f:{adu:17,an:12},r:'La abuela de {duo} se ríe tanto que hay que traerle agua. La novia pide una copia.'},
 {t:'Contar lo del sánguche del primer día',f:{adu:21,an:9,cab:.3},r:'Llegás hasta "me dio la mitad" y no podés seguir. {duo} tampoco.'}]},
{id:'rivsocio',q:'{riv} te llama',e:[24,40],u:1,es:'ciudad',c:s=>s.riv&&s.riv.rel>=60,t:'"¿Te acordás de que salía uno solo?", dice. "Salimos dos. Hagamos algo con eso." Quiere bancar una pensión para juveniles.',o:[
 {t:'Entrar con él',f:{pl:-500,riv:20,an:11,cab:.6},r:'Ocho camas. En la pared pusieron las dos camisetas, la tuya y la suya. Una al lado de la otra.'},
 {t:'Ayudar yendo a hablarles',f:{riv:12,an:8,en:-5},r:'Les contás cómo te clavaba el codo en las costillas. {riv} dice que fue sin querer. Los pibes no le creen.'}]},
{id:'rivguerra',q:'{riv} habla otra vez',e:[18,38],es:'prensa',c:s=>s.riv&&s.riv.rel<=30&&s.cat>=6,t:'"¿Mi rival? No tengo. Yo juego contra los buenos." Lo dijo en la tele, sonriendo.',o:[
 {t:'Contestar jugando',f:{reto:'callar',riv:-4},r:'Lo ves, lo guardás y ponés el despertador una hora antes.'},
 {t:'Mandarle flores',f:{riv:9,an:9,hin:5},r:'Con una tarjeta: "Que te mejores". Se ríe todo el país. {riv} también, un poco.'},
 {t:'Llamarlo y cortarla de una vez',f:{riv:19,cab:.45},r:'"Ya estamos grandes", dicen los dos a la vez. Cortan antes de que se ponga raro.'}]},
// el final de la carrera
{id:'vet1',q:'Las escaleras',e:[32,45],u:1,es:'casa',t:'A la mañana bajás las escaleras de costado. La rodilla avisa cuando va a llover. Le acierta más que el noticiero.',o:[
 {t:'Cambiar la forma de entrenar',f:{en:15,fis:.4,cab:.5},r:'Menos vueltas, más pileta. El profe nuevo tiene la edad de tus botines.'},
 {t:'Demostrar que todavía estás',f:{reto:'viejo'},r:'Te vendás solo. Tardás más que antes. Quedás mirando la venda un rato.'}]},
{id:'vet2',q:'Curso de técnico, lunes y miércoles',e:[31,45],u:1,es:'club',t:'Te sentás en la primera fila con un cuaderno. El profesor te pregunta el nombre. Después se da cuenta y se pone colorado.',o:[
 {t:'Terminarlo',f:{cab:1.2,pas:.35,en:-10},r:'Ahora mirás los partidos y ves flechas. No se te van ni durmiendo.'},
 {t:'Ir solamente al asado de fin de curso',f:{an:9,ves:5},r:'Aprendiste más ahí que en todo el año, según vos.'}]},
{id:'vet3',q:'La última pretemporada',e:[34,45],u:1,es:'viaje',t:'Compartís la habitación con uno que nació el año en que debutaste. Te pregunta cómo era jugar sin VAR. Le decís que era más corto.',o:[
 {t:'Contarle historias hasta tarde',f:{ves:12,an:10,en:-5},r:'Se duerme en la mejor parte. Se la terminás igual, bajito.'},
 {t:'Preguntarle cosas vos',f:{ves:9,cab:.5,an:5},r:'Te muestra una aplicación, un baile y una gambeta. La gambeta te sirve.'}]},
{id:'vet4',q:'Un nene no te reconoce',e:[33,45],u:1,es:'calle',t:'En la plaza hay un partido y falta uno. "Señor, ¿usted juega?" Señor. Te lo dice sin maldad.',o:[
 {t:'Jugar',f:{an:17,en:-6,ami:6},r:'La tocás a un toque, siempre al que está solo. "Juega bien el señor", dice uno. Es la mejor crítica de tu carrera.'},
 {t:'Ser el arquero',f:{an:13,ami:7},r:'Te hacen siete. El último, de caño. Le preguntás el nombre y lo anotás.'}]},
// Europa
{id:'euasado',eu:1,q:'La parrilla en el balcón',e:[17,40],u:1,es:'ciudad',t:'Conseguiste carbón, conseguiste carne y prendiste el fuego en el balcón. A los diez minutos suena el timbre. Son los bomberos.',o:[
 {t:'Invitarlos',f:{cer:14,ves:4,an:9},r:'Son cinco. Se sacan los cascos. Uno pregunta si hay más chorizo y qué es el chimichurri.'},
 {t:'Pedir perdón y apagar todo',f:{idi:9,an:-4,pl:-30},r:'Aprendés cómo se dice "multa". También, cómo se dice "qué lástima, olía muy bien".'}]},
{id:'eunieve',eu:1,q:'Navidad con nieve',e:[17,40],u:1,es:'ciudad',t:'Es 24 de diciembre y hay un metro de nieve. Allá están en ojotas, con ventilador y vitel toné.',o:[
 {t:'Cocinar vitel toné para el plantel',f:{ves:12,cer:9,en:-6},r:'Nadie entiende qué es. Repiten todos.'},
 {t:'Pagarle el pasaje a tu familia',f:{pl:-1500,fam:22,cer:28,an:14},r:'Bajan del avión con ropa de verano, una valija de comida y cara de haber llegado a la Luna.'},
 {t:'Jugar un picado en la nieve',f:{an:11,ves:6,en:-8},r:'La pelota es naranja y desaparece igual. Ganan los que encuentran más.'}]},
{id:'euapellido',eu:1,q:'Dicen mal tu apellido',e:[17,40],u:1,es:'cancha',t:'El locutor del estadio lo pronuncia de una forma nueva cada partido. Hoy sonó a marca de yogur.',o:[
 {t:'Ir a la cabina y enseñarle',f:{idi:8,hin:7,an:5},r:'Practican veinte minutos. El domingo le sale perfecto y el estadio aplaude al locutor.'},
 {t:'Adoptar el nuevo',f:{ves:10,hin:5,an:4},r:'Lo ponen en el casillero. Tu familia lo usa cuando te quiere retar.'}]},
{id:'eubarrio',eu:1,q:'Un bar argentino',e:[17,40],es:'ciudad',c:s=>s.cer<65,t:'Está en un sótano, a cuatro trenes de distancia. Hay truco, empanadas y un señor que llora con todos los tangos.',o:[
 {t:'Ir todos los jueves',f:{cer:17,an:9,en:-6,idi:-3},r:'A la tercera vez ya tenés vaso propio. A la cuarta, deudas de truco.'},
 {t:'Llevar a tus compañeros',f:{cer:9,ves:13},r:'El lateral noruego canta falta envido con dos cuatros. Se lo aceptan.'}]},
{id:'eubanco',eu:1,q:'Acá sos uno más',e:[17,34],es:'club',c:s=>s.cf<50,t:'Allá te paraban por la calle. Acá el guardia del predio te pide el documento. Todos los días. Es el mismo guardia.',o:[
 {t:'Pedirle al DT una oportunidad',f:{reto:'dt',idi:3},r:'Preparás la frase tres días. Te sale mal y te la entiende igual.'},
 {t:'Hacerte amigo del guardia',f:{cer:9,idi:11,an:6},r:'Se llama igual que tu abuelo. Te sigue pidiendo el documento, pero ahora te muestra fotos de sus nietos.'}]},
{id:'euhincha',eu:1,q:'Doce mil kilómetros',e:[18,40],u:1,es:'cancha',t:'Hay una bandera de tu barrio en la tribuna. La trajo un tipo que vendió la moto para viajar a verte. No avisó.',o:[
 {t:'Prometerle un gol',f:{reto:'hincha',cer:8},r:'Te señala la bandera, después el arco. No hace falta que traduzcan nada.'},
 {t:'Llevarlo a comer con vos',f:{cer:18,ami:14,an:11},r:'Te cuenta todo: quién se casó, quién se mudó, quién sigue debiendo en el kiosco.'}]},
{id:'eutaxi',eu:1,q:'El taxista opina',e:[17,40],es:'ciudad',t:'No te reconoció. Te explica durante veinte minutos por qué el argentino nuevo del equipo no sirve.',o:[
 {t:'Darle la razón en todo',f:{an:9,idi:7},r:'"Además es feo", agregás. Al bajar ve tu nombre en la tarjeta. Se tapa la cara con la gorra.'},
 {t:'Dejarle dos entradas de propina',f:{hin:8,an:6},r:'El domingo está ahí, con un cartel: "PERDÓN". Con una falta de ortografía.'}]}
);
for(const i of['mo_debut','mo_cien','mo_tres','mo_roja','mo_ex','mo_vuelta','mo_penales','mo_goleada','mo_racha','mo_quitar','juli3','juli4','cholo3','potre3','timba1','timba2','timba2b','timba3','flia2','flia3','flia4','lola1','lola2','lola3','dtno1','dtno2','docu1','docu2','here1','here2','here2b','hospital','apuesta3','cabala','perro','ganas','redessal','mano','sonambulo','carta','sueldo1','botinera','tatuaje','doping','silban','cambio','himno','grupop','duoboda','rivsocio','rivguerra','vet1','vet2','vet3','amor2'])EU_OK.add(i);
