import Image from "next/image";
import { media } from "@/lib/medias";
import type { NomMedia } from "@/content/site";

/** Affiche la photo si elle existe, sinon un décor en code : jamais de cadre vide. */
export function Photo({ nom, className = "", sizes }: { nom: NomMedia; className?: string; sizes: string }) {
  const m = media(nom);
  return (
    <div className={`relative overflow-hidden bg-base-300 ouvre rounded-box ${className}`}>
      {m ? (
        <Image src={m.src} alt={m.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`c-${nom}`}><stop stopColor="#4e2810" /><stop offset=".35" stopColor="var(--cuivre)" /><stop offset=".5" stopColor="#ffd9b8" /><stop offset=".68" stopColor="var(--cuivre)" /><stop offset="1" stopColor="#3b1d0b" /></linearGradient>
            <radialGradient id={`h-${nom}`}><stop stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="150" cy="270" r="190" fill={`url(#h-${nom})`} />
          <rect x="138" y="-10" width="24" height="96" fill={`url(#c-${nom})`} />
          <path d="M138 84h24l58 26v10H80v-10z" fill={`url(#c-${nom})`} />
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M${88 + i * 10.3} 124V420`} stroke="var(--color-info)" strokeWidth="1.6" strokeLinecap="round" strokeDasharray={`${18 + ((i * 7) % 17)} ${12 + ((i * 5) % 13)}`} strokeDashoffset={i * 11} opacity=".75" />
          ))}
        </svg>
      )}
    </div>
  );
}
