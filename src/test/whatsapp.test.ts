import { describe, expect, it } from "vitest";
import { MANUAL_URL, WHATSAPP_NUMBER, buildWhatsAppLink } from "@/config/site";

describe("WhatsApp links", () => {
  it("abre la consulta para crear una marca", () => {
    const link = buildWhatsAppLink("marca-idea");
    expect(link).not.toBeNull();
    expect(new URL(link ?? "https://example.invalid").searchParams.get("text")).toBe(
      "Hola FNX, tengo una idea y quiero crear mi marca",
    );
    expect(buildWhatsAppLink("marca-idea", "")).toBeNull();
  });
  it("abre una consulta distinta para un negocio existente", () => {
    const link = buildWhatsAppLink("marca-negocio");
    expect(link).not.toBeNull();
    expect(new URL(link ?? "https://example.invalid").searchParams.get("text")).toBe(
      "Hola FNX, ya tengo un negocio y quiero mejorar mi marca",
    );
    expect(buildWhatsAppLink("marca-negocio", "")).toBeNull();
  });
  it("returns no link while the number is empty", () => {
    expect(buildWhatsAppLink("marca", "")).toBeNull();
  });

  it("uses the FNX WhatsApp Business number", () => {
    expect(WHATSAPP_NUMBER).toBe("5492616306508");
    expect(buildWhatsAppLink("marca")).toMatch(/^https:\/\/wa\.me\/5492616306508\?text=/);
  });

  it("builds the brand message link", () => {
    expect(buildWhatsAppLink("marca", "5492611234567")).toBe(
      "https://wa.me/5492611234567?text=Hola%20FNX%2C%20quiero%20hacer%20crecer%20mi%20marca",
    );
  });

  it("builds the health message link", () => {
    expect(buildWhatsAppLink("salud", "5492611234567")).toBe(
      `https://wa.me/5492611234567?text=${encodeURIComponent("Hola FNX, vengo de la web: quiero hacer mi REPROCANN (+18)")}`,
    );
  });

  it("builds the consultoría message link", () => {
    expect(buildWhatsAppLink("consultoria", "5492611234567")).toBe(
      `https://wa.me/5492611234567?text=${encodeURIComponent("Hola FNX, vengo de la web: quiero pedir una propuesta de Consultoría")}`,
    );
  });

  it("builds the news message link", () => {
    expect(buildWhatsAppLink("novedades", "+54 9 261 123-4567")).toBe(
      `https://wa.me/5492611234567?text=${encodeURIComponent("Hola FNX, quiero recibir novedades")}`,
    );
  });

  it("points the manual to the Canva link", () => {
    expect(MANUAL_URL).toBe("https://www.canva.com/d/SYr8B-ZM5BWGkRt");
  });
  it("builds the 15-minute consultation message link", () => {
    expect(buildWhatsAppLink("consultoria15", "5492611234567")).toBe(
      `https://wa.me/5492611234567?text=${encodeURIComponent("Hola FNX, escribo MARCA: quiero mi consultoría de 15 minutos")}`,
    );
  });
});
