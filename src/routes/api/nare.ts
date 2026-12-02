/**
 * NARE · respuesta del chat (POST /api/nare).
 * Usa la IA de Lovable (Lovable AI Gateway) con la clave LOVABLE_API_KEY, que Lovable crea
 * al activar Cloud y la IA del proyecto. La clave vive solo en el servidor: nunca llega al navegador.
 * Si falta la clave o se terminan los créditos, responde con un aviso y el chat ofrece WhatsApp.
 */
import { createFileRoute } from "@tanstack/react-router";
import { instruccionesNare, type AreaNare } from "@/lib/nare-prompt";

const GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";
const MODELO = "google/gemini-2.5-flash";
const MAX_MENSAJES = 16;
const MAX_LARGO = 800;
const AREAS: AreaNare[] = ["estudio", "consultoria", "salud", "noticias"];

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
const RESPALDO = {
  reply:
    "En este momento no puedo responder. Escribinos por WhatsApp y te contesta el equipo de FNX, de lunes a sábado de 8 a 22.",
  whatsapp: true,
  fallback: true,
};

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

function leerClave(): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  return env?.LOVABLE_API_KEY;
}

export const Route = createFileRoute("/api/nare")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: { messages?: unknown; area?: unknown; page?: unknown };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return json({ error: "Pedido inválido" }, 400);
        }

        const mensajes = leerMensajes(body.messages);
        if (!mensajes) return json({ error: "Pedido inválido" }, 400);

        const area = AREAS.includes(body.area as AreaNare) ? (body.area as AreaNare) : "estudio";
        const pagina =
          typeof body.page === "string" && /^\/[\w\-/]*$/.test(body.page)
            ? body.page.slice(0, 80)
            : "/";

        const clave = leerClave();
        if (!clave) {
          console.error("NARE: falta LOVABLE_API_KEY (activar Cloud y la IA en Lovable).");
          return json(RESPALDO);
        }

        try {
          const res = await fetch(GATEWAY, {
            method: "POST",
            headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
            body: JSON.stringify({
              model: MODELO,
              messages: [{ role: "system", content: instruccionesNare(area, pagina) }, ...mensajes],
            }),
          });

          if (!res.ok) {
            // 429: demasiados pedidos · 402: sin créditos de IA en Lovable.
            console.error("NARE: la IA respondió", res.status, await res.text().catch(() => ""));
            return json(RESPALDO);
          }

          const data = (await res.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const texto = data.choices?.[0]?.message?.content?.trim();
          if (!texto) return json(RESPALDO);

          return json({ reply: texto });
        } catch (error) {
          console.error("NARE: error al llamar a la IA", error);
          return json(RESPALDO);
        }
      },
    },
  },
});
