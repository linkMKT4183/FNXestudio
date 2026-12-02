/**
 * NARE · respuesta del chat (POST /api/nare).
 * IA, en este orden (la primera que tenga clave cargada en Secrets de Lovable):
 *   1. Claude, de Anthropic (ANTHROPIC_API_KEY). No gasta créditos de Lovable; se paga por uso en la consola de Anthropic.
 *   2. Gemini, de Google (GEMINI_API_KEY). Respaldo; no gasta créditos de Lovable.
 *   3. Lovable AI (LOVABLE_API_KEY), solo si NARE_USAR_LOVABLE = si, porque gasta los créditos con los que se edita la web.
 * Con NOTION_TOKEN, además lee lo privado de Notion (estrategias) y guarda cada conversación en "NARE · Conversaciones".
 * Las claves viven solo en el servidor: nunca llegan al navegador.
 * Si ninguna IA responde, devuelve un aviso y el chat ofrece WhatsApp.
 */
import { createFileRoute } from "@tanstack/react-router";
import { instruccionesNare, type AreaNare } from "@/lib/nare-prompt";
import { conocimientoPrivado, marcarWhatsApp, registrarConversacion } from "@/lib/nare-notion";

const MAX_MENSAJES = 40;
const MAX_LARGO = 800;
const AREAS: AreaNare[] = ["estudio", "consultoria", "salud", "noticias"];
const MODELO_CLAUDE = "claude-haiku-5-5";

type Rol = "user" | "assistant";
interface Mensaje {
  role: Rol;
  content: string;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

/** Respuesta de respaldo: el chat la muestra con el botón de WhatsApp. */
const RESPALDO_TEXTO =
  "En este momento no puedo responder. Escribinos por WhatsApp y te contesta el equipo de FNX, de lunes a sábado de 8 a 22.";

function leerEnv(nombre: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  const valor = env?.[nombre]?.trim();
  return valor ? valor : undefined;
}

function leerMensajes(valor: unknown): Mensaje[] | null {
  if (!Array.isArray(valor) || valor.length === 0) return null;
  const mensajes: Mensaje[] = [];
  for (const m of valor.slice(-MAX_MENSAJES)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const texto = content.trim().slice(0, MAX_LARGO);
    if (texto) mensajes.push({ role, content: texto });
  }
  if (!mensajes.length || mensajes[mensajes.length - 1]?.role !== "user") return null;
  return mensajes;
}

/* ---------- Proveedores de IA ---------- */

interface Pedido {
  fijo: string;
  variable: string;
  mensajes: Mensaje[];
}

/** Qué pasó con cada IA en el último intento (sin claves): ayuda a revisar sin abrir los registros. */
let detalle: string[] = [];

async function conClaude(clave: string, p: Pedido): Promise<string | undefined> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": clave,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: MODELO_CLAUDE,
      max_tokens: 700,
      // La parte fija se guarda en caché: las preguntas siguientes salen mucho más baratas.
      system: [
        { type: "text", text: p.fijo, cache_control: { type: "ephemeral" } },
        { type: "text", text: p.variable },
      ],
      messages: p.mensajes,
    }),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    console.error("NARE: Claude respondió", res.status, txt);
    detalle.push(`Claude ${res.status}: ${txt.slice(0, 400)}`);
    return undefined;
  }
  const data = (await res.json()) as { content?: { type: string; text?: string }[] };
  return data.content
    ?.filter((c) => c.type === "text")
    .map((c) => c.text ?? "")
    .join("")
    .trim();
}

async function conCompatibleOpenAI(
  nombre: string,
  url: string,
  modelo: string,
  clave: string,
  p: Pedido,
): Promise<string | undefined> {
  // Si tarda más de 20 segundos, se corta y se prueba la siguiente opción.
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20_000);
  const res = await fetch(url, {
    method: "POST",
    signal: ctrl.signal,
    headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: modelo,
      messages: [{ role: "system", content: `${p.fijo}\n\n${p.variable}` }, ...p.mensajes],
    }),
  }).finally(() => clearTimeout(timer));
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    console.error(`NARE: ${nombre} respondió`, res.status, txt);
    detalle.push(`${nombre} ${res.status}: ${txt.slice(0, 400)}`);
    return undefined;
  }
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return data.choices?.[0]?.message?.content?.trim();
}

