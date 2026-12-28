"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { site, type Service } from "@/content/site";

type Id = Service["id"];

/** Chaque pièce : sa zone, son mobilier et son réseau depuis l'arrivée d'eau. */
const PIECES: Record<Id, { zone: [number, number, number, number]; tuyau: string; chaud?: boolean; mobilier: ReactNode }> = {
  bain: {
    zone: [100, 190, 310, 170],
    tuyau: "M40 590H430V330H372V232H330V246",
    mobilier: (<><path d="M308 246h44l6 10h-56z" /><path d="M150 312h150v14q0 22-22 22H172q-22 0-22-22z" /><path d="M140 312h170M168 348v8M282 348v8" /><path d="M318 268v26M330 268v34M342 268v26" /></>),
  },
  couloir: {
    zone: [410, 190, 90, 330],
    tuyau: "M40 590H456V214",
    mobilier: (<><path d="M448 372l12 10-10 10 13 12" /><path d="M474 378q14 4 16 18M474 392q8 4 9 14" /><path d="M424 520v-82h20v82" /></>),
  },
  salon: {
    zone: [500, 190, 280, 170],
    tuyau: "M40 590H482V346H596V330M690 330V346H482",
    chaud: true,
    mobilier: (<><path d="M592 262h102v66H592zM609 262v66M626 262v66M643 262v66M660 262v66M677 262v66" /><path d="M598 212h90v32h-90zM643 212v32" /></>),
  },
  cuisine: {
    zone: [100, 360, 310, 160],
    tuyau: "M40 590H396V500H232V420Q232 402 248 402T264 420",
    mobilier: (<><path d="M130 446h240v74H130zM210 446v74M290 446v74" /><path d="M236 446v12h52v-12" /><path d="M310 390h52v30h-52z" /></>),
  },
  cellier: {
    zone: [500, 360, 280, 160],
    tuyau: "M40 590H640V500",
    chaud: true,
    mobilier: (<><path d="M602 396q0-14 38-14t38 14v88q0 14-38 14t-38-14z" /><path d="M602 410q38 12 76 0" /><circle cx="640" cy="446" r="10" /><path d="M640 446l5-6" /></>),
  },
};

export function Services({ liens }: { liens: Record<string, string> }) {
  const [actif, setActif] = useState<Id>("bain");

  return (
    <section id="services" className="overflow-hidden bg-base-200">
      <div className="cadre py-24 lg:py-28">
        <h2 className="monte titre-section max-w-[24ch]">{site.servicesTitre}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <svg viewBox="20 40 800 580" className="-mx-3 w-[calc(100%+1.5rem)] self-start lg:mx-0 lg:w-full" aria-hidden="true">
            <path d="M66 196L440 62l374 134" fill="none" stroke="var(--color-base-content)" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
            <path d="M640 128V74h46v70" fill="none" stroke="var(--color-base-content)" strokeWidth="4" />
            {site.services.map(({ id }) => {
              const { zone: [x, y, w, h], chaud, mobilier } = PIECES[id];
              return (
                <g key={id} className={`cursor-pointer ${chaud ? "chaud" : ""} ${actif === id ? "actif" : ""}`} onPointerEnter={() => setActif(id)} onClick={() => setActif(id)}>
                  <rect className="piece-fond" x={x} y={y} width={w} height={h} />
                  <g className="mobilier">{mobilier}</g>
                </g>
              );
            })}
            <g pointerEvents="none">
              <path d="M100 190V520H780V190M100 360H780M410 190V520M500 190V520" fill="none" stroke="var(--color-base-content)" strokeWidth="4" />
              <path d="M20 522H820" stroke="var(--color-base-content)" strokeWidth="6" />
              {site.services.map(({ id }) => <path key={id} className="reseau" d={PIECES[id].tuyau} />)}
              {site.services.map(({ id }) => (
                <g key={id} className={`${PIECES[id].chaud ? "chaud" : ""} ${actif === id ? "actif" : ""}`}>
                  <path className="courant" pathLength={100} d={PIECES[id].tuyau} />
                </g>
              ))}
              <circle cx="66" cy="590" r="17" fill="#fff" stroke="var(--cuivre)" strokeWidth="4" />
              <path d="M66 590l7-8" stroke="var(--color-info)" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          <ul className="border-b border-base-content/25">
            {site.services.map((s) => {
              const ouvert = actif === s.id;
              return (
                <li key={s.id} className="border-t border-base-content/25">
                  <h3>
                    <button type="button" aria-expanded={ouvert} aria-controls={`service-${s.id}`} onClick={() => setActif(s.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setActif(s.id)} className={`flex min-h-16 w-full items-center justify-between gap-4 text-left text-2xl font-semibold transition-colors ${ouvert ? "text-black" : ""}`}>
                      {s.piece}
                      <span className="shrink-0 font-texte text-base font-normal text-base-content">{s.prix}</span>
                    </button>
                  </h3>
                  <div id={`service-${s.id}`} className={`grid transition-[grid-template-rows] duration-500 ${ouvert ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="font-semibold">{s.titre}</p>
                      <p className="max-w-[44ch] pt-1">{s.texte}</p>
                      <Link href={liens[s.id]} className="lien mb-4 mt-1" aria-label={`En savoir plus : ${s.titre}`}>En savoir plus</Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
