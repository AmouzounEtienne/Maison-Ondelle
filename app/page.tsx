import { Voyage } from "@/components/immersive/Voyage";
import { Atelier } from "@/components/sections/Atelier";
import { Avis } from "@/components/sections/Avis";
import { Deroulement } from "@/components/sections/Deroulement";
import { Devis } from "@/components/sections/Devis";
import { Entete } from "@/components/sections/Entete";
import { AppelMobile, Pied } from "@/components/sections/Pied";
import { Services } from "@/components/sections/Services";
import { pagesServices } from "@/content/pages";
import { Tarifs } from "@/components/sections/Tarifs";
import { Urgence } from "@/components/sections/Urgence";

const liens = Object.fromEntries(pagesServices.map((p) => [p.id, `/services/${p.slug}`]));

export default function Accueil() {
  return (
    <>
      <Entete />
      <main>
        <Voyage />
        <Urgence />
        <Services liens={liens} />
        <Tarifs id="tarifs" lien />
        <Deroulement id="deroulement" />
        <Atelier />
        <Avis />
        <Devis />
      </main>
      <Pied />
      <AppelMobile />
    </>
  );
}
