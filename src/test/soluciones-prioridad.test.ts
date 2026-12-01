import { expect, it } from "vitest";
import { SOLUCIONES } from "@/data/soluciones";

it("prioriza Diagnóstico, Implementación y Expansión, en ese orden", () => {
  expect(SOLUCIONES.filter((s) => s.prioridad).map((s) => s.id)).toEqual([
    "diagnostic",
    "project",
    "growth",
  ]);
});
it("mantiene Lanzamiento, 360 y Alianzas como otras etapas", () => {
  expect(SOLUCIONES.filter((s) => !s.prioridad).map((s) => s.id)).toEqual([
    "start",
    "plan360",
    "partnerships",
  ]);
});
