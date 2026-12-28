import type { Metadata } from "next";
import Link from "next/link";
import { Ouverture, Page } from "@/components/pages/Page";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: "Page introuvable" };

export default function Introuvable() {
  const p = pages.introuvable;
  return (
    <Page final={false}>
      <Ouverture scene="fuite" titre={p.titre} texte={p.texte}>
        <Link href="/" className="btn btn-cuivre mt-8">{p.retour}</Link>
      </Ouverture>
    </Page>
  );
}
