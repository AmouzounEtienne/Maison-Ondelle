import type { Metadata } from "next";
import { Entete } from "@/components/sections/Entete";
import { AppelMobile, Pied } from "@/components/sections/Pied";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegales() {
  return (
    <>
      <Entete />
      <main className="bg-base-100">
        <div className="cadre min-h-[80svh] pb-24 pt-36">
          <h1 className="titre-section">Mentions légales</h1>
          <div className="mt-12 max-w-[65ch] space-y-10 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-semibold">
            <section>
              <h2>Éditeur</h2>
              <p>{site.nom}, {site.adresse.rue}, {site.adresse.ville}</p>
              <p>{site.legal.forme}, SIRET {site.legal.siret}</p>
              <p>Téléphone : {site.telephone}</p>
              <p>Email : {site.email}</p>
              <p>Responsable de la publication : {site.fondateur}</p>
            </section>
            <section><h2>Réalisation</h2><p>{site.studio}</p></section>
            <section><h2>Hébergement</h2><p>{site.hebergeur}</p></section>
            <section>
              <h2>Données personnelles</h2>
              <p>Ce site ne dépose aucun cookie et ne mesure pas l&apos;audience. {site.demo && "Le formulaire de devis est un aperçu : les informations saisies restent dans votre navigateur et ne sont ni envoyées ni conservées."}</p>
            </section>
            {site.demo && <section><h2>Concept</h2><p>Ce site est un concept de démonstration. L&apos;entreprise présentée est fictive.</p></section>}
          </div>
        </div>
      </main>
      <Pied />
      <AppelMobile />
    </>
  );
}
