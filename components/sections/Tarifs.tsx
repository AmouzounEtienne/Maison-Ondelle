import Link from "next/link";
import { site } from "@/content/site";
import { Photo } from "./Photo";

export function Tarifs({ id, lien = false }: { id?: string; lien?: boolean }) {
  const t = site.tarifs;
  return (
    <section id={id} className="bg-base-100">
      <div className="cadre py-24 lg:py-36">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 className="monte titre-section">{t.titre}</h2>
          <p className="max-w-[38ch] text-lg">{t.texte}</p>
        </div>
        <table className="mt-14 w-full border-collapse text-left">
          <thead className="max-md:sr-only">
            <tr>{t.colonnes.map((c, i) => <th key={c} scope="col" className={`pb-4 font-semibold text-base-content ${i === 2 ? "text-right" : ""}`}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {t.lignes.map((l) => (
              <tr key={l.nom} className="monte border-t border-base-content/25 align-baseline max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-x-4 max-md:py-5">
                <th scope="row" className="titre pr-8 text-xl font-semibold md:w-[34%] md:py-7 md:text-2xl max-md:pr-0">{l.nom}</th>
                <td className="text-base-content md:py-7 max-md:order-3 max-md:col-span-2 max-md:mt-2"><span className="block max-w-[46ch]">{l.compris}</span></td>
                <td className="titre whitespace-nowrap text-right text-2xl font-bold tabular-nums md:py-7 md:text-5xl md:tracking-tight">{l.prix}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {lien && <Link href="/tarifs" className="lien mt-8 text-lg">Comprendre nos prix</Link>}
        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-[1fr_1.3fr] md:gap-8">
          <Photo nom="chauffage" sizes="(min-width: 768px) 32vw, 50vw" className="aspect-[3/4] md:aspect-[4/5]" />
          <Photo nom="salle-de-bains" sizes="(min-width: 768px) 36vw, 50vw" className="" />
        </div>
      </div>
    </section>
  );
}
