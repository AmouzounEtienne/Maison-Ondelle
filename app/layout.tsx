import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const titre = Bricolage_Grotesque({ variable: "--police-titre", subsets: ["latin"], axes: ["wdth", "opsz"] });
const texte = Instrument_Sans({ variable: "--police-texte", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nom} – ${site.metier}`, template: `%s – ${site.nom}` },
  description: site.description,
  openGraph: { type: "website", locale: "fr_FR", siteName: site.nom, title: site.nom, description: site.description },
  robots: { index: !site.demo, follow: !site.demo },
};
export const viewport: Viewport = { themeColor: site.scene.nuit };

// Avant l'affichage : la scène n'est activée que si le visiteur accepte les animations.
const detection = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("immersif")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const c = site.scene;
  const couleurs = { "--nuit": c.nuit, "--eau": c.eau, "--cuivre": c.cuivre, "--porcelaine": c.porcelaine } as CSSProperties;
  return (
    <html lang="fr" className={`${titre.variable} ${texte.variable}`} style={couleurs} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: detection }} />
        {children}
      </body>
    </html>
  );
}
