import { Link } from "@tanstack/react-router";
import { FolderKanban, Handshake, RefreshCw, Rocket, Search, TrendingUp } from "lucide-react";
import { IconBadge, Reveal, Tag, type Icono3DNombre } from "@/components/fnx/primitives";
import { WhatsAppButton } from "@/components/fnx/WhatsAppButton";
import { SOLUCIONES, type Solucion } from "@/data/soluciones";
import { paginaPorSolucion } from "@/data/consultoria-paginas";
import { cn } from "@/lib/utils";

const ICONOS = {
  diagnostic: Search,
  start: Rocket,
  project: FolderKanban,
  growth: TrendingUp,
  plan360: RefreshCw,
  partnerships: Handshake,
};
const IMAGENES: Record<Solucion["id"], Icono3DNombre> = {
  diagnostic: "diagnostico",
  start: "lanzamiento",
  project: "implementacion",
  growth: "expansion",
  plan360: "plan360",
  partnerships: "alianzas",
};

function SolucionCard({
  sol,
  numero,
  completa,
  delay,
}: {
  sol: Solucion;
  /** Número correlativo según el orden en que se muestra (01 a 06, sin saltos). */
  numero: string;
  completa: boolean;
  delay: number;
}) {
  const pagina = paginaPorSolucion(sol.id);
  return (
    <Reveal as="li" delay={delay} className={cn(sol.id === "diagnostic" && "lg:row-span-2")}>
      <article
        id={`solucion-${sol.id}`}
        className={cn(
          "spot neon-card flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card p-6",
          sol.prioridad && "border-area/50",
        )}
      >
        {sol.prioridad ? (
          <Tag tone={sol.id === "diagnostic" ? "area" : "neutral"} className="self-start">
            {sol.id === "diagnostic" ? "Empezá acá" : "Prioridad"}
          </Tag>
        ) : null}
        <div className="flex items-center justify-between">
          <span className={cn("headline text-area", completa || sol.prioridad ? "text-5xl" : "text-3xl")}>{numero}</span>
          <IconBadge icon={ICONOS[sol.id]} img={IMAGENES[sol.id]} />
        </div>
        <div>
          <p className="eyebrow text-muted-foreground">{sol.etapa}</p>
          <h3 className="text-lg font-bold text-foreground">{sol.nombre}</h3>
        </div>
        <p
          className={
            completa
              ? "font-semibold leading-snug text-foreground"
              : "text-sm text-muted-foreground"
          }
        >
          {sol.frase}
        </p>
        {sol.prioridad ? (
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Te llevás: </span>
            {sol.entregables}
          </p>
        ) : null}
        {completa ? (
          <>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Para: </span>
              {sol.para}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Plazo orientativo: </span>
              {sol.plazo}
            </p>
          </>
        ) : null}
        <details className="border-t border-border pt-3">
          <summary className="cursor-pointer text-sm font-semibold text-area">Qué incluye</summary>
          <dl className="mt-3 flex flex-col gap-3 text-sm text-muted-foreground">
            <div>
              <dt className="font-semibold text-foreground">Incluye</dt>
              <dd>{sol.incluye}</dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">Entregables</dt>
              <dd>{sol.entregables}</dd>
            </div>
            {!completa ? (
              <div>
                <dt className="font-semibold text-foreground">Plazo orientativo</dt>
                <dd>{sol.plazo}</dd>
              </div>
            ) : null}
            <div>
              <dt className="font-semibold text-foreground">Alcance</dt>
              <dd>{sol.alcance}</dd>
            </div>
          </dl>
        </details>
        {sol.estudio ? (
          <Tag tone="neutral" className="self-start">
            Suma al Estudio
          </Tag>
        ) : null}
        {completa ? (
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <WhatsAppButton topic={sol.whatsapp} label="Pedir propuesta" size="default" />
            {pagina ? (
              <Link
                to="/consultoria/$slug"
                params={{ slug: pagina.slug }}
                className="text-sm font-semibold text-area underline"
              >
                Ver detalle
              </Link>
            ) : null}
          </div>
        ) : null}
      </article>
    </Reveal>
  );
}

export function SolucionesGrid({ completa = false }: { completa?: boolean }) {
  const prioridades = SOLUCIONES.filter((s) => s.prioridad);
  const otras = SOLUCIONES.filter((s) => !s.prioridad);
  const num = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 lg:grid-rows-2">
        {prioridades.map((sol, i) => (
          <SolucionCard key={sol.id} sol={sol} numero={num(i)} completa={completa} delay={i * 70} />
        ))}
      </ul>
      <h3 className="eyebrow mb-4 mt-10 text-muted-foreground">Según tu etapa</h3>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {otras.map((sol, i) => (
          <SolucionCard
            key={sol.id}
            sol={sol}
            numero={num(prioridades.length + i)}
            completa={completa}
            delay={i * 70}
          />
        ))}
      </ul>
    </>
  );
}
