/**
 * NARE · respuesta del chat (POST /api/nare).
 * Usa la cuenta propia de Google Gemini (secreto GEMINI_API_KEY, de Google AI Studio):
 * así las charlas NO gastan créditos de Lovable. Lovable AI (LOVABLE_API_KEY) queda apagada salvo que
 * se cargue el secreto NARE_USAR_LOVABLE = si, porque gasta los créditos con los que se edita la web. Las claves viven solo en el servidor: nunca llegan al navegador.
 * Si no hay clave o la IA no responde, devuelve un aviso y el chat ofrece WhatsApp.
 */
import { createFileRoute } from "@tanstack/react-router";
import { instruccionesNare, type AreaNare } from "@/lib/nare-prompt";

/** Proveedores en orden de preferencia. Los dos aceptan el mismo formato de pedido. */
const PROVEEDORES = [
  {
    nombre: "Gemini (cuenta propia)",
    clave: "GEMINI_API_KEY",
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    modelo: "gemini-2.5-flash",
  },
  {
    nombre: "Lovable AI",
    clave: "LOVABLE_API_KEY",
    url: "https://ai.gateway.lovable.dev/v1/chat/completions",
    modelo: "google/gemini-2.5-flash",
  },
] as const;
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

function leerEnv(nombre: string): string | undefined {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  const valor = env?.[nombre]?.trim();
  return valor ? valor : undefined;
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

        // Lovable AI gasta los mismos créditos con los que se edita la web: solo se usa si se pide
        // a propósito con el secreto NARE_USAR_LOVABLE = si.
        const usarLovable = leerEnv("NARE_USAR_LOVABLE")?.toLowerCase() === "si";
        const disponibles = PROVEEDORES.flatMap((p) => {
          if (p.clave === "LOVABLE_API_KEY" && !usarLovable) return [];
          const clave = leerEnv(p.clave);
          return clave ? [{ ...p, valor: clave }] : [];
        });
        if (!disponibles.length) {
          console.error("NARE: falta GEMINI_API_KEY (o LOVABLE_API_KEY) en los secretos de Lovable.");
          return json(RESPALDO);
        }

        const sistema = instruccionesNare(area, pagina);
        for (const p of disponibles) {
          try {
            const res = await fetch(p.url, {
              method: "POST",
              headers: { Authorization: `Bearer ${p.valor}`, "Content-Type": "application/json" },
              body: JSON.stringify({
                model: p.modelo,
                messages: [{ role: "system", content: sistema }, ...mensajes],
              }),
            });
            if (!res.ok) {
              // 429: demasiados pedidos o límite gratis · 402: sin créditos · 400/401/403: clave mal cargada.
              console.error(`NARE: ${p.nombre} respondió`, res.status, await res.text().catch(() => ""));
              continue;
            }
            const data = (await res.json()) as {
              choices?: { message?: { content?: string } }[];
            };
            const texto = data.choices?.[0]?.message?.content?.trim();
            if (texto) return json({ reply: texto });
          } catch (error) {
            console.error(`NARE: error al llamar a ${p.nombre}`, error);
          }
        }
        return json(RESPALDO);
      },
    },
  },
});
