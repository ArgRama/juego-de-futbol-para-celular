// Historias largas: lo que decidís hoy vuelve años después. 'ag' agenda la continuación (id, fechas).
// solo:1 = no sale por sorteo, únicamente cuando la agenda otra. adu amistad, qui química, riv relación con el rival.
EVENTOS.push(
// --- tu amigo ---
{id:'duo1',q:'La pared',e:[14,30],u:1,es:'cancha',c:conDuo,t:'{duo} te propone algo: cada vez que la toque uno, el otro pica sin mirar. "Si lo hacemos mil veces, no nos para nadie."',o:[
 {t:'Hacerlo mil veces',f:{en:-18,qui:16,adu:8,ag:['duo2',22]},r:'Cuentan en voz alta. En la ochocientos se ríen tanto que pierden la cuenta y arrancan de nuevo.'},
 {t:'"Con cien alcanza"',f:{en:-6,qui:6,ag:['duo2',22]},r:'Cien. Bien hechas. Se va pateando una piedra.'}]},
{id:'duo2',q:'Vinieron a ver a uno solo',e:[14,40],u:1,solo:1,es:'club',c:conDuo,t:'Hay un señor con planilla en la platea. El coordinador te lo dice bajito: vino por vos. {duo} todavía no sabe.',o:[
 {t:'Contárselo y jugar para los dos',f:{adu:14,qui:8,an:4,ag:['duo3',34]},r:'"Entonces hoy te la doy todas", dice. El señor se va con dos nombres anotados.'},
 {t:'Callarte',f:{adu:-14,cf:4,ag:['duo3b',30]},r:'Se entera el martes, por otro. No te dice nada. Eso es lo raro.'}]},
{id:'duo3',q:'La rodilla de {duo}',e:[15,40],u:1,solo:1,es:'club',c:conDuo,t:'Se tira al piso sin que nadie lo toque. En la ambulancia te aprieta la mano y pregunta si va a volver.',o:[
 {t:'Ir todos los días a la rehabilitación',f:{adu:22,qui:6,en:-14,cab:.6,ag:['duo4',45]},r:'Le contás los ejercicios en voz alta. Al tercer mes trota. Al cuarto te tira un caño en el pasillo.'},
 {t:'Dedicarle un gol',f:{adu:9,an:6,ag:['duo4',45]},r:'Mostrás una camiseta con su número. La foto la tiene en la mesa de luz.'},
 {t:'Mandarle mensajes, cuando te acordás',f:{adu:-12},r:'"Visto". "Visto". Un día deja de contestar.'}]},
{id:'duo3b',q:'"Me lo hubieras dicho"',e:[15,40],u:1,solo:1,es:'cancha',c:conDuo,t:'{duo} no te la pasa hace dos partidos. Todo el mundo lo nota.',o:[
 {t:'Pedirle perdón delante de todos',f:{adu:18,qui:6,ves:4,ag:['duo4',45]},r:'Silencio. "Sos un boludo", te dice, y te abraza.'},
 {t:'Hablarlo a solas',f:{adu:11,ag:['duo4',45]},r:'Caminan hasta la parada. No arreglan todo. Arreglan lo importante.'},
 {t:'Hacer como si nada',f:{adu:-12,qui:-14},r:'Ahora son dos los que hacen como si nada.'}]},
{id:'duo4',q:'Nos quieren separar',e:[17,40],u:1,solo:1,es:'prensa',c:conDuo,t:'Otro club ofrece plata por {duo}. Mucha. Él te mira a vos antes de contestar.',o:[
 {t:'"Andá, no lo dudes"',f:{adu:18,an:-9,cab:1,sep:'x'},r:'Se va con la valija que le prestó tu familia. En el aeropuerto te dice: "Guardame el lugar".'},
 {t:'Pedirle que se quede',f:{adu:4,qui:10,ag:['duo5',50]},p:.7,r:'"Los dos o ninguno." El club le mejora el contrato.',m:'Se queda, pero algo se rompe: ese tren no vuelve a pasar.',mf:{adu:-12,qui:-4}},
 {t:'Dejar que decida solo',f:{adu:8,ag:['duo5',50]},r:'Lo piensa una semana. Se queda. "Allá no estás vos."'}]},
{id:'duo5',q:'Un tatuaje',e:[18,40],u:1,solo:1,c:conDuo,t:'{duo} quiere tatuarse la fecha en que se conocieron. En realidad, quiere que se la tatúen los dos.',o:[
 {t:'Tatuártela',f:{adu:16,qui:8,pl:-40},r:'Duele más de lo que dicen. Quedó un poco torcida. Es perfecta.'},
 {t:'"Ni loco"',f:{adu:2,an:3},r:'Se la hace él. Con un error de un día.'}]},
{id:'duocelos',q:'El otro diez',e:[16,34],es:'cancha',c:s=>conDuo(s)&&s.duo.am<70,t:'El diario pone la foto de {duo} en la tapa. A vos te nombran en el octavo párrafo.',o:[
 {t:'Mandarle la foto con una cargada',f:{adu:10,an:2},r:'Te contesta con un audio de un minuto. Son todas risas.'},
 {t:'Entrenar el doble',f:{en:-16,def:.7,adu:-3},r:'Él se queda también. No hacía falta explicarle.'},
 {t:'Quejarte en el vestuario',f:{adu:-13,ves:-5},r:'Las paredes escuchan. Y cuentan.'}]},
{id:'duofamilia',q:'Navidad en lo de {duo}',e:[14,24],u:1,es:'casa',c:conDuo,t:'En su casa hay lugar para uno más. En la tuya también. La mesa es larga si la juntan.',o:[
 {t:'Juntar las dos familias',f:{adu:15,fam:8,an:9},r:'Tablones en la vereda. Tu familia y la suya ya se mandan recetas.'},
 {t:'Pasarla en tu casa',f:{fam:9,adu:-2},r:'A las doce te llama. Gritan los dos al mismo tiempo.'}]},
// --- el rival ---
{id:'riv1',q:'Hay uno que juega de lo tuyo',e:[14,22],u:1,es:'cancha',c:rivalAca,t:'{riv} tiene tu edad, tu puesto y el mejor lugar del vestuario. "Mirá que de acá sale uno solo", te dice atándose los botines.',o:[
 {t:'"Entonces va a ser lindo"',f:{riv:8,an:5,ag:['riv2',14]},r:'Se ríe. Por primera vez alguien te mira como a un par.'},
 {t:'"Andá buscando club"',f:{riv:-18,an:7,ag:['riv2',14]},r:'El vestuario hace "uuuh". Desde hoy cada práctica es una final.'},
 {t:'No contestarle',f:{cab:.6,ag:['riv2',14]},r:'Te cambiás en silencio. Él esperaba algo. Eso también es una respuesta.'}]},
{id:'riv2',q:'El codo de {riv}',e:[14,30],u:1,solo:1,es:'cancha',c:rivalAca,t:'Último reducido del viernes. Los dos saben que mañana juega uno. Te pone el codo en las costillas y el DT no lo ve.',o:[
 {t:'Devolvérselo',f:{riv:-20,cf:-5,an:4,ag:['riv3a',30]},r:'Terminan los dos en el piso y los dos afuera del reducido.'},
 {t:'Pedírsela y encararlo',f:{cf:6,riv:-6,an:6,ag:['riv3a',30]},p:.5,r:'Lo pasás dos veces. A la segunda ya no pone el codo.',m:'Te la saca limpita y te ayuda a levantarte, que es peor.',mf:{an:-6,riv:4,ag:['riv3a',30]}},
 {t:'Aguantártela y hablarlo después',f:{riv:20,cab:.7,ag:['riv3b',30]},r:'"Mi viejo dice que si no juego, vuelvo a laburar con él", te cuenta. No era con vos.'}]},
{id:'riv3a',q:'Lo que dijo de vos',e:[15,34],u:1,solo:1,es:'prensa',t:'En una radio partidaria le preguntan a {riv} por vos. "Es bueno para la foto", contesta.',o:[
 {t:'Contestarle por la misma radio',f:{riv:-20,hin:5,cf:-4,ag:['riv4',45]},r:'Ya son un clásico ustedes dos. A la gente le encanta.'},
 {t:'Contestarle en la cancha',f:{an:6,cab:.8,ag:['riv4',45]},r:'Recortás la nota y la pegás adentro del casillero.'}]},
{id:'riv3b',q:'{riv} necesita algo',e:[15,34],u:1,solo:1,es:'casa',t:'Te llama a la noche. El padre se quedó sin trabajo y no tiene para viajar a entrenar. Te lo cuenta a vos, justo a vos.',o:[
 {t:'Prestarle plata',f:{pl:-25,riv:26,cab:.6,ag:['riv4b',45]},r:'Te la devuelve en monedas, dos meses después. Contada.'},
 {t:'Avisarle al coordinador',f:{riv:14,cf:4,ag:['riv4b',45]},r:'El club le consigue la pensión. Nunca supo que fuiste vos. O sí.'},
 {t:'"No puedo ayudarte"',f:{riv:-16,an:-7,ag:['riv4',45]},r:'Es verdad a medias. Los dos lo saben.'}]},
{id:'riv4',q:'Frente a frente',e:[17,40],u:1,solo:1,es:'club',t:'Te cruzás con {riv} en un pasillo, después de años de decirse cosas por los diarios. No hay cámaras.',o:[
 {t:'Darle la mano',f:{riv:30,cab:1,an:4},r:'"Sin vos no llegaba a ningún lado", dice. "Yo tampoco", y es cierto.'},
 {t:'Pasar de largo',f:{riv:-8,an:4},r:'Los pasos suenan un rato. Van a seguir así hasta el último partido.'}]},
{id:'riv4b',q:'La camiseta de {riv}',e:[17,40],u:1,solo:1,es:'cancha',t:'Después de un partido te busca entre todos. Quiere cambiar la camiseta. La tuya, no otra.',o:[
 {t:'Cambiarla',f:{riv:18,an:9,hin:2},r:'La colgás en tu pieza. Él colgó la tuya. Lo sabés porque su hermano subió la foto.'},
 {t:'Invitarlo a comer a tu casa',f:{riv:24,fam:4,an:8},r:'Come tres platos. Tu familia lo adopta en la segunda porción.'}]},
// --- las consecuencias ---
{id:'trucho3',q:'Una llamada del exterior',e:[17,30],u:1,solo:1,es:'prensa',c:s=>s.flags.trucho,t:'Un club te quería de verdad. Se cayó: hay un papel dando vueltas donde otro figura como dueño de tu pase. Tenías quince años cuando lo firmaste.',o:[
 {t:'Contarle todo a tu familia',f:{fam:12,an:-10,cab:1.2,no:'trucho'},p:.65,r:'Van juntos al sindicato con una carpeta. Tardan un mes. Queda en la nada.',m:'El juicio dura meses. Lo ganan. El club ya compró a otro.',mf:{fam:6,an:-16,pl:-120,no:'trucho'}},
 {t:'Comprarle el papel',f:{pl:-400,an:-8,no:'trucho'},r:'Lo rompés en la vereda. Es la firma de un nene.'}]},
{id:'trucho4',q:'El señor de camisa, otra vez',e:[17,30],u:1,solo:1,es:'prensa',t:'Sale en el noticiero: lo detuvieron. Tenía contratos firmados por treinta pibes. Tu familia baja el volumen y te mira.',o:[
 {t:'"Gracias por no dejarme firmar"',f:{fam:14,an:7},r:'"Comé, que se enfría", te dicen. Con la voz rara.'},
 {t:'Ofrecerte para ayudar a los otros',f:{cab:1.2,hin:4,en:-8},r:'Acompañás a dos de esos pibes a declarar. Uno es de tu barrio.'}]},
{id:'profe2',q:'Un sobre de la escuela',e:[17,28],u:1,solo:1,es:'casa',t:'La profe de literatura guardó aquel cuento. Lo mandó a un concurso sin avisarte. Salió segundo.',o:[
 {t:'Ir a buscar el premio',f:{an:11,cab:1.2,fam:6},r:'Aplauden treinta personas. Estás más nervioso que en la cancha.'},
 {t:'Pedirle que lo reciba ella',f:{an:6,cab:.6},r:'Te manda la foto. Lloró más ella que vos.'}]},
{id:'companero2',q:'Una cara conocida',e:[17,34],u:1,solo:1,es:'viaje',t:'El que maneja el micro de la delegación es aquel compañero que quedó libre. Todavía tenés sus canilleras.',o:[
 {t:'Viajar adelante con él',f:{an:9,cab:1,ves:3},r:'Se ríen seis horas seguidas. Al bajar te dice: "Jugá por los dos".'},
 {t:'Devolverle las canilleras',f:{an:6,cab:.8},r:'Las cuelga del espejo. "Ahora sí que llegué a Primera."'}]},
{id:'canchita2',q:'El pibe de la canchita',e:[20,38],u:1,solo:1,es:'cancha',t:'En la Novena hay uno nuevo que la rompe. Te cuentan que aprendió en la canchita que armaste en el barrio.',o:[
 {t:'Regalarle tus primeros botines',f:{an:13,ami:8,hin:4},r:'Los mira como si fueran de oro. Están pegados con cemento de contacto.'},
 {t:'Quedarte a verlo entrenar',f:{an:9,cab:.8},r:'Encara siempre para el mismo lado. Como vos a esa edad.'}]},
{id:'promesa2',q:'Lo que prometiste',e:[18,34],u:1,solo:1,es:'casa',c:s=>!s.tiene.casa,t:'Tu familia nunca te lo reclamó. Pero hoy llovió y otra vez pusieron baldes en el pasillo.',o:[
 {t:'Arreglar el techo ya',f:{pl:-160,fam:16,an:6},r:'Subís vos con el techista. A la noche llueve y no pasa nada. Nada de nada.'},
 {t:'"Falta poco, en serio"',f:{fam:-3,an:-4,cab:.6},r:'"Ya sé", te dicen. Y corren un balde con el pie.'}]},
{id:'chino1',q:'El Chino',e:[15,17],u:1,t:'Tu amigo de toda la vida anda en una moto que no es suya. "Te llevo a entrenar", dice. Llegás tarde si no.',o:[
 {t:'Subirte',f:{ami:8,cf:2,ag:['chino2a',34]},p:.6,r:'Llegás a tiempo. Te quedás pensando en la patente tapada.',m:'Los paran a cuatro cuadras. Tu familia te busca en la comisaría.',mf:{fam:-16,cf:-9,an:-10,ag:['chino2a',34]}},
 {t:'Decirle que baje él',f:{ami:-4,cf:-3,cab:.8,ag:['chino2b',34]},r:'Caminan juntos, los dos tarde. "Vos porque tenés algo", te dice. No sabés qué contestar.'}]},
{id:'chino2a',q:'El Chino cayó',e:[17,30],u:1,solo:1,t:'Lo agarraron en un robo. La madre te pide que vayas a verlo. El club te pide que no te acerques.',o:[
 {t:'Ir igual',f:{ami:14,cf:-7,cab:1,ag:['chino3',50]},r:'"Subiste a la moto conmigo", dice. "Podrías ser vos." Los dos lo piensan.'},
 {t:'Pagarle un abogado, en secreto',f:{pl:-90,ami:9,ag:['chino3',50]},r:'Sale antes. Nadie le cuenta quién pagó. Él lo adivina.'},
 {t:'Hacerle caso al club',f:{cf:4,ami:-18,an:-9},r:'La madre te saluda igual cuando te cruza. Eso es lo que no te deja dormir.'}]},
{id:'chino2b',q:'El Chino consiguió algo',e:[17,30],u:1,solo:1,t:'Te espera en la puerta del club con ropa de trabajo. "Vendí la moto. Bueno, la devolví." Entró en un taller.',o:[
 {t:'Llevarlo a la cancha con vos',f:{ami:15,an:9,ag:['chino3',50]},r:'Conoce el vestuario. Saluda a todos de "usted".'},
 {t:'Celebrarlo en la esquina',f:{ami:12,an:8,en:-8,ag:['chino3',50]},r:'Dos gaseosas y el cordón de siempre. No hace falta más.'}]},
{id:'chino3',q:'El cumpleaños del Chino',e:[20,38],u:1,solo:1,t:'Le ponen tu nombre al hijo. Te enterás porque te llega una foto de un bebé con una camiseta enorme.',o:[
 {t:'Aceptar ser el padrino',f:{ami:18,an:12,fam:4},r:'Se te duerme en el brazo. No te movés en dos horas.'}]},
{id:'relesion',q:'El sustituto',e:[17,32],es:'club',c:s=>s.les>1,t:'Mientras estás lesionado, el que entró en tu lugar metió dos goles.',o:[
 {t:'Felicitarlo',f:{ves:8,cab:.7},r:'"Tranqui, el puesto es tuyo", dice. No lo dice en serio. Lo agradecés igual.'},
 {t:'Apurar la vuelta',f:{cf:5,en:-12},p:.45,r:'El médico firma con mala cara. Volvés entero.',m:'Volvés antes de tiempo y te volvés a romper.',mf:{les:4,an:-12}}]}
);
