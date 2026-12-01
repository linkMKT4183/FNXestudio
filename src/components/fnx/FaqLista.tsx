import type { Pregunta } from "@/data/servicios";
import { Reveal } from "@/components/fnx/primitives";

export function FaqLista({ items }: { items: readonly Pregunta[] }) {
  return (
    <Reveal className="flex flex-col gap-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="rounded-2xl border border-border bg-card px-6 open:border-area"
        >
          <summary className="cursor-pointer py-5 text-base font-bold text-foreground">
            {item.question}
          </summary>
          <p className="pb-5 text-base text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </Reveal>
  );
}
