/**
 * NARE ↔ Notion (solo servidor).
 * 1) Lee el conocimiento PRIVADO de FNX desde Notion (estrategias por área y la página de NARE),
 *    así lo interno no queda en GitHub, que es público. Se refresca cada 10 minutos.
 * 2) Guarda cada conversación en la base "NARE · Conversaciones", con correos y teléfonos tachados.
 * Necesita el secreto NOTION_TOKEN (integración interna de Notion con acceso a "FNX · Estrategias por área").
 * Sin ese secreto, NARE funciona igual: solo no lee lo privado ni guarda conversaciones.
 */

const API = "https://api.notion.com/v1";
const VERSION = "2022-06-28";

/** Páginas de Notion que NARE lee. Son IDs, no secretos: sin el token no se pueden abrir. */
export const PAGINAS_PRIVADAS = [
  { titulo: "Página de NARE: lo que sabe, reglas y correcciones del equipo", id: "42a25c415adf811eb2a8d6991fe11c17" },
  { titulo: "Estrategia 00 · Base común", id: "42925c415adf81139990c5c83b8740f2" },
  { titulo: "Estrategia 01 · Estudio", id: "42925c415adf81ba83fada825c8b971d" },
  { titulo: "Estrategia 02 · Consultoría", id: "42925c415adf8105a74ddac25edf0909" },
  { titulo: "Estrategia 03 · Salud (+18)", id: "42925c415adf81b680a3c45d53940160" },
  { titulo: "Estrategia 04 · Noticias", id: "42925c415adf81388eecfcddbf8d6c23" },
] as const;

/** Base de datos "NARE · Conversaciones". */
const BASE_CONVERSACIONES = "42a25c415adf81b29a03c30ac4af61b0";

const REFRESCO_MS = 10 * 60 * 1000;
const MAX_PRIVADO = 60_000;

function token(): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  const t = env?.NOTION_TOKEN?.trim();
  return t ? t : undefined;
}

