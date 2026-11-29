import { SOLUCIONES, type Solucion } from "@/data/soluciones";
import type { Pregunta } from "@/data/servicios";

/**
 * Una página por solución de FNX Consultoría, en /consultoria/<slug>.
 * El contenido sale de `soluciones.ts` (alcance, entregables, plazo) más lo que se escribe acá.
 * FNX Alianzas no tiene página propia hasta que las abogadas revisen el texto.
 * Nada de importes ni condiciones internas: el repositorio es público.
 */
export interface PaginaSolucion {
  slug: string;
  solucion: Solucion;
  /** Título para Google, con la ubicación. */
  title: string;
  description: string;
  /** Titular de la página (h1). */
  lead: string;
  accent: string;
  resumen: string;
  cuando: string[];
  plazoTexto: string;
  faq: Pregunta[];
}

const UBICACION = "Sedes en San Juan y Mendoza y trabajo en todo el país";

function sol(id: Solucion["id"]): Solucion {
  const found = SOLUCIONES.find((s) => s.id === id);
  if (!found) throw new Error(`Solución inexistente: ${id}`);
  return found;
}

/** Preguntas que se repiten en todas las páginas. */
function comunes(s: Solucion): Pregunta[] {
  return [
    {
      question: `¿Cuánto cuesta ${s.nombre}?`,
      answer:
        "Depende del alcance, por eso armamos una propuesta a medida y por escrito, con lo que incluye, lo que entregamos y el plazo. No empezamos a trabajar hasta que la aceptás.",
    },
    {
      question: `¿Cómo empiezo con ${s.nombre}?`,
      answer:
        "Escribinos por WhatsApp o dejá tus datos en el formulario. Hacemos una charla de 15 minutos sin costo, entendemos qué necesitás y te pasamos la propuesta por escrito.",
    },
  ];
}

function armar(
  id: Solucion["id"],
  data: Omit<PaginaSolucion, "solucion" | "faq" | "description"> & { descripcion: string },
): PaginaSolucion {
  const s = sol(id);
  const { descripcion, ...rest } = data;
  return {
    ...rest,
    solucion: s,
    description: `${descripcion} ${UBICACION}.`,
    faq: [
      { question: `¿Qué incluye ${s.nombre}?`, answer: s.incluye },
      { question: `¿Para quién es ${s.nombre}?`, answer: s.para },
      { question: "¿Qué entregables recibo?", answer: s.entregables },
      { question: "¿Cuánto tarda?", answer: data.plazoTexto },
      { question: "¿Qué no incluye?", answer: s.alcance },
      ...comunes(s),
    ],
  };
}

