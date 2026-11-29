import { useEffect } from "react";

/**
 * Efectos que necesitan saber dónde está el cursor:
 *  - las tarjetas con clase .spot se iluminan donde pasa el mouse;
 *  - los botones .btn-cta largan una onda desde el punto que se toca;
 *  - los íconos 3D (.icon-glossy, .icon-glass) se inclinan hacia el cursor mientras está sobre su tarjeta (solo con mouse).
 * Un solo oyente para toda la web; no hace nada si la persona pidió reducir movimiento.
 */
export function EfectosGlobales() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const conMouse = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
    const ICONOS = ".icon-glossy, .icon-glass, .icono3d";
    let tarjeta: HTMLElement | null = null;
    const soltar = (c: HTMLElement | null) =>
      c?.querySelectorAll<HTMLElement>(ICONOS).forEach((i) => {
        i.style.removeProperty("--ix");
        i.style.removeProperty("--iy");
      });
    const inclinar = (c: HTMLElement, x: number, y: number) =>
      c.querySelectorAll<HTMLElement>(ICONOS).forEach((i) => {
        const r = i.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (x - (r.left + r.width / 2)) / 110));
        const dy = Math.max(-1, Math.min(1, (y - (r.top + r.height / 2)) / 110));
        i.style.setProperty("--iy", `${(dx * 22).toFixed(1)}deg`);
        i.style.setProperty("--ix", `${(-dy * 22).toFixed(1)}deg`);
      });
    const onMove = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const el = t.closest<HTMLElement>(".spot");
      const card = conMouse ? t.closest<HTMLElement>(".spot, .puerta, li, article") : null;
      if (card !== tarjeta) {
        soltar(tarjeta);
        tarjeta = card;
      }
      if (!el && !card) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (el) {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        if (card) inclinar(card, e.clientX, e.clientY);
      });
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget === null) {
        soltar(tarjeta);
        tarjeta = null;
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const el = t.closest<HTMLElement>(".btn-cta");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${e.clientX - r.left}px`);
      el.style.setProperty("--ry", `${e.clientY - r.top}px`);
      el.classList.remove("rip");
      void el.offsetWidth;
      el.classList.add("rip");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
  return null;
}
