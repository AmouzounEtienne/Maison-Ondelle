import Link from "next/link";
import { pages, pagesServices } from "@/content/pages";
import { site } from "@/content/site";

export function AutresServices({ sauf, titre = pages.services.autres, className = "bg-base-200" }: { sauf?: string; titre?: string; className?: string }) {
  return (
    <section className={className}>
      <div className="cadre py-24 lg:py-28">
        <h2 className="monte titre-section">{titre}</h2>
        <ul className="mt-12 border-b border-base-content/25">
          {pagesServices.filter((p) => p.slug !== sauf).map((p) => {
            const s = site.services.find((x) => x.id === p.id)!;
            return (
              <li key={p.slug} className="border-t border-base-content/25">
                <Link href={`/services/${p.slug}`} className="group flex min-h-20 flex-wrap items-center justify-between gap-x-8 py-4">
                  <span className="titre text-2xl font-semibold tracking-tight decoration-(--cuivre) decoration-2 underline-offset-8 group-hover:underline md:text-3xl">{s.titre}</span>
                  <span>{s.prix}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
