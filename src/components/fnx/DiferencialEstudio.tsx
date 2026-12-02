import { Link } from "@tanstack/react-router";
import { PenTool, ShoppingBag, Smartphone, Video, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Headline,
  IconBadge,
  Pieces,
  Reveal,
  type Icono3DNombre,
} from "@/components/fnx/primitives";
import { WhatsAppButton } from "@/components/fnx/WhatsAppButton";

const CAPAS: { icon: LucideIcon; img: Icono3DNombre; titulo: string; texto: string }[] = [
  {
    icon: PenTool,
    img: "identidad",
    titulo: "Identidad y marca",
    texto: "Nombre, logo y manual de uso.",
  },
  {
    icon: Video,
    img: "audiovisual",
    titulo: "Video y fotos",
    texto: "Piezas filmadas y editadas por nosotros.",
  },
  {
    icon: ShoppingBag,
    img: "tienda",
    titulo: "Tienda online",
    texto: "Lista para cobrar desde el primer día.",
  },
  {
    icon: Smartphone,
    img: "redes",
    titulo: "Redes y contenido",
    texto: "Planificadas y publicadas por el mismo equipo.",
  },
];

/**
 * El diferencial de FNX: el estudio creativo propio. Va con el color de Estudio (naranja) y una sola llamada a la acción.
 * Se usa en el inicio y en Consultoría, para que el mensaje sea el mismo en los dos.
 */
export function DiferencialEstudio() {
  return (
    <div data-area="estudio">
      <section
        id="estudio-propio"
        aria-labelledby="estudio-propio-titulo"
        className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24"
      >
        <Reveal className="cta-vidrio grid items-center gap-10 rounded-3xl border border-border p-8 sm:p-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <Pieces lit={3} />
            <p className="eyebrow text-area">Nuestro diferencial</p>
            <Headline
              id="estudio-propio-titulo"
              lead="Con estudio"
              accent="creativo propio."
              className="text-5xl sm:text-6xl"
            />
            <h3 className="max-w-lg text-base font-bold uppercase tracking-[0.12em] text-area">
              Branding, diseño y marketing digital, en el mismo equipo.
            </h3>
            <p className="max-w-lg text-lg text-foreground">
              No tenés que salir a buscar quién le ponga marca a tu proyecto.
            </p>
            <p className="max-w-lg text-muted-foreground">
              Plan, identidad, video, tienda online y redes salen del mismo equipo, en una única
              propuesta.
            </p>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton topic="marca" label="Quiero mi proyecto con marca" pulse />
              <Button asChild variant="outline" size="lg">
                <Link to="/estudio">Conocer FNX Estudio</Link>
              </Button>
            </div>
          </div>
          <Reveal as="ul" stagger variant="right" className="grid gap-3 sm:grid-cols-2">
            {CAPAS.map((c) => (
              <li
                key={c.titulo}
                className="tarjeta-viva spot flex flex-col gap-3 rounded-2xl border border-border bg-background/60 p-5"
              >
                <IconBadge icon={c.icon} img={c.img} />
                <p className="font-bold text-foreground">{c.titulo}</p>
                <p className="text-sm text-muted-foreground">{c.texto}</p>
              </li>
            ))}
          </Reveal>
        </Reveal>
      </section>
    </div>
  );
}
