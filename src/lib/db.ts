import { Piece, Profile } from "./types";

// Perfiles de creadores verificados
export const profiles: Profile[] = [
  {
    id: "1",
    handle: "CuscoNoticias",
    name: "Cusco Noticias",
    role: "verified",
    credibilityScore: 95,
    avatar: "/avatars/cusco-noticias.jpg"
  },
  {
    id: "2", 
    handle: "PeruHoy",
    name: "Perú Hoy",
    role: "verified",
    credibilityScore: 92,
    avatar: "/avatars/peru-hoy.jpg"
  },
  {
    id: "3",
    handle: "LatamNews",
    name: "Latam News",
    role: "verified", 
    credibilityScore: 88,
    avatar: "/avatars/latam-news.jpg"
  },
  {
    id: "4",
    handle: "MundoGlobal",
    name: "Mundo Global",
    role: "verified",
    credibilityScore: 90,
    avatar: "/avatars/mundo-global.jpg"
  },
  {
    id: "5",
    handle: "CuscoSeguridad",
    name: "Cusco Seguridad",
    role: "creator",
    credibilityScore: 85,
    avatar: "/avatars/cusco-seguridad.jpg"
  }
];

// Contenido real de noticias
export const pieces: Piece[] = [
  // CUSCO Y REGIONES DEL SUR
  {
    id: "1",
    title: "Falsa Alarma de Bomba en Aeropuerto Velasco Astete Genera Zozobra",
    content: "La tensión se apoderó del Aeropuerto Internacional Alejandro Velasco Astete cuando se activó una alerta de bomba durante el proceso de embarque de un vuelo comercial. De inmediato, se pusieron en marcha los protocolos de seguridad, lo que implicó la evacuación completa de los pasajeros y la tripulación de la aeronave. Agentes de la Unidad de Desactivación de Explosivos (UDEX) de la Policía Nacional realizaron una inspección minuciosa tanto en la cabina como en la bodega del avión, así como en el equipaje de los pasajeros. Tras varias horas de incertidumbre y la paralización de parte de las operaciones del aeropuerto, las autoridades confirmaron que se trató de una falsa alarma. El incidente, aunque sin consecuencias mayores, provocó importantes retrasos en varios vuelos y puso a prueba la capacidad de respuesta de la seguridad aeroportuaria.",
    contentUrl: "https://example.com/video-falsa-alarma-aeropuerto.mp4",
    type: "video",
    topicTitle: "Seguridad Ciudadana",
    tags: ["Aeropuerto", "Cusco", "Seguridad", "PNP", "UDEX"],
    images: ["https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop"],
    creatorId: "1",
    createdAt: new Date("2025-01-20T10:30:00Z"),
    status: "published"
  },
  {
    id: "2",
    title: "Extorsión en Cusco Aumenta Más del 50% en 2025",
    content: "Las autoridades regionales han encendido las alarmas ante el crecimiento exponencial de los casos de extorsión en la región, que superan en más de un 50% las cifras registradas en 2024. Las modalidades más comunes son el 'gota a gota', donde prestamistas informales amenazan a sus deudores; la sextorsión, que utiliza material íntimo para chantajear a las víctimas; y las amenazas directas a comerciantes y empresarios. La Policía Nacional atribuye este fenómeno a la mayor presencia de bandas criminales organizadas y al uso de la tecnología para delinquir. Se ha iniciado una campaña para que la ciudadanía no ceda ante las amenazas y denuncie de inmediato, garantizando la confidencialidad y protección necesarias para combatir este flagelo.",
    contentUrl: "https://example.com/audio-extorsion-cusco.mp3",
    type: "audio",
    topicTitle: "Seguridad Ciudadana",
    tags: ["Extorsión", "Cusco", "Delincuencia", "PNP", "Seguridad"],
    images: [],
    creatorId: "5",
    createdAt: new Date("2025-01-19T15:45:00Z"),
    status: "published"
  },
  {
    id: "3",
    title: "Gobierno Regional Anuncia 'Nueva Avenida de la Cultura' con Inversión de $866M",
    content: "El Gobierno Regional de Cusco, en un trabajo articulado con el Ejecutivo, ha confirmado la ejecución del megaproyecto para construir una 'Nueva Avenida de la Cultura'. Esta obra, que demandará una inversión superior a los 866 millones de dólares, busca transformar la principal vía de la ciudad imperial. El proyecto contempla la ampliación de carriles, la construcción de pasos a desnivel, una ciclovía, y la modernización integral de la infraestructura vial para mejorar el flujo vehicular. Se estima que beneficiará directamente a más de 880,000 ciudadanos, reduciendo los tiempos de viaje y mejorando la calidad de vida. Además, se espera que la construcción genere miles de empleos y dinamice la economía local.",
    contentUrl: "",
    type: "article",
    topicTitle: "Infraestructura",
    tags: ["Infraestructura", "Cusco", "Gobierno Regional", "Obras Públicas", "Desarrollo"],
    images: ["https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"],
    creatorId: "1",
    createdAt: new Date("2025-01-18T09:15:00Z"),
    status: "published"
  },
  {
    id: "4",
    title: "Ministerio de Cultura Descarta Sobrecarga Turística en Machu Picchu",
    content: "Comunicado oficial desmiente supuesta sobrecarga en el aforo de la ciudadela inca. Se cumplen estrictamente los protocolos y límites establecidos para garantizar la conservación del patrimonio.",
    contentUrl: "",
    type: "article",
    topicTitle: "Turismo",
    tags: ["Machu Picchu", "Turismo", "Patrimonio", "Ministerio de Cultura", "Conservación"],
    images: ["https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&h=600&fit=crop", "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&h=600&fit=crop"],
    creatorId: "1",
    createdAt: new Date("2025-01-17T14:20:00Z"),
    status: "published"
  },
  {
    id: "5",
    title: "Tragedia en Carretera: Siete Muertos por Caída de Combi a Abismo",
    content: "Accidente de tránsito en vía regional dejó siete fallecidos y cinco heridos. La combi se despistó en curva cerrada y cayó a profundo abismo, evidenciando peligros de carreteras rurales.",
    contentUrl: "https://example.com/video-accidente-combi.mp4",
    type: "video",
    topicTitle: "Accidentes",
    tags: ["Accidente", "Tránsito", "Cusco", "Combi", "Carretera"],
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"],
    creatorId: "5",
    createdAt: new Date("2025-01-16T11:30:00Z"),
    status: "published"
  },
  {
    id: "6",
    title: "Campaña de Salud en Arequipa Operará Gratuitamente a 40 Niños",
    content: "Hospital regional, en colaboración con ONG internacional, lanzó campaña para operar gratuitamente a niños con labio fisurado y paladar hendido. Mejorará calidad de vida y autoestima de los menores.",
    contentUrl: "https://example.com/audio-campana-salud.mp3",
    type: "audio",
    topicTitle: "Salud",
    tags: ["Salud", "Arequipa", "Operaciones", "Niños", "ONG"],
    images: [],
    creatorId: "2",
    createdAt: new Date("2025-01-15T16:45:00Z"),
    status: "published"
  },
  {
    id: "7",
    title: "Ica Azotada por Fuertes Vientos y Tormentas de Arena",
    content: "Fenómeno natural inusual afectó ciudades de Ica con ráfagas de 60+ km/h. Tormentas de arena redujeron visibilidad en carreteras y suspendieron vuelos en Pisco y Nasca.",
    contentUrl: "",
    type: "article",
    topicTitle: "Clima",
    tags: ["Clima", "Ica", "Vientos", "Tormentas", "Aeropuertos"],
    images: ["/images/tormenta-ica.jpg", "/images/vientos-ica.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-14T13:10:00Z"),
    status: "published"
  },
  {
    id: "8",
    title: "Liberan a Mineros Secuestrados en Pataz, La Libertad",
    content: "Comando Unificado de Pataz logró rescatar a mineros secuestrados por organización criminal vinculada a minería ilegal. Operativo permitió captura de delincuentes e incautación de armamento.",
    contentUrl: "https://example.com/video-rescate-mineros.mp4",
    type: "video",
    topicTitle: "Seguridad",
    tags: ["Minería", "Secuestro", "La Libertad", "PNP", "Rescate"],
    images: ["/images/rescate-mineros.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-13T08:25:00Z"),
    status: "published"
  },

  // ESCENA NACIONAL (PERÚ)
  {
    id: "9",
    title: "Remezón en Gabinete: Presidenta Boluarte Realiza Cambios Clave",
    content: "Dina Boluarte recompuso gabinete ministerial con cambios en Justicia, Midis y Mujer. Decisiones buscan dar nuevo impulso a gestión y mejorar articulación con Congreso.",
    contentUrl: "https://example.com/audio-cambios-gabinete.mp3",
    type: "audio",
    topicTitle: "Política",
    tags: ["Política", "Gabinete", "Boluarte", "Gobierno", "Ministros"],
    images: [],
    creatorId: "2",
    createdAt: new Date("2025-01-12T12:40:00Z"),
    status: "published"
  },
  {
    id: "10",
    title: "Polémico Regreso de Juan José Santiváñez al Gabinete",
    content: "Retorno de Santiváñez como ministro de Justicia genera controversia. Críticos califican nombramiento como 'burla al país' y expresan preocupación por perfil del funcionario.",
    contentUrl: "",
    type: "article",
    topicTitle: "Política",
    tags: ["Santiváñez", "Justicia", "Política", "Controversia", "Gabinete"],
    images: ["/images/santivanez.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-11T10:15:00Z"),
    status: "published"
  },
  {
    id: "11",
    title: "Martín Vizcarra No Apelará Prisión Preventiva",
    content: "Expresidente anunció que no presentará apelación para traslado al penal Ancón II. 'Resistiré, pero no me van a doblegar', manifestó en redes sociales.",
    contentUrl: "https://example.com/video-vizcarra-prision.mp4",
    type: "video",
    topicTitle: "Política",
    tags: ["Vizcarra", "Prisión", "Justicia", "Política", "Club Construcción"],
    images: ["/images/vizcarra.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-10T14:30:00Z"),
    status: "published"
  },
  {
    id: "12",
    title: "Economía Peruana Muestra Recuperación: Inversión Privada Crece a Ritmo Récord",
    content: "BCR informó que inversión privada alcanzó tasa de crecimiento más alta desde 2021. Repunte impulsado por sector minero y proyectos de infraestructura.",
    contentUrl: "",
    type: "article",
    topicTitle: "Economía",
    tags: ["Economía", "Inversión", "BCR", "Minería", "Recuperación"],
    images: ["/images/economia-peru.jpg", "/images/inversion-privada.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-09T11:20:00Z"),
    status: "published"
  },
  {
    id: "13",
    title: "Perro Pastor Chiribaya Declarado Patrimonio Cultural de la Nación",
    content: "Ministerio de Cultura oficializó reconocimiento de raza canina originaria de cultura preincaica Chiribaya. Busca preservar legado genético y cultural del antiguo Perú.",
    contentUrl: "https://example.com/audio-perro-chiribaya.mp3",
    type: "audio",
    topicTitle: "Cultura",
    tags: ["Cultura", "Patrimonio", "Perro Chiribaya", "Chiribaya", "Conservación"],
    images: [],
    creatorId: "2",
    createdAt: new Date("2025-01-08T16:50:00Z"),
    status: "published"
  },
  {
    id: "14",
    title: "Congreso Evalúa Aumento de Sueldo para Futuros Parlamentarios",
    content: "Comisión de Constitución debate propuesta para incrementar remuneración de futuros senadores y diputados a más de 34,000 soles mensuales. Genera rechazo en opinión pública.",
    contentUrl: "",
    type: "article",
    topicTitle: "Política",
    tags: ["Congreso", "Sueldos", "Política", "Remuneración", "Debate"],
    images: ["/images/congreso-peru.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-07T09:35:00Z"),
    status: "published"
  },
  {
    id: "15",
    title: "Trabajadores de EsSalud Anuncian Huelga Nacional Indefinida en Septiembre",
    content: "Sindicatos convocaron huelga nacional indefinida desde 9 de septiembre. Protestan por 'pésima gestión' y incumplimiento de acuerdos laborales. Amenaza afectar a millones de asegurados.",
    contentUrl: "https://example.com/video-huelga-essalud.mp4",
    type: "video",
    topicTitle: "Salud",
    tags: ["EsSalud", "Huelga", "Salud", "Sindicatos", "Trabajadores"],
    images: ["/images/huelga-essalud.jpg"],
    creatorId: "2",
    createdAt: new Date("2025-01-06T13:45:00Z"),
    status: "published"
  },

  // AMÉRICA LATINA (LATAM)
  {
    id: "16",
    title: "Argentina: Los Pumas Derrotan por Primera Vez a los All Blacks en Casa",
    content: "El rugby argentino vivió una jornada histórica. La selección nacional, Los Pumas, venció por primera vez en su historia como local al equipo más poderoso del mundo, los All Blacks de Nueva Zelanda. En un estadio vibrante y ante un público eufórico, el equipo argentino demostró garra, disciplina táctica y un juego excepcional para imponerse en un partido que quedará en los anales del deporte nacional. Esta victoria no solo es un hito deportivo, sino también una inyección de moral para un país que atraviesa una compleja situación económica y social.",
    contentUrl: "https://example.com/video-pumas-allblacks.mp4",
    type: "video",
    topicTitle: "Deportes",
    tags: ["Argentina", "Rugby", "Pumas", "All Blacks", "Deportes"],
    images: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"],
    creatorId: "3",
    createdAt: new Date("2025-01-05T20:15:00Z"),
    status: "published"
  },
  {
    id: "17",
    title: "Brasil: Piden Detención de Bolsonaro por Riesgo de Fuga",
    content: "Fiscalía solicitó al Supremo Tribunal Federal detención preventiva del expresidente. Argumenta alto riesgo de fuga en múltiples investigaciones, incluyendo intento de golpe de Estado.",
    contentUrl: "https://example.com/audio-bolsonaro-detencion.mp3",
    type: "audio",
    topicTitle: "Política",
    tags: ["Brasil", "Bolsonaro", "Política", "Justicia", "Detención"],
    images: [],
    creatorId: "3",
    createdAt: new Date("2025-01-04T18:30:00Z"),
    status: "published"
  },
  {
    id: "18",
    title: "Colombia: Atentados en Cali y Antioquia Dejan 18 Muertos",
    content: "Ola de violencia sacudió Colombia con serie de atentados terroristas. Atribuidos a disidencias de las FARC, golpearon Cali y Antioquia. Presidente ordenó despliegue militar.",
    contentUrl: "",
    type: "article",
    topicTitle: "Seguridad",
    tags: ["Colombia", "Violencia", "Atentados", "FARC", "Seguridad"],
    images: ["/images/atentados-colombia.jpg", "/images/cali-violencia.jpg"],
    creatorId: "3",
    createdAt: new Date("2025-01-03T15:20:00Z"),
    status: "published"
  },
  {
    id: "19",
    title: "Chile: Recapturan a Reos Fugados de Cárcel de Valparaíso",
    content: "Fuerzas de seguridad lograron recapturar en Copiapó a tres peligrosos reos que se habían fugado de cárcel de alta seguridad. Fuga había generado crisis en sistema penitenciario.",
    contentUrl: "https://example.com/video-recaptura-reos.mp4",
    type: "video",
    topicTitle: "Seguridad",
    tags: ["Chile", "Fuga", "Cárcel", "Valparaíso", "Seguridad"],
    images: ["/images/recaptura-reos.jpg"],
    creatorId: "3",
    createdAt: new Date("2025-01-02T12:10:00Z"),
    status: "published"
  },
  {
    id: "20",
    title: "México: Alerta por Efectos del Cambio Climático",
    content: "Panel de científicos presentó informe preocupante sobre futuro climático del país. Advierten drástica reducción de lluvias y aumento de temperaturas. Consecuencias devastadoras para agricultura.",
    contentUrl: "https://example.com/audio-cambio-climatico-mexico.mp3",
    type: "audio",
    topicTitle: "Clima",
    tags: ["México", "Cambio Climático", "Clima", "Agricultura", "Ciencia"],
    images: [],
    creatorId: "3",
    createdAt: new Date("2025-01-01T10:45:00Z"),
    status: "published"
  },
  {
    id: "21",
    title: "Venezuela: Régimen Libera a 13 Presos Políticos",
    content: "Gobierno de Maduro excarceló a grupo de personas que oposición considera presos políticos. Gesto visto como insuficiente por algunos sectores que exigen liberación de todos los detenidos.",
    contentUrl: "",
    type: "article",
    topicTitle: "Política",
    tags: ["Venezuela", "Presos Políticos", "Maduro", "Política", "Liberación"],
    images: ["/images/presos-venezuela.jpg"],
    creatorId: "3",
    createdAt: new Date("2024-12-31T14:25:00Z"),
    status: "published"
  },
  {
    id: "22",
    title: "Chile: Violencia Urbana en Aumento por Disputas del Narcotráfico",
    content: "Autoridades expresan preocupación por incremento de delitos violentos. Lucha entre bandas rivales por control territorial para venta de drogas se intensifica previo a Fiestas Patrias.",
    contentUrl: "https://example.com/video-violencia-chile.mp4",
    type: "video",
    topicTitle: "Seguridad",
    tags: ["Chile", "Violencia", "Narcotráfico", "Seguridad", "Bandas"],
    images: ["/images/violencia-chile.jpg"],
    creatorId: "3",
    createdAt: new Date("2024-12-30T16:40:00Z"),
    status: "published"
  },

  // PANORAMA MUNDIAL
  {
    id: "23",
    title: "Gaza: Cifra de Fallecidos Supera los 62,600 en Catástrofe Humanitaria",
    content: "Ofensiva militar de Israel no cesa y número de víctimas sigue aumentando. Autoridades sanitarias informan mayoría de fallecidos son mujeres y niños. Hospitales colapsados y escasez de recursos.",
    contentUrl: "https://example.com/video-gaza-crisis.mp4",
    type: "video",
    topicTitle: "Conflicto Internacional",
    tags: ["Gaza", "Israel", "Conflicto", "Humanitario", "Crisis"],
    images: ["/images/gaza-crisis.jpg"],
    creatorId: "4",
    createdAt: new Date("2024-12-29T08:15:00Z"),
    status: "published"
  },
  {
    id: "24",
    title: "Ucrania Conmemora Independencia con Llamado a Resistencia y Paz",
    content: "Presidente Zelenski emitió emotivo discurso en Día de la Independencia. Rindió homenaje a caídos y reafirmó determinación de luchar por libertad. Llamado a unidad nacional y apoyo internacional.",
    contentUrl: "https://example.com/audio-ucrania-independencia.mp3",
    type: "audio",
    topicTitle: "Conflicto Internacional",
    tags: ["Ucrania", "Independencia", "Zelenski", "Rusia", "Guerra"],
    images: [],
    creatorId: "4",
    createdAt: new Date("2024-12-28T11:30:00Z"),
    status: "published"
  },
  {
    id: "25",
    title: "Tensión en Frontera Coreana: Seúl Realiza Disparos de Advertencia",
    content: "Ejército de Corea del Sur efectuó disparos de advertencia tras cruce de 30 soldados norcoreanos por Línea de Demarcación Militar. Incidente no escaló pero aumenta riesgo de confrontación.",
    contentUrl: "",
    type: "article",
    topicTitle: "Conflicto Internacional",
    tags: ["Corea", "Frontera", "Tensión", "Militar", "ONU"],
    images: ["/images/frontera-corea.jpg"],
    creatorId: "4",
    createdAt: new Date("2024-12-27T13:45:00Z"),
    status: "published"
  },
  {
    id: "26",
    title: "Trump Anuncia Despliegue de Guardia Nacional en Chicago",
    content: "El expresidente de Estados Unidos, Donald Trump, en un acto de campaña, criticó duramente la gestión de la seguridad en Chicago, calificándola de 'desastre', y anunció que, de ser reelegido, desplegará a la Guardia Nacional en la ciudad para combatir la delincuencia. Esta promesa ha generado un fuerte debate. Mientras sus partidarios aplauden la idea de 'mano dura', sus opositores y autoridades locales la consideran una medida autoritaria y una politización de las fuerzas armadas que podría exacerbar las tensiones sociales.",
    contentUrl: "https://example.com/video-trump-chicago.mp4",
    type: "video",
    topicTitle: "Política Internacional",
    tags: ["Trump", "Chicago", "Guardia Nacional", "Seguridad", "EEUU"],
    images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop"],
    creatorId: "4",
    createdAt: new Date("2024-12-26T15:20:00Z"),
    status: "published"
  },
  {
    id: "27",
    title: "Egipto Lidera Esfuerzos Diplomáticos para Nueva Tregua en Gaza",
    content: "Gobierno egipcio prepara nueva ronda de negociaciones indirectas entre Israel y Hamás. Busca alcanzar acuerdo de alto el fuego e intercambio de rehenes por prisioneros palestinos.",
    contentUrl: "https://example.com/audio-egipto-negociaciones.mp3",
    type: "audio",
    topicTitle: "Diplomacia",
    tags: ["Egipto", "Gaza", "Diplomacia", "Negociaciones", "Tregua"],
    images: [],
    creatorId: "4",
    createdAt: new Date("2024-12-25T09:10:00Z"),
    status: "published"
  },
  {
    id: "28",
    title: "Protestas en Reino Unido por Alojamiento de Inmigrantes",
    content: "Política migratoria genera polarización social. Protestas y enfrentamientos con policía frente a hoteles que alojan solicitantes de asilo. Refleja tensión social sobre inmigración en Europa.",
    contentUrl: "",
    type: "article",
    topicTitle: "Migración",
    tags: ["Reino Unido", "Inmigración", "Protestas", "Europa", "Política"],
    images: ["/images/protestas-uk.jpg", "/images/inmigrantes-uk.jpg"],
    creatorId: "4",
    createdAt: new Date("2024-12-24T12:35:00Z"),
    status: "published"
  },
  {
    id: "29",
    title: "China Podría Asumir Rol de Pacificador en Ucrania",
    content: "Informe de prensa alemana sugiere que China estaría dispuesta a desempeñar papel más activo en resolución del conflicto. Incluiría posibilidad de enviar tropas de paz bajo ciertas condiciones.",
    contentUrl: "https://example.com/video-china-ucrania.mp4",
    type: "video",
    topicTitle: "Diplomacia",
    tags: ["China", "Ucrania", "Diplomacia", "Paz", "Geopolítica"],
    images: ["/images/china-ucrania.jpg"],
    creatorId: "4",
    createdAt: new Date("2024-12-23T17:50:00Z"),
    status: "published"
  },
  {
    id: "30",
    title: "Portugal Lucha contra Devastadores Incendios Forestales",
    content: "Ola de calor extremo provoca devastadores incendios forestales. Fuego arrasó miles de hectáreas y se cobró nueva víctima. Bomberos trabajan incansablemente con apoyo aéreo.",
    contentUrl: "",
    type: "article",
    topicTitle: "Clima",
    tags: ["Portugal", "Incendios", "Clima", "Calor", "Europa"],
    images: ["/images/incendios-portugal.jpg", "/images/bomberos-portugal.jpg"],
    creatorId: "4",
    createdAt: new Date("2024-12-22T14:15:00Z"),
    status: "published"
  }
];

// Base de datos simulada
export const db = {
  profiles,
  pieces,
  
  // Métodos para obtener datos
  getPieces: (type?: string) => {
    if (!type || type === "all") return pieces;
    return pieces.filter(p => p.type === type);
  },
  
  getPiece: (id: string) => {
    return pieces.find(p => p.id === id);
  },
  
  getProfile: (id: string) => {
    return profiles.find(p => p.id === id);
  },
  
  getPiecesByTopic: (topic: string) => {
    return pieces.filter(p => p.topicTitle?.toLowerCase().includes(topic.toLowerCase()));
  }
};



