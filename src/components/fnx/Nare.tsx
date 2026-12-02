import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/config/site";
import { trackEvent } from "@/lib/track";
import { cn } from "@/lib/utils";
import { areaFromPath } from "./SiteChrome";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * NARE · asistente virtual de FNX. Aparece en todas las páginas, con el color del área.
 * Es una IA y lo dice siempre. Responde con lo que publica la web y pasa a WhatsApp con un resumen.
 * La respuesta la arma el servidor en src/routes/api/nare.ts.
 */

interface Msg {
  role: "user" | "assistant";
  content: string;
  /** Resumen para WhatsApp cuando NARE ofrece seguir por ahí. */
  wa?: string | undefined;
  /** Respuesta de respaldo (sin IA disponible). */
  fallback?: boolean | undefined;
}

const SALUDO = "Hola, soy NARE, la asistente virtual de FNX. ¿En qué te ayudo?";
/** La charla dura como máximo 20 minutos; después se pasa a WhatsApp. */
const MAX_MINUTOS = 20;
const MAX_PREGUNTAS = 60;
const KEY_OK = "fnx-nare-aviso";
const KEY_CHAT = "fnx-nare-chat";
const KEY_REGISTRO = "fnx-nare-registro";
const KEY_INICIO = "fnx-nare-inicio";

const SUGERENCIAS: Record<string, string[]> = {
  estudio: [
    "Quiero hacer crecer mi marca",
    "Tengo una pyme y no sé por dónde empezar",
    "Necesito orientación en salud (+18)",
  ],
  consultoria: [
    "¿Por dónde conviene empezar?",
    "Tengo un proyecto y necesito ordenarlo",
    "¿Cómo es la charla de 15 minutos?",
  ],
  salud: [
    "¿Cómo es el trámite del REPROCANN?",
    "Quiero que me ayuden con mi trámite",
    "Quiero renovar mi REPROCANN",
  ],
  noticias: [
    "Quiero hacer crecer mi marca",
    "Tengo una pyme y no sé por dónde empezar",
    "¿Cómo trabaja FNX?",
  ],
};

const MARCA_WA = /\[\[\s*WHATSAPP\s*:\s*([^\]]*)\]\]/i;

function separarWhatsApp(texto: string): { content: string; wa?: string | undefined } {
  const m = texto.match(MARCA_WA);
  if (!m) return { content: texto.trim() };
  return {
    content: texto.replace(MARCA_WA, "").trim(),
    // Si la IA repite el saludo, se saca para no duplicarlo en el mensaje de WhatsApp.
    wa: (m[1] ?? "")
      .replace(/^hola\s*fnx[,.]?\s*(vengo del chat con nare de la web[:.]?)?\s*/i, "")
      .trim()
      .slice(0, 600),
  };
}

function linkWhatsApp(resumen?: string | undefined): string {
  const base = "Hola FNX, vengo del chat con NARE de la web";
  const texto = resumen ? `${base}: ${resumen}` : `${base}. Quiero hacer una consulta.`;
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;
}

function leer<T>(key: string, fallback: T, storage: "local" | "session"): T {
  try {
    const raw = (storage === "local" ? window.localStorage : window.sessionStorage).getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function guardar(key: string, value: unknown, storage: "local" | "session") {
  try {
    (storage === "local" ? window.localStorage : window.sessionStorage).setItem(
      key,
      JSON.stringify(value),
    );
  } catch {
    /* sin almacenamiento: el chat sigue funcionando */
  }
}

function NareAvatar({ className }: { className?: string | undefined }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "nare-n flex shrink-0 items-center justify-center rounded-full bg-area font-sans font-extrabold leading-none text-area-foreground",
        className,
      )}
    >
      N
    </span>
  );
}

