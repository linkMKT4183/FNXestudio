import { Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ContactoForm } from "@/components/fnx/ContactoForm";
import { EmailButton } from "@/components/fnx/EmailButton";
import {
  Headline,
  Icono3D,
  Pieces,
  Reveal,
  Section,
  TenSeconds,
  type Icono3DNombre,
} from "@/components/fnx/primitives";
import { WhatsAppButton } from "@/components/fnx/WhatsAppButton";
import { PAGINAS_SOLUCION, type PaginaSolucion } from "@/data/consultoria-paginas";

const IMG_POR_SOLUCION: Record<string, Icono3DNombre> = {
  diagnostic: "diagnostico",
  start: "lanzamiento",
  project: "implementacion",
  growth: "expansion",
  plan360: "plan360",
  partnerships: "alianzas",
};

/** Página propia de una solución de FNX Consultoría. Va con el color de Consultoría. */
export function SolucionPage({ page }: { page: PaginaSolucion }) {
  const { solucion: s } = page;
  const otras = PAGINAS_SOLUCION.filter((p) => p.slug !== page.slug);
  return (
    <div data-area="consultoria">
      <nav
        aria-label="Ruta de navegación"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-5 pt-7 text-xs text-muted-foreground sm:px-8"
      >
        <Link to="/" className="underline hover:text-area">
          Inicio
        </Link>
        <span aria-hidden="true">›</span>
        <Link to="/consultoria" className="underline hover:text-area">
          Consultoría
        </Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{s.nombre}</span>
      </nav>

      <section
        className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 pb-12 pt-10 sm:px-8 sm:pt-16"
        aria-labelledby="solucion-titulo"
      >
        <Reveal className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="flex max-w-4xl flex-col gap-8">
            <p className="eyebrow text-area">
              FNX Consultoría · {s.nombre} · {s.etapa}
            </p>
            <Headline
              as="h1"
              id="solucion-titulo"
              lead={page.lead}
              accent={page.accent}
              className="text-5xl sm:text-7xl"
            />
            <p className="max-w-2xl text-lg text-muted-foreground">{page.resumen}</p>
            <TenSeconds className="max-w-2xl">{s.frase}</TenSeconds>
            <div className="flex flex-wrap items-center gap-4">
              <WhatsAppButton topic={s.whatsapp} label="Pedir propuesta" pulse />
              <EmailButton account="estudio" topic="consultoria" />
              <Pieces lit={1} />
            </div>
          </div>
          <Icono3D
            nombre={IMG_POR_SOLUCION[s.id] ?? "diagnostico"}
            size={260}
            className="hidden lg:block"
          />
        </Reveal>
      </section>

      <Section
        id="cuando"
        eyebrow="Cuándo conviene"
        lead="Cuándo"
        accent="conviene."
        tldr={`Para: ${s.para}`}
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {page.cuando.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 70}>
              <p className="h-full rounded-2xl border border-border bg-card p-6 font-semibold leading-snug text-foreground">
                {c}
              </p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="incluye" eyebrow="Qué recibís" lead="Qué incluye" accent={`${s.nombre}.`}>
        <dl className="grid gap-4 md:grid-cols-2">
          {[
            ["Qué hacemos", s.incluye],
            ["Qué entregamos", s.entregables],
            ["Plazo orientativo", page.plazoTexto],
            ["Qué no incluye", s.alcance],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 70}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <dt className="eyebrow text-area">{t}</dt>
                <dd className="mt-2 text-foreground">{d}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
        {s.estudio ? (
          <Reveal className="mt-6">
            <p className="text-sm text-muted-foreground">
              Esta solución puede sumar los servicios del estudio creativo propio de FNX (identidad,
              video, tienda online y redes) en una única propuesta.{" "}
              <Link to="/estudio" className="underline hover:text-foreground">
                Conocé FNX Estudio
              </Link>
              .
            </p>
          </Reveal>
        ) : null}
      </Section>

      <Section
        id="como-empezamos"
        eyebrow="Primer paso"
        lead="Cómo"
        accent="empezamos."
        tldr="No empezamos a trabajar sin una propuesta que aceptes por escrito."
      >
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            "Charla de 15 minutos sin costo: escuchamos qué necesitás y en qué etapa estás.",
            "Te pasamos la propuesta por escrito, con alcance, entregables y plazo orientativo.",
            "Arrancamos con un responsable, un calendario y una carpeta compartida.",
          ].map((t, i) => (
            <Reveal as="li" key={t} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
                <span className="headline text-5xl text-area">0{i + 1}</span>
                <p className="font-semibold leading-snug text-foreground">{t}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section
        id="preguntas"
        eyebrow="Preguntas frecuentes"
        lead="Lo que más"
        accent="nos preguntan."
      >
        <Reveal>
          <Accordion type="single" collapsible className="flex max-w-3xl flex-col gap-3">
            {page.faq.map((f, i) => (
              <AccordionItem
                key={f.question}
                value={`faq-${i}`}
                className="rounded-2xl border border-border bg-card px-6 data-[state=open]:border-area"
              >
                <AccordionTrigger className="py-5 text-left text-base font-bold text-foreground hover:no-underline">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Section>

      <Section id="otras" eyebrow="Seguí explorando" lead="Otras" accent="soluciones.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otras.map((p) => (
            <li key={p.slug}>
              <Link
                to="/consultoria/$slug"
                params={{ slug: p.slug }}
                className="flex h-full flex-col gap-1 rounded-2xl border border-border p-5 hover:border-area"
              >
                <span className="font-bold text-foreground">{p.solucion.nombre}</span>
                <span className="text-sm text-muted-foreground">{p.solucion.frase}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/consultoria"
              hash="soluciones"
              className="flex h-full flex-col gap-1 rounded-2xl border border-border p-5 hover:border-area"
            >
              <span className="font-bold text-foreground">Todas las soluciones</span>
              <span className="text-sm text-muted-foreground">
                De la idea a la ejecución, con un mismo equipo.
              </span>
            </Link>
          </li>
        </ul>
      </Section>

      <section
        id="contacto"
        className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8"
        aria-labelledby="solucion-cta"
      >
        <Reveal className="flex flex-col gap-8 rounded-3xl border border-border bg-card p-8 sm:p-14">
          <Headline
            id="solucion-cta"
            lead="Contanos"
            accent="tu proyecto."
            className="text-5xl sm:text-7xl"
          />
          <p className="max-w-lg text-muted-foreground">
            Te respondemos por WhatsApp o por mail y vemos juntos por dónde empezar. La primera
            charla de 15 minutos es sin costo.
          </p>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton topic={s.whatsapp} label="Pedir propuesta" />
            <EmailButton account="estudio" topic="consultoria" />
          </div>
          <div className="flex flex-col gap-5 border-t border-border pt-8">
            <h3 className="text-xl font-bold text-foreground">¿Preferís dejarnos tus datos?</h3>
            <ContactoForm origen={`Consultoría · ${s.nombre}`} idBase={`contacto-${page.slug}`} />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
