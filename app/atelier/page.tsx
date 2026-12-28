import type { Metadata } from "next";
import Link from "next/link";
import { Ouverture, Page, Points } from "@/components/pages/Page";
import { Photo } from "@/components/sections/Photo";
import { pages } from "@/content/pages";
import { site } from "@/content/site";

const p = pages.atelier;
export const metadata: Metadata = { title: "L'atelier", description: p.description };

export default function PageAtelier() {
  return (
    <Page>
      <Ouverture scene="bague" titre={p.titre} texte={p.texte} />
      <section className="bg-base-100">
        <div className="cadre grid items-center gap-14 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:py-32">
          <Photo nom="atelier" sizes="(min-width: 1024px) 38rem, 100vw" className="aspect-[4/3] lg:aspect-[4/5]" />
          <div>
            <h2 className="monte titre-section max-w-[11ch]">{p.histoireTitre}</h2>
            <div className="mt-8 max-w-[54ch] space-y-5 text-lg">{p.histoire.map((t) => <p key={t}>{t}</p>)}</div>
          </div>
        </div>
      </section>
      <Points titre={p.reglesTitre} liste={p.regles} className="bg-base-200" />
      <section className="bg-base-100">
        <div className="cadre py-24 lg:py-32">
          <h2 className="titre text-3xl font-semibold tracking-tight">{p.zoneTitre}</h2>
          <ul className="mt-6">
            {site.zone.map((v) => <li key={v} className="monte titre border-t border-base-content/25 py-4 text-[clamp(2.6rem,8vw,7rem)] font-semibold leading-none tracking-[-0.02em]" style={{ fontStretch: "85%" }}>{v}</li>)}
          </ul>
          <Link href="/contact" className="lien mt-8 text-lg">Horaires et adresse</Link>
        </div>
      </section>
    </Page>
  );
}
