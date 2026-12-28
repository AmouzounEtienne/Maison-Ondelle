import Link from "next/link";
import { pagesServices } from "@/content/pages";
import { site } from "@/content/site";

const LIEN = "inline-flex min-h-11 items-center text-primary-content/85 underline-offset-4 hover:text-primary-content hover:underline";

export function Pied() {
  return (
    <footer className="bg-primary text-primary-content">
      <div className="cadre pt-16 pb-10">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="titre text-4xl font-semibold tracking-tight">{site.nom}</p>
            <p className="mt-2 text-primary-content/85">{site.slogan}</p>
            <a href={site.telephoneLien} className="titre mt-6 inline-flex min-h-11 items-center text-3xl font-semibold tabular-nums underline-offset-8 hover:underline">{site.telephone}</a>
          </div>
          <nav aria-label="Services">
            <p className="font-semibold">Services</p>
            <ul className="mt-2">
              {pagesServices.map((p) => (
                <li key={p.slug}><Link href={`/services/${p.slug}`} className={LIEN}>{site.services.find((s) => s.id === p.id)!.titre}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pages">
            <p className="font-semibold">{site.nom}</p>
            <ul className="mt-2">
              {site.navigation.map((l) => <li key={l.href}><Link href={l.href} className={LIEN}>{l.label}</Link></li>)}
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-12 border-t border-primary-content/25 pt-5 text-sm">
          <p className="text-primary-content/85">Concept de site réalisé par {site.studio}</p>
          <Link href="/mentions-legales" className="inline-flex min-h-11 items-center underline underline-offset-4">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}

export function AppelMobile() {
  return (
    <div className="appel-mobile fixed inset-x-0 bottom-0 z-30 border-t border-base-content/15 bg-base-100 px-4 pb-[calc(.625rem+env(safe-area-inset-bottom))] pt-2.5 min-[821px]:hidden">
      <a href={site.telephoneLien} className="btn btn-primary w-full text-lg" aria-label={`${site.boutons.appeler} ${site.telephone}`}>{site.boutons.appeler}</a>
    </div>
  );
}
