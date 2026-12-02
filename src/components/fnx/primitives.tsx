import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ElementType,
  type RefObject,
} from "react";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import logoCrema from "@/assets/brand/fnx-logo-crema.png";

/** Devuelve true la primera vez que el elemento entra en pantalla. */
export function useInView<T extends Element = HTMLElement>(
  threshold = 0.12,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/** Logo original de FNX (firma "Fnx" en crema). El tamaño sigue al font-size de `className`. */
export function Logo({ className, as: Tag = "span" }: { className?: string; as?: ElementType }) {
  return (
    <Tag className={cn("inline-block select-none leading-none", className)}>
      <img
        src={logoCrema}
        alt="Logo de FNX · Fénix Creativo"
        width={986}
        height={551}
        className="block h-[1.1em] w-auto"
        draggable={false}
      />
    </Tag>
  );
}

/** "Uno que se destaca entre muchos": 4 piezas grafito y 1 que se enciende al aparecer. */
export function Pieces({
  lit = 3,
  size = "md",
  className,
}: {
  lit?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const [ref, on] = useInView<HTMLDivElement>(0.4);
  const sizes = {
    sm: { piece: "h-5 w-3.5 rounded-[6px]", gap: "gap-1.5" },
    md: { piece: "h-12 w-8 rounded-[12px]", gap: "gap-2.5" },
    lg: { piece: "h-20 w-12 rounded-[18px] sm:h-28 sm:w-16", gap: "gap-3" },
  }[size];
  return (
    <div ref={ref} className={cn("flex items-end", sizes.gap, className)} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            sizes.piece,
            "pieza block border transition-[background-color,border-color,transform] duration-700 ease-out",
            i === lit && on
              ? "piece-lit -translate-y-1 border-transparent"
              : "pieza-negra border-border",
          )}
          style={i === lit ? { transitionDelay: "350ms" } : undefined}
        />
      ))}
    </div>
  );
}

/** Fade + subida al entrar en pantalla. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  stagger = false,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  /** Los hijos directos entran uno tras otro (80 ms entre cada uno). */
  stagger?: boolean;
  /** De dónde entra: arriba (por defecto), desde la izquierda, la derecha o con zoom. */
  variant?: "up" | "left" | "right" | "zoom";
}) {
  const [ref, visible] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cn(
        "reveal",
        stagger && "reveal-stagger",
        variant !== "up" && `rv-${variant}`,
        visible && "is-visible",
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Recuadro destacado con una idea clave (sin etiqueta). */
export function TenSeconds({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-l-4 border-border border-l-area bg-card px-5 py-4",
        className,
      )}
    >
      <p className="text-sm font-medium text-foreground sm:text-base">{children}</p>
    </div>
  );
}

/**
 * Titular Anton con la última palabra/frase en el color de acento.
 * Entra por palabras: cada una sube desde atrás de una máscara y pasa de borroso a nítido; la parte en
 * color entra después y un brillo la cruza una vez.
 * El titular principal de cada página (h1) se ve desde el primer momento: ya viene visible del servidor
 * y solo se enfoca, para que la página no tarde en mostrar su título.
 * El texto completo queda en aria-label: los lectores de pantalla no leen palabra por palabra.
 */
