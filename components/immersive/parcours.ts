import * as THREE from "three";

/** Interpolation monotone : passe par chaque clé sans dépasser ni s'arrêter. */
export function piste(cles: [number, number][]) {
  const n = cles.length;
  const pente = cles.slice(1).map(([x, y], i) => (y - cles[i][1]) / (x - cles[i][0]));
  const m = cles.map((_, i) => {
    if (i === 0 || i === n - 1) return 0;
    const a = pente[i - 1], b = pente[i];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (p: number) => {
    if (p <= cles[0][0]) return cles[0][1];
    if (p >= cles[n - 1][0]) return cles[n - 1][1];
    let i = 0;
    while (p > cles[i + 1][0]) i++;
    const h = cles[i + 1][0] - cles[i][0];
    const t = (p - cles[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * cles[i][1] + (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * cles[i + 1][1] + (t3 - t2) * h * m[i + 1]
    );
  };
}

export function pisteCouleur(cles: [number, string][]) {
  const c = cles.map(([p, v]) => [p, new THREE.Color(v)] as const);
  return (p: number, sortie: THREE.Color) => {
    let i = 0;
    while (i < c.length - 2 && p > c[i + 1][0]) i++;
    const t = THREE.MathUtils.smoothstep(p, c[i][0], c[i + 1][0]);
    return sortie.copy(c[i][1]).lerp(c[i + 1][1], t);
  };
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Le trajet complet de la caméra. Le tuyau est un tronçon de cette même courbe. */
export const courbe = new THREE.CatmullRomCurve3(
  [
    V(-0.6, 5.0, 9), V(-0.4, 4.9, 6.5), V(0, 4.0, 2.4), V(0, 1.4, 0.3), V(0, -1.5, 0), V(0, -6, 0),
    V(0, -10.5, -2), V(0, -13.4, -7), V(0, -14, -16), V(0, -14, -24), V(0, -14, -34), V(0, -14, -44),
    V(1, -14.4, -54), V(4, -15, -63), V(4, -15, -70), V(4, -15, -78), V(4, -15, -88), V(4, -14, -97),
    V(4, -11.5, -106), V(4, -11, -113), V(4, -13.5, -117.5), V(4, -17, -118), V(4, -21.5, -117.4),
    V(4, -25.5, -110), V(4, -26, -96), V(4, -29.5, -91), V(4, -35.2, -89),
  ],
  false,
  "centripetal",
);
courbe.arcLengthDivisions = 1600;
export const LONGUEUR = courbe.getLength();

export const N = 1400;
export const reperes = courbe.computeFrenetFrames(N, false);
export const points = Array.from({ length: N + 1 }, (_, i) => courbe.getPointAt(i / N));

/** Distance (en unités) du point de la courbe le plus proche. */
function distanceDe(x: number, y: number, z: number) {
  const c = V(x, y, z);
  let meilleur = 0, min = Infinity;
  points.forEach((q, i) => {
    const d = q.distanceToSquared(c);
    if (d < min) { min = d; meilleur = i; }
  });
  return (meilleur / N) * LONGUEUR;
}

export const D = {
  bouche: distanceDe(0, 0, 0.1),
  fuite: distanceDe(0, -14, -32),
  ballonEntree: distanceDe(4, -15, -70),
  ballonSortie: distanceDe(4, -15, -86),
  pomme: distanceDe(4, -17, -118),
};

export function point(d: number, sortie: THREE.Vector3) {
  const f = THREE.MathUtils.clamp(d / LONGUEUR, 0, 1) * N;
  const i = Math.min(Math.floor(f), N - 1);
  return sortie.lerpVectors(points[i], points[i + 1], f - i);
}
export function repere(d: number) {
  const i = Math.round(THREE.MathUtils.clamp(d / LONGUEUR, 0, 1) * N);
  return { t: reperes.tangents[i], n: reperes.normals[i], b: reperes.binormals[i] };
}

export class Troncon extends THREE.Curve<THREE.Vector3> {
  constructor(private de: number, private a: number) { super(); }
  getPoint(t: number, sortie = new THREE.Vector3()) {
    return courbe.getPointAt(THREE.MathUtils.lerp(this.de, this.a, t) / LONGUEUR, sortie);
  }
}

/** Progression du scroll → distance parcourue. */
export const avance = piste([
  [0, 0], [0.05, 0.8], [0.095, distanceDe(0, 4, 2.4)], [0.13, D.bouche], [0.18, distanceDe(0, -14, -19)],
  [0.22, distanceDe(0, -14, -27)], [0.43, distanceDe(0, -14, -29.5)], [0.5, distanceDe(0, -14, -46)],
  [0.565, D.ballonEntree], [0.665, D.ballonSortie], [0.72, distanceDe(4, -11.5, -106)], [0.765, D.pomme],
  [0.82, distanceDe(4, -25.5, -110)], [0.89, distanceDe(4, -26, -96)], [0.97, LONGUEUR - 0.6], [1, LONGUEUR],
]);
