import type { Pregunta } from "@/data/servicios";
import type { WhatsAppTopic } from "@/config/site";

/**
 * Preguntas frecuentes de FNX Consultoría. Solo va lo que FNX puede sostener por escrito:
 * nada de precios, márgenes ni condiciones internas (el repositorio es público).
 */
export const FAQ_CONSULTORIA: Pregunta[] = [
  {
    question: "¿Cómo empiezo si no sé por dónde arrancar?",
    answer:
      "Escribinos por WhatsApp y hacemos una charla de 15 minutos sin costo. Escuchamos qué querés lograr y en qué etapa estás, y te decimos si conviene empezar por un FNX Diagnóstico o por otra solución. Después te pasamos una propuesta por escrito.",
  },
  {
    question: "¿Cuánto cuesta?",
    answer:
      "Depende del alcance, por eso armamos una propuesta a medida y por escrito, con lo que incluye, lo que entregamos y el plazo. No empezamos a trabajar hasta que la aceptás.",
  },
  {
    question: "¿Cuánto tarda?",
    answer:
      "Un FNX Diagnóstico lleva entre 1 y 2 semanas. Un FNX Lanzamiento, entre 4 y 8. Los proyectos de implementación dependen de su dimensión y se acuerdan por etapas. Todos los plazos son orientativos y quedan escritos en la propuesta.",
  },
  {
    question: "¿Trabajan solo en Mendoza y San Juan?",
    answer:
      "Tenemos sedes en San Juan y Mendoza y trabajamos en todo el país. La mayor parte del acompañamiento se hace a distancia, con reuniones de seguimiento.",
  },
  {
    question: "¿Qué pasa si mi proyecto necesita un abogado, un técnico u otro especialista?",
    answer:
      "Lo coordinamos nosotros con la red de especialistas verificados de FNX, y vos hablás con un solo equipo. Las firmas, los dictámenes y los actos que requieren matrícula los hace el profesional habilitado y se presupuestan aparte.",
  },
  {
    question: "¿Me pueden ayudar también con la marca, el video o la tienda online?",
    answer:
      "Sí. FNX tiene un estudio creativo propio: identidad, video, tienda online y redes salen del mismo equipo, en una única propuesta.",
  },
  {
    question: "¿Me garantizan resultados?",
    answer:
      "No prometemos resultados. Lo que sí garantizamos es el método: objetivos claros, alcance por escrito, un responsable por proyecto e informes de avance para que veas en qué punto estás.",
  },
  {
    question: "¿Cómo sigo el avance y qué pasa con lo que les cuento?",
    answer:
      "Tenés un responsable único, reuniones de seguimiento e informes de avance. Todo lo que nos contás es confidencial.",
  },
];

/** Los cuatro "me pasa esto" de la página: cada uno lleva a la solución que corresponde. */
export interface Dolor {
  pasa: string;
  detalle: string;
  solucion: string;
  cta: string;
  whatsapp: WhatsAppTopic;
}

export const DOLORES: Dolor[] = [
  {
    pasa: "No sé por dónde empezar",
    detalle: "Tenés una idea o una empresa en marcha, pero no tenés claras las prioridades.",
    solucion: "FNX Diagnóstico",
    cta: "Quiero ordenar mis prioridades",
    whatsapp: "diagnostic",
  },
  {
    pasa: "Quiero lanzar un negocio",
    detalle: "Hay una idea o una inversión por concretar y falta el plan, la marca y el camino.",
    solucion: "FNX Lanzamiento",
    cta: "Quiero lanzar mi negocio",
    whatsapp: "start",
  },
  {
    pasa: "Tengo un proyecto y falta quién lo coordine",
    detalle: "Hay que ordenar proveedores, costos y tiempos para que se ejecute como se planificó.",
    solucion: "FNX Implementación",
    cta: "Necesito coordinar mi proyecto",
    whatsapp: "project",
  },
  {
    pasa: "Mi empresa funciona, pero me faltan clientes",
    detalle: "Querés abrir mercados, sumar canales o generar alianzas comerciales.",
    solucion: "FNX Expansión",
    cta: "Quiero conseguir más clientes",
    whatsapp: "growth",
  },
];
