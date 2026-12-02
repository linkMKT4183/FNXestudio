import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FondoVivo } from "@/components/fnx/FondoVivo";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BackToTop, ExploreMore, MobileNavBlocks, SiteHeader, SiteFooter, areaFromPath } from "@/components/fnx/SiteChrome";
import { Toaster } from "@/components/ui/sonner";
import { Nare } from "@/components/fnx/Nare";
import { SITE_NAME } from "@/config/site";

const ORG_LD = {"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://fnxestudio.com/#org","name":"Fénix Creativo","alternateName":"FNX","foundingDate":"2019","url":"https://fnxestudio.com/","logo":"https://fnxestudio.com/icon-512.png","image":"https://fnxestudio.com/og-fnx-camino.jpg","email":"fnxestudio22@gmail.com","telephone":"+54 9 261 630-6508","sameAs":["https://www.instagram.com/fnx.estudio/","https://www.instagram.com/fnx.salud/"],"contactPoint":{"@type":"ContactPoint","contactType":"customer service","telephone":"+54 9 261 630-6508","availableLanguage":"es","areaServed":"AR"}},{"@type":"ProfessionalService","@id":"https://fnxestudio.com/#estudio","name":"FNX · Fénix Creativo","url":"https://fnxestudio.com/","image":"https://fnxestudio.com/og-fnx-camino.jpg","telephone":"+54 9 261 630-6508","parentOrganization":{"@id":"https://fnxestudio.com/#org"},"areaServed":[{"@type":"State","name":"Mendoza"},{"@type":"State","name":"San Juan"},{"@type":"Country","name":"Argentina"}],"address":[{"@type":"PostalAddress","addressLocality":"Mendoza","addressRegion":"Mendoza","addressCountry":"AR"},{"@type":"PostalAddress","addressLocality":"San Juan","addressRegion":"San Juan","addressCountry":"AR"}],"knowsAbout":["Branding","Identidad de marca","Gestión de redes sociales","Marketing para pymes","Registro de marca","Producción audiovisual","Tienda online","Estrategia de redes","Consultoría empresarial","Dirección y gestión de proyectos","Proyectos de inversión","Desarrollo comercial y representación","Consultoría agrícola y agroindustrial","Consultoría en cannabis y cáñamo","Asesoría jurídica y técnica para proyectos agrícolas"]},{"@type":"WebSite","@id":"https://fnxestudio.com/#web","url":"https://fnxestudio.com/","name":"FNX · Fénix Creativo","inLanguage":"es-AR","publisher":{"@id":"https://fnxestudio.com/#org"}}]};

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="headline text-8xl text-foreground">
          4<span className="text-area">0</span>4
        </h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">No encontramos esta página</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Puede que se haya movido o que el link esté mal escrito.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-area px-6 text-sm font-semibold text-area-foreground"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no cargó
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló de nuestro lado. Probá recargar o volvé al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Verificación de Bing Webmaster Tools (también está public/BingSiteAuth.xml).
      { name: "msvalidate.01", content: "2852D8D1056A09B258F850897137D5F1" },
      { title: "FNX · Fénix Creativo" },
      {
        name: "description",
        content:
          "Firma multidisciplinaria de desarrollo empresarial con estudio creativo propio y una red de especialistas verificados. Sedes en San Juan y Mendoza y trabajo en todo el país. Primera charla de 15 minutos sin costo.",
      },
      { name: "author", content: "Fénix Creativo" },
      { name: "theme-color", content: "#0B0B0B" },
      { property: "og:title", content: "FNX · Fénix Creativo" },
      {
        property: "og:description",
        content: "Firma de desarrollo empresarial con estudio creativo propio. Sedes en San Juan y Mendoza, trabajamos en todo el país.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_AR" },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@400;500;600;700&family=Mrs+Saint+Delafield&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ORG_LD) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <div data-area={areaFromPath(pathname)} className="fondo-fnx flex min-h-screen flex-col">
        <FondoVivo />
        <a
          href="#contenido"
          className="sr-only z-50 rounded-full bg-area px-4 py-2 text-area-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex-1 pt-16 sm:pt-20">
          <MobileNavBlocks />
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <div key={pathname} className="page-in">
            <Outlet />
          </div>
          <ExploreMore />
        </main>
        <BackToTop />
        <Nare />
        <SiteFooter />
        <Toaster position="bottom-center" theme="dark" />
      </div>
    </QueryClientProvider>
  );
}
