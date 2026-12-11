const EVENT_CONFIG = {
  titulo: "PEPEMANIA 27",
  subtitulo: "ULTIMA PEPEMANIA · LA GALA DEFINITIVA DE FIN DE AÑO",
  // Cuando cierres fecha y lugar, editás estas 3 líneas y subís el cambio:
  fecha: "VIERNES 18 DE DICIEMBRE 2026",
  hora: "A partir de las 22:00 HS",
  lugar: "UNANUE 5545 (LUGANO)",
  premioProde: "CAJA NAVIDEÑA OFICIAL PEPEMANIA 27",
  premioMayor: "PREMIO PEPÓN DE DIAMANTE",
  // Pegá acá adentro de las comillas la URL que copiaste de Google Apps Script:
  googleSheetUrl: "https://script.google.com/macros/s/AKfycbwjjCwb-0kDuMpIF8V_P_ZYR1NuWlpef06xGdaBygFKdZXpeWy4UCUZGCmywffRF4lD/exec"
};

// LISTA BLANCA DE INVITADOS (Cero colados: solo aparece quien cargues acá)
// Cargá tus ~60 invitados respetando el formato entre llaves:
const INVITADOS = [
  {
    nombre: "Franco 'Pepe' Rivera",
    rol: "PRODUCTOR",
    bajada: "Una última Pepemania."
  },
  {
    nombre: "Agustina Duarte",
    rol: "PRODUCTORA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
  },
  {
    nombre: "Alix Torio",
    rol: "MI OFICIAL DE SERVICIOS PART TIME ESPAÑOLA FAVORITA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
  },
  {
    nombre: "Angélica Marcano",
    rol: "PRODUCTORA CONSAGRADA",
    bajada: "Prohíbido consumir arroz durante el evento."
  },
  {
    nombre: "Anibal Ojeda",
    rol: "EL WAO",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
  },
  {
    nombre: "Ariana Livolsi",
    rol: "TRABAJADORA SOCIAL",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Biole Tapia",
    rol: "GUIONISTA EN COMPETENCIA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Brian Fernández",
    rol: "GURU DEL FUTBOL",
    bajada: "Ganador del prode 2026. Habilitado a usar el metegol toda la noche. Prohibido dormirse antes de las 3 am."
  },
  {
    nombre: "Brenda López",
    rol: "PERSONAJE HISTÓRICO",
    bajada: "Bancando el Pepismo antes que siquiera exista.",
    prode: false
  },
  {
    nombre: "Camila Bombig",
    rol: "OFICIAL DE VENTAS",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA."
  },
  {
    nombre: "Camila Sassano",
    rol: "TENÍA LA DATA DE LA CASA",
    bajada: "Autorizada a hacer lo que quiera toda la noche. Menos hablar mucho con hombres que no sean el cumpleañero."
  },
  {
    nombre: "Camilo Romero",
    rol: "UBER PREMIUM",
    bajada: "Obligado a llevar al cumpleañero a la casa si así lo requiere. Y me tiene que regalar el premio pepón."
  },
  {
    nombre: "Candela Soto",
    rol: "ACTRIZ TRIPLE AMENAZA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Catalina Siri",
    rol: "DIRECTORA DE FESTIVAL CLASE A",
    bajada: "Autorizada a fumar en el espacio donde quiera. Es cine."
  },
  {
    nombre: "Clara Bordoy",
    rol: "SIEMPRE PRESENTE",
    bajada: "Esta si que la tiene clara ehhh aaaaaajajajaja. Autorizada al acceso de cualquier botella de escabio a la vista."
  },
  {
    nombre: "Cula Rabanal",
    rol: "CHICA CORPORATIVA",
    bajada: "Habilitada a meter a Pepe a laburar a su empresa. Por favor Cula dale."
  },
  {
    nombre: "Delfina Carrencá",
    rol: "CABEZA DE NOVIA",
    bajada: "Obligada a traer un regalo de USA por ausentarse. Nada de One Piece porfa."
  },
  {
    nombre: "Demián López",
    rol: "PIBE SEXY",
    bajada: "Habilitado a besar indiscriminadamente al cumpleañero."
  },
  {
    nombre: "Diego Luengo",
    rol: "CHOCHO",
    bajada: "Habilitado a hacerse unas milanesas con papas. Coño."
  },
  {
    nombre: "Emilia Loscalzo",
    rol: "HOLANDESA",
    bajada: "Volve pronto Emi, la Pepemania te espera."
  },
  {
    nombre: "Emilio López",
    rol: "EL FLACO",
    bajada: "Prohíbido abandonar el establecimiento antes de las 3 AM."
  },
  {
    nombre: "Eugenia Ciapparelli",
    rol: "BURBUJERA",
    bajada: "Debe hacer un show de burbujas antes de las 4AM o será expulsada del evento."
  },
  {
    nombre: "Fátima Scerbo",
    rol: "MAYOR CONFIDENTE",
    bajada: "Pase vitalicio. Puede hacer lo que quiera."
  },
  {
    nombre: "Félix Wolff",
    rol: "EL LOBO MÁS RÁPIDO DEL OESTE",
    bajada: "Tiene porro encima. No duden.",
    prode: false
  },
  {
    nombre: "Fiorella Guzmán",
    rol: "FIOARTS",
    bajada: "Prohíbido irse antes de las 4AM. Si es necesario, puede dibujar en una mesa."
  },
  {
    nombre: "Florencia Ubiedo",
    rol: "TÉCNICA URUGUAYA",
    bajada: "Si se rompe algo durante la noche, acudir a esta persona para arreglarlo."
  },
  {
    nombre: "Franxeneize",
    rol: "VISIONARIO",
    bajada: "Autorizado a pedirle DNI a todos los presentes, así como se los pidió a Seth Rollins. Puta cabra."
  },
  {
    nombre: "Gabriel Britez",
    rol: "TÉCNICO HOT",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA."
  },
  {
    nombre: "Gabriel González Monasterios",
    rol: "MONTAJISTA HOT",
    bajada: "Prohíbido tener un debate de cine muy complejo después de la 1 AM. Porfa te pido Gabi.",
    prode: false
  },
  {
    nombre: "Gabriel Pezzuto",
    rol: "CABRA DE VENTAS",
    bajada: "Pedile que te haga su pitch de ventas. El puto GOAT de los coleccionables."
  },
  {
    nombre: "Giuliana Ceccheto",
    rol: "VENDEDORA DE SAMSUNG",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Gonzalo Mosqueda",
    rol: "FUTURO ARRENDADOR",
    bajada: "No vale por nada hasta que el departamento este bien pintado."
  },
  {
    nombre: "Guadalupe Arellano",
    rol: "MÁQUINA DEL CHAMBEO",
    bajada: "Cada hora sin hacer montoncito 🤌🏻 vale por un trago."
  },
  {
    nombre: "Iván Castro",
    rol: "KEY GRIP",
    bajada: "Tiene que si o si tirarse sus famosos pasos una vez en la noche.",
    prode: false
  },
  {
    nombre: "Jazmín Miranda",
    rol: "TÉCNICA SENSEI",
    bajada: "Le enseño al cumpleañero todo lo que sabe. Autorizada a canilla libre en lo que quiera."
  },
  {
    nombre: "Joanna Correa",
    rol: "MI OFICIAL DE SERVICIOS PART TIME ARGENTINA FAVORITA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
  },
  {
    nombre: "Juana Olmedo",
    rol: "HEREDERA DEL IMPERIO",
    bajada: "Nueva cara de ENERC Se Proyecta. Habilitada para gestionar recursos durante la noche... quería que le arme el cumple y todo no"
  },
  {
    nombre: "Julia Rueda",
    rol: "PRODUCTORA PROMESA",
    bajada: "La número uno de producción. Por eso debe producir y gestionar unas birras para el cumpleañero."
  },
  {
    nombre: "Lautaro Román",
    rol: "OFICIAL DE VENTAS",
    bajada: "Debe participar en la Steel Ball Run de escabio."
  },
  {
    nombre: "Leonardo Acuña",
    rol: "WOLFGANG AMADEUS MOZART",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
  },
  {
    nombre: "Lisandro Tapia",
    rol: "SONIDISTA GENIO",
    bajada: "Si fallan los parlantes, contactar a este genio.",
    prode: false
  },
  {
    nombre: "Lucila Laureano",
    rol: "GAFFER ESTRELLA",
    bajada: "Si fallan las luces, contactar a esta genia.",
    prode: false
  },
  {
    nombre: "Lucrecia Castro",
    rol: "GUIONISTA INFLUENCER",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Luana Lizarraga",
    rol: "LA MÁS MANIJA",
    bajada: "PREGUNTALE CADA MEDIA HORA CUANTOS TRAGOS MEZCLO EN LA NOCHE. PRECAUCIÓN EXTREMA."
  },
  {
    nombre: "Lucía Castello",
    rol: "DIRECTORA DE SONIDO",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Luciano Velázquez",
    rol: "EL QUE GRITA: DALEEEEEEEEEEEE",
    bajada: "Habilitado para poder hacer locuras... EL LOCO."
  },
  {
    nombre: "Ludmila Abril Ben",
    rol: "EGRESHADA ESTRESHADA",
    bajada: "NO le pregunten por el trabajo. Cerrando ciclos."
  },
  {
    nombre: "Macarena Correa",
    rol: "CUERVA VITALICIA",
    bajada: "La más fiel. Preguntenle si tiene porro."
  },
  {
    nombre: "Magdalena Nión",
    rol: "GYMSIS 150KG HIPTHRUST",
    bajada: "Morocha hot y soltera. Va... creo, cambia rápido el estado civil."
  },
  {
    nombre: "Malena Manzoni",
    rol: "LA GUIONISTA DE LA PEPEMANIA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Manuel Martínez Philips",
    rol: "MEJOR ADC",
    bajada: "Pase para carrearme en el LoL."
  },
  {
    nombre: "Manuel Boetto",
    rol: "EL TIPO CON ESTILO",
    bajada: "Seguramente sea el tipo más cool de la fiesta. Pedile que te explique su outfit."
  },
  {
    nombre: "Mateo Niro",
    rol: "PRODUCTOR DESARRAIGADO",
    bajada: "En España y en cualquier parte del mundo, siempre mi produ bro.",
  },
  {
    nombre: "Melanie Martínez",
    rol: "SIEMPRE PRESENTE",
    bajada: "Desde 2005 bancando el movimiento. Mi primer amiga. No le pregunten nada sobre mi pasado."
  },
  {
    nombre: "Melina Zabala",
    rol: "PRIMER BFF",
    bajada: "Si estás leyendo esto en la Pepemania 27: sos un afortunado. Melina es tan legendaria en mi vida que pocas veces nos honra con su presencia."
  },
  {
    nombre: "Micol Coria",
    rol: "DIRECTORA DE ARTE",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Nacho Colombo",
    rol: "TIMBERO",
    bajada: "Habilitado para armar un juego de azar durante la noche. Él no puede participar."
  },
  {
    nombre: "Nacho Concaro",
    rol: "DIRECTOR DE ARTE",
    bajada: "Ambientador todo terreno de peluquerías."
  },
  {
    nombre: "Nazareno Lico",
    rol: "DADDY YANKEE",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA."
  },
  {
    nombre: "Nicolás Santana",
    rol: "PROYECCIONISTA",
    bajada: "Vale por que Pepe haga todos los mantenimientos del mes (válido del 04/01 al 20/01)."
  },
  {
    nombre: "Nicolás Berte",
    rol: "MENDOZINO HOT",
    bajada: "Va a recibir por parte del primo, o algo así me dijo. Dura baja."
  },
  {
    nombre: "Olivia Burlo",
    rol: "JUNIOR EXECUTIVE",
    bajada: "Preguntale sobre sus mayores andanzas en el PERLA."
  },
  {
    nombre: "Pamela Britez",
    rol: "OFICIAL DE VENTAS",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Paula Ramírez",
    rol: "GUIONISTA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Ramiro Ausilio",
    rol: "DIRECTOR JAPONES",
    bajada: "Directo de Japón y rumbo a la Pepemania. Históricas indicaciones a enanos y trans.",
  },
  {
    nombre: "Rayen Curtoni",
    rol: "DIRECTORA FANTÁSTICA",
    bajada: "Manifiesta fiesta todo el tiempo. Fiestera mal.",
    prode: false
  },
  {
    nombre: "Renata Giudice",
    rol: "PROGRAMADORA",
    bajada: "Por siempre en mi memoria después de meterme a La bola negra. Mi heroina.",
  },
  {
    nombre: "Santiago Bianchi",
    rol: "EL SILENCIOSO",
    bajada: "Un tipo tranquilo. No lo jodan. Deja un toque los rodajes Bianchi.",
    prode: false
  },
  {
    nombre: "Santiago García Núñez",
    rol: "GUIONISTA HOT",
    bajada: "Ojo con las birras negras Santi."
  },
  {
    nombre: "Sofía Razumney",
    rol: "HADA",
    bajada: "Preguntale el apellido. Si podes escribilo bien, te llevas un trajo."
  },
  {
    nombre: "Sol Pulpeiro",
    rol: "MINION",
    bajada: "La persona que más me hizo reir este año. No toma alcohol, no le ofrezcan."
  },
  {
    nombre: "Teo Alazraqui",
    rol: "TOBA",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Tino Álvarez",
    rol: "DUEÑO DE UNA QUINTA MEJOR",
    bajada: "Perdón Tino pero tu quinta me quedaba muy lejos",
  },
  {
    nombre: "Titi Maetta",
    rol: "MI CORAZÓN",
    bajada: "Prohíbido hablar de su diario intimo de primaria."
  },
  {
    nombre: "Tiziano Lauría",
    rol: "EL TIZA",
    bajada: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
  },
  {
    nombre: "Tomás Barberena Rodríguez",
    rol: "CIENTÍFICO DE LA ANTÁRTIDA",
    bajada: "Toti querido de mi vida. Preguntale por las numerosas aventuras en nuestro prime."
  },
  {
    nombre: "Tomás Bernal",
    rol: "GAY",
    bajada: "No le preguntes por la mesa de arte que se rompió en Vas a querer rezarme."
  },
  {
    nombre: "Tomás Luque",
    rol: "DIRECTOR DE SONIDO",
    bajada: "Acceso total a la ÚLTIMA PEPEMANIA.",
    prode: false
  },
  {
    nombre: "Tomás Quinteros",
    rol: "ORGANIZADOR DE PARTIDOS DE FUTBOL",
    bajada: "Vale por un 'si' de Pepe a la propuesta de jugar un partido."
  },
  {
    nombre: "Tomás Soto",
    rol: "EL RE CONTRA RE PEDAZO DE RE MIL",
    bajada: "Pase habilitado para poder gritar KINKY NASTY toda la noche."
  },
  {
    nombre: "Tomás Suárez",
    rol: "DUQUE",
    bajada: "Un mago nunca revela sus secretos. No le preguntes nada."
  },
  {
    nombre: "Uma Corengia",
    rol: "PRODUCTORA HOT",
    bajada: "No vino a las últimas dos Pepemania... si no viene a esta, Mía Curcio es más en mis libros."
  },
  {
    nombre: "Valentino Biscay",
    rol: "YSYSTA",
    bajada: "Fanático del MCU. Preguntale que le encanta."
  },
  {
    nombre: "Victoria Peréz Sevillano",
    rol: "HOST DEL AÑO",
    bajada: "Habilitada a explorar todos los espacios del establecimiento, por siempre ser tan buena host."
  },
  {
    nombre: "Victoria Pechinino",
    rol: "CARRIE BRADSHAW",
    bajada: "Mentira. Carrie Bradshaw está loca. Vicky es un ser de luz."
  },
  // Seguí agregando invitados copiando un bloque { nombre: "...", rol: "...", bajada: "..." },
];

