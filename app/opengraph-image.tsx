import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.nom}. ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { fondDoux, encre, eau, eauSombre, cuivre } = site.couleurs;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: fondDoux, color: encre, position: "relative" }}>
        <div style={{ position: "absolute", right: 170, top: 0, width: 76, height: 250, background: `linear-gradient(90deg, #4e2810, ${cuivre} 40%, #ffd9b8 52%, ${cuivre} 66%, #3b1d0b)` }} />
        <div style={{ position: "absolute", right: 156, top: 236, width: 104, height: 44, borderRadius: 8, background: `linear-gradient(90deg, #4e2810, ${cuivre} 40%, #ffe6d0 52%, ${cuivre} 66%, #3b1d0b)` }} />
        <div style={{ position: "absolute", right: 176, top: 360, width: 64, height: 64, background: eau, borderRadius: "0 50% 50% 50%", transform: "rotate(45deg)", }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80 }}>
          <div style={{ fontSize: 104, letterSpacing: -4 }}>{site.nom}</div>
          <div style={{ fontSize: 38, marginTop: 12 }}>{site.slogan}</div>
          <div style={{ fontSize: 28, marginTop: 28, color: eauSombre }}>{site.metier}</div>
        </div>
      </div>
    ),
    size,
  );
}
