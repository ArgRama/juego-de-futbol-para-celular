// Historias. Efectos: en energía, an ánimo, cf confianza DT, pl plata (miles), esc escuela,
// fam familia, ami amigos, ves vestuario, par pareja, hin hinchada, les fechas lesionado, atributos, si/no = marcas.
// p = probabilidad de que salga bien; si falla se usa m (texto) y mf (efectos).
const EVENTOS = [
{id:'bondi',q:'Paro de colectivos',e:[14,17],t:'Son las seis de la mañana y no pasa ningún bondi. El entrenamiento arranca a las ocho y el predio queda a doce kilómetros.',o:[
 {t:'Ir trotando',f:{en:-22,cf:7,fis:.6},r:'Llegás empapado y diez minutos tarde. El profe te mira las zapatillas y no dice nada. Ese día te anota.'},
 {t:'Pedirle plata a tu familia para un remís',f:{pl:-9,fam:-4,cf:1},r:'Llegás a horario. A la noche, en casa, se cena mate cocido.'},
 {t:'Avisar que no podés ir',f:{cf:-7,en:8},r:'"Los demás vinieron", te contestan por WhatsApp.'}]},
{id:'botinrota',q:'Se te abrió el botín',e:[14,17],c:s=>!s.tiene.bot1,t:'La suela del derecho quedó colgando en el medio de la práctica. No hay plata para otros.',o:[
 {t:'Pegarlos con cemento de contacto',f:{an:-3,cf:1},p:.6,r:'Aguantan. Olés a pegamento, y aguantan.',m:'Se abren de nuevo y te doblás el tobillo.',mf:{les:1,an:-7}},
 {t:'Pedirle unos prestados a un compañero',f:{ves:5},r:'Te quedan un número grandes. Con dos pares de medias, son perfectos.'},
 {t:'Comprar unos usados fiados',f:{pl:-25,si:'deuda'},r:'El de la feria te los deja en cuotas. "Me pagás cuando seas famoso".'}]},
{id:'prueba',q:'Tres pruebas en una semana',e:[14,17],c:s=>s.esc<62,t:'Matemática, historia y lengua. La preceptora te avisa: si te llevás otra, llama al club.',o:[
 {t:'Quedarte estudiando de noche',f:{esc:15,en:-18},r:'Un seis, un siete y un cuatro. Alcanza.'},
 {t:'Copiarte',f:{esc:9},p:.5,r:'Zafaste. Esta vez.',m:'Te sacan la hoja delante de todos y llaman a tu casa.',mf:{esc:-12,fam:-8,cf:-4}},
 {t:'Que sea lo que Dios quiera',f:{esc:-13,en:5},r:'No quiso.'}]},
{id:'esquina',q:'La esquina',e:[15,22],t:'Sábado a la noche. Los pibes del barrio pasan a buscarte: "Dale, un rato, no te hagás la estrella". Mañana jugás a las nueve.',o:[
 {t:'Ir un rato y volver temprano',f:{ami:7,en:-9,an:4},p:.6,r:'A las once y media estás en la cama. Nadie se ofendió.',m:'"Un rato" fueron las cuatro de la mañana.',mf:{ami:8,en:-34,cf:-5}},
 {t:'Quedarte en casa',f:{ami:-8,en:8,cab:.5},r:'Escuchás la música desde tu pieza hasta tarde.'},
 {t:'Invitarlos a verte jugar',f:{ami:4,an:5},p:.55,r:'Vinieron cuatro, con un bombo. Fue un papelón hermoso.',m:'Dijeron que sí. No fue nadie.',mf:{an:-6}}]},
{id:'viejolab',q:'Se cortó el laburo',e:[14,19],c:s=>s.pl<400,t:'En tu casa hay una silla vacía a la hora de comer: se quedaron sin una entrada de plata. Nadie te pide nada. Eso es lo peor.',o:[
 {t:'Trabajar unas semanas en la verdulería',f:{pl:38,en:-28,fam:9,cf:-3},r:'Arrancás a las cuatro de la mañana en el mercado. Después entrenás igual.'},
 {t:'Vender tu celular',f:{pl:55,ami:-5,fam:6,an:-4},r:'Lo dejás en la mesa hecho billetes. Tu familia no sabe qué decir.'},
 {t:'Decirles que vas a llegar y los vas a sacar de ahí',f:{fam:4,an:4,cab:.6,si:'promesa',ag:['promesa2',60]},r:'Se hace un silencio. "Primero terminá la escuela", te dicen. Pero se les iluminó la cara.'}]},
{id:'reprep',q:'Un señor de camisa',e:[15,18],u:1,t:'Te espera a la salida del predio con el auto en marcha. Dice que es representante, que te vio, que tiene "contactos en Europa". Trae un papel y botines nuevos.',o:[
 {t:'Firmar ahí mismo',f:{pl:120,an:8,si:'trucho',fam:-8,ag:['trucho3',40]},r:'Te llevás los botines y una copia que no se entiende. Tu familia se entera por otro.'},
 {t:'Decirle que hable con tu familia',f:{fam:9,cab:.8,ag:['trucho4',38]},r:'"Claro, claro." Nunca llamó. Eso ya te dice todo.'},
 {t:'Consultarlo con el coordinador del club',f:{cf:6},r:'El coordinador lee el papel y lo rompe. "Te quedabas atado diez años, nene."'}]},
{id:'trucho2',q:'La letra chica',e:[16,24],u:1,c:s=>s.flags.trucho,t:'Aquel papel que firmaste aparece otra vez. El tipo reclama la mitad de todo lo que ganes y amenaza con ir a juicio.',o:[
 {t:'Pagarle para que desaparezca',f:{pl:-260,an:-6,no:'trucho'},r:'Lección cara. Muy cara.'},
 {t:'Ir al sindicato de futbolistas',f:{en:-10,cab:1.2,no:'trucho'},p:.7,r:'El abogado ni se despeina: eras menor, el papel no vale nada.',m:'Se resuelve, después de meses de trámites y noches sin dormir.',mf:{an:-14,cf:-6,no:'trucho'}}]},
{id:'companero',q:'Lo dejaron libre',e:[14,19],t:'Tu compañero de cuarto en los viajes vacía el casillero en silencio. Lo dejaron libre. Tenía el mismo sueño que vos.',o:[
 {t:'Acompañarlo a la parada',f:{ves:6,an:-5,cab:.7,ag:['companero2',48]},r:'No hablan en todo el camino. Antes de subir te regala las canilleras.'},
 {t:'No decir nada',f:{an:-4,ves:-3},r:'Al otro día su lugar lo ocupa otro. Así de rápido.'},
 {t:'Hablar con el DT por él',f:{cf:-3,ves:9},r:'"No es tu tema", te cortan. Pero el vestuario se enteró.'}]},
{id:'pelea',q:'Te buscan en la práctica',e:[14,26],t:'El 2 te viene pegando desde el lunes. En la última te deja el tobillo marcado y se ríe.',o:[
 {t:'Pedírsela otra vez y tirarle un caño',f:{an:8,cf:4,ves:-2},p:.45,r:'Le pasa limpita entre las piernas. Hasta el DT se da vuelta para que no lo vean reírse.',m:'Te lee la intención y te levanta por el aire.',mf:{an:-6,en:-10}},
 {t:'Contestarle con una piña',f:{cf:-14,ves:-8,an:2},r:'Los separan entre cinco. Te mandan a correr solo toda la semana.'},
 {t:'Levantarte y seguir',f:{cab:.9,cf:3},r:'Después de la ducha te tira una botella de agua. "Te la bancás, pibe."'}]},
{id:'rivalpuesto',q:'Llegó otro para tu puesto',e:[14,30],c:s=>s.cf>38&&!rivalAca(s),t:s=>`El club fichó a ${s.comp}. Juega donde jugás vos, y todos dicen que es una joya.`,o:[
 {t:'Entrenar doble turno',f:{en:-22,cf:7,fis:.6},r:'Cuando él llega, vos ya estás. Cuando se va, seguís.'},
 {t:'Hacerte amigo',f:{ves:8,cf:1},r:'Resulta que es buen pibe y también extraña su casa.'},
 {t:'Quejarte con el DT',f:{cf:-9},r:'"Acá juega el que está mejor. ¿Vos estás mejor?"'}]},
{id:'abuelo',q:'Llamada a la madrugada',e:[15,24],u:1,t:'Internaron a tu abuelo, el que te llevó por primera vez a la cancha. El partido es mañana.',o:[
 {t:'Pasar la noche en el hospital',f:{fam:14,en:-24,an:-4},r:'Te aprieta la mano. "¿Mañana jugás? Entonces, ¿qué hacés acá?" Se pone bien a la semana.'},
 {t:'Jugar y dedicárselo',f:{fam:3,an:6,cab:.8},r:'Lo ponen en la radio de la enfermera. Lo escucha entero.'},
 {t:'No decirle nada a nadie',f:{an:-13,fam:-7},r:'Jugás con la cabeza en otro lado. Se nota.'}]},
{id:'video',q:'Un video tuyo se hizo viral',e:[15,22],t:'Una gambeta tuya en el potrero junta doscientas mil reproducciones. Te escribe gente que no conocés.',o:[
 {t:'Subir más videos todos los días',f:{hin:7,an:7,cf:-7,ves:-5},r:'El DT te muestra el celular: "¿Vos querés jugar o querés seguidores?"'},
 {t:'Agradecer y dejar el teléfono',f:{hin:3,cab:.8,cf:2},r:'A la semana ya están hablando de otro. Vos seguís.'}]},
{id:'apuestas',q:'"Es solo una amarilla"',e:[17,30],u:1,c:s=>s.cat>=5,t:'Un conocido del barrio te ofrece mucha plata por hacerte amonestar antes del minuto veinte. "Nadie sale lastimado."',o:[
 {t:'Aceptar',f:{pl:900,an:-10,si:'apuesta'},r:'La plata llega en efectivo. Esa noche no dormís.'},
 {t:'Decirle que no',f:{ami:-7,cab:1.2},r:'"Te olvidaste de dónde saliste." No. Justamente por eso.'},
 {t:'Denunciarlo en el club',f:{cf:8,ami:-14,cab:1},r:'El club te protege. En el barrio, algunos dejan de saludarte.'}]},
{id:'apuestas2',q:'El tribunal te cita',e:[17,34],u:1,c:s=>s.flags.apuesta,t:'Tienen los movimientos y los mensajes. Todo.',o:[
 {t:'Decir la verdad',f:{les:4,cf:-16,hin:-14,pl:-900,no:'apuesta'},r:'Te suspenden varias fechas. Te pudo haber costado la carrera.'},
 {t:'Negarlo',f:{no:'apuesta',an:-8},p:.25,r:'No pueden probarlo. Vos sí sabés.',m:'Te muestran las capturas. Una sanción larguísima, y tu nombre en todos los diarios.',mf:{les:8,cf:-28,hin:-28,no:'apuesta'}}]},
{id:'dolor',q:'Un pinchazo',e:[15,34],c:s=>!s.les,t:'Sentís un tironcito atrás del muslo. El partido es en dos días y sabés lo que cuesta volver a entrar.',o:[
 {t:'Avisar al médico',f:{cf:-1,en:14,les:1},r:'Una fecha afuera. "Hiciste bien. Si te rompías eran dos meses."'},
 {t:'Callarte y jugar',f:{cf:3},p:.5,r:'Aguantaste. Nadie se enteró nunca.',m:'A los diez minutos se corta. Se escucha y todo.',mf:{les:5,an:-16}}]},
{id:'periodista',q:'Te ponen un micrófono',e:[17,34],c:s=>s.cat>=6,t:'"¿Es cierto que no estás conforme con los minutos que te dan?"',o:[
 {t:'"El que decide es el técnico"',f:{cf:4,hin:1},r:'Respuesta de manual. En el club la agradecen.'},
 {t:'"Yo estoy para jugar siempre"',f:{hin:7,cf:-8,an:4},r:'Título en todos los portales. El DT lee los portales.'},
 {t:'Mandarle un saludo al barrio',f:{ami:9,fam:5,hin:3},r:'Lo pasan en el kiosco de la esquina toda la semana.'}]},
{id:'expectativa',q:'"Yo a tu edad…"',e:[14,19],c:s=>s.origen==='ex',t:'Tu viejo te corrige el partido entero en la mesa. Cada pelota. Tu comida se enfría.',o:[
 {t:'Escucharlo',f:{pas:.7,def:.6,an:-7,fam:3},r:'Duele. Y tiene razón en casi todo.'},
 {t:'"Esta es mi carrera, no la tuya"',f:{fam:-9,an:5,cab:.8},r:'Se levanta de la mesa. Dos días después te deja los botines lustrados en la puerta.'}]},
{id:'profe',q:'La profe de literatura',e:[14,17],u:1,t:'"Escribís bien. ¿Qué vas a hacer si lo del fútbol no sale?" No lo dice con mala leche.',o:[
 {t:'"Va a salir"',f:{an:5,esc:-2},r:'Sonríe. "Ojalá. Igual traeme el cuento el jueves."'},
 {t:'Pedirle ayuda para no quedar libre',f:{esc:17,cab:.7,ag:['profe2',45]},r:'Te arma un cuadernillo para los viajes en micro. Lo usás más de lo que admitirías.'}]},
{id:'micro',q:'Catorce horas de micro',e:[14,21],t:'Partido en el interior. El aire no anda y alguien puso cumbia en el fondo.',o:[
 {t:'Dormir como se pueda',f:{en:4},r:'Llegás torcido. Descansado, no tanto.'},
 {t:'Prenderte al truco',f:{ves:9,en:-7},r:'Ganan con un cuatro de copas y la cara más seria del mundo.'},
 {t:'Sentarte adelante con el cuerpo técnico',f:{cf:6,ves:-5,pas:.4},r:'Te explican cómo presiona el rival. Atrás te gritan "alcahuete".'}]},
{id:'hambre',q:'La vianda',e:[14,16],c:s=>s.pl<35,t:'A tus compañeros les cocinan fideos con carne antes de entrenar. Vos desayunaste mate con pan. Te estás mareando.',o:[
 {t:'Contárselo al cocinero del predio',f:{en:16,cab:.4,cf:1},r:'Desde ese día siempre hay un plato de más "que sobró".'},
 {t:'Disimular',f:{en:-15,an:-6},r:'Terminás la práctica viendo puntitos.'}]},
{id:'robo',q:'Te robaron los botines',e:[14,19],t:'Dos en moto, a tres cuadras de tu casa. Uno te reconoció y bajó la mirada.',o:[
 {t:'Ir a buscarlo y hablarle',f:{ami:7},p:.5,r:'Los botines aparecen en una bolsa colgada de tu puerta. Nadie dice nada.',m:'Fue mala idea. Volvés sin botines y con un golpe en la cara.',mf:{an:-9,en:-14,pl:-14}},
 {t:'Dejarlo pasar',f:{pl:-22,an:-7},r:'Otra vez a juntar mango por mango.'},
 {t:'Contarlo en el vestuario',f:{ves:8,an:3},r:'Al otro día hay un par en tu casillero. Pusieron entre todos.'}]},
{id:'banca',q:'Tres semanas mirando desde afuera',e:[14,34],c:s=>s.cf<36,t:'El DT pasa la lista y otra vez no te mira.',o:[
 {t:'Preguntarle qué te falta',f:{cf:8,cab:.5},p:.7,r:'"Que hagas en el partido lo que hacés cuando nadie mira." Al menos sabe que existís.',m:'"Ahora no, pibe." La puerta se cierra.',mf:{an:-7}},
 {t:'Quedarte a entrenar solo',f:{en:-18,cf:6,def:.7},r:'El utilero te deja las luces prendidas veinte minutos más.'},
 {t:'Pensar en largar todo',f:{an:-11,en:10},r:'Caminás hasta tu casa con los botines en la mano.'}]},
{id:'nene',q:'Un nene te pide la camiseta',e:[17,34],c:s=>s.cat>=6,t:'Tiene siete años y una igual a la que tenías vos: con el número pintado con fibrón.',o:[
 {t:'Dársela',f:{hin:6,an:9,pl:-15},r:'Se la pone ahí mismo. Le llega a las rodillas.'},
 {t:'Firmarle la suya y seguir',f:{hin:2,an:3},r:'"Que no se lave nunca", le dice a la madre.'}]},
{id:'primo',q:'Todos son tus primos',e:[18,34],c:s=>s.pl>1500,t:'Desde que cobrás aparecieron parientes, socios y amigos de la infancia. Hoy uno te propone poner una parrilla.',o:[
 {t:'Poner la plata',f:{pl:-900,ami:6},p:.3,r:'Contra todo pronóstico, el asado es buenísimo y te devuelve el doble.',rf:{pl:1800},m:'A los tres meses hay un cartel de "Se alquila".',mf:{pl:-900,an:-6}},
 {t:'Decir que no',f:{ami:-6,cab:.5},r:'"Cambiaste." Puede ser.'},
 {t:'Armar la canchita del barrio',f:{pl:-700,ami:15,an:9,hin:4,ag:['canchita2',50]},r:'Arcos de verdad, con red. El primer día hay cuarenta pibes.'}]},
{id:'amor',q:'Alguien en la tribuna',e:[18,30],u:1,c:s=>!s.pareja,t:'En el cumpleaños de un amigo te ponés a hablar con alguien que no sabe nada de fútbol. Hacía meses que no te reías así.',o:[
 {t:'Invitar a Cande a tomar un helado',f:{an:11,pareja:'Cande',par:55},r:'Te pregunta qué es un offside. Se lo explicás con el servilletero.'},
 {t:'Invitar a Nico a tomar un helado',f:{an:11,pareja:'Nico',par:55},r:'Te pregunta qué es un offside. Se lo explicás con el servilletero.'},
 {t:'Ahora no es el momento',f:{cab:.6,an:-2},r:'Mañana entrenás temprano. Te vas pensando igual.'}]},
{id:'pareja1',q:'"Nunca estás"',e:[18,34],c:s=>s.pareja&&s.par<45,t:s=>`${s.pareja} te espera con la cena fría. Otra vez.`,o:[
 {t:'Pedir perdón y quedarte',f:{par:18,en:-6},r:'Hablan hasta tarde. Hacía falta.'},
 {t:'"El fútbol es así"',f:{par:-24,an:-6},r:'La puerta no se golpea. Se cierra despacio, que es peor.'}]},
{id:'dtduro',q:'Te gritó delante de todos',e:[14,24],t:'"¡Si no vas a correr, andate a tu casa!" Se quedó muda toda la cancha.',o:[
 {t:'Correr hasta no dar más',f:{en:-20,cf:9,fis:.5},r:'Al final te pone la mano en la nuca. Un segundo, nada más.'},
 {t:'Irte',f:{cf:-20,an:-6},r:'En el vestuario vacío entendés que fue un error.'},
 {t:'Mirarlo y contestarle',f:{cf:-7,ves:7,an:4},r:'Los compañeros te bancan. El DT toma nota.'}]},
{id:'seleccionjuv',q:'Un mail de la AFA',e:[15,19],u:1,c:s=>media(s)>need(s.cat,3)+3,t:'Te citan a una semana de entrenamiento con la Selección juvenil. Leés tu nombre cuatro veces.',o:[
 {t:'Ir con todo',f:{en:-20,an:17,cab:1.5,gam:.8,cf:8},r:'Tres toques, siempre a tres toques. Volvés siendo otro.'}]},
{id:'dieta',q:'La balanza',e:[15,28],t:'El nutricionista del club te muestra el número y hace una mueca.',o:[
 {t:'Cambiar la alimentación',f:{fis:.9,vel:.5,an:-3,pl:-12},r:'Le decís que no a la torta frita. Un héroe.'},
 {t:'Seguir igual',f:{cf:-4,an:3},r:'El choripán después del partido no se negocia.'}]},
{id:'barra',q:'Los pesados quieren hablar',e:[18,34],c:s=>s.cat>=7,t:'Cuatro tipos en el estacionamiento del predio. "Una colaboración para los viajes, crack."',o:[
 {t:'Darles algo para que se vayan',f:{pl:-400,an:-5},r:'Te palmean la espalda. El mes que viene van a volver.'},
 {t:'Decirles que hablen con el club',f:{hin:-5,cf:4,cab:.7},r:'Se ríen. Te tiembla la pierna hasta llegar al auto.'}]},
{id:'mudanza',q:'La pensión',e:[14,17],u:1,t:'El club te ofrece un lugar en la pensión. Cama propia, cuatro comidas y tu casa a dos colectivos.',o:[
 {t:'Aceptar',f:{si:'pension',en:15,fam:-9,ves:9,cf:4,an:-5},r:'La primera noche nadie duerme. Nadie lo dice, tampoco.'},
 {t:'Quedarte en tu casa',f:{fam:9,en:-6},r:'Una hora y media de viaje por día. Pero con el beso de las buenas noches.'}]},
{id:'juntada',q:'Asado de fin de mes',e:[16,34],t:'Lo organiza el capitán. El que no va, "no quiere al grupo".',o:[
 {t:'Ir y hacer el asado',f:{ves:12,en:-8,pl:-12},p:.7,r:'Aplauso para el asador. Desde hoy la pelota te llega más seguido.',m:'Se te arrebata la carne. No te lo van a perdonar nunca.',mf:{ves:6,an:2,en:-8}},
 {t:'Faltar',f:{ves:-9,en:9},r:'Descansaste. El lunes hay un chiste que no entendés.'}]},
];