function BotonWhatsApp({
  resumen,
  onClick,
}: {
  resumen?: string | undefined;
  onClick: () => void;
}) {
  return (
    <a
      href={linkWhatsApp(resumen)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="mt-2 inline-flex h-10 items-center gap-2 rounded-full bg-area px-4 text-sm font-semibold text-area-foreground transition-transform hover:scale-[1.02] motion-reduce:transition-none"
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      Seguir por WhatsApp
    </a>
  );
}

export function Nare() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const area = areaFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [aceptado, setAceptado] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const registroRef = useRef<string | undefined>(undefined);
  const inicioRef = useRef<number | undefined>(undefined);
  const [, setTic] = useState(0);
  // En Salud, NARE espera a que la persona confirme que es mayor de 18 en el aviso de edad.
  const [avisoEdad, setAvisoEdad] = useState(false);
  useEffect(() => {
    if (area !== "salud") {
      setAvisoEdad(false);
      return;
    }
    const revisar = () => setAvisoEdad(Boolean(document.getElementById("aviso-edad-titulo")));
    revisar();
    const id = window.setInterval(revisar, 700);
    return () => window.clearInterval(id);
  }, [area, pathname]);
  const listaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);

  // Recupera el aviso aceptado y la charla de esta visita.
  useEffect(() => {
    setAceptado(leer(KEY_OK, false, "local"));
    setMsgs(leer<Msg[]>(KEY_CHAT, [], "session"));
    registroRef.current = leer<string | undefined>(KEY_REGISTRO, undefined, "session");
    inicioRef.current = leer<number | undefined>(KEY_INICIO, undefined, "session");
  }, []);

  // Revisa cada 30 segundos si ya pasaron los 20 minutos de charla.
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setTic((t) => t + 1), 30_000);
    return () => window.clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (msgs.length) guardar(KEY_CHAT, msgs.slice(-30), "session");
  }, [msgs]);

  useEffect(() => {
    listaRef.current?.scrollTo({ top: listaRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, cargando, open]);

  const cerrar = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => botonRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    window.addEventListener("keydown", onKey);
    if (aceptado) window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, aceptado, cerrar]);

  const preguntas = msgs.filter((m) => m.role === "user").length;
  const minutos = inicioRef.current ? (Date.now() - inicioRef.current) / 60_000 : 0;
  const limite = preguntas >= MAX_PREGUNTAS || minutos >= MAX_MINUTOS;

  async function enviar(contenido: string) {
    const limpio = contenido.trim().slice(0, 800);
    if (!limpio || cargando || limite) return;
    if (!inicioRef.current) {
      inicioRef.current = Date.now();
      guardar(KEY_INICIO, inicioRef.current, "session");
    }
    const historial: Msg[] = [...msgs, { role: "user", content: limpio }];
    setMsgs(historial);
    setTexto("");
    setCargando(true);
    trackEvent("nare_mensaje", { area, page: pathname });
    try {
      const res = await fetch("/api/nare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          area,
          page: pathname,
          registro: registroRef.current,
          minutos: Math.floor((Date.now() - (inicioRef.current ?? Date.now())) / 60_000),
          messages: historial.slice(-40).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        whatsapp?: boolean;
        fallback?: boolean;
        registro?: string;
      };
      if (data.registro && data.registro !== registroRef.current) {
        registroRef.current = data.registro;
        guardar(KEY_REGISTRO, data.registro, "session");
      }
      if (!res.ok || !data.reply) throw new Error("sin respuesta");
      const { content, wa } = separarWhatsApp(data.reply);
      setMsgs((prev) => [
        ...prev,
        {
          role: "assistant",
          content,
          wa: wa ?? (data.whatsapp ? "" : undefined),
          fallback: data.fallback,
        },
      ]);
    } catch {
      setMsgs((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Se cortó la conexión. Probá de nuevo o escribinos por WhatsApp y te responde el equipo.",
          wa: "",
          fallback: true,
        },
      ]);
    } finally {
      setCargando(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void enviar(texto);
  };

  const aceptar = () => {
    guardar(KEY_OK, true, "local");
    setAceptado(true);
    trackEvent("nare_aviso_aceptado", { area });
  };

  const abrir = () => {
    setOpen(true);
    trackEvent("nare_abrir", { area, page: pathname });
  };

  const clickWa = () => {
    trackEvent("whatsapp_click", { origen: "nare", area, page: pathname });
    if (registroRef.current) {
      void fetch("/api/nare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ evento: "whatsapp", registro: registroRef.current }),
        keepalive: true,
      }).catch(() => undefined);
    }
  };

  if (avisoEdad) return null;

  return (
    <>
      {/* Botón para abrir */}
      <button
        ref={botonRef}
        type="button"
        onClick={abrir}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "nare-lanzador fixed right-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/95 py-1 pl-1 pr-4 text-sm font-semibold text-foreground shadow-lg backdrop-blur-md transition-[opacity,transform] duration-200 hover:border-area motion-reduce:transition-none",
          // En el inicio del celular la barra de WhatsApp ocupa el borde de abajo.
          pathname === "/" ? "bottom-24 md:bottom-6" : "bottom-6",
          open ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100",
        )}
      >
        <NareAvatar className="h-10 w-10 text-xl" />
        Hablá con NARE
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="nare-titulo"
          className="nare-panel fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] flex-col overflow-hidden rounded-t-3xl border border-border bg-background shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:h-[min(620px,calc(100dvh-6rem))] sm:w-[390px] sm:rounded-3xl"
        >
          {/* Encabezado */}
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <NareAvatar className="h-10 w-10 text-xl" />
            <div className="min-w-0 flex-1">
              <p id="nare-titulo" className="text-sm font-semibold text-foreground">
                NARE
              </p>
              <p className="text-xs text-muted-foreground">Asistente virtual de FNX · es una IA</p>
            </div>
            <button
              type="button"
              onClick={cerrar}
              aria-label="Cerrar el chat"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {!aceptado ? (
            /* Aviso antes de chatear (Ley 25.326) */
            <div className="flex flex-1 flex-col justify-center gap-4 overflow-y-auto px-6 py-6">
              <NareAvatar className="h-14 w-14 text-3xl" />
              <h2 className="headline text-3xl text-foreground">
                Hola, soy <span className="text-area">NARE.</span>
              </h2>
              <p className="text-base text-foreground">
                Estoy acá para ayudarte. Contame qué necesitás y te digo por dónde empezar.
              </p>
              <p className="text-xs text-muted-foreground">
                Tus datos están protegidos por la Ley 25.326. Por tu seguridad, no compartas DNI,
                datos bancarios ni de salud.{" "}
                <a href="/legal" className="underline underline-offset-2 hover:text-foreground">
                  Ver política de privacidad
                </a>
                .
              </p>
              <button
                type="button"
                onClick={aceptar}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-area px-6 text-sm font-semibold text-area-foreground"
              >
                Empezar
              </button>
            </div>
          ) : (
            <>
              {/* Conversación */}
              <div
                ref={listaRef}
                className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
                aria-live="polite"
              >
                <div className="nare-in max-w-[88%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
                  {SALUDO}
                  {area === "salud" ? (
                    <span className="mt-1 block text-xs text-muted-foreground">
                      FNX Salud es solo para mayores de 18 y no reemplaza la consulta médica.
                    </span>
                  ) : null}
                </div>

                {msgs.length === 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {(SUGERENCIAS[area] ?? SUGERENCIAS.estudio ?? []).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => void enviar(s)}
                        className="rounded-full border border-area/60 px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-area hover:text-area-foreground"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                ) : null}

                {msgs.map((m, i) =>
                  m.role === "user" ? (
                    <div
                      key={i}
                      className="nare-in ml-auto max-w-[85%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-area px-4 py-3 text-sm text-area-foreground"
                    >
                      {m.content}
                    </div>
                  ) : (
                    <div key={i} className="nare-in max-w-[88%]">
                      <div className="whitespace-pre-line rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
                        {m.content}
                      </div>
                      {m.wa !== undefined ? (
                        <BotonWhatsApp resumen={m.wa || undefined} onClick={clickWa} />
                      ) : null}
                    </div>
                  ),
                )}

                {cargando ? (
                  <div
                    className="nare-in flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-muted px-4 py-3"
                    aria-label="NARE está escribiendo"
                  >
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="wa-dot h-2 w-2 rounded-full bg-muted-foreground"
                        style={{ animationDelay: `${i * 160}ms` }}
                      />
                    ))}
                  </div>
                ) : null}

                {limite ? (
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-muted px-4 py-3 text-sm text-foreground">
                    Se cumplieron los 20 minutos de charla. Para seguir, te paso con el equipo de FNX
                    por WhatsApp, con lo que hablamos.
                    <BotonWhatsApp
                      resumen={[...msgs].reverse().find((m) => m.wa)?.wa || undefined}
                      onClick={clickWa}
                    />
                  </div>
                ) : null}
              </div>

              {/* Escribir */}
              <form onSubmit={onSubmit} className="border-t border-border px-3 pb-3 pt-3">
                <div className="flex items-end gap-2">
                  <label htmlFor="nare-texto" className="sr-only">
                    Escribí tu consulta
                  </label>
                  <textarea
                    id="nare-texto"
                    ref={inputRef}
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void enviar(texto);
                      }
                    }}
                    rows={1}
                    maxLength={800}
                    disabled={limite}
                    placeholder="Escribí tu consulta"
                    className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-border bg-muted/50 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-area focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!texto.trim() || cargando || limite}
                    aria-label="Enviar"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-area text-area-foreground disabled:opacity-40"
                  >
                    <ArrowUp className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2 text-center text-[0.68rem] leading-snug text-muted-foreground">
                  NARE es una inteligencia artificial y puede equivocarse. Guardamos las preguntas
                  para mejorar la atención (Ley 25.326).
                </p>
              </form>
            </>
          )}
        </div>
      ) : null}
    </>
  );
}