export function Headline({
  lead,
  accent,
  as: Tag = "h2",
  className,
  id,
  underline = false,
  immediate = false,
}: {
  lead?: string | undefined;
  accent: string;
  as?: ElementType;
  className?: string;
  id?: string | undefined;
  /** Dibuja un subrayado bajo la última palabra. */
  underline?: boolean;
  /** Se muestra sin esperar el scroll (para el lema del hero cuando el h1 es otro texto). */
  immediate?: boolean;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const pronto = Tag === "h1" || immediate;
  const visible = pronto || inView;
  const leadWords = lead ? lead.split(" ").filter(Boolean) : [];
  const accentWords = accent.split(" ").filter(Boolean);
  const total = leadWords.length + accentWords.length;
  const label = [...leadWords, ...accentWords].join(" ");
  const words = [
    ...leadWords.map((w, k) => ({ w, k, acc: false })),
    ...accentWords.map((w, k) => ({ w, k: leadWords.length + k, acc: true })),
  ];
  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={label}
      className={cn(
        "headline text-foreground",
        pronto && "headline-pronto",
        visible && "is-visible",
        className,
      )}
    >
      {words.map(({ w, k, acc }) => (
        <Fragment key={`${k}-${w}`}>
          <span aria-hidden="true" className="w-mask">
            <span
              data-t={acc ? w : undefined}
              className={cn(
                "w-reveal",
                acc && "w-accent text-area",
                acc && underline && k === total - 1 && "u-draw",
              )}
              style={{ "--i": k + (acc ? 2 : 0) } as CSSProperties}
            >
              {w}
            </span>
          </span>
          {k < total - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Sección estándar con eyebrow, titular y, si suma algo, recuadro "En resumen". */
export function Section({
  id,
  eyebrow,
  lead,
  accent,
  tldr,
  children,
  className,
  footer,
}: {
  id?: string;
  eyebrow?: string;
  lead?: string;
  accent: string;
  tldr?: string;
  children?: ReactNode;
  className?: string;
  footer?: ReactNode;
}) {
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28", className)}
    >
      <Reveal className="flex flex-col gap-6">
        {eyebrow ? <p className="eyebrow text-muted-foreground">{eyebrow}</p> : null}
        <Headline
          id={headingId}
          lead={lead}
          accent={accent}
          className="text-[2.6rem] min-[420px]:text-5xl sm:text-6xl lg:text-7xl"
        />
        {tldr ? <TenSeconds className="max-w-3xl">{tldr}</TenSeconds> : null}
      </Reveal>
      {children ? <div className="mt-12">{children}</div> : null}
      {footer ? <div className="mt-12">{footer}</div> : null}
    </section>
  );
}

/** Etiqueta chica. */
export function Tag({
  children,
  className,
  tone = "area",
}: {
  children: ReactNode;
  className?: string;
  tone?: "area" | "neutral" | "naranja" | "azul" | "verde" | "amarillo";
}) {
  const tones = {
    area: "bg-area text-area-foreground",
    neutral: "border border-border text-muted-foreground",
    naranja: "bg-fnx-naranja text-fnx-negro",
    azul: "bg-fnx-azul text-fnx-negro",
    verde: "bg-fnx-verde text-fnx-negro",
    amarillo: "bg-fnx-amarillo text-fnx-negro",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Ícono de la marca en un recuadro. "solid": fondo del color del área. "outline": borde y ícono en color. "neutral": en crema. */
/** Íconos 3D renderizados (public/iconos3d). Cada uno lleva el color de su área. */
export const ICONOS_3D = [
  "balanza",
  "diagnostico",
  "lanzamiento",
  "implementacion",
  "expansion",
  "plan360",
  "alianzas",
  "identidad",
  "audiovisual",
  "tienda",
  "redes",
  "estrategia",
  "registro",
  "corazon",
  "escudo",
  "documento",
  "periodico",
  "campana",
  "antena",
] as const;
export type Icono3DNombre = (typeof ICONOS_3D)[number];

export function Icono3D({
  nombre,
  size = 64,
  className,
}: {
  nombre: Icono3DNombre;
  size?: number;
  className?: string | undefined;
}) {
  return (
    <img
      src={`/iconos3d/${nombre}.webp`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className={cn("icono3d shrink-0 select-none", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function IconBadge({
  icon: Icon,
  img,
  variant = "solid",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  /** Si hay ícono 3D renderizado para este lugar, se usa en lugar del ícono plano. */
  img?: Icono3DNombre;
  variant?: "solid" | "outline" | "neutral";
  size?: "sm" | "md";
  className?: string;
}) {
  if (img) return <Icono3D nombre={img} size={size === "sm" ? 44 : 68} className={className} />;
  const variants = {
    solid: "bg-area text-area-foreground icon-glossy",
    outline: "border border-area text-area icon-glass",
    neutral: "border border-border text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl",
        size === "sm" ? "icon-chico h-9 w-9" : "h-12 w-12",
        variants[variant],
        className,
      )}
      aria-hidden="true"
    >
      <Icon className={size === "sm" ? "h-4 w-4" : "h-6 w-6"} strokeWidth={1.75} />
    </span>
  );
}
