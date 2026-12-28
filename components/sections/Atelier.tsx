import Link from "next/link";
import { site } from "@/content/site";
import { Photo } from "./Photo";

export function Atelier() {
  const a = site.atelier;
  return (
    <section id="atelier" className="bg-base-100">
      <div className="cadre grid items-center gap-14 py-24 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-24 lg:py-36">
        <Photo nom="atelier" sizes="(min-width: 1024px) 64rem, 100vw" className="aspect-[3/2] lg:aspect-[4/5]" />
        <div>
          <h2 className="monte titre-section max-w-[11ch]">{a.titre}</h2>
          <div className="mt-8 max-w-[52ch] space-y-5 text-lg">{a.paragraphes.map((p) => <p key={p}>{p}</p>)}</div>
          <Link href="/atelier" className="lien mt-5 text-lg">Découvrir l&apos;atelier</Link>
          <h3 className="titre mt-14 text-2xl font-semibold">{a.contactTitre}</h3>
          <div className="mt-4 grid gap-8 border-t border-base-content/30 pt-5 sm:grid-cols-2">
            <address className="not-italic">
              {site.adresse.rue}<br />{site.adresse.ville}<br />
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
              <p>{site.zone.join(", ")}</p>
            </address>
            <dl>
              {site.horaires.map((h) => (
                <div key={h.jours} className="mb-2"><dt className="font-semibold">{h.jours}</dt><dd>{h.heures}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
