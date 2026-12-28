"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";
import { etat } from "./etat";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });
const FONDU = 0.022;

function webgl() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/** Relie le scroll à la progression, puis la progression aux textes, à la jauge et à la 3D. */
export function Pilote() {
  const [mode, setMode] = useState<null | "leger" | "complet">(null);
  const pret = useCallback(() => document.getElementById("voyage")?.classList.add("pret"), []);

  useEffect(() => {
    const racine = document.documentElement;
    const voyage = document.getElementById("voyage");
    if (!voyage || !racine.classList.contains("immersif")) return;
    // Créer un contexte graphique peut bloquer la page : le vrai test attend le premier geste.
    if (!("WebGL2RenderingContext" in window)) {
      racine.classList.remove("immersif");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);

    const etapes = [...voyage.querySelectorAll<HTMLElement>("[data-etape]")];
    const jauge = voyage.querySelector<HTMLElement>("[data-jauge]");
    const appliquer = (p: number) => {
      etapes.forEach((el, i) => {
        const { de, a } = site.voyage[i];
        const entree = i === 0 ? 1 : gsap.utils.clamp(0, 1, (p - de - 0.008) / FONDU);
        const sortie = i === etapes.length - 1 ? 1 : gsap.utils.clamp(0, 1, (a - p) / FONDU);
        const o = Math.min(entree, sortie);
        el.style.opacity = String(o);
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
        el.style.setProperty("--y", `${(1 - entree) * 28 - (1 - sortie) * 28}px`);
      });
      voyage.style.setProperty("--voile", String(gsap.utils.clamp(0, 1, Math.min((p - 0.44) / 0.04, (0.96 - p) / 0.05))));
      voyage.classList.toggle("debut", p < 0.1);
      voyage.classList.toggle("depart", p <= 0.002);
      jauge?.style.setProperty("--p", String(p));
    };

    const st = ScrollTrigger.create({
      trigger: voyage,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => { etat.cible = s.progress; },
      onRefresh: (s) => { etat.cible = s.progress; },
    });
    etat.p = etat.cible = st.progress;
    appliquer(etat.p);

    const vue = new IntersectionObserver(([e]) => { etat.visible = e.isIntersecting; });
    vue.observe(voyage);

    let avant = -1;
    const battement = (temps: number, delta: number) => {
      lenis.raf(temps * 1000);
      if (!etat.visible || document.hidden) return;
      const dt = Math.min(delta / 1000, 0.1);
      etat.p += (etat.cible - etat.p) * (1 - Math.exp(-dt * 9));
      if (Math.abs(etat.cible - etat.p) < 0.00005) etat.p = etat.cible;
      if (etat.p !== avant) appliquer((avant = etat.p));
      etat.dessiner?.(temps, dt);
    };
    gsap.ticker.add(battement);
    gsap.ticker.lagSmoothing(0);

    // La 3D arrive au premier geste. Sur ordinateur, elle se prépare aussi au repos.
    // Avant cela, l'image fixe montre exactement la première vue.
    const petit = matchMedia("(max-width: 820px)").matches;
    const gestes = ["pointermove", "touchstart", "wheel", "keydown", "scroll"] as const;
    const lancer = () => {
      gestes.forEach((g) => removeEventListener(g, lancer));
      clearTimeout(repos);
      if (!webgl()) {
        // Pas de 3D possible : retour aux images fixes avec leurs textes.
        nettoyer();
        racine.classList.remove("immersif");
        etapes.forEach((el) => el.removeAttribute("style"));
        return;
      }
      setMode(petit ? "leger" : "complet");
    };
    const repos = petit ? undefined : setTimeout(lancer, 2500);
    gestes.forEach((g) => addEventListener(g, lancer, { passive: true }));
    const nettoyer = () => {
      gestes.forEach((g) => removeEventListener(g, lancer));
      clearTimeout(repos);
      gsap.ticker.remove(battement);
      vue.disconnect();
      st.kill();
      lenis.destroy();
    };
    if (scrollY > 10) lancer();
    return nettoyer;
  }, []);

  return <div className="voyage-canvas">{mode && <Scene3D leger={mode === "leger"} pret={pret} />}</div>;
}
