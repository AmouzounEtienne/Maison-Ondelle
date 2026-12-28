import { site, type Avis as UnAvis } from "@/content/site";

function Citation({ avis, grande = false }: { avis: UnAvis; grande?: boolean }) {
  return (
    <figure>
      <blockquote className={grande ? "titre text-[clamp(1.75rem,3.4vw,3.1rem)] font-semibold leading-[1.14] tracking-[-0.015em]" : "text-xl leading-relaxed"}>
        <p>« {avis.texte} »</p>
      </blockquote>
      <figcaption className={grande ? "mt-8 text-lg" : "mt-4"}>
        <span className="font-semibold">{avis.auteur}</span>
        <span className="block opacity-85">{[avis.travaux, avis.date].filter(Boolean).join(", ")}</span>
      </figcaption>
    </figure>
  );
}

/** Vrais avis dès que `liste` est remplie. Sinon, avis de maquette, seulement tant que `demo` vaut true. */
export function Avis() {
  const { titre, liste, exemples } = site.avis;
  const avis = liste.length > 0 ? liste : site.demo ? exemples : [];
  if (avis.length === 0) return null;
  const [premier, ...autres] = avis;
  return (
    <section id="avis" className="bg-(--nuit) text-(--porcelaine)">
      <div className="cadre py-24 lg:py-32">
        <h2 className="monte titre-section max-w-[14ch]">{titre}</h2>
        <div className={`mt-14 grid gap-14 lg:mt-20 lg:gap-20 ${autres.length ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
          <Citation avis={premier} grande />
          {autres.length > 0 && (
            <div className="grid content-start gap-10">
              {autres.map((a) => (
                <div key={a.texte} className="border-t-2 border-(--cuivre) pt-7"><Citation avis={a} /></div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
