import { CalendarClock, Compass, MapPin, ShieldCheck, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Headline, IconBadge, Reveal, Section } from "@/components/fnx/primitives";
import { WhatsAppButton } from "@/components/fnx/WhatsAppButton";
import { DOLORES, FAQ_CONSULTORIA } from "@/data/consultoria-faq";
import { ArrowRight } from "lucide-react";

/** Franja de confianza bajo el hero: solo datos que FNX puede sostener. */
const CONFIANZA = [
  { icon: CalendarClock, texto: "Trabajamos desde 2019" },
  { icon: MapPin, texto: "Sedes en Mendoza y San Juan" },
  { icon: Compass, texto: "Trabajo en todo el país" },
  { icon: Users, texto: "Red de especialistas verificados" },
  { icon: ShieldCheck, texto: "Propuesta por escrito, sin cajas negras" },
];

export function FranjaConfianza() {
  return (
    <div className="border-y border-border">
      <Reveal
        as="ul"
        stagger
        className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-8 gap-y-3 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-5"
      >
        {CONFIANZA.map((c) => (
          <li
            key={c.texto}
            className="flex items-center gap-3 text-sm font-semibold text-foreground"
          >
            <IconBadge icon={c.icon} size="sm" />
            {c.texto}
          </li>
        ))}
      </Reveal>
    </div>
  );
}

/** «¿Te está pasando?»: parte del problema del cliente y lo lleva a la solución que corresponde. */
export function TePasa() {
  return (
    <Section
      id="te-pasa"
      eyebrow="Empecemos por vos"
      lead="¿Te está"
      accent="pasando esto?"
      tldr="Elegí la situación que más se parece a la tuya. Te contamos qué solución conviene y cómo seguimos."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {DOLORES.map((d, i) => (
          <Reveal as="li" key={d.pasa} delay={i * 70}>
            <article className="spot neon-card flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <p className="headline text-3xl leading-tight text-foreground sm:text-4xl">
                {d.pasa}
              </p>
              <p className="text-muted-foreground">{d.detalle}</p>
              <p className="flex items-center gap-2 text-sm font-semibold text-area">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                {d.solucion}
              </p>
              <WhatsAppButton
                topic={d.whatsapp}
                label={d.cta}
                size="default"
                className="mt-auto self-start"
              />
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** Preguntas frecuentes con respuestas concretas (las mismas viajan como datos estructurados). */
export function PreguntasFrecuentes() {
  return (
    <Section
      id="preguntas"
      eyebrow="Preguntas frecuentes"
      lead="Lo que más"
      accent="nos preguntan."
      tldr="Cómo empezamos, cuánto tarda y qué pasa si necesitás un especialista."
    >
      <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {FAQ_CONSULTORIA.map((f, i) => (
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
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-border p-6 lg:sticky lg:top-24">
          <Headline
            as="p"
            lead="¿Tu duda no está"
            accent="en la lista?"
            className="text-3xl sm:text-4xl"
          />
          <p className="text-muted-foreground">
            Contanos tu caso en una charla de 15 minutos sin costo y te respondemos por escrito.
          </p>
          <WhatsAppButton topic="consultoria" label="Hacer mi consulta" />
        </div>
      </Reveal>
    </Section>
  );
}

const ESCALERA = [
  {
    n: "1",
    t: "Charla de 15 minutos sin costo",
    d: "Escuchamos y te decimos si podemos ayudarte.",
  },
  {
    n: "2",
    t: "FNX Diagnóstico",
    d: "Informe ejecutivo y plan de acción priorizado, en 1 a 2 semanas.",
  },
  {
    n: "3",
    t: "Lanzamiento, Implementación o Expansión",
    d: "La solución que recomienda el diagnóstico, con alcance, entregables y plazo.",
  },
  { n: "4", t: "FNX 360", d: "Un equipo externo que acompaña tu gestión en el tiempo." },
] as const;

/** El primer paso de bajo riesgo: de la charla sin costo al acompañamiento. Sin precios: todo con propuesta por escrito. */
export function EscaleraEntrada() {
  return (
    <Section
      id="primer-paso"
      eyebrow="Tu recorrido"
      lead="Empezás chico,"
      accent="seguís cuando te sirve."
      tldr="Cada paso se acuerda por escrito. No avanzamos al siguiente sin tu aceptación."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {ESCALERA.map((e, i) => (
          <Reveal as="li" key={e.n} delay={i * 70}>
            <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <span className="headline text-5xl text-area">{e.n}</span>
              <p className="font-bold leading-snug text-foreground">{e.t}</p>
              <p className="text-sm text-muted-foreground">{e.d}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
