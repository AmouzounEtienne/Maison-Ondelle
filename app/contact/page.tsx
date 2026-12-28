import type { Metadata } from "next";
import { Devis } from "@/components/sections/Devis";
import { Entete } from "@/components/sections/Entete";
import { Photo } from "@/components/sections/Photo";
import { AppelMobile, Pied } from "@/components/sections/Pied";
import { site } from "@/content/site";

const c = site.contact;
export const metadata: Metadata = { title: "Contact", description: c.description };

export default function Contact() {
  return (
    <>
      <Entete />
      <main className="bg-base-100">
        <div className="cadre pb-20 pt-32 lg:pb-28 lg:pt-40">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
            <div>
              <h1 className="titre-section">{c.titre}</h1>
              <p className="mt-7 max-w-[44ch] text-lg">{c.texte}</p>
              <dl className="mt-10 space-y-7">
                <div>
                  <dt className="font-semibold">{c.labels.telephone}</dt>
                  <dd>
                    <a href={site.telephoneLien} className="titre inline-block whitespace-nowrap py-2 text-[clamp(2.4rem,5.6vw,5rem)] font-bold leading-none tracking-[-0.02em] decoration-2 underline-offset-[.12em] [word-spacing:.08em] hover:underline" style={{ fontStretch: "80%" }}>
                      {site.telephone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">{c.labels.email}</dt>
                  <dd><a href={`mailto:${site.email}`} className="lien text-lg [overflow-wrap:anywhere] sm:text-xl">{site.email}</a></dd>
                </div>
              </dl>
            </div>
            <Photo nom="atelier" sizes="(min-width: 1024px) 34rem, 100vw" className="aspect-[3/2] lg:aspect-[4/5] lg:max-h-[34rem]" />
          </div>

          <div className="mt-20 grid gap-x-12 gap-y-10 md:grid-cols-3">
            <section className="border-t-2 border-base-content pt-5">
              <h2 className="titre text-2xl font-semibold">{c.labels.horaires}</h2>
              <dl className="mt-4 space-y-3">
                {site.horaires.map((h) => (
                  <div key={h.jours}><dt className="font-semibold">{h.jours}</dt><dd>{h.heures}</dd></div>
                ))}
              </dl>
            </section>
            <section className="border-t-2 border-base-content pt-5">
              <h2 className="titre text-2xl font-semibold">{c.labels.adresse}</h2>
              <address className="mt-4 not-italic">{site.nom}<br />{site.adresse.rue}<br />{site.adresse.ville}</address>
            </section>
            <section className="border-t-2 border-base-content pt-5">
              <h2 className="titre text-2xl font-semibold">{c.labels.zone}</h2>
              <ul className="mt-4">{site.zone.map((v) => <li key={v}>{v}</li>)}</ul>
            </section>
          </div>
        </div>
        <Devis id="demande" />
      </main>
      <Pied />
      <AppelMobile />
    </>
  );
}
