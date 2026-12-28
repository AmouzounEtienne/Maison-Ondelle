import type { ReactNode } from "react";
import "@/app/pages.css";
import { Entete } from "@/components/sections/Entete";
import { AppelMobile, Pied } from "@/components/sections/Pied";
import { pages, type Question, type Scene } from "@/content/pages";
import { Boutons } from "./Boutons";
import { ImageScene } from "./ImageScene";

/** Cadre commun : menu, ouverture, contenu, appel final, pied de page. */
export function Page({ children, final = true }: { children: ReactNode; final?: boolean }) {
  return (
    <>
      <Entete sombre />
      <main>
        {children}
        {final && <Final />}
      </main>
      <Pied />
      <AppelMobile />
    </>
  );
}

export function Ouverture({ scene, titre, texte, etiquette, children }: { scene: Scene; titre: string; texte?: string; etiquette?: string; children?: ReactNode }) {
  return (
    <section className="ouverture">
      <div className="ouverture-image"><ImageScene scene={scene} premiere /></div>
      <div className="cadre ouverture-texte">
        {etiquette && <p className="mb-4 text-lg font-semibold text-(--eau)">{etiquette}</p>}
        <h1 className={`ouverture-titre ${titre.length > 34 ? "titre-long" : ""}`}>{titre}</h1>
        {texte && <p className="mt-6 max-w-[40ch] text-lg md:text-xl">{texte}</p>}
        {children}
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="final">
      <div className="final-image"><ImageScene scene="surface" /></div>
      <div className="cadre relative z-1 flex flex-col items-center py-28 text-center lg:py-40">
        <h2 className="titre-section">{pages.final.titre}</h2>
        <p className="mt-6 max-w-[36ch] text-lg">{pages.final.texte}</p>
        <Boutons className="mt-9 max-sm:w-full" />
      </div>
    </section>
  );
}

/** Liste d'éléments courts, titre à gauche et contenu à droite. */
export function Points({ titre, liste, className = "bg-base-100" }: { titre: string; liste: { titre: string; texte: string }[]; className?: string }) {
  return (
    <section className={className}>
      <div className="cadre grid gap-x-20 gap-y-12 py-24 lg:grid-cols-[1fr_1.5fr] lg:py-32">
        <h2 className="monte titre-section max-w-[12ch] self-start lg:sticky lg:top-28">{titre}</h2>
        <ul>
          {liste.map((e) => (
            <li key={e.titre} className="monte border-t border-base-content/25 py-8 first:border-t-2 first:border-base-content">
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{e.titre}</h3>
              <p className="mt-3 max-w-[52ch] text-lg">{e.texte}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions({ liste, className = "bg-base-100" }: { liste: Question[]; className?: string }) {
  return (
    <section className={className}>
      <div className="cadre grid gap-x-20 gap-y-10 py-24 lg:grid-cols-[1fr_1.5fr] lg:py-28">
        <h2 className="monte titre-section max-w-[10ch]">{pages.services.questions}</h2>
        <div className="border-b border-base-content/25">
          {liste.map((e) => (
            <details key={e.q} className="question border-t border-base-content/25">
              <summary>
                <h3 className="text-xl font-semibold">{e.q}</h3>
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 2v16M2 10h16" stroke="var(--cuivre)" strokeWidth="2.5" strokeLinecap="round" /></svg>
              </summary>
              <p className="max-w-[56ch] pb-7 text-lg">{e.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
