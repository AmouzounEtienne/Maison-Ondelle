import { getImageProps } from "next/image";
import { site } from "@/content/site";
import { Pilote } from "./Pilote";

/** Image fixe de l'étape : cadrage portrait sur mobile, paysage ailleurs. */
function Fixe({ id, alt, premiere }: { id: string; alt: string; premiere: boolean }) {
  const commun = { alt, sizes: "100vw", quality: 75, loading: premiere ? "eager" : "lazy", fetchPriority: premiere ? "high" : "auto" } as const;
  const portrait = getImageProps({ ...commun, src: `/media/scene/${id}-mobile.webp`, width: 780, height: 1688 }).props;
  const paysage = getImageProps({ ...commun, src: `/media/scene/${id}.webp`, width: 1600, height: 1000 }).props;
  return (
    <picture>
      <source media="(max-aspect-ratio: 9/10)" srcSet={portrait.srcSet} sizes="100vw" />
      <img {...paysage} alt={alt} />
    </picture>
  );
}

function Appels({ reflet = false, numero = false }: { reflet?: boolean; numero?: boolean }) {
  if (reflet)
    return (
      <div className="appels reflet" aria-hidden="true">
        <span className="btn btn-cuivre">{site.boutons.appeler}</span>
        <span className="btn btn-ligne">{site.boutons.devis}</span>
      </div>
    );
  return (
    <div className="appels mt-9">
      <a className="btn btn-cuivre" href={site.telephoneLien}>{numero ? `${site.boutons.appelerLe} ${site.telephone}` : site.boutons.appeler}</a>
      <a className="btn btn-ligne" href="#devis">{site.boutons.devis}</a>
    </div>
  );
}

export function Voyage() {
  const fin = site.voyage.length - 1;
  return (
    <section id="voyage" className="voyage depart debut" aria-label={site.nom}>
      <div className="voyage-scene">
        <Pilote />
        {site.voyage.map((e, i) => {
          const Titre = i === 0 ? "h1" : "h2";
          return (
            <section key={e.id} data-etape={e.id} className={`etape ${i === 0 ? "etape-debut" : i === fin ? "etape-fin" : ""}`}>
              <div className="etape-image">
                <Fixe id={e.id} alt={e.alt} premiere={i === 0} />
              </div>
              <div className="etape-texte">
                {i === 0 && <p className="etape-metier">{site.metier}</p>}
                <Titre className="etape-titre">{e.titre}</Titre>
                {e.texte && <p className="etape-sous">{e.texte}</p>}
                {i === 0 && <Appels numero />}
                {i === fin && (<><Appels /><Appels reflet /></>)}
              </div>
            </section>
          );
        })}
        <p className="defiler" aria-hidden="true">
          <svg viewBox="0 0 12 16" width="12" height="16"><path d="M6 0C7 4 12 7 12 10.5a6 5.5 0 0 1-12 0C0 7 5 4 6 0Z" fill="var(--eau)" /></svg>
          {site.boutons.defiler}
        </p>
        <div className="jauge" data-jauge aria-hidden="true">
          <svg className="jauge-cadran" viewBox="0 0 46 46">
            <circle cx="23" cy="23" r="21" fill="#04090c" stroke="var(--cuivre)" strokeWidth="2.5" />
            <circle cx="23" cy="23" r="15.5" fill="none" stroke="var(--porcelaine)" strokeWidth="3" strokeDasharray="1 6.03" opacity=".7" />
            <path className="jauge-aiguille" d="M23 27V10" stroke="var(--eau)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="23" cy="23" r="2.6" fill="var(--cuivre)" />
          </svg>
          <div className="jauge-tube"><i /></div>
          <div className="jauge-traits" />
        </div>
        <a className="passer" href="#urgence">{site.boutons.passer}</a>
      </div>
    </section>
  );
}
