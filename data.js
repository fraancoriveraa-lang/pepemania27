const EVENT_CONFIG = {
  titulo: "PEPEMANIA 27",
  subtitulo: "LA GALA DEFINITIVA DE FIN DE AÑO",
  // Cuando cierres fecha y lugar, editás estas 3 líneas y subís el cambio:
  fecha: "DICIEMBRE 2026 — FECHA A CONFIRMAR",
  hora: "21:30 HS (PUNTUALIDAD DE FESTIVAL)",
  lugar: "LOCACIÓN CLASIFICADA (Se libera a los acreditados)",
  premioProde: "CAJA NAVIDEÑA OFICIAL PEPEMANIA 27",
  premioMayor: "EL PEPÓN DE DIAMANTE",
  // Pegá acá adentro de las comillas la URL que copiaste de Google Apps Script:
  googleSheetUrl: ""
};

// LISTA BLANCA DE INVITADOS (Cero colados: solo aparece quien cargues acá)
// Cargá tus ~60 invitados respetando el formato entre llaves:
const INVITADOS = [
  {
    nombre: "Franco 'Pepe' Rivera",
    rol: "COMMISSIONER & SHOWRUNNER",
    bajada: "El dueño del circo. 27 años sobreviviendo al cine y a las cabinas."
  },
  {
    nombre: "Manu Martínez",
    rol: "MAIN EVENTER DE FADU",
    bajada: "Acreditado histórico. Prohibido hablar de Star Wars después de las 3 AM."
  },
  {
    nombre: "Tomi",
    rol: "CAMPEÓN INTERCONTINENTAL DE LLEGAR TARDE",
    bajada: "Pase libre para pizza post-función y mesas de fin de año."
  },
  {
    nombre: "Camila",
    rol: "INVITADA DE HONOR · VIP BACKSTAGE",
    bajada: "Acreditación directa desde Parque Brown sin escalas."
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