async function notion(path: string, init: RequestInit = {}, ms = 6000): Promise<unknown> {
  const t = token();
  if (!t) throw new Error("sin NOTION_TOKEN");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${t}`,
        "Notion-Version": VERSION,
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
    });
    if (!res.ok) {
      // Ayuda a detectar una clave mal pegada sin mostrarla: solo el comienzo y el largo.
      const pista = res.status === 401 ? ` (la clave empieza con "${t.slice(0, 4)}" y tiene ${t.length} caracteres)` : "";
      throw new Error(`Notion ${res.status}${pista}: ${await res.text().catch(() => "")}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Lectura de páginas ---------- */

interface RichText {
  plain_text?: string;
}
interface Bloque {
  id: string;
  type: string;
  has_children?: boolean;
  [k: string]: unknown;
}

function texto(rt: unknown): string {
  return Array.isArray(rt) ? (rt as RichText[]).map((r) => r.plain_text ?? "").join("") : "";
}

function lineaDeBloque(b: Bloque): string {
  const data = (b[b.type] ?? {}) as { rich_text?: unknown; cells?: unknown[]; title?: string };
  const t = texto(data.rich_text);
  switch (b.type) {
    case "heading_1":
      return `\n# ${t}`;
    case "heading_2":
      return `\n## ${t}`;
    case "heading_3":
      return `\n### ${t}`;
    case "bulleted_list_item":
    case "numbered_list_item":
    case "toggle":
      return `- ${t}`;
    case "to_do":
      return `- ${t}`;
    case "quote":
    case "callout":
      return `> ${t}`;
    case "table_row":
      return `| ${(data.cells ?? []).map((c) => texto(c)).join(" | ")} |`;
    case "paragraph":
      return t;
    default:
      return t;
  }
}

/** Tipos que no se leen: bases de datos (por ejemplo, las conversaciones) y subpáginas. */
const NO_ENTRAR = new Set(["child_database", "child_page", "link_to_page", "image", "file", "pdf", "video", "embed"]);

async function leerBloques(id: string, profundidad = 0): Promise<string[]> {
  const lineas: string[] = [];
  let cursor: string | undefined;
  do {
    const q = cursor ? `?page_size=100&start_cursor=${cursor}` : "?page_size=100";
    const r = (await notion(`/blocks/${id}/children${q}`)) as {
      results: Bloque[];
      has_more: boolean;
      next_cursor: string | null;
    };
    for (const b of r.results) {
      if (NO_ENTRAR.has(b.type)) continue;
      const l = lineaDeBloque(b);
      if (l.trim()) lineas.push(l);
      if (b.has_children && profundidad < 3) {
        lineas.push(...(await leerBloques(b.id, profundidad + 1)));
      }
    }
    cursor = r.has_more && r.next_cursor ? r.next_cursor : undefined;
  } while (cursor);
  return lineas;
}

let cachePrivado: { texto: string; hasta: number } | null = null;

/** Conocimiento privado desde Notion. Devuelve "" si no hay token o si Notion no responde. */
export async function conocimientoPrivado(): Promise<string> {
  if (!token()) return "";
  if (cachePrivado && cachePrivado.hasta > Date.now()) return cachePrivado.texto;
  try {
    const partes = await Promise.all(
      PAGINAS_PRIVADAS.map(async (p) => {
        try {
          return `### ${p.titulo}\n${(await leerBloques(p.id)).join("\n")}`;
        } catch (e) {
          console.error("NARE: no se pudo leer de Notion", p.titulo, e);
          return "";
        }
      }),
    );
    const todo = partes.filter(Boolean).join("\n\n").slice(0, MAX_PRIVADO);
    cachePrivado = { texto: todo, hasta: Date.now() + REFRESCO_MS };
    return todo;
  } catch (e) {
    console.error("NARE: error leyendo Notion", e);
    return cachePrivado?.texto ?? "";
  }
}

/* ---------- Registro de conversaciones ---------- */

/** Tacha correos, teléfonos, DNI, CUIT y números de cuenta antes de guardar. */
export function tacharDatos(s: string): string {
  return s
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[correo]")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "[número]");
}

function partes(s: string): { text: { content: string } }[] {
  const out: { text: { content: string } }[] = [];
  for (let i = 0; i < s.length && out.length < 90; i += 1900) {
    out.push({ text: { content: s.slice(i, i + 1900) } });
  }
  return out;
}

export interface Registro {
  /** ID de la fila en Notion; vacío en el primer mensaje. */
  registro?: string | undefined;
  area: string;
  pagina: string;
  mensajes: { role: "user" | "assistant"; content: string }[];
  sinRespuesta?: boolean;
}

/** Crea o actualiza la fila de la conversación. Devuelve su ID, o undefined si no se pudo. */
export async function registrarConversacion(r: Registro): Promise<string | undefined> {
  if (!token()) return undefined;
  const limpio = r.mensajes.map((m) => ({ ...m, content: tacharDatos(m.content) }));
  const primera = limpio.find((m) => m.role === "user")?.content ?? "(sin pregunta)";
  const conversacion = limpio
    .map((m) => `${m.role === "user" ? "Persona" : "NARE"}: ${m.content}`)
    .join("\n\n");
  const props: Record<string, unknown> = {
    "Primera pregunta": { title: [{ text: { content: primera.slice(0, 200) } }] },
    Área: { select: { name: r.area } },
    Página: { rich_text: partes(r.pagina) },
    Conversación: { rich_text: partes(conversacion) },
    Mensajes: { number: limpio.filter((m) => m.role === "user").length },
  };
  if (r.sinRespuesta) props["Sin respuesta de la IA"] = { checkbox: true };
  try {
    if (r.registro && /^[\w-]{32,36}$/.test(r.registro)) {
      await notion(`/pages/${r.registro}`, { method: "PATCH", body: JSON.stringify({ properties: props }) }, 4000);
      return r.registro;
    }
    const creada = (await notion(
      "/pages",
      {
        method: "POST",
        body: JSON.stringify({ parent: { database_id: BASE_CONVERSACIONES }, properties: props }),
      },
      4000,
    )) as { id?: string };
    return creada.id;
  } catch (e) {
    console.error("NARE: no se pudo guardar la conversación", e);
    return r.registro;
  }
}

/** Marca que la persona tocó "Seguir por WhatsApp". */
export async function marcarWhatsApp(registro: string): Promise<void> {
  if (!token() || !/^[\w-]{32,36}$/.test(registro)) return;
  try {
    await notion(
      `/pages/${registro}`,
      { method: "PATCH", body: JSON.stringify({ properties: { "Pasó a WhatsApp": { checkbox: true } } }) },
      4000,
    );
  } catch (e) {
    console.error("NARE: no se pudo marcar WhatsApp", e);
  }
}