async function responder(p: Pedido): Promise<string | undefined> {
  detalle = [];
  const intentos: (() => Promise<string | undefined>)[] = [];
  const claude = leerEnv("ANTHROPIC_API_KEY");
  if (claude) intentos.push(() => conClaude(claude, p));
  const gemini = leerEnv("GEMINI_API_KEY");
  if (gemini) {
    // Dos modelos de Google: si el principal está saturado (pasa en la cuota gratis), prueba el liviano.
    for (const modelo of ["gemini-flash-latest", "gemini-flash-lite-latest"]) {
      intentos.push(() =>
        conCompatibleOpenAI(
          `Gemini (${modelo})`,
          "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
          modelo,
          gemini,
          p,
        ),
      );
    }
  }
  const lovable = leerEnv("LOVABLE_API_KEY");
  if (lovable && leerEnv("NARE_USAR_LOVABLE")?.toLowerCase() === "si")
    intentos.push(() =>
      conCompatibleOpenAI(
        "Lovable AI",
        "https://ai.gateway.lovable.dev/v1/chat/completions",
        "google/gemini-2.5-flash",
        lovable,
        p,
      ),
    );
  detalle.push(
    `claves: claude=${claude ? "si" : "no"} gemini=${gemini ? "si" : "no"}`,
  );
  if (!intentos.length) {
    console.error("NARE: no hay ninguna clave de IA en los secretos (ANTHROPIC_API_KEY o GEMINI_API_KEY).");
    return undefined;
  }
  for (const intento of intentos) {
    try {
      const texto = await intento();
      if (texto) return texto;
    } catch (error) {
      console.error("NARE: error al llamar a la IA", error);
      detalle.push(`error: ${String(error).slice(0, 160)}`);
    }
  }
  return undefined;
}

/* ---------- Ruta ---------- */

export const Route = createFileRoute("/api/nare")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: {
          messages?: unknown;
          area?: unknown;
          page?: unknown;
          registro?: unknown;
          evento?: unknown;
          minutos?: unknown;
        };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return json({ error: "Pedido inválido" }, 400);
        }

        const registro = typeof body.registro === "string" ? body.registro.slice(0, 40) : undefined;

        // Aviso del chat: la persona tocó "Seguir por WhatsApp".
        if (body.evento === "whatsapp") {
          if (registro) await marcarWhatsApp(registro);
          return json({ ok: true });
        }

        const mensajes = leerMensajes(body.messages);
        if (!mensajes) return json({ error: "Pedido inválido" }, 400);

        const area = AREAS.includes(body.area as AreaNare) ? (body.area as AreaNare) : "estudio";
        const pagina =
          typeof body.page === "string" && /^\/[\w\-/]*$/.test(body.page)
            ? body.page.slice(0, 80)
            : "/";

        const privado = await conocimientoPrivado();
        const minutos =
          typeof body.minutos === "number" && body.minutos >= 0
            ? Math.min(Math.floor(body.minutos), 60)
            : 0;
        const { fijo, variable } = instruccionesNare(area, pagina, privado, minutos);
        const texto = await responder({ fijo, variable, mensajes });

        const reply = texto ?? RESPALDO_TEXTO;
        const nuevoRegistro = await registrarConversacion({
          registro,
          area,
          pagina,
          mensajes: [...mensajes, { role: "assistant", content: reply }],
          sinRespuesta: !texto,
        });

        return json(
          texto
            ? { reply, registro: nuevoRegistro }
            : { reply, whatsapp: true, fallback: true, registro: nuevoRegistro, detalle },
        );
      },
    },
  },
});
