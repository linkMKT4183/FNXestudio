import { createFileRoute, notFound } from "@tanstack/react-router";
import { SolucionPage } from "@/components/fnx/SolucionPage";
import { paginaPorSlug } from "@/data/consultoria-paginas";
import { solucionHead } from "@/lib/seo";

export const Route = createFileRoute("/consultoria_/$slug")({
  loader: ({ params }) => {
    const page = paginaPorSlug(params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) =>
    loaderData
      ? solucionHead(loaderData)
      : {
          meta: [
            { title: "Página no disponible | FNX Consultoría" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: Solucion,
});

function Solucion() {
  const page = Route.useLoaderData();
  return <SolucionPage page={page} />;
}
