import * as THREE from "three";

function toile(l: number, h: number, dessin: (c: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = l;
  c.height = h;
  dessin(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Suite pseudo-aléatoire fixe : la scène est identique à chaque visite. */
export function hasard(graine: number) {
  return () => {
    graine = (graine * 16807) % 2147483647;
    return (graine - 1) / 2147483646;
  };
}

export const halo = () =>
  toile(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.18, "rgba(255,255,255,.5)");
    g.addColorStop(0.5, "rgba(255,255,255,.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });

/** Rayures d'étirage dans la longueur du tuyau, plus quelques traces d'usage. */
export const brosse = () =>
  toile(512, 512, (c) => {
    const r = hasard(7);
    c.fillStyle = "#8c8c8c";
    c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1500; i++) {
      const v = Math.floor(90 + r() * 110);
      c.fillStyle = `rgba(${v},${v},${v},.09)`;
      c.fillRect(r() * 512, r() * 512, 40 + r() * 260, 0.6 + r() * 1.6);
    }
    for (let i = 0; i < 70; i++) {
      const x = r() * 512, y = r() * 512, d = 4 + r() * 26;
      const g = c.createRadialGradient(x, y, 0, x, y, d);
      g.addColorStop(0, "rgba(200,200,200,.12)");
      g.addColorStop(1, "rgba(215,215,215,0)");
      c.fillStyle = g;
      c.fillRect(x - d, y - d, d * 2, d * 2);
    }
  });

export const carrelage = (porcelaine: string) => {
  const t = toile(512, 512, (c) => {
    const r = hasard(21);
    c.fillStyle = "#a9a59c";
    c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++)
      for (let x = -1; x < 4; x++) {
        const px = x * 128 + (y % 2) * 64;
        c.fillStyle = porcelaine;
        c.fillRect(px + 1.5, y * 64 + 1.5, 125, 61);
        c.fillStyle = `rgba(60,80,84,${r() * 0.1})`;
        c.fillRect(px + 1.5, y * 64 + 1.5, 125, 61);
        c.fillStyle = "rgba(255,255,255,.5)";
        c.fillRect(px + 3, y * 64 + 3, 122, 1.5);
      }
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
