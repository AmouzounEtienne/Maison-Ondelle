import type { Metadata } from "next";
import { Ouverture, Page } from "@/components/pages/Page";
import { Deroulement } from "@/components/sections/Deroulement";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

const p = pages.urgence;
export const metadata: Metadata = { title: "Urgence plomberie", description: p.description };

export default function PageUrgence() {
  return (
    <Page final={false}>
      <Ouverture scene="fuite" titre={p.titre} texte={site.urgence.texte}>
        <a href={site.telephoneLien} className="titre mt-6 inline-block whitespace-nowrap py-2 text-[clamp(2.7rem,7.4vw,7rem)] font-bold leading-none tracking-[-0.02em] text-(--eau) decoration-2 underline-offset-[.12em] [word-spacing:.08em] hover:underline" style={{ fontStretch: "80%" }}>{site.telephone}</a>
      </Ouverture>
      <Deroulement titre={p.gestesTitre} etapes={site.urgence.attente} />
      <section className="bg-base-100">
        <div className="cadre grid gap-x-20 gap-y-12 py-24 lg:grid-cols-[1fr_1.5fr] lg:py-32">
          <h2 className="monte titre-section max-w-[10ch]">{p.quandTitre}</h2>
          <ul className="border-b border-base-content/25">
            {p.quand.map((q) => <li key={q} className="monte titre border-t border-base-content/25 py-6 text-2xl font-semibold tracking-tight md:text-3xl">{q}</li>)}
          </ul>
        </div>
      </section>
      <section className="bg-base-200">
        <div className="cadre py-24 lg:py-28">
          <h2 className="monte titre-section max-w-[20ch]">{p.dangerTitre}</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {p.dangers.map((d) => (
              <div key={d.titre} className="rounded-box bg-primary p-7 text-primary-content sm:p-10">
                <h3 className="titre text-3xl font-semibold tracking-tight">{d.titre}</h3>
                <p className="mt-4 max-w-[44ch] text-lg">{d.texte}</p>
                <a href={d.lien} className="titre mt-7 inline-flex min-h-11 items-center text-4xl font-bold tracking-tight underline-offset-8 hover:underline">{d.numero}</a>
                <p>{d.aide}</p>
              </div>
            ))}
          </div>
          <h2 className="titre mt-20 text-3xl font-semibold tracking-tight">{p.apresTitre}</h2>
          <p className="mt-4 max-w-[60ch] text-lg">{p.apres}</p>
        </div>
      </section>
    </Page>
  );
}
