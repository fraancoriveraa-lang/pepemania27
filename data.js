const EVENT_CONFIG = {
  titulo: "PEPEMANIA 27",
  subtitulo: "LA GALA DEFINITIVA DE FIN DE AÑO",
  // Cuando cierres fecha y lugar, editás estas 3 líneas y subís el cambio:
  fecha: "VIERNES 18 DE DICIEMBRE 2026",
  hora: "23:00 HS",
  lugar: "LOCACIÓN CLASIFICADA (Se libera a los acreditados)",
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
    rol: "PRODUCTOR DEL EVENTO",
    bajada: "El dueño del circo. 27 años sobreviviendo al cine y a las cabinas."
  },
  {
    nombre: "Angélica Marcano",
    rol: "PRODUCTORA CONSAGRADA",
    bajada: "Prohíbido consumir arroz durante el evento."
  },
  {
    nombre: "Brian Fernández",
    rol: "GURU DEL FUTBOL",
    bajada: "Ganador del prode 2026. Habilitado a usar el metegol toda la noche. Prohibido dormirse antes de las 3 am."
  },
  {
    nombre: "Brenda López",
    rol: "PERSONAJE HISTÓRICO",
    bajada: "Bancando el Pepismo antes que siquiera exista."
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
    bajada: "Tiene porro encima. No duden."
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
    nombre: "Gabriel González Monasterios",
    rol: "MONTAJISTA HOT",
    bajada: "Prohíbido tener un debate de cine muy complejo después de la 1 AM. Porfa te pido Gabi."
  },
  {
    nombre: "Gabriel Pezzuto",
    rol: "CABRA DE VENTAS",
    bajada: "Pedile que te haga su pitch de ventas. El puto GOAT de los coleccionables."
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
    bajada: "Tiene que si o si tirarse sus famosos pasos una vez en la noche."
  },
  {
    nombre: "Jazmín Miranda",
    rol: "TÉCNICA SENSEI",
    bajada: "Le enseño al cumpleañero todo lo que sabe. Autorizada a canilla libre en lo que quiera."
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
    nombre: "Lisandro Tapia",
    rol: "SONIDISTA GENIO",
    bajada: "Si fallan los parlantes, contactar a este genio."
  },
  {
    nombre: "Lucila Laureano",
    rol: "GAFFER ESTRELLA",
    bajada: "Si fallan las luces, contactar a esta genia."
  },
  {
    nombre: "Luana Lizarraga",
    rol: "LA MÁS MANIJA",
    bajada: "PREGUNTALE CADA MEDIA HORA CUANTOS TRAGOS MEZCLO EN LA NOCHE. PRECAUCIÓN EXTREMA."
  },
  {
    nombre: "Luciano Velázquez",
    rol: "EL QUE GRITA: DALEEEEEEEEEEEE",
    bajada: "Habilitado para poder hacer locuras... EL LOCO."
  },
  {
    nombre: "Ludmila Abril Ben",
    rol: "EGRESHADA ESTRESHADA",
    bajada: "NO le pregunten por trabajo. Habilitada a renunciar en este momento."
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
    nombre: "Nacho Colombo",
    rol: "TIMBERO",
    bajada: "Habilitado para armar un juego de azar durante la noche. Él no puede participar."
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
    nombre: "Rayen Curtoni",
    rol: "DIRECTORA FANTÁSTICA",
    bajada: "Manifiesta fiesta todo el tiempo. Fiestera mal."
  },
  {
    nombre: "Santiago Bianchi",
    rol: "EL SILENCIOSO",
    bajada: "Un tipo tranquilo. No lo jodan. Deja un toque los rodajes Bianchi."
  },
  {
    nombre: "Santiago García Núñez",
    rol: "GUIONISTA HOT",
    bajada: "Ojo con las birras negras Santi."
  },
  {
    nombre: "Universofi",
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
    bajada: "Histórico viaje a Málaga. Paula Massa descubrió al GOAT."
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
    bajada: "No vino a la Pepemania otra vez... Mía Curcio es más en mis libros."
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
    id: "personaje_ano",
    titulo: "1. PERSONAJE DEL AÑO (EL PEPÓN DE DIAMANTE)",
    descripcion: "El Main Event. El único trofeo físico grande de la noche, a criterio absoluto del jurado.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3", "Nominado 4"]
  },
  {
    id: "mejor_companero",
    titulo: "2. MEJOR COMPAÑERO",
    descripcion: "Exclusivo del mundo laboral y las trincheras de proyección.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "nuevo_personaje",
    titulo: "3. MEJOR NUEVO PERSONAJE",
    descripcion: "Debutante absoluto en 2026 que entró directo a la cartelera titular.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "revelacion_ano",
    titulo: "4. REVELACIÓN DEL AÑO",
    descripcion: "Ya estaba en el radar de antes, pero en 2026 pegó el batacazo y se volvió clave.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "redencion_ano",
    titulo: "5. REDENCIÓN DEL AÑO",
    descripcion: "El arco de personaje que venía en la lona o desaparecido y la dio vuelta.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "mejor_duo",
    titulo: "6. MEJOR DÚO",
    descripcion: "La dupla dinamita de la temporada.",
    nominados: ["Dupla 1", "Dupla 2", "Dupla 3"]
  },
  {
    id: "pareja_ano",
    titulo: "7. PAREJA DEL AÑO",
    descripcion: "El clásico de alfombra roja de Pepemania.",
    nominados: ["Pareja 1", "Pareja 2", "Pareja 3"]
  },
  {
    id: "mejor_productora",
    titulo: "8. MEJOR PRODUCTORA",
    descripcion: "El equipo, rodaje o junta organizadora detrás de los mejores despliegues del año.",
    nominados: ["Productora / Equipo 1", "Productora / Equipo 2", "Productora / Equipo 3"]
  },
  {
    id: "mejor_noche",
    titulo: "9. MEJOR NOCHE",
    descripcion: "La salida, previa, festichola o juntada épica de 2026.",
    nominados: ["Noche 1", "Noche 2", "Noche 3"]
  },
  {
    id: "extranjero_ano",
    titulo: "10. EXTRANJERO DEL AÑO",
    descripcion: "El representante internacional de esta edición.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "heroe_ano",
    titulo: "11. HÉROE DEL AÑO",
    descripcion: "La persona que dio la anécdota definitiva salvando las papas en un momento único de 2026.",
    nominados: ["Nominado 1", "Nominado 2", "Nominado 3"]
  },
  {
    id: "trayectoria",
    titulo: "12. PREMIO A LA TRAYECTORIA",
    descripcion: "Reconocimiento pesado a los históricos e incondicionales de todas las ediciones.",
    nominados: ["Histórico 1", "Histórico 2", "Histórico 3"]
  }
];
