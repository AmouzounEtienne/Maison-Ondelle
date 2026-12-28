import type { Metadata } from "next";
import { AutresServices } from "@/components/pages/AutresServices";
import { Ouverture, Page, Points, Questions } from "@/components/pages/Page";
import { Tarifs } from "@/components/sections/Tarifs";
import { pages } from "@/content/pages";

const p = pages.tarifs;
export const metadata: Metadata = { title: "Tarifs", description: p.description };

export default function PageTarifs() {
  return (
    <Page>
      <Ouverture scene="goutte" titre={p.titre} texte={p.texte} />
      <Tarifs />
      <Points titre={p.facteursTitre} liste={p.facteurs} className="bg-base-200" />
      <Questions liste={p.questions} />
      <AutresServices titre="Le détail par service" />
    </Page>
  );
}
