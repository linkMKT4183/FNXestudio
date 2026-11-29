import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGINAS_SOLUCION, pathSolucion } from "@/data/consultoria-paginas";
import { solucionHead } from "@/lib/seo";
import { buildWhatsAppLink } from "@/config/site";

const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("páginas por solución de Consultoría", () => {
  it("hay una página por solución, menos Alianzas hasta la revisión legal", () => {
    expect(PAGINAS_SOLUCION.map((p) => p.solucion.id)).toEqual([
      "diagnostic",
      "start",
      "project",
      "growth",
      "plan360",
    ]);
  });

  it("cada página está en el sitemap y tiene título y WhatsApp propios", () => {
    const titulos = PAGINAS_SOLUCION.map((p) => p.title);
    expect(new Set(titulos).size).toBe(titulos.length);
    for (const p of PAGINAS_SOLUCION) {
      expect(sitemap).toContain(`<loc>https://fnxestudio.com${pathSolucion(p)}</loc>`);
      expect(buildWhatsAppLink(p.solucion.whatsapp)).toMatch(/^https:\/\/wa\.me\//);
      expect(p.description).toContain("Sedes en San Juan y Mendoza y trabajo en todo el país");
    }
  });

  it("los datos para Google son válidos y las respuestas no usan palabras prohibidas", () => {
    for (const p of PAGINAS_SOLUCION) {
      const head = solucionHead(p);
      const ld = JSON.parse(head.scripts[0]!.children);
      expect(ld["@graph"].map((n: { "@type": string }) => n["@type"])).toEqual([
        "Service",
        "FAQPage",
        "BreadcrumbList",
      ]);
      expect(head.links[0]!.href).toBe(`https://fnxestudio.com${pathSolucion(p)}`);
      for (const f of p.faq) expect(f.answer).not.toMatch(/garantiz|aseguramos/i);
      expect(p.faq.length).toBeGreaterThanOrEqual(6);
    }
  });
});
