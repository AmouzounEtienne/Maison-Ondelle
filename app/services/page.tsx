import type { Metadata } from "next";
import Link from "next/link";
import { ImageScene } from "@/components/pages/ImageScene";
import { Ouverture, Page } from "@/components/pages/Page";
import { Deroulement } from "@/components/sections/Deroulement";
import { pages, pagesServices } from "@/content/pages";
import { site } from "@/content/site";

const p = pages.services;
export const metadata: Metadata = { title: "Services", description: p.description };

export default function Services() {
  return (
    <Page>
      <Ouverture scene="bague" titre={p.titre} texte={p.texte} />
      <section className="bg-base-100">
        <div className="cadre py-20 lg:py-28">
          <ul className="pile">
            {pagesServices.map((s) => {
              const service = site.services.find((x) => x.id === s.id)!;
              return (
                <li key={s.slug} className="carte">
                  <div className="carte-image"><ImageScene scene={s.scene} sizes="(min-width: 1344px) 76rem, 100vw" /></div>
                  <div className="carte-texte">
                    <h2 className="titre-section max-w-[12ch]">{service.titre}</h2>
                    <p className="mt-5 max-w-[42ch] text-lg">{service.texte}</p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                      <p className="titre text-3xl font-semibold">{service.prix}</p>
                      <Link href={`/services/${s.slug}`} className="btn btn-cuivre" aria-label={`${p.voir} : ${service.titre}`}>{p.voir}</Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Deroulement />
    </Page>
  );
}
