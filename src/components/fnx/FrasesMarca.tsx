import { FnxImage } from "@/components/fnx/FnxImage";
import { Headline, Reveal } from "@/components/fnx/primitives";
import { WhatsAppButton } from "@/components/fnx/WhatsAppButton";
import type { PhraseSlide } from "@/components/fnx/PhraseCarousel";

/** Pinta la última palabra en el color del área. */
function Frase({ text }: { text: string }) {
  const palabras = text.split(" ");
  const ultima = palabras.pop();
  return (
    <>
      {palabras.join(" ")} <span className="text-area">{ultima}</span>
    </>
  );
}

/**
 * «Cómo pensamos»: cuatro ideas de FNX, cada una con su foto y su número. Reemplaza al carrusel de pantalla completa:
 * se leen todas de un vistazo, entran escalonadas y en el celular se deslizan de costado.
 */
export function FrasesMarca({ slides, title }: { slides: PhraseSlide[]; title: string }) {
  const [primera, ...resto] = title.split(" ");
  return (
    <section
      aria-labelledby="frases-titulo"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="flex flex-col gap-4">
        <Headline
          id="frases-titulo"
          lead={primera}
          accent={resto.join(" ")}
          className="text-5xl sm:text-6xl lg:text-7xl"
        />
        <p className="max-w-xl text-muted-foreground">
          Cuatro ideas que guían cada marca que hacemos.
        </p>
      </Reveal>

      <Reveal
        as="ol"
        stagger
        className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4"
      >
        {slides.map((s, i) => (
          <li
            key={s.text}
            className="tarjeta-viva spot group flex w-[78%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-border bg-card sm:w-auto"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <FnxImage
                img={s.img}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: `${s.focusX ?? "50%"} 50%` }}
              />
              <span className="absolute left-4 top-3 headline text-4xl text-area drop-shadow">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="headline p-5 text-2xl leading-[1.05] text-foreground sm:text-[1.7rem]">
              <Frase text={s.text} />
            </p>
          </li>
        ))}
      </Reveal>

      <Reveal className="mt-8">
        <WhatsAppButton topic="marca" label="Contanos tu marca" />
      </Reveal>
    </section>
  );
}
