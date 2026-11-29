import { describe, expect, it, vi } from "vitest";
import { LEAD_ENDPOINT } from "@/lib/leads";
import {
  buildContactoPayload,
  CONTACTO_VACIO,
  sendContacto,
  validateContacto,
  type Contacto,
} from "@/lib/contacto";

const ok: Contacto = {
  ...CONTACTO_VACIO,
  nombre: "Ana",
  mail: "ana@mail.com",
  whatsapp: "261 555 1234",
  interes: "FNX Diagnóstico · Entender mi situación",
  consentimiento: true,
};

describe("formulario de contacto", () => {
  it("pide nombre, mail, WhatsApp, interés y consentimiento", () => {
    expect(validateContacto(ok)).toEqual({});
    expect(Object.keys(validateContacto(CONTACTO_VACIO)).sort()).toEqual([
      "consentimiento",
      "interes",
      "mail",
      "nombre",
      "whatsapp",
    ]);
  });

  it("arma el mail con los datos y suma solo los opcionales completos", () => {
    const base = buildContactoPayload(ok, "Consultoría");
    expect(base["Nombre"]).toBe("Ana");
    expect(base["Qué necesita"]).toBe("FNX Diagnóstico · Entender mi situación");
    expect(base["Origen"]).toBe("fnxestudio.com · Consultoría");
    expect(base["_replyto"]).toBe("ana@mail.com");
    expect(base).not.toHaveProperty("Empresa o proyecto");
    expect(base).not.toHaveProperty("Mensaje");
    const full = buildContactoPayload(
      { ...ok, empresa: "Bodega Sol", mensaje: "Quiero ampliar" },
      "Inicio",
    );
    expect(full["Empresa o proyecto"]).toBe("Bodega Sol");
    expect(full["Mensaje"]).toBe("Quiero ampliar");
  });

  it("no promete plazos de respuesta en la confirmación automática", () => {
    expect(buildContactoPayload(ok, "Inicio")["_autoresponse"]).not.toMatch(/\d+ horas/);
  });

  it("envía al servicio y maneja errores", async () => {
    const f = vi.fn().mockResolvedValue({ ok: true });
    expect(await sendContacto(ok, "Inicio", f as unknown as typeof fetch)).toBe(true);
    expect(f.mock.calls[0]?.[0]).toBe(LEAD_ENDPOINT);
    const bad = vi.fn().mockRejectedValue(new Error("x"));
    expect(await sendContacto(ok, "Inicio", bad as unknown as typeof fetch)).toBe(false);
  });

  it("descarta en silencio lo que completa un robot", async () => {
    const f = vi.fn();
    expect(
      await sendContacto({ ...ok, trampa: "spam" }, "Inicio", f as unknown as typeof fetch),
    ).toBe(true);
    expect(f).not.toHaveBeenCalled();
  });
});