// LAS 12 TERNAS OFICIALES DEL PRODE
const TERNAS = [
  {
    id: "mejor_companero",
    titulo: "1. MEJOR COMPAÑERO",
    descripcion: "A ese compañero CINEMARK que bancó los muy laboriosos y tediosos turnos.",
    imagen: "",
    nominados: [
      {
        nombre: "Nicolás Santana",
        foto: "nicompañero.png",
        desc: "En la secundaria era medio boludo, pero en el laburo, después de tantos años sin convivir tanto el día a día, confirmé que es boludo completo. Gracias Nico."
      },
      {
        nombre: "Guadalupe Arellano",
        foto: "guada.png",
        desc: "Mi oficial de servicios full time favorita. Siempre dispuesta a romperse la merienda y viborear en el podio. Betty para toda la vida."
      },
      {
        nombre: "Luana Lizarraga",
        foto: "luana.png",
        desc: "Segundera máxima en todas las situaciones que se presenten: merienda, juntada express o ir a Pacheco al programa de Barassi."
      }
    ]
  },
  {
    id: "nuevo_personaje",
    titulo: "2. MEJOR NUEVO PERSONAJE",
    descripcion: "Debutante absoluto en 2026 que entró directo a la cartelera titular.",
    imagen: "",
    nominados: [
      {
        nombre: "Jazmín Miranda",
        foto: "jaz.png",
        desc: "Mentora de todas mis habilidades proyeccionistas. Ese mes en Palermo compartiendo todos los horarios fue histórico. Miranda-Sensei por siempre."
      },
      {
        nombre: "Tomás Bernal",
        foto: "tomib.png",
        desc: "El gay más grande de la historia. Me hizo reír mucho y fue mi director de arte de la forma más random del mundo. Por siempre una hora y media de break."
      },
      {
        nombre: "Camila Sassano",
        foto: "cami.png",
        desc: "Siempre atenta y esquizofrénica a las necesidades del complejo. Pero sobretodo conmigo, gracias Cami por todos los chocolatitos flan dulces y cosas con las que me endulzaste este año."
      }
    ]
  },
  {
    id: "redencion_ano",
    titulo: "3. REDENCIÓN DEL AÑO",
    descripcion: "El arco de personaje que venía en la lona o conflictuado y la dio vuelta.",
    imagen: "",
    nominados: [
      {
        nombre: "Delfina Carrencá",
        foto: "del.png",
        desc: "Diría que es obvio que es la ganadora pero se va a MIAMI mientras sucede la Pepemania así que capaz no se redimió nada (gana igual)"
      },
      {
        nombre: "Tomás Suárez",
        foto: "tomis.png",
        desc: "Terminamos medio conflictuados nuestro último rodaje, pero el Duque, con su compostura absoluta, me mandó a mamar y metió todos los cortos al Festival de Mar del Plata. Soy un burro de mierda y lo lloro."
      },
      {
        nombre: "Ludmila Ben",
        foto: "lud.png",
        desc: "Después de proponer muchos visionados berretas en MDQ, nos llevó a ver El Fantasma de la Ópera a las doce de la noche. La película más hot y bizarra de la historia. Enorme momento."
      }
    ]
  },
  {
    id: "revelacion_ano",
    titulo: "4. REVELACIÓN DEL AÑO",
    descripcion: "Metió en 2026 un batacazo y se volvió clave.",
    imagen: "",
    nominados: [
      {
        nombre: "Sol Pulpeiro",
        foto: "sol.png",
        desc: "No sé por qué vino a mi cumpleaños el último año y no cruzamos ni una palabra. Un spot de ESP nos unió, y este año pulpito fue vital para mi cordura."
      },
      {
        nombre: "Manuel Martínez",
        foto: "manu.png",
        desc: "Con un amigo de tantos años a veces es difícil encontrar nuevas facetas. Descubrí que este tipo es el mejor guionista de la historia. Emociona."
      },
      {
        nombre: "Nicolás Santana",
        foto: "nico.png",
        desc: "En mi re putísima vida imaginé que iba a terminar abriendo el cine de Jumbo con mi amiguito de la secundaria que hablamos gracias a Minecraft y Alexelcapo. Mi ídolo."
      }
    ]
  },
  {
    id: "mejor_productora",
    titulo: "5. MEJOR PRODUCTORA",
    descripcion: "La mujer detrás de los mejores despliegues del año.",
    imagen: "",
    nominados: [
      {
        nombre: "Eugenia Ciapparelli",
        foto: "euge.png",
        desc: "El año pasado lo ganó por ir codo a codo a hacer la tesis de las mil yardas en la peluquería. Este año está nominada por seguirle respondiendo al director de ese corto. Yo elegí fingir demencia."
      },
      {
        nombre: "Juana Olmedo",
        foto: "juana.png",
        desc: "Mansilla, ENERC Se Proyecta y Vas a rezarme. Espalda con espalda en todos los proyectos del año."
      },
      {
        nombre: "Uma Corengia",
        foto: "uma.png",
        desc: "\"Pañuelito verde\" le gritó un genio cuando no quería que filmemos en la puerta de su casa. La mujer por la que me pelearía con todos los transeúntes del planeta."
      }
    ]
  },
  {
    id: "mejor_evento",
    titulo: "6. MEJOR EVENTO",
    descripcion: "La fiesta más épica de la temporada 2026.",
    imagen: "",
    nominados: [
      {
        nombre: "Gonzalo Mosqueda",
        foto: "gonza2.png",
        desc: "Cuartos de final del Mundial vs Suiza. Este tipazo nos invitó a los 50 de la madre en un salón en Lomas. Se cortó la luz en pleno partido, pero al final se pudo reconectar y vivir la gloria mundialista. Me puse muy en pedo y no me acuerdo más nada."
      },
      {
        nombre: "Cula y Chocho",
        foto: "cucho.png",
        desc: "Los hermanitos escorpio festejaron sus 27 en la clásica terraza de Farrell en un magnoevento con todos los lujos. Me gané un vaso y todo."
      },
      {
        nombre: "Clara Bordoy",
        foto: "clara.png",
        desc: "El insoportable calor de verano fue vencido un día gracias a la enorme quinta que alquiló Clara para su cumpleaños. Enorme festejo."
      }
    ]
  },
  {
    id: "extranjero_ano",
    titulo: "7. EXTRANJERO DEL AÑO",
    descripcion: "El representante internacional de esta edición. Siempre presente.",
    imagen: "",
    nominados: [
      {
        nombre: "Florencia Ubiedo",
        foto: "flor.png",
        desc: "La técnica uruguaya que me enseñó a cambiar cerámicas. Estoy seguro que me enseñó más cosas pero ya me olvidé."
      },
      {
        nombre: "Angélica Marcano",
        foto: "ange.png",
        desc: "Vigente campeona del Pepón de Diamante. La persona más fotografiada de mi año. La venezolana de mi vida."
      },
      {
        nombre: "Brian Fernández",
        foto: "brian.png",
        desc: "Nos ilusionamos un momento cuando Bolivia casi llega al Mundial. Recuerdo el éxtasis que manejaba este chad."
      }
    ]
  },
  {
    id: "mejor_duo",
    titulo: "8. MEJOR DÚO",
    descripcion: "Mi dupla dinamita de la season.",
    imagen: "",
    nominados: [
      {
        nombre: "Manuel Martínez",
        foto: "manu2.png",
        desc: "Gran guionista, mejor botlaner. Si está este genio en el team sabés que te olvidás de gankear la línea. Así terminamos perdiendo también."
      },
      {
        nombre: "Luciano Velázquez",
        foto: "lucho.png",
        desc: "Dúo dinámico. En el LoL y en la vida. Se puede compartir la línea, la pizza y la parrilla. Pero nunca la habilidad, ahí le doy mil vueltas."
      },
      {
        nombre: "Camilo Romero",
        foto: "milo.png",
        desc: "Siempre me escucha con confianza, y aún dudando, pickeo Cho'Gath jungla. Ganamos todas las partidas. Gracias Milo por ser mi compañero de mil teamfights."
      }
    ]
  },
  {
    id: "mejor_anecdota",
    titulo: "9. MEJOR ANÉCDOTA",
    descripcion: "Los momentos más irrepetibles e históricos de 2026.",
    imagen: "",
    nominados: [
      {
        nombre: "Luana y Lauti",
        foto: "lula.png",
        desc: "De la absoluta nada me llamaron a competir al programa de Barassi. Tuve que armar en tiempo récord una tribuna histórica. Luana y Lauti aceptaron la misión, y me vieron ganar 2 palitos en frente de la televisión nacional. HISTÓRICO."
      },
      {
        nombre: "Franxeneize",
        foto: "franx.png",
        desc: "Fui a tomar un café con él antes del show de la WWE y descubrimos que SETH FREAKIN ROLLINS se estaba alojando de trampa en su hotel. Foto y café histórico."
      },
      {
        nombre: "Brian Fernández",
        foto: "brian2.png",
        desc: "Este año hicimos el prode mundialista por primera vez. Todo un mes poniendo resultados y siguiendo día a día la intensidad. El ganador fue este genio, al que muchos no le pasaron la plata. Lo re cagaron pobre. Pero qué mes del carajo."
      }
    ]
  },
  {
    id: "heroe_ano",
    titulo: "10. HÉROE DEL AÑO",
    descripcion: "La persona que dio la anécdota definitiva salvando las papas en un momento único de 2026.",
    imagen: "",
    nominados: [
      {
        nombre: "Uma Corengia",
        foto: "uma2.png",
        desc: "El boludo del ex presidente del Centro de Estudiantes exportó mal los DCPs. Esta genia apareció sobre la hora con su auto para salvar la proyección más caótica de la historia de ENERC Se Proyecta."
      },
      {
        nombre: "Gonzalo Mosqueda",
        foto: "gonza3.png",
        desc: "A principio de año me puse una meta: mudarme sí o sí. Este genio movió las fichas, y ya estoy a un paso de lograrlo. Dale regalame 2 meses de alquiler porfa."
      },
      {
        nombre: "Renata Giudice",
        foto: "rena.png",
        desc: "Teníamos solo 5 entradas para ver La bola negra en MDQ y éramos 6. Por cosas del destino, el director del festival no podía ir y mandó a Rena a presentar. Me agarró y me metió por el escenario del Auditorium en medio del caos por la gente que se estaba quedando afuera. Creo que me dormí viendo la peli, pero la hazaña fue histórica."
      }
    ]
  },
  {
    id: "trayectoria",
    titulo: "11. PREMIO A LA TRAYECTORIA",
    descripcion: "Reconocimiento por tantos años de lealtad y fidelidad al Pepismo. Capaz no hubo algo puntual este año pero sí estuvieron SIEMPRE PRESENTES, bancando cuando había que bancar.",
    imagen: "",
    nominados: [
      { nombre: "Luciano Velázquez", foto: "lucho2.png", desc: "" },
      { nombre: "Fátima Scerbo", foto: "fati.png", desc: "" },
      { nombre: "Tomás Quinteros", foto: "tomi.png", desc: "" }
    ]
  },
  {
    id: "pepon_diamante",
    titulo: "12. PREMIO PEPÓN DE DIAMANTE (PERSONAJE DEL AÑO)",
    descripcion: "El Main Event, dedicado a quienes más me rompieron las pelotas este año.",
    imagen: "PREMIO PEPON DE DIAMANTE.png",
    nominados: [
      {
        nombre: "Nicolás Santana",
        foto: "nico2.png",
        desc: "Por un grandísimo año trabajando juntos en la cabina de Proyección, limpiando polvo, recalibrando lámparas, y viboreando en los pasillos."
      },
      {
        nombre: "Juana Olmedo",
        foto: "juana2.png",
        desc: "Compañera de todos los proyectos que hice este año: el desarrollo de mi primer largometraje, mi último ENERC Se Proyecta, y un videoclip falopero. Guerrera absoluta."
      },
      {
        nombre: "Manuel Martínez",
        foto: "manu.png",
        desc: "Este diseñador audiovisual se subió y arrancamos con nuestro primer largometraje codo a codo, y encima me carreó en el LoL como nunca."
      },
      {
        nombre: "Luciano Velázquez",
        foto: "lucho2.png",
        desc: "Mi mayor confidente, compañero de aventuras y de teamfights. También hace rico el asado. Un año más: Siempre Presente."
      },
      {
        nombre: "Delfina Carrencá",
        foto: "delfi2.png",
        desc: "Mi máxima cómplice desde 2022, después de una semana histórica en la Feliz nos despedimos de la ENERC a lo grande. Suena 'Hay un cuento'."
      },
      {
        nombre: "Sol Pulpeiro",
        foto: "solp.png",
        desc: "Underdog. La persona que más me hizo reír en el año. Al final las mujeres sí son graciosas. Meter esas stacker a Yo narciso fue la mejor decisión del mundo."
      }
    ]
  }
];
// PREGUNTAS FRECUENTES (FAQ)
const FAQS = [
  {
    pregunta: "¿Última Pepemania?",
    respuesta: "Me mudo el mes que viene y es hora de enfocar mis ahorros en objetivos a largo plazo 🥀 así que quiero cerrar esta trilogía como se debe: con una noche de escabio, música y pileta con ustedes 💝"
  },
  {
    pregunta: "¿Qué horario es?",
    respuesta: "Alquilé el establecimiento hasta las 08 am. Podés irte cuando se haga de día, cuando salgan los bondis, cuando vos quieras, mientras te vayas antes de esa hora y yo entregue el lugar inmaculado genial. Tampoco hace falta que llegues a las 22, hace lo que te quede mejor."
  },
  {
    pregunta: "¿Cómo voy?",
    respuesta: "Mirá gordo no está muy lejos y te estoy ofreciendo 10 horas de pileta, amigos, música y metegol. Ponete de acuerdo con otros 3 y tomate un Uber hijo de puta. Si no tenés el 101, 114 y 150."
  },
  {
    pregunta: "¿Puedo ir con alguien?",
    respuesta: "No. Alquilé acordando una cantidad de gente. Sí podés decirme obvio y si se libera un lugar te aviso. Pero no caigas sin avisar con alguien."
  },
  {
    pregunta: "¿Qué es la contribución solidaria?",
    respuesta: "Me rompieron el orto con la quinta y me mudo el mes que viene, así que si querés regalarme algo y no sabés, o si sos simplemente un alma caritativa, acepto esos 10 mil. No pasa nada si no podés o si podés pasar menos, lo que me importa es que vengas y la pases bien!"
  },
  {
    pregunta: "Bueno pero cual es tu alias",
    respuesta: "pepeprodu"
  },
  {
    pregunta: "¿Qué hay que llevar?",
    respuesta: "Siempre es bienvenido el escabio. Trae que me quiero hacer mierda porque esa semana se estrena Doomsday y Dune y en el laburo me van a romper el orto."
  },
  {
    pregunta: "¿Ig del cumpleañero?",
    respuesta: "Por favor chicas... todas las interesadas primero van a tener que almorzar con la nona y ella verá si aprueba o no. Aguante Taylor Swift."
  }
];
