"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";

/** `sombre` : la page s'ouvre sur une image de nuit, comme l'accueil. */
export function Entete({ sombre = false }: { sombre?: boolean }) {
  const [ouvert, setOuvert] = useState(false);
  // Au-dessus de la scène ou d'une ouverture sombre, le menu est transparent. Son fond arrive avec les sections.
  const idMenu = useId();
  const chemin = usePathname();
  const surImage = sombre || chemin === "/";
  const entete = useRef<HTMLElement>(null);
  const [passe, setPasse] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!surImage) return;
    // Accueil : le fond arrive à la fin de la scène. Autres pages : dès que le texte de l'ouverture atteint le menu.
    const page = entete.current?.parentElement;
    const texte = page?.querySelector(".ouverture-texte > :first-child");
    const repere = texte ?? page?.querySelector("main > :first-child");
    if (!repere) return;
    const mesurer = () => {
      const r = repere.getBoundingClientRect();
      setPasse((texte ? r.top : r.bottom) < 72);
    };
    mesurer();
    addEventListener("scroll", mesurer, { passive: true });
    addEventListener("resize", mesurer);
    return () => {
      removeEventListener("scroll", mesurer);
      removeEventListener("resize", mesurer);
    };
  }, [surImage]);

  useEffect(() => {
    if (!ouvert) return;
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    addEventListener("keydown", touche);
    return () => removeEventListener("keydown", touche);
  }, [ouvert]);

  return (
    <header ref={entete} data-sur-scene={surImage && !passe} data-ouvert={ouvert} className="entete fixed inset-x-0 top-0 z-40">
      <div className="cadre flex h-16 items-center justify-between gap-6">
        <Link href="/" className="titre flex min-h-11 items-center text-xl font-semibold tracking-tight">{site.nom}</Link>
        <nav aria-label="Principale" className="hidden items-center gap-7 lg:flex">
          {site.navigation.map((l) => (
            <Link key={l.href} href={l.href} aria-current={l.href === chemin ? "page" : chemin.startsWith(`${l.href}/`) ? "true" : undefined} className="flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline aria-[current]:underline">{l.label}</Link>
          ))}
          <a href={site.telephoneLien} className="btn btn-primary btn-entete entete-appel text-base tabular-nums">{site.telephone}</a>
        </nav>
        <button ref={bouton} type="button" className="min-h-11 px-2 font-semibold lg:hidden" aria-expanded={ouvert} aria-controls={idMenu} onClick={() => setOuvert(!ouvert)}>
          {ouvert ? site.boutons.fermer : site.boutons.menu}
        </button>
      </div>
      <nav id={idMenu} aria-label="Menu" hidden={!ouvert} className="cadre border-t border-base-content/15 pb-6 pt-2 lg:hidden">
        {site.navigation.map((l) => (
          <Link key={l.href} href={l.href} aria-current={l.href === chemin ? "page" : undefined} onClick={() => setOuvert(false)} className="titre flex min-h-14 items-center text-3xl font-semibold">{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
