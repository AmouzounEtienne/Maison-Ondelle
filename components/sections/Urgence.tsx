import Link from "next/link";
import { site } from "@/content/site";
import { Photo } from "./Photo";

export function Urgence() {
  const u = site.urgence;
  return (
    <section id="urgence" className="bg-base-100">
      <div className="cadre py-20 lg:py-28">
        <div className="rounded-box grid overflow-hidden bg-primary text-primary-content lg:grid-cols-[1.7fr_1fr]">
          <div className="p-7 sm:p-10 lg:p-14">
            <h2 className="titre text-3xl font-semibold tracking-tight md:text-4xl">{u.titre}</h2>
            <a href={site.telephoneLien} className="titre mt-6 block whitespace-nowrap py-1 text-[clamp(2.5rem,6.6vw,6rem)] font-bold leading-none tracking-[-0.03em] decoration-2 underline-offset-[.12em] [word-spacing:.08em] hover:underline" style={{ fontStretch: "80%" }}>
              {site.telephone}
            </a>
            <p className="mt-6 text-xl">{u.texte}</p>
          </div>
          <Photo nom="eau" sizes="(min-width: 1024px) 34rem, 100vw" className="h-56 lg:h-auto" />
        </div>
        <h3 className="titre mt-16 text-3xl font-semibold tracking-tight">{u.attenteTitre}</h3>
        <ol className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {u.attente.map((e, i) => (
            <li key={e.titre} className="monte border-t-2 border-base-content py-6">
              <span className="titre text-4xl font-semibold text-neutral" aria-hidden="true">{i + 1}</span>
              <h4 className="mt-4 text-xl font-semibold">{e.titre}</h4>
              <p className="mt-2">{e.texte}</p>
            </li>
          ))}
        </ol>
        <Link href="/urgence" className="lien mt-4 text-lg">Tous les gestes d&apos;urgence</Link>
      </div>
    </section>
  );
}
