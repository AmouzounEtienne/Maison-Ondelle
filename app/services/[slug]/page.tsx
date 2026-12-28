import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AutresServices } from "@/components/pages/AutresServices";
import { Boutons } from "@/components/pages/Boutons";
import { Ouverture, Page, Points, Questions } from "@/components/pages/Page";
import { Deroulement } from "@/components/sections/Deroulement";
import { pages, pagesServices } from "@/content/pages";
import { site } from "@/content/site";

export const generateStaticParams = () => pagesServices.map(({ slug }) => ({ slug }));

const trouver = (slug: string) => {
  const p = pagesServices.find((x) => x.slug === slug);
  if (!p) notFound();
  return { p, service: site.services.find((x) => x.id === p.id)! };
};

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { p, service } = trouver((await params).slug);
  return { title: `${service.titre} à Lyon`, description: `${p.intro} ${service.prix}.` };
}

export default async function PageService({ params }: PageProps<"/services/[slug]">) {
  const { p, service } = trouver((await params).slug);
  return (
    <Page>
      <Ouverture scene={p.scene} titre={p.accroche} texte={p.intro} etiquette={`${service.titre} à Lyon`}>
        <Boutons className="mt-8" />
      </Ouverture>
      <Points titre={p.signesTitre} liste={p.signes} />
      <Deroulement titre={p.etapesTitre} etapes={p.etapes} />
      <section className="bg-base-100">
        <div className="cadre pt-24 lg:pt-28">
          <div className="monte rounded-box grid gap-x-16 gap-y-10 bg-primary p-7 text-primary-content sm:p-10 lg:grid-cols-2 lg:p-16">
            <div>
              <h2 className="titre whitespace-nowrap text-[clamp(2.4rem,5.4vw,5rem)] font-bold leading-none tracking-[-0.02em]" style={{ fontStretch: "82%" }}>{service.prix}</h2>
              <p className="mt-6 max-w-[42ch] text-lg">{p.prixNote}</p>
            </div>
            <div>
              <h3 className="titre text-2xl font-semibold">{pages.services.compris}</h3>
              <ul className="mt-4">
                {p.compris.map((c) => <li key={c} className="border-t border-primary-content/30 py-3.5 text-lg">{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Questions liste={p.questions} />
      <AutresServices sauf={p.slug} />
    </Page>
  );
}
