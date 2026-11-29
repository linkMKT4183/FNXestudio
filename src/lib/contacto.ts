import { postForm } from "@/lib/leads";

/**
 * Formulario corto de contacto (inicio y Consultoría).
 * Usa el mismo servicio de envío que la guía y la postulación a la red: cada consulta llega como mail a FNX.
 */
export const CONTACTO_INTERESES = [
  "FNX Diagnóstico · Entender mi situación",
  "FNX Lanzamiento · Crear y lanzar un negocio",
  "FNX Implementación · Coordinar mi proyecto",
  "FNX Expansión · Conseguir clientes",
  "FNX 360 · Un equipo que acompañe mi gestión",
  "FNX Alianzas · Un proyecto con potencial",
  "FNX Estudio · Marca, video, tienda o redes",
  "Todavía no sé",
] as const;

export type ContactoInteres = (typeof CONTACTO_INTERESES)[number];

export interface Contacto {
  nombre: string;
  mail: string;
  whatsapp: string;
  interes: ContactoInteres | "";
  /** Empresa o proyecto (opcional). */
  empresa: string;
  /** Mensaje breve (opcional). */
  mensaje: string;
  /** Aceptó la política de privacidad. La casilla arranca sin marcar. */
  consentimiento: boolean;
  /** Campo trampa para robots: una persona nunca lo completa. */
  trampa: string;
}

export type ContactoErrors = Partial<Record<keyof Contacto, string>>;

export const CONTACTO_VACIO: Contacto = {
  nombre: "",
  mail: "",
  whatsapp: "",
  interes: "",
  empresa: "",
  mensaje: "",
  consentimiento: false,
  trampa: "",
};

export function validateContacto(c: Contacto): ContactoErrors {
  const errors: ContactoErrors = {};
  if (c.nombre.trim().length < 2) errors.nombre = "Contanos tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.mail.trim())) errors.mail = "Revisá el mail.";
  if (c.whatsapp.replace(/\D/g, "").length < 8)
    errors.whatsapp = "Dejanos un WhatsApp con código de área.";
  if (!c.interes) errors.interes = "Elegí qué necesitás.";
  if (!c.consentimiento)
    errors.consentimiento = "Necesitamos que aceptes la política de privacidad para responderte.";
  return errors;
}

export function buildContactoPayload(c: Contacto, origen: string): Record<string, string> {
  const payload: Record<string, string> = {
    _subject: `Nueva consulta de la web: ${c.nombre.trim()} (${c.interes})`,
    _template: "table",
    _captcha: "false",
    _replyto: c.mail.trim(),
    _autoresponse:
      `Hola ${c.nombre.trim()}, gracias por escribirnos. Recibimos tu consulta y te respondemos por WhatsApp o por mail. ` +
      "La primera charla de 15 minutos es sin costo. Tus datos se tratan con confidencialidad, conforme a la Ley 25.326. Equipo FNX",
    Nombre: c.nombre.trim(),
    Mail: c.mail.trim(),
    WhatsApp: c.whatsapp.trim(),
    "Qué necesita": c.interes,
    Consentimiento: "Aceptó la política de privacidad (Ley 25.326)",
    Origen: `fnxestudio.com · ${origen}`,
  };
  if (c.empresa.trim()) payload["Empresa o proyecto"] = c.empresa.trim();
  if (c.mensaje.trim()) payload["Mensaje"] = c.mensaje.trim();
  return payload;
}

/** Envía la consulta. Si el campo trampa viene completo, no envía nada y responde como si hubiera salido bien. */
export async function sendContacto(
  c: Contacto,
  origen: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  if (c.trampa.trim()) return true;
  return postForm(buildContactoPayload(c, origen), fetchImpl);
}
