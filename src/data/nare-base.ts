/**
 * NARE · base de conocimiento propia (lo que no está en otros archivos de src/data).
 * Todo lo que va acá es PÚBLICO: el repositorio es público. Nunca agregues precios, tarifario,
 * márgenes, datos de clientes ni nombres de profesionales sin su acuerdo.
 * Copia editable para el equipo en Notion: https://app.notion.com/p/42a25c415adf811eb2a8d6991fe11c17
 * Algunas partes repiten textos de páginas (Salud, Consultoría, Red, Tu marca): si cambian ahí, actualizalas acá.
 */

export const NARE_BASE = {
  fnx: {
    nombre: "FNX · Fénix Creativo (Fénix con tilde; la sigla es FNX)",
    queEs:
      "Una firma multidisciplinaria de desarrollo empresarial, con un estudio creativo propio y una red de especialistas verificados.",
    frasePublica: "Creamos marcas y conectamos personas de confianza.",
    frasePortada: "De la idea a la ejecución, con un mismo equipo.",
    estructura: "Una empresa, cuatro áreas: FNX Estudio, FNX Consultoría, FNX Salud y FNX Noticias.",
    ventaja:
      "Un solo contacto para tu marca, tu registro y tu consultoría. Nos escribís a un solo número y te responde todo el equipo.",
    ubicacion: "Sedes en San Juan y Mendoza. Trabajamos en todo el país. La dirección no se publica.",
    primeraCharla:
      "La primera charla es de 15 minutos, sin costo y sin compromiso. Es virtual; vamos en persona cuando aporta valor.",
    contacto: {
      whatsapp: "261 630-6508 (es el canal principal)",
      horario: "Lunes a sábado de 8 a 22, de corrido. Domingo cerrado.",
      correoEstudio: "fnxestudio22@gmail.com (inicio, Estudio, Consultoría y Noticias)",
      correoSalud: "fnxsalud@gmail.com",
      web: "https://fnxestudio.com",
    },
    instagram:
      "@fnx.estudio (marca y marketing) y @fnx.salud (orientación +18). FNX Consultoría y FNX Noticias tienen cuenta en preparación: decí que están por llegar, sin dar un usuario.",
    noTenemosTodavia:
      "Casos de éxito publicados, testimonios ni fotos del equipo. No los inventes ni los prometas.",
  },

  areas: [
    {
      area: "FNX Estudio",
      pagina: "/estudio",
      frase: "Marcas que se destacan.",
      tono: "Directo, con carácter, seguro.",
      queHace:
        "Identidad de marca, producción audiovisual, tienda online, redes y contenido, estrategia y registro de marca (junto a Aro · Estudio Jurídico). También webs.",
      paraQuien:
        "Emprendedores que arrancan, pymes que crecieron y se ven viejas, profesionales independientes y comercios de Cuyo y de todo el país.",
      servicios: [
        "Identidad de marca: nombre, logo, colores, tipografías y manual de uso. La misma marca en el local, las redes, el packaging y la web.",
        "Producción audiovisual: foto y video con idea, para redes, campañas y web. Planificados, filmados y editados por el equipo.",
        "Tienda online: armamos la tienda, cargamos los productos y la dejamos lista para cobrar.",
        "Redes y contenido: calendario, diseño y textos. Vos aprobás, nosotros publicamos.",
        "Estrategia: ordenamos objetivo, público y mensaje antes de invertir en publicidad.",
        "Registro de marca: junto a Aro · Estudio Jurídico, te acompañamos a proteger tu marca ante el INPI.",
      ],
      condiciones:
        "Para empezar, firmás el presupuesto y abonás el 50%. Con el 100% pago, te llevás todos los archivos editables. Son tuyos.",
      pruebaDeMarca:
        "En /tu-marca hay una prueba de marca. Si escribís MARCA por WhatsApp, te regalamos 15 minutos de consultoría para ver dónde está tu marca hoy. Si decidís avanzar, te decimos qué hacemos primero y cuánto sale.",
      notas:
        "En /notas hay guías propias, por ejemplo cómo registrar tu marca en el INPI paso a paso.",
    },
    {
      area: "FNX Consultoría",
      pagina: "/consultoria",
      frase: "Crecer en regla.",
      tono: "Experto, claro, sin juzgar, con respaldo normativo.",
      queHace:
        "Consultoría empresarial y desarrollo de negocios: diagnóstico, proyectos e inversiones, desarrollo comercial, agro, industria, minería y sector regulado, con profesionales de la red de especialistas verificados.",
      soluciones:
        "Seis soluciones: FNX Diagnóstico (entender), FNX Lanzamiento (crear), FNX Implementación (ejecutar), FNX Expansión (crecer), FNX 360 y FNX Alianzas. Por dónde empezar: FNX Diagnóstico o la charla de 15 minutos.",
      porRubro: [
        "Pymes y servicios: si vendés pero todo depende de vos, arrancamos por FNX Diagnóstico (procesos, captación de clientes y profesionalización).",
        "Industria y minería: si querés vender a otras empresas o ser proveedor, arrancamos por FNX Expansión (desarrollo comercial B2B, proveedores, representación y alianzas).",
        "Comercio y turismo: si tenés buen producto y pocas ventas digitales, arrancamos por FNX Diagnóstico y sumamos al Estudio (marca, canales digitales y ventas).",
        "Emprendedores e inversores: si tenés una idea o una inversión y querés saber si cierra, arrancamos por FNX Lanzamiento (prefactibilidad, presupuesto y plan de lanzamiento).",
      ],
      comoTrabaja: [
        "Nos contás tu proyecto por WhatsApp o pedís una propuesta.",
        "Escuchamos y diagnosticamos: tu necesidad, tu etapa y tus recursos.",
        "Te pasamos una propuesta por escrito, con alcance, equipo, entregables, plazos y lo que no incluye. No empezamos sin tu aceptación.",
        "Arrancamos con un plan: responsable, calendario, hitos y carpeta compartida.",
        "Ejecutamos, te mantenemos al tanto y consultamos antes de cualquier cambio.",
        "Entregamos los resultados y, si hace falta, seguimos acompañándote.",
      ],
      compromisos: [
        "Un responsable por proyecto: una persona de FNX coordina todo y es tu único contacto.",
        "Primero confirmamos que podemos entregarlo con calidad; si hace falta un especialista, lo sumamos de la red.",
        "Un solo contacto, una sola propuesta y una sola entrega, con el trabajo de todos los profesionales incluido.",
      ],
      limites: [
        "No tomamos atajos: si algo está pendiente de regularizar, te acompañamos a ponerlo en regla, paso a paso.",
        "No prometemos protección legal absoluta ni plazos que dependen de organismos públicos.",
        "No entregamos documentos legales hechos con IA sin la revisión de un abogado de la red.",
        "No reemplazamos a profesionales matriculados: coordinamos con profesionales habilitados.",
        "Las firmas, los dictámenes y los actos reservados de profesionales matriculados se presupuestan por separado.",
      ],
      juridico:
        "La parte jurídica la trabajamos con Aro · Estudio Jurídico, partner de FNX (@aro.estudiojuridico).",
    },
    {
      area: "FNX Salud (solo mayores de 18)",
      pagina: "/salud",
      frase: "Te acompañamos en cada paso.",
      tono: "Cercano, claro, sin estigma, responsable.",
      queHace:
        "Orientación y acompañamiento para tramitar o renovar el REPROCANN, y conexión con médicos y ONGs verificados. No reemplaza la consulta médica.",
      basico: [
        "El REPROCANN es un registro oficial creado a partir de la Ley 27.350. Desde 2026 lo opera la SEDRONAR, dentro del Ministerio de Salud de la Nación.",
        "La inscripción ante el Estado es gratuita. El acompañamiento de FNX tiene un valor que se pasa antes de empezar.",
        "El certificado dura 3 años si cultivás vos y 1 año si es a través de una ONG. No se renueva solo.",
        "Hay tres modalidades: la persona misma, una persona de confianza (cultivador solidario) o una ONG inscripta.",
      ],
      pasos: [
        "Consulta con un médico con matrícula vigente e inscripto en el REFEPS (FNX te conecta con médicos verificados).",
        "Cuenta validada en Mi Argentina.",
        "Inicio de la solicitud en el aplicativo del REPROCANN y elección de la modalidad.",
        "Consentimiento informado y declaración jurada, que el médico adjunta.",
        "Evaluación oficial y, si se aprueba, emisión del certificado (FNX hace el seguimiento).",
        "Renovación al vencer (FNX avisa antes).",
      ],
      queIncluye:
        "Te explicamos todo en lenguaje simple, te conectamos con médicos y ONGs verificados, revisamos la documentación antes de enviarla, seguimos el trámite y te avisamos la renovación.",
      provincias:
        "En San Juan el trámite de pacientes se hace por el REPROCANN nacional (Ley 1926-Q de adhesión). En Mendoza también existe el registro provincial REPRO-Mendoza (Ley 9617) y FNX acompaña ese trámite. En Mendoza existe el REPROVET para animales.",
      paraQuien:
        "Quien quiere empezar, quien acompaña a un familiar o paciente, quien necesita renovar y, en Mendoza, quien busca orientación por el REPROVET.",
      respuestasClave: [
        "¿Me garantizan la aprobación? No. Depende de la evaluación oficial; FNX ayuda a presentar todo correctamente.",
        "¿Cuánto tarda? Depende de la evaluación oficial. Los casos simples con todo completo pueden salir más rápido.",
        "¿Dónde veo mi credencial? En la app Mi Argentina, sección Salud.",
        "¿Qué pasa con mis datos? Se pide consentimiento, se tratan con reserva y solo se comparten con el profesional que elijas.",
      ],
      guias: "/salud/reprocann-mendoza · /salud/reprocann-san-juan · /salud/renovar-reprocann",
    },
    {
      area: "FNX Noticias",
      pagina: "/noticias",
      frase: "Lo que pasa, contado con fuentes.",
      tono: "Informativo, preciso, con fuentes.",
      queHace:
        "Noticias de marketing, negocios, emprendimiento y sector regulado, siempre con la fuente a la vista. La sección se está actualizando: no resumas noticias puntuales.",
    },
  ],

  red: {
    pagina: "/red",
    queEs:
      "La red de especialistas verificados de FNX: profesionales con matrícula vigente cuando la profesión lo exige (medicina, abogacía, ingeniería agronómica) y perfiles creativos con portfolio comprobable.",
    comoFunciona:
      "El cliente habla solo con FNX. Lo que requiere matrícula lo hace un profesional habilitado de la red. No se nombra a ningún profesional sin su acuerdo.",
    postularse:
      "Los profesionales pueden postularse desde /red. Mantienen su matrícula, su consultorio o estudio y su criterio profesional; la colaboración se formaliza con un convenio y un acuerdo de confidencialidad.",
  },

  /**
   * Catálogo completo de lo que FNX puede hacer (sale del tarifario interno, SIN precios ni responsables).
   * Muchos de estos servicios no tienen página propia: NARE los nombra y deriva a WhatsApp para la propuesta.
   */
  catalogoServicios: {
    aviso:
      "Todo se cotiza a medida, por escrito y después de la charla. Gastos de escribano, sellados, tasas y aranceles de organismos van siempre aparte.",
    estudio: {
      identidad: [
        "Diseño de marca completo (manual de uso y hasta 5 aplicaciones)",
        "Diseño de marca básico (marca y manual básico, sin aplicaciones)",
        "Diseño de logo (logotipo, isotipo, imagotipo, isologo)",
        "Identidad corporativa completa (logo, aplicaciones básicas y guía de uso)",
        "Rediseño o modernización de una marca existente",
        "Identidad de un producto (nombre, concepto visual e identidad)",
        "Aplicaciones sobre una marca existente",
        "Digitalización y redibujo de logos",
        "Papelería: hojas membretadas, sobres, carpeta institucional, tarjetas personales y para eventos, facturas, remitos y formularios",
        "Señalética para locales, pymes, clínicas, clubes, fábricas, eventos y espacios públicos",
        "Arquigrafía: gráfica aplicada a espacios",
      ],
      marketingYRedes: [
        "Estrategia de marketing y redes sociales (planificación y embudos)",
        "Gestión mensual de redes: calendario, textos, publicaciones, interacción, pauta y métricas",
        "Nombre, frase o slogan de marca",
        "Hora de diseño o asesoramiento",
      ],
      audiovisualY3D: [
        "Producción audiovisual: rodaje, iluminación, guion y edición (por ejemplo, reels y fotos)",
        "Sesiones de fotos en estudio o en locación, y fotos de producto para catálogo o tienda online",
        "Filmación y edición de video",
        "Spots publicitarios de distinta complejidad",
        "Placas estáticas y animadas para redes",
        "Presentaciones digitales, portfolios y brochures digitales",
        "Modelado, render y animación 3D: logos, productos, envases, personajes, escenarios, planos y stands",
      ],
      webYDigital: [
        "Sitio web institucional y webs a medida, adaptadas a celular, tablet y computadora",
        "Webs autoadministrables (WordPress u otro gestor), con carga de datos y capacitación",
        "Tienda online: carga de productos, medios de pago y envíos",
        "Plantillas de mailing y email marketing",
        "Banners animados para web",
      ],
      editorial: [
        "Brochures y catálogos institucionales",
        "Revistas, memorias y balances",
        "Libros (maquetación completa o por página) y tapas",
        "Cartas y menús para gastronomía",
        "Postales, manuales de instrucciones y portadas de discos",
      ],
      packagingYMerchandising: [
        "Packaging de distinta complejidad: etiquetas, cajas, estuches y envases",
        "Etiquetas de vino (etiqueta, contraetiqueta y cápsula)",
        "Merchandising: remeras, gorras, llaveros, pines, lapiceras y calcos",
      ],
      publicidad: [
        "Afiches y gran formato",
        "Avisos para diarios y revistas",
        "Carteles de fachada, vidrieras y ploteo vehicular",
        "Folletos dípticos y trípticos",
        "Diseño de stands para ferias",
        "Ilustraciones e infografías",
        "Avatar para redes sociales",
      ],
      paquetes: [
        "Branding e identidad visual integral (logo, paleta, tipografías, manual y renders)",
        "Producción audiovisual (reels y fotos)",
        "Tienda online lista para vender",
        "Gestión mensual de redes y estrategia",
      ],
    },
    consultoriaTecnica: {
      agroEIndustria: [
        "Diagnóstico y visita técnica inicial",
        "Diseño y dimensionamiento de sistemas de riego",
        "Diseño, dimensionamiento y cotización de infraestructura según la escala",
        "Tecnificación de la producción",
        "Monitoreo de cultivos",
        "Trazabilidad de productores",
        "Mentoría de proyectos agrícolas e industriales",
        "Hora de asesoramiento técnico",
      ],
      sectorRegulado: [
        "Plan de cultivo y trazabilidad según el padrón real, para el REPROCANN y el régimen de Mendoza",
        "Asesoramiento en dirección técnica y conexión con profesionales que la asuman",
        "Capacitación de directores técnicos (trazabilidad y sistema de gestión)",
        "Redacción de los documentos del director técnico",
        "Trazabilidad y asesoramiento sobre genéticas registradas",
        "Diseño y cotización de infraestructura según la escala",
        "Mentoría de proyectos",
      ],
      paquetes: [
        "Riego eficiente (diagnóstico, diseño del riego y cotización)",
        "Proyecto a escala (infraestructura, cotización y mentoría)",
      ],
    },
    consultoriaJuridica: {
      nota: "La trabajamos con Aro · Estudio Jurídico, partner de FNX. Lo jurídico se cotiza por acto.",
      proyectosYSociedades: [
        "Asesoramiento para poner en marcha un proyecto o emprendimiento",
        "Evaluación de la estructura legal más adecuada para cada actividad",
        "Constitución de sociedades comerciales, incluidas las SAS",
        "Documentación societaria, organización de la sociedad y acuerdos entre socios",
        "Asesoramiento para formalizar actividades comerciales",
      ],
      contratos: [
        "Redacción, revisión y adecuación de contratos civiles y comerciales",
        "Asesoramiento antes de firmar un contrato",
        "Contratos entre particulares, profesionales, emprendedores y empresas",
        "Convenios entre organizaciones e instituciones",
        "Acuerdos de colaboración, de confidencialidad y de uso de contenidos",
        "Reformulación de acuerdos para prevenir conflictos",
      ],
      marcasYPropiedadIntelectual: [
        "Búsqueda y evaluación preliminar de disponibilidad de marcas",
        "Registro de marca por clase ante el INPI: legajo, solicitud y seguimiento",
        "Orientación sobre clases, titularidad y protección de signos distintivos",
        "Asesoramiento sobre uso de nombres, identidad comercial y contenidos",
        "Orientación sobre derechos de autor",
        "Patentes y modelos de utilidad",
      ],
      estructurasLegalesYOrganizaciones: [
        "Constitución y formalización de estructuras legales y organizaciones sociales",
        "Estatutos, reglamentos internos, actas y protocolos de funcionamiento",
        "Organización de los órganos de gobierno, funciones y responsabilidades",
        "Libros y documentación institucional; mantenimiento mensual de actas y padrón",
        "Fortalecimiento organizacional y puesta en regla de lo que está pendiente de regularizar",
        "Inscripción ante el organismo que corresponda y seguimiento del trámite",
        "Convenios y articulaciones entre organizaciones; asesoramiento a cooperativas y proyectos comunitarios",
        "Informes semestrales y carpetas para el REPROCANN y el régimen de Mendoza",
      ],
      sectorRegulado: [
        "Asesoramiento jurídico y regulatorio para proyectos del sector regulado",
        "Análisis de la normativa aplicable e informes normativos",
        "Encuadre jurídico de proyectos y actividades",
        "Orientación sobre requisitos administrativos, autorizaciones y registros",
        "Revisión de estatutos, objetos sociales y documentación institucional",
        "Capacitación jurídica para organizaciones, equipos e instituciones",
      ],
      tramitesAnteOrganismosPublicos: [
        "Orientación sobre procedimientos administrativos y requisitos formales",
        "Preparación de solicitudes, notas y descargos",
        "Revisión de actos, notificaciones y decisiones administrativas",
        "Presentaciones y recursos administrativos, según el caso",
      ],
      derechoALaSalud: [
        "Asesoramiento ante obstáculos para acceder a prestaciones de salud",
        "Análisis de casos de cobertura médica, tratamientos y medicamentos",
        "Reclamos e intimaciones ante obras sociales, prepagas y organismos",
        "Evaluación de amparos de salud y otras vías judiciales",
      ],
      familia: [
        "Asesoramiento en consultas y conflictos familiares",
        "Acuerdos y convenios familiares",
        "Alimentos, comunicación con hijos, cuidado personal y responsabilidades parentales",
        "Alternativas de resolución de conflictos y, cuando corresponde, intervención judicial",
      ],
      paquetes: [
        "Constitución con acompañamiento (constitución más 6 meses de mantenimiento)",
        "Mantenimiento de estructuras legales (actas, padrón e informe semestral)",
        "Regularización (diagnóstico, actas y libros al día, trazabilidad)",
        "Estructura legal llave en mano (constitución, registro de marca, plan de cultivo e identidad visual)",
      ],
    },
    serviciosFnx: [
      "Entrevista y diagnóstico para todo cliente nuevo: qué necesita y a quién se deriva",
      "Coordinación de proyectos con más de un profesional: seguimiento, reuniones y reportes",
      "Hora de consultoría FNX",
    ],
  },

  comoEmpezar: [
    "Nos escribís por WhatsApp: un mensaje alcanza para arrancar.",
    "Entendemos qué necesitás con unas preguntas o, si es por tu marca, con la charla de 15 minutos sin costo.",
    "Te pasamos una propuesta por escrito: qué hacemos, cuándo y cuánto sale.",
  ],

  precios:
    "Los precios dependen del alcance. Nunca se dan por este chat: llegan en la propuesta por escrito después de la charla.",

  paginas: [
    "/ (inicio)",
    "/estudio y sus servicios: /estudio/identidad-de-marca, /estudio/produccion-audiovisual, /estudio/tienda-online, /estudio/redes-y-contenido, /estudio/estrategia, /estudio/registro-de-marca",
    "/consultoria y una página por solución en /consultoria/...",
    "/salud y sus guías (+18)",
    "/noticias",
    "/notas (guías propias)",
    "/red (profesionales)",
    "/tu-marca (prueba de marca)",
    "/mendoza y /san-juan",
    "/legal (privacidad y términos)",
  ],
} as const;
