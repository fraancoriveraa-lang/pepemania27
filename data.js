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
    nombre: "Manuel Martínez Philips",
    rol: "MEJOR ADC",
    bajada: "Pase para carrearme en el LoL."
  },
  {
    nombre: "Tomás Quinteros",
    rol: "ORGANIZADOR DE PARTIDOS DE FUTBOL",
    bajada: "Vale por un 'si' de Pepe a la propuesta de jugar un partido."
  },
  {
    nombre: "Cula Rabanal",
    rol: "CHICA CORPORATIVA",
    bajada: "Vale por un 'si' de Pepe a la propuesta de entrar a laburar con vos."
  },
  {
    nombre: "Tomás Nicolás Soto",
    rol: "EL RE CONTRA RE PEDAZO DE RE MIL",
    bajada: "Pase habilitado para poder gritar KINKY NASTY toda la noche."
  },
  {
    nombre: "Luciano Velázquez",
    rol: "EL QUE GRITA: DALEEEEEEEEEEEE",
    bajada: "Pase habilitado para poder hacer locuras... EL LOCO."
  },
  {
    nombre: "Gonzalo Mosqueda",
    rol: "FUTURO ARRENDADOR",
    bajada: "No vale por nada hasta que el departamento este bien pintado."
  },
  {
    nombre: "Diego Luengo",
    rol: "CHOCHO",
    bajada: "Pase canjeable por unas milanesas con papas."
  },
  {
    nombre: "Nicolás Santana",
    rol: "PROYECCIONISTA",
    bajada: "Vale por que Pepe haga todos los mantenimientos del mes (válido del 04/01 al 20/01)."
  }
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
