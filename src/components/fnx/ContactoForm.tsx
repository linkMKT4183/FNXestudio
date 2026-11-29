import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CONTACTO_INTERESES,
  CONTACTO_VACIO,
  sendContacto,
  validateContacto,
  type Contacto,
  type ContactoErrors,
} from "@/lib/contacto";
import { trackEvent } from "@/lib/track";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-area focus:outline-none focus:ring-2 focus:ring-area/30";

/**
 * Formulario corto para dejar los datos y que FNX responda por WhatsApp o mail.
 * Va junto al botón de WhatsApp: hay quien prefiere escribir desde la computadora.
 */
export function ContactoForm({ origen, idBase }: { origen: string; idBase: string }) {
  const [data, setData] = useState<Contacto>(CONTACTO_VACIO);
  const [errors, setErrors] = useState<ContactoErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const set = (key: keyof Contacto) => (value: string | boolean) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validateContacto(data);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    const ok = await sendContacto(data, origen);
    setStatus(ok ? "ok" : "error");
    if (ok) trackEvent("form_contacto_enviado", { origen });
  }

  if (status === "ok") {
    return (
      <div role="status" className="flex w-full flex-col gap-3 rounded-2xl border border-area p-6">
        <CheckCircle2 className="h-7 w-7 text-area" aria-hidden="true" />
        <p className="text-lg font-bold text-foreground">¡Listo, {data.nombre.trim()}!</p>
        <p className="text-sm text-muted-foreground">
          Recibimos tu consulta. Te respondemos por WhatsApp o por mail. La primera charla de 15
          minutos es sin costo.
        </p>
      </div>
    );
  }

  const id = (key: string) => `${idBase}-${key}`;
  const errId = (key: keyof Contacto) => `${idBase}-${key}-error`;
  const aria = (key: keyof Contacto) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? errId(key) : undefined,
  });
  const field = (key: keyof Contacto, label: string, input: ReactNode) => (
    <div className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
      <label htmlFor={id(key)}>{label}</label>
      {input}
      {errors[key] ? (
        <span id={errId(key)} className="text-xs font-normal text-destructive">
          {errors[key]}
        </span>
      ) : null}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {field(
          "nombre",
          "Nombre",
          <input
            id={id("nombre")}
            className={fieldClass}
            autoComplete="name"
            value={data.nombre}
            onChange={(e) => set("nombre")(e.target.value)}
            {...aria("nombre")}
          />,
        )}
        {field(
          "mail",
          "Mail",
          <input
            id={id("mail")}
            type="email"
            className={fieldClass}
            autoComplete="email"
            value={data.mail}
            onChange={(e) => set("mail")(e.target.value)}
            {...aria("mail")}
          />,
        )}
        {field(
          "whatsapp",
          "WhatsApp",
          <input
            id={id("whatsapp")}
            type="tel"
            className={fieldClass}
            autoComplete="tel"
            placeholder="261 555 1234"
            value={data.whatsapp}
            onChange={(e) => set("whatsapp")(e.target.value)}
            {...aria("whatsapp")}
          />,
        )}
        {field(
          "interes",
          "¿Qué necesitás?",
          <select
            id={id("interes")}
            className={cn(fieldClass, !data.interes && "text-muted-foreground")}
            value={data.interes}
            onChange={(e) => set("interes")(e.target.value)}
            {...aria("interes")}
          >
            <option value="">Elegí una opción</option>
            {CONTACTO_INTERESES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>,
        )}
        {field(
          "empresa",
          "Empresa o proyecto (opcional)",
          <input
            id={id("empresa")}
            className={fieldClass}
            autoComplete="organization"
            value={data.empresa}
            onChange={(e) => set("empresa")(e.target.value)}
          />,
        )}
        {field(
          "mensaje",
          "Contanos en una frase (opcional)",
          <input
            id={id("mensaje")}
            className={fieldClass}
            value={data.mensaje}
            onChange={(e) => set("mensaje")(e.target.value)}
          />,
        )}
      </div>

      {/* Campo trampa: queda fuera de la vista y de la navegación con teclado. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("sitio")}>No completar</label>
        <input
          id={id("sitio")}
          tabIndex={-1}
          autoComplete="off"
          value={data.trampa}
          onChange={(e) => set("trampa")(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-3 text-sm text-muted-foreground">
        <input
          id={id("consentimiento")}
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--area)]"
          checked={data.consentimiento}
          onChange={(e) => set("consentimiento")(e.target.checked)}
          {...aria("consentimiento")}
        />
        <label htmlFor={id("consentimiento")}>
          Acepto que FNX use estos datos solo para responder mi consulta. Leí la{" "}
          <Link to="/legal" hash="privacidad" className="underline hover:text-foreground">
            política de privacidad
          </Link>
          .
          {errors.consentimiento ? (
            <span id={errId("consentimiento")} className="mt-1 block text-xs text-destructive">
              {errors.consentimiento}
            </span>
          ) : null}
        </label>
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-destructive">
          No pudimos enviar la consulta. Probá de nuevo o escribinos por WhatsApp.
        </p>
      ) : null}

      <div>
        <Button type="submit" variant="area" size="lg" disabled={status === "sending"}>
          <Send className="h-5 w-5" aria-hidden="true" />
          {status === "sending" ? "Enviando…" : "Enviar mi consulta"}
        </Button>
      </div>

      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Tratamos tus datos con confidencialidad, según la Ley 25.326 de Protección de Datos
        Personales. No los vendemos ni los cedemos. Podés pedir verlos, corregirlos o borrarlos
        cuando quieras.
      </p>
    </form>
  );
}
