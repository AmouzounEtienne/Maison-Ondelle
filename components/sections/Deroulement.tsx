import { site } from "@/content/site";

type Etape = { titre: string; texte: string };
const COLONNES: Record<number, string> = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/** Étapes le long d'un tuyau qui se remplit. Par défaut, le déroulement d'un chantier. */
export function Deroulement({ id, titre = site.deroulement.titre, etapes = site.deroulement.etapes }: { id?: string; titre?: string; etapes?: Etape[] }) {
  return (
    <section id={id} className="overflow-hidden bg-base-200">
      <div className="cadre py-24 lg:py-32">
        <h2 className="monte titre-section max-w-[14ch]">{titre}</h2>
        <ol className={`etapes relative mt-14 grid gap-y-12 lg:mt-20 lg:gap-x-6 ${COLONNES[etapes.length]}`}>
          <li aria-hidden="true" role="presentation" className="conduite conduite-v absolute bottom-0 left-[15px] top-0 w-4 lg:hidden"><i /></li>
          <li aria-hidden="true" role="presentation" className="conduite absolute -left-[50vw] -right-[50vw] top-[15px] hidden h-4 lg:block"><i /></li>
          {etapes.map((e, i) => (
            <li key={e.titre} className="relative pl-20 lg:pl-0 lg:pt-20">
              <span aria-hidden="true" className="titre absolute left-0 top-0 grid h-[46px] w-[46px] place-items-center border-[3px] border-(--cuivre) bg-white text-lg font-bold">{i + 1}</span>
              <h3 className="text-2xl font-semibold tracking-tight">{e.titre}</h3>
              <p className="mt-2 max-w-[30ch]">{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
