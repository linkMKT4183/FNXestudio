/**
 * Lo que sabe NARE: se arma solo con los mismos datos que publica la web.
 * Si cambia un texto en src/data, NARE lo sabe en la próxima publicación, sin tocar este archivo.
 * Se usa solo en el servidor (api/nare).
 */
import { SOLUCIONES } from "@/data/soluciones";
import { SERVICIOS } from "@/data/servicios";
import { FRENTES } from "@/data/catalogo";
import { FAQ_INICIO, FAQ_ESTUDIO } from "@/data/comunicacion-faq";
import { FAQ_CONSULTORIA, DOLORES } from "@/data/consultoria-faq";
import { GUIAS_SALUD } from "@/data/salud-guias";
import { PASOS, CONDICIONES } from "@/data/proceso";
import { CIUDADES } from "@/data/ciudades";
import { INSTAGRAM_ACCOUNTS, PARTNERS } from "@/config/site";
import { NARE_BASE } from "@/data/nare-base";
import { NOTAS } from "@/data/notas";
import { PAGINAS_SOLUCION } from "@/data/consultoria-paginas";
import { PROFESIONES } from "@/lib/red";

/** Campos que no aportan a la conversación (imágenes, íconos, temas internos de WhatsApp, SEO). */
const SIN_USO = new Set([
  "image",
  "imagen",
  "img",
  "images",
  "icon",
  "alt",
  "topic",
  "whatsapp",
  "title",
  "description",
  "prioridad",
  "entrada",
]);

function limpiar(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(limpiar);
  if (valor && typeof valor === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor as Record<string, unknown>)) {
      if (SIN_USO.has(k) || typeof v === "function") continue;
      const limpio = limpiar(v);
      if (limpio !== undefined) out[k] = limpio;
    }
    return out;
  }
  if (typeof valor === "string" || typeof valor === "number" || typeof valor === "boolean") {
    return valor;
  }
  return undefined;
}

const bloque = (titulo: string, datos: unknown) =>
  `### ${titulo}\n${JSON.stringify(limpiar(datos))}`;

let cache: string | null = null;

export function conocimientoNare(): string {
  if (cache) return cache;
  const notas = NOTAS.map((n) => ({
    nota: n.title,
    pagina: `/notas/${n.slug}`,
    secciones: n.sections,
  }));
  cache = [
    bloque("FNX: quiénes somos, áreas, contacto, red y reglas públicas", NARE_BASE),
    bloque("Cómo se trabaja con FNX (pasos)", PASOS),
    bloque("Condiciones de trabajo de FNX Estudio", CONDICIONES),
    bloque("Preguntas frecuentes del inicio", FAQ_INICIO),
    bloque("FNX Consultoría: las seis soluciones (plazos orientativos)", SOLUCIONES),
    bloque("FNX Consultoría: qué resolvemos, por necesidad", FRENTES),
    bloque("FNX Consultoría: problemas que nos traen", DOLORES),
    bloque("FNX Consultoría: preguntas frecuentes", FAQ_CONSULTORIA),
    bloque("FNX Estudio: servicios (cada uno tiene su página en la web)", SERVICIOS),
    bloque(
      "FNX Consultoría: página de cada solución",
      PAGINAS_SOLUCION.map(({ solucion, ...p }) => ({ solucion: solucion.nombre, pagina: `/consultoria/${p.slug}`, ...p })),
    ),
    bloque("FNX Estudio: preguntas frecuentes", FAQ_ESTUDIO),
    bloque("Notas propias publicadas en /notas", notas),
    bloque("Red: profesiones que pueden postularse", PROFESIONES),
    bloque("FNX Salud (+18): guías publicadas", GUIAS_SALUD),
    bloque("Páginas por ciudad", CIUDADES),
    bloque("Cuentas de Instagram (usuario vacío = todavía no existe)", INSTAGRAM_ACCOUNTS),
    bloque("Partners", PARTNERS),
  ].join("\n\n");
  return cache;
}
