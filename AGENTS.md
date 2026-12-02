<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Area accent is driven by `data-area` (estudio|consultoria|salud|noticias) setting `--area`; components use `bg-area`/`text-area` tokens, never fixed accent colors — so one accent per section stays automatic.
- Site constants (WhatsApp number, messages, manual URL) live only in `src/config/site.ts`; every WhatsApp CTA goes through `WhatsAppButton`/`buildWhatsAppLink` so the empty-number fallback is consistent.
- News content lives in `src/data/noticias.ts` as plain data so new items are added without touching UI.
- Shared brand primitives (Logo, Pieces, Reveal, TenSeconds, Headline, Section) live in `src/components/fnx/`; reuse them instead of re-styling per page.
- Site photos are registered only in `src/data/imagenes.ts` (webp, sm+lg, Spanish alt) and rendered through `FnxImage` — so sizes, lazy-loading and alt text stay consistent; each news record carries its own `image`, and the Marca gallery list is built in `src/data/galeria.ts` from `IMG` plus news.
- Studio service and city pages use shared templates fed by plain data (`src/data/servicios.ts`, `src/data/ciudades.ts`); standalone service routes use the `estudio_` prefix so /estudio keeps rendering on its own.
- Original articles live in `src/data/notas.ts` (separate from external news); route heads build metadata and JSON-LD from the same data via `src/lib/seo.ts`.
- When adding a service, city or note, also add its URL to `public/sitemap.xml` (a test checks it).
- The site background is the dark satin texture in `public/fondos/` (vertical for phones, horizontal for wide screens), drawn by `.fondo-fnx::before` with the area glows in `::after`; never bring back the square grid.
- Nunca se mezclan los colores de las áreas en una misma página. Cada página lleva el color de su área; el inicio va en naranja, y solo las puertas del hero, que identifican cada área, llevan el color de la suya. Lo pidió Nadin el 28/11 después de verlo mezclado.
- Todo el texto de la web va en español. Los nombres de las soluciones de Consultoría también: FNX Diagnóstico, Lanzamiento, Implementación, Expansión, 360 y Alianzas.
- La red se presenta como "red de especialistas verificados".

- Home and Consultoría share SolucionesGrid, using the priority flag from solution data; this keeps ordering and detailed offers consistent.
- Home and Estudio FAQs use shared plain data for both visible accordions and FAQPage metadata; this prevents divergent answers.
- NARE (asistente virtual con IA) vive en `src/components/fnx/Nare.tsx`, montada en `__root.tsx` para todas las páginas. Responde desde `src/routes/api/nare.ts` con Claude (secreto `ANTHROPIC_API_KEY`) y, de respaldo, Gemini (`GEMINI_API_KEY`); ninguno gasta créditos de Lovable. Lovable AI solo si `NARE_USAR_LOVABLE` = si. Con `NOTION_TOKEN` lee las estrategias privadas desde Notion (`src/lib/nare-notion.ts`) y guarda cada charla en la base "NARE · Conversaciones". Lo interno (estrategias, metas, precios) nunca va al repositorio: se lee de Notion. Sus reglas están en `src/lib/nare-prompt.ts` y lo que sabe se arma solo con `src/data` en `src/lib/nare-conocimiento.ts`: al cambiar un texto de la web, NARE lo aprende sin tocar nada más. Sin clave o sin créditos, responde con un aviso y el botón de WhatsApp.