export const PAGINAS_SOLUCION: PaginaSolucion[] = [
  armar("diagnostic", {
    slug: "diagnostico-empresarial",
    title: "Diagnóstico empresarial en Mendoza y San Juan | FNX Consultoría",
    descripcion:
      "FNX Diagnóstico: entendemos tu situación, ordenamos las prioridades y te entregamos un informe ejecutivo con un plan de acción.",
    lead: "Diagnóstico empresarial",
    accent: "en Mendoza y San Juan.",
    resumen:
      "FNX Diagnóstico es el primer paso. En 1 a 2 semanas entendemos tu situación, ordenamos las prioridades y te entregamos un informe ejecutivo con un plan de acción.",
    cuando: [
      "Tenés una empresa en marcha y no tenés claras las prioridades.",
      "Tenés una idea definida y querés saber si conviene avanzar y cómo.",
      "Invertís tiempo y recursos sin saber qué está funcionando.",
    ],
    plazoTexto: "Entre 1 y 2 semanas, según el tamaño de la empresa o del proyecto.",
  }),
  armar("start", {
    slug: "lanzamiento-de-negocios",
    title:
      "Lanzamiento de negocios y proyectos de inversión en Mendoza y San Juan | FNX Consultoría",
    descripcion:
      "FNX Lanzamiento: modelo de negocio, prefactibilidad, presupuesto inicial, marca y canales para crear y lanzar tu negocio, con estudio creativo propio.",
    lead: "Lanzá tu negocio",
    accent: "con plan y con marca.",
    resumen:
      "FNX Lanzamiento reúne el plan, el presupuesto inicial, la estrategia de marca y los canales para crear tu negocio. Si el proyecto lo necesita, el estudio creativo propio suma identidad, video, tienda y redes en la misma propuesta.",
    cuando: [
      "Querés estructurar o lanzar un negocio nuevo.",
      "Sos inversor y necesitás evaluar un proyecto antes de comprometer capital.",
      "Querés que plan, marca y canales salgan de un mismo equipo.",
    ],
    plazoTexto: "Entre 4 y 8 semanas, según el alcance que quede escrito en la propuesta.",
  }),
  armar("project", {
    slug: "direccion-de-proyectos",
    title: "Dirección y coordinación de proyectos en Mendoza y San Juan | FNX Consultoría",
    descripcion:
      "FNX Implementación: planificación, cronograma, coordinación de proveedores y seguimiento de costos y avances para ejecutar tu proyecto.",
    lead: "Dirección de proyectos",
    accent: "de la idea a la obra.",
    resumen:
      "FNX Implementación planifica y coordina la ejecución de tu inversión, tu ampliación o tu proyecto productivo. Un responsable, un cronograma y un tablero de hitos para que veas el avance en cada etapa.",
    cuando: [
      "Vas a ejecutar una inversión, una ampliación o un proyecto productivo.",
      "Tenés varios proveedores y nadie que los coordine.",
      "Querés controlar costos y avances con informes claros.",
    ],
    plazoTexto:
      "Depende de la dimensión y de las etapas del proyecto. El cronograma queda escrito en el plan de ejecución.",
  }),
  armar("growth", {
    slug: "desarrollo-comercial",
    title: "Desarrollo comercial y nuevos clientes para empresas | FNX Consultoría",
    descripcion:
      "FNX Expansión: diagnóstico comercial, propuesta de valor, prospección B2B y alianzas para conseguir clientes y abrir mercados.",
    lead: "Conseguí clientes",
    accent: "y abrí mercados.",
    resumen:
      "FNX Expansión ordena tu propuesta de valor, prospecta clientes y construye alianzas comerciales. Trabajamos con un plan, un registro de oportunidades e indicadores para medir el avance.",
    cuando: [
      "Querés más clientes o nuevos canales de venta.",
      "Buscás abrir mercados fuera de tu provincia.",
      "Necesitás una propuesta de valor clara y alianzas comerciales.",
    ],
    plazoTexto:
      "Proponemos un ciclo inicial de 3 meses, que se ajusta según los objetivos y el alcance.",
  }),
  armar("plan360", {
    slug: "acompanamiento-empresarial",
    title: "Acompañamiento empresarial 360 para pymes | FNX Consultoría",
    descripcion:
      "FNX 360: un equipo externo que acompaña tu gestión con estrategia, seguimiento operativo, desarrollo comercial y coordinación de especialistas.",
    lead: "Un equipo externo",
    accent: "que acompaña tu gestión.",
    resumen:
      "FNX 360 es el acompañamiento de largo plazo: estrategia, seguimiento operativo, desarrollo comercial y coordinación de marketing y de especialistas, con revisión periódica de prioridades y resultados.",
    cuando: [
      "Necesitás un equipo externo que acompañe tu gestión.",
      "Querés revisar prioridades y resultados de forma periódica.",
      "Tu pyme u organización crece y la dirección necesita apoyo.",
    ],
    plazoTexto:
      "Es un acompañamiento continuo, con revisión periódica de prioridades y resultados.",
  }),
];

export function paginaPorSlug(slug: string): PaginaSolucion | undefined {
  return PAGINAS_SOLUCION.find((p) => p.slug === slug);
}

export function paginaPorSolucion(id: Solucion["id"]): PaginaSolucion | undefined {
  return PAGINAS_SOLUCION.find((p) => p.solucion.id === id);
}

export const pathSolucion = (p: PaginaSolucion) => `/consultoria/${p.slug}`;
