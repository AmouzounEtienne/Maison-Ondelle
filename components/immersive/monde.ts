import * as THREE from "three";
import { creerCourant, creerFissure, creerGoutte, creerJet, matierePluie, mouiller, preparerParoi, uniformesEau } from "./eau";
import { avance, D, LONGUEUR, piste, pisteCouleur, point, repere, Troncon } from "./parcours";
import { brosse, carrelage, halo, hasard } from "./textures";

type Couleurs = Record<"nuit" | "eau" | "cuivre" | "porcelaine" | "ambre", string>;
const { smoothstep, clamp } = THREE.MathUtils;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Z = V(0, 0, 1);

/** Construit toute la scène. `maj` la place à une progression donnée, dans les deux sens. */
export function creerMonde(scene: THREE.Scene, couleurs: Couleurs, leger: boolean) {
  const monde = new THREE.Group();
  scene.add(monde);
  const rnd = hasard(42);
  const seg = leger ? 64 : 112;

  /* ---------- Matières ---------- */
  const grain = brosse();
  const grainLong = grain.clone();
  grainLong.repeat.set(26, 2);
  const cuivre = new THREE.MeshStandardMaterial({ color: couleurs.cuivre, metalness: 1, roughness: 0.25 });
  const cuivreExt = cuivre.clone();
  Object.assign(cuivreExt, { roughness: 0.42, roughnessMap: grainLong, bumpMap: grainLong, bumpScale: 0.08 });
  const cuivreInt = cuivreExt.clone();
  Object.assign(cuivreInt, { side: THREE.BackSide, roughness: 0.55, bumpScale: 0.08 });
  cuivreInt.color.multiplyScalar(0.92);
  const cuivreDouble = cuivre.clone();
  cuivreDouble.side = THREE.DoubleSide;
  const soudure = new THREE.MeshStandardMaterial({ color: "#e59a63", metalness: 1, roughness: 0.38 });
  const texHalo = halo();
  const uEauC = uniformesEau(couleurs.eau);
  const pLampe = { value: V() };
  mouiller(cuivreInt, uEauC, pLampe);

  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = monde) => {
    const o = new THREE.Mesh(g, m);
    parent.add(o);
    return o;
  };
  const lueur = (couleur: string, taille: number, opacite: number, parent: THREE.Object3D = monde) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: texHalo, color: couleur, opacity: opacite, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    );
    s.scale.setScalar(taille);
    parent.add(s);
    return s;
  };
  const surTuyau = (o: THREE.Object3D, d: number) => {
    point(d, o.position);
    o.quaternion.setFromUnitVectors(Z, repere(d).t);
    return o;
  };

  /* ---------- Robinet ---------- */
  const robinet = new THREE.Group();
  monde.add(robinet);
  const bec = new THREE.CatmullRomCurve3([V(3.3, -9, 0), V(3.3, 3, 0), V(3.3, 6.4, 0), V(2.75, 7.75, 0), V(1.65, 8.25, 0), V(0.55, 7.8, 0), V(0, 6.7, 0), V(0, 6.05, 0)]);
  mesh(new THREE.TubeGeometry(bec, 240, 0.42, seg), cuivre, robinet);
  const tournage = (profil: [number, number][], x: number, y: number) => {
    const o = mesh(new THREE.LatheGeometry(profil.map(([r, h]) => new THREE.Vector2(r, h)), 128), cuivreDouble, robinet);
    o.position.set(x, y, 0);
    return o;
  };
  tournage([[0.3, 0], [0.47, 0], [0.54, 0.06], [0.54, 0.42], [0.48, 0.5], [0.4, 0.52]], 0, 5.9);
  tournage([[0.42, 0], [0.66, 0.06], [0.72, 0.2], [0.72, 1.5], [0.62, 1.66], [0.42, 1.74]], 3.3, 3.4);
  tournage([[0.42, 0], [0.6, 0.05], [0.6, 0.24], [0.42, 0.3]], 3.3, 2.4);
  const croisillon = new THREE.Group();
  croisillon.position.set(3.3, 4.3, 0.7);
  robinet.add(croisillon);
  mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.9, 64).rotateX(Math.PI / 2), cuivre, croisillon).position.z = 0.35;
  mesh(new THREE.SphereGeometry(0.27, 48, 32), cuivre, croisillon).position.z = 0.85;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.35;
    const b = mesh(new THREE.CapsuleGeometry(0.1, 0.8, 8, 32), cuivre, croisillon);
    b.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.85);
    b.rotation.z = a + Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.16, 36, 24), cuivre, croisillon).position.set(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0.85);
  }

  // Lumière bleutée derrière le robinet : elle détache ses parties sombres du fond.
  const contre = lueur(couleurs.eau, 19, 0.16, robinet);
  contre.position.set(1.9, 5.4, -4);
  contre.renderOrder = -1;

  /* ---------- Tuyaux ---------- */
  const tuyau = (de: number, a: number, pas: number) => {
    const troncon = new THREE.Group();
    monde.add(troncon);
    const c = new Troncon(de, a);
    const s = Math.round((a - de) * (leger ? 2.6 : 4));
    mesh(new THREE.TubeGeometry(c, s, 1, seg), cuivreExt, troncon).name = "dehors";
    mesh(preparerParoi(new THREE.TubeGeometry(c, s, 0.95, seg), de, a - de), cuivreInt, troncon).name = "dedans";
    // Raccords : manchon dehors, cordon de soudure dedans.
    for (let d = de + pas * 0.6; d < a - 1.5; d += pas) {
      if (Math.abs(d - D.fuite) < 4) continue;
      const g = new THREE.Group();
      surTuyau(g, d);
      troncon.add(g);
      mesh(new THREE.CylinderGeometry(1.14, 1.14, 1.5, seg, 1, true).rotateX(Math.PI / 2), cuivreExt, g);
      for (const z of [-0.75, 0.75]) {
        const t = mesh(new THREE.TorusGeometry(1.07, 0.08, 20, seg), soudure, g);
        t.position.z = z;
      }
      mesh(new THREE.TorusGeometry(0.955, 0.05, 20, seg), soudure, g);
    }
    return troncon;
  };
  const arrivee = tuyau(D.bouche, D.ballonEntree, 8.5);
  const depart = tuyau(D.ballonSortie, D.pomme, 7);
  const parois = [arrivee, depart].map((g) => ({ dehors: g.getObjectByName("dehors")!, dedans: g.getObjectByName("dedans")! }));
  const extC = cuivreExt.color.clone(), intC = cuivreInt.color.clone(), soudC = soudure.color.clone();

  // Collerette : elle part du bord intérieur du tuyau et l'enveloppe sans jamais le croiser.
  const mCol = cuivreDouble.clone();
  const col = mesh(new THREE.LatheGeometry([[0.95, 0], [0.955, 0.06], [0.99, 0.14], [1.08, 0.22], [1.24, 0.28], [1.42, 0.29], [1.52, 0.25], [1.55, 0.18], [1.5, 0.11], [1.34, 0.04], [1.2, -0.06], [1.1, -0.22], [1.07, -0.42], [1.01, -0.46]].map(([r, y]) => new THREE.Vector2(r, y)), 144), mCol, arrivee);
  point(D.bouche, col.position);
  col.quaternion.setFromUnitVectors(V(0, -1, 0), repere(D.bouche).t);

  // Vannes papillon ouvertes : un disque mince que la caméra frôle.
  for (const d of [D.bouche + 17, D.ballonEntree - 11, D.ballonSortie + 13]) {
    const g = new THREE.Group();
    surTuyau(g, d);
    (d < D.ballonEntree ? arrivee : depart).add(g);
    const disque = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 96).rotateZ(Math.PI / 2), soudure, g);
    disque.position.x = -0.42;
    disque.scale.set(1, 0.8, 1);
    mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.9, 28), cuivre, g).position.x = -0.42;
  }

  /* ---------- Fissure, jet, bague ---------- */
  const pFuite = point(D.fuite, V());
  const gFissure = creerFissure(0.42, 1.5, rnd);
  const mFissure = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide });
  for (const r of [0.943, 1.004]) {
    const f = mesh(gFissure, mFissure);
    f.position.copy(pFuite);
    f.scale.set(r, r, 1);
  }

  const instances = (g: THREE.BufferGeometry, m: THREE.Material, n: number) => {
    const o = new THREE.InstancedMesh(g, m, n);
    o.frustumCulled = false;
    monde.add(o);
    return o;
  };
  const filet = new THREE.CapsuleGeometry(0.5, 1, 3, 7).rotateX(Math.PI / 2);
  const jet = creerJet(uEauC, pFuite.clone().add(V(Math.cos(0.42) * 0.97, Math.sin(0.42) * 0.97, 0)), rnd, leger);
  monde.add(jet.corps, jet.gouttes);

  const bague = new THREE.Group();
  bague.position.copy(pFuite);
  monde.add(bague);
  const demis = [1, -1].map((sens) => {
    const g = new THREE.Group();
    bague.add(g);
    const demi = (r: number, l: number, z: number) => {
      const o = mesh(new THREE.CylinderGeometry(r, r, l, 96, 1, true, 0, Math.PI).rotateX(Math.PI / 2).rotateZ(sens > 0 ? 0 : Math.PI), cuivreDouble, g);
      o.position.z = z;
    };
    demi(1.13, 2.9, 0);
    for (const z of [-1.3, 1.3]) {
      demi(1.24, 0.34, z);
      for (const cote of [-0.17, 0.17]) {
        const j = mesh(new THREE.RingGeometry(1.0, 1.24, 96, 1, 0, Math.PI).rotateZ(-Math.PI / 2 + (sens > 0 ? 0 : Math.PI)), cuivreDouble, g);
        j.position.z = z + cote;
      }
    }
    return { g, sens };
  });
  const mBraise = new THREE.MeshBasicMaterial({ color: couleurs.ambre, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  for (const z of [-1.49, 1.49]) mesh(new THREE.TorusGeometry(1.06, 0.05, 20, 128), mBraise, bague).position.z = z;
  const mCordon = soudure.clone();
  mCordon.transparent = true;
  for (const z of [-1.49, 1.49]) mesh(new THREE.TorusGeometry(1.05, 0.07, 20, 128), mCordon, bague).position.z = z;
  const eclat = lueur(couleurs.ambre, 6, 0, bague);
  eclat.material.depthTest = false;
  eclat.position.set(1.3, 0.2, 0);

  /* ---------- Chauffe-eau ---------- */
  const ballon = new THREE.Group();
  ballon.position.set(4, -15, -78);
  monde.add(ballon);
  const paroi = new THREE.MeshStandardMaterial({ color: "#a8683a", metalness: 0.85, roughness: 0.55, side: THREE.BackSide, bumpMap: grain, bumpScale: 1.2 });
  mesh(new THREE.CylinderGeometry(8.4, 8.4, 26, 160, 1, true), paroi, ballon);
  for (const y of [-13, 13]) mesh(new THREE.SphereGeometry(8.4, 160, 24, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.35, 1).rotateX(y > 0 ? 0 : Math.PI), paroi, ballon).position.y = y;
  for (let y = -9; y <= 9; y += 4.5) mesh(new THREE.TorusGeometry(8.3, 0.12, 14, 160).rotateX(Math.PI / 2), soudure, ballon).position.y = y;
  const serpentin = new THREE.CatmullRomCurve3(
    Array.from({ length: 121 }, (_, i) => {
      const t = i / 120, a = t * Math.PI * 14 + 0.6;
      return V(Math.cos(a) * 5.6, (t - 0.5) * 22, Math.sin(a) * 5.6);
    }),
  );
  const mSerpentin = cuivre.clone();
  mSerpentin.emissive.set(couleurs.ambre);
  mesh(new THREE.TubeGeometry(serpentin, leger ? 560 : 900, 0.36, 24), mSerpentin, ballon);
  const foyer = new THREE.PointLight(couleurs.ambre, 0, 40, 1.4);
  // Les lampes restent toujours dans la scène : leur nombre fixe évite de recompiler les shaders.
  foyer.position.set(4, -21, -78);
  monde.add(foyer);
  const lueurFoyer = lueur(couleurs.ambre, 20, 0.5, ballon);
  lueurFoyer.position.set(0, -8, -1);
  const brumes = Array.from({ length: leger ? 7 : 13 }, () => {
    const s = lueur("#ffcf9a", 6 + rnd() * 6, 0.07, ballon);
    s.position.set((rnd() - 0.5) * 9, (rnd() - 0.5) * 10, (rnd() - 0.5) * 11);
    return { s, y: s.position.y, o: rnd() * 6 };
  });

  /* ---------- Salle de bains ---------- */
  const salle = new THREE.Group();
  monde.add(salle);
  const mur = (l: number, h: number, pos: THREE.Vector3, ry: number) => {
    const t = carrelage(couleurs.porcelaine);
    t.repeat.set(l / 7, h / 7);
    const m = mesh(new THREE.PlaneGeometry(l, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0, bumpMap: t, bumpScale: 0.6 }), salle);
    m.position.copy(pos);
    m.rotation.y = ry;
  };
  mur(44, 34, V(4, -23, -127), 0);
  mur(44, 34, V(-18, -23, -105), Math.PI / 2);
  mur(44, 34, V(26, -23, -105), -Math.PI / 2);
  const plafond = mesh(new THREE.PlaneGeometry(44, 44).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: couleurs.porcelaine, roughness: 0.9 }), salle);
  plafond.position.set(4, -7, -105);
  for (const y of [-31, -14]) mesh(new THREE.CylinderGeometry(0.09, 0.09, 44, 12).rotateZ(Math.PI / 2), cuivre, salle).position.set(4, y, -126.8);

  // Baignoire en porcelaine, sous la douche.
  const mPorcelaine = new THREE.MeshStandardMaterial({ color: couleurs.porcelaine, roughness: 0.16, side: THREE.DoubleSide });
  const baignoire = mesh(
    new THREE.LatheGeometry([[0, 0.5], [3.4, 0.5], [4.3, 1.3], [4.8, 3], [5.1, 5.1], [5.45, 5.35], [5.6, 5.1], [5.25, 3.4], [4.7, 0.8], [3.9, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 144),
    mPorcelaine, salle,
  );
  baignoire.scale.set(1.45, 1, 0.82);
  baignoire.position.set(4, -38, -118.5);

  // Pomme de douche. Le passage central se referme après la caméra.
  const pomme = new THREE.Group();
  pomme.position.set(4, -17, -118);
  monde.add(pomme);
  mesh(new THREE.LatheGeometry([[1.0, 1.9], [1.25, 1.5], [2.6, 0.75], [3.5, 0.4], [3.62, 0.2], [3.5, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 144), cuivreDouble, pomme);
  const mPlaque = cuivreDouble.clone();
  mPlaque.roughness = 0.4;
  mPlaque.emissive.set(couleurs.cuivre);
  mPlaque.emissiveIntensity = 0.22;
  mesh(new THREE.RingGeometry(0.95, 3.5, 144).rotateX(Math.PI / 2), mPlaque, pomme);
  const bouchon = mesh(new THREE.CircleGeometry(1, 96).rotateX(Math.PI / 2), mPlaque, pomme);
  bouchon.position.y = 0.01;
  const trous: THREE.Vector3[] = [];
  for (let r = 1.25; r < 3.3; r += 0.42) {
    const n = Math.round(r * 9);
    for (let i = 0; i < n; i++) trous.push(V(Math.cos((i / n) * 6.2832) * r, -0.015, Math.sin((i / n) * 6.2832) * r));
  }
  const mTrou = new THREE.MeshBasicMaterial({ color: couleurs.nuit, side: THREE.DoubleSide });
  const iTrous = new THREE.InstancedMesh(new THREE.CircleGeometry(0.075, 20).rotateX(Math.PI / 2), mTrou, trous.length);
  const mat = new THREE.Matrix4();
  trous.forEach((q, i) => iTrous.setMatrixAt(i, mat.makeTranslation(q.x, q.y, q.z)));
  pomme.add(iTrous);

  const nDouche = leger ? 260 : 520;
  const douche = instances(filet, matierePluie(uEauC), nDouche);
  const gouttesDouche = Array.from({ length: nDouche }, () => {
    const t = trous[Math.floor(rnd() * trous.length)];
    return { x: t.x, z: t.z, o: rnd(), l: 0.35 + rnd() * 1.1, e: 0.03 + rnd() * 0.035 };
  });

  // Surface calme : ondes concentriques, reflets de la pièce peints dans le shader.
  const uEau = {
    t: { value: 0 }, k: { value: 0 }, nuit: { value: new THREE.Color(couleurs.nuit) }, eau: { value: new THREE.Color(couleurs.eau) },
    cuivre: { value: new THREE.Color(couleurs.cuivre) }, clair: { value: new THREE.Color(couleurs.porcelaine) },
  };
  const surface = mesh(
    new THREE.PlaneGeometry(44, 44).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: uEau,
      vertexShader: "varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",
      fragmentShader: `
        varying vec3 w; uniform float t,k; uniform vec3 nuit,eau,cuivre,clair;
        float onde(vec2 p){
          float d=length(p-vec2(4.,-114.));
          float h=sin(d*2.1-t*1.5)*exp(-d*.075)*.55;
          h+=sin(p.x*.8+t*.5)*.16+sin(p.y*1.1-t*.4+p.x*.35)*.16;
          return h;
        }
        void main(){
          vec2 p=w.xz; float e=.05;
          float h=onde(p);
          vec3 n=normalize(vec3((h-onde(p+vec2(e,0.)))/e*.05,1.,(h-onde(p+vec2(0.,e)))/e*.05));
          vec3 v=normalize(w-cameraPosition), r=reflect(v,n);
          float f=.06+.94*pow(1.-max(dot(-v,n),0.),4.);
          // Pièce réfléchie : mur du fond, liseré de cuivre, lumière haute.
          float tMur=(-127.-w.z)/min(r.z,-.001);
          vec3 q=w+r*tMur;
          float haut=clamp((q.y+38.)/30.,0.,1.);
          vec3 piece=mix(clair*.55,clair*.2,haut);
          vec3 soir=mix(eau*.28,nuit,smoothstep(0.,.45,haut))+cuivre*.9*exp(-pow((q.y+31.)*1.1,2.))+clair*.5*exp(-pow((q.x-4.)*.2,2.)-pow((q.y+20.)*.22,2.));
          vec3 ciel=mix(piece,soir,k);
          vec3 fond=mix(mix(eau*.16,nuit,.5),nuit*.6,k);
          vec3 c=mix(fond,ciel,clamp(f,0.,1.));
          c+=eau*.1*pow(max(0.,1.-abs(h-.35)*3.),6.)*exp(-length(p-vec2(4.,-110.))*.08);
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }),
    salle,
  );
  surface.position.set(4, -37.9, -105);

  const jour = new THREE.PointLight("#ffdcb0", 0, 0, 1.1);
  jour.position.set(-7, -15, -117);
  const froid = new THREE.PointLight(couleurs.eau, 0, 0, 1.2);
  froid.position.set(19, -27, -115);
  monde.add(jour, froid);

  /* ---------- Goutte guide et courant ---------- */
  const goutte = new THREE.Group();
  monde.add(goutte);
  const formeGoutte = new THREE.LatheGeometry(
    Array.from({ length: 65 }, (_, i) => {
      const a = (i / 64) * Math.PI;
      return new THREE.Vector2(Math.max(0, Math.sin(a) * Math.pow(Math.sin(a / 2), 1.25)), Math.cos(a) * 1.35);
    }), 72);
  const eauGoutte = creerGoutte(uEauC, formeGoutte, couleurs.cuivre, leger);
  const corps = eauGoutte.corps;
  goutte.add(corps);
  const auraGoutte = lueur(couleurs.eau, 2.2, 0.2, goutte);
  const lampe = new THREE.PointLight(couleurs.eau, 20, 26, 1.5);
  goutte.add(lampe);
  const lampeExt = new THREE.PointLight("#ffe6cf", 0, 60, 1.2);
  monde.add(lampeExt);

  const { filets, bulles } = creerCourant(uEauC, rnd, leger);
  monde.add(filets, bulles);

  /* ---------- Pistes pilotées par la progression ---------- */
  const cFond = pisteCouleur([[0, "#04090c"], [0.11, "#04090c"], [0.15, "#06141a"], [0.2, couleurs.nuit], [0.24, couleurs.nuit], [0.43, couleurs.nuit], [0.5, "#07323f"], [0.55, "#0b3038"], [0.6, "#40200c"], [0.68, "#33190a"], [0.74, "#20343a"], [0.78, "#6f8688"], [0.88, "#6f8688"], [0.95, "#0a1c24"], [1, couleurs.nuit]]);
  const cEau = pisteCouleur([[0, couleurs.eau], [0.54, couleurs.eau], [0.6, couleurs.ambre], [0.7, couleurs.ambre], [0.76, "#dff8fb"], [1, couleurs.eau]]);
  const brouillard = piste([[0, 0.012], [0.12, 0.03], [0.16, 0.085], [0.185, 0.07], [0.215, 0.02], [0.43, 0.024], [0.49, 0.04], [0.56, 0.032], [0.7, 0.035], [0.765, 0.009], [1, 0.006]]);
  const env = piste([[0, 1], [0.11, 0.8], [0.15, 0.28], [0.185, 0.3], [0.215, 0.9], [0.43, 0.9], [0.49, 0.26], [0.565, 0.26], [0.6, 0.45], [0.65, 0.4], [0.69, 0.22], [0.74, 0.22], [0.77, 0.32], [0.88, 0.32], [0.95, 0.18], [1, 0.14]]);
  /** Exposition : plus basse dans le tunnel, pour garder du détail dans les zones claires. */
  const exposition = piste([[0, 1.3], [0.08, 1.2], [0.14, 0.5], [0.185, 0.5], [0.215, 0.8], [0.44, 0.8], [0.49, 0.46], [0.56, 0.5], [0.61, 0.66], [0.66, 0.5], [0.73, 0.46], [0.77, 0.72], [1, 0.75]]);
  const dehors = piste([[0.18, 0], [0.216, 1], [0.44, 1], [0.485, 0]]);
  const viseDouche = piste([[0.77, 0], [0.825, 1]]);
  const viseSurface = piste([[0.87, 0], [0.96, 1]]);
  const nuitTombe = piste([[0.87, 0], [0.955, 1]]);
  const force = piste([[0.31, 1], [0.375, 0]]);
  const fermeture = piste([[0.3, 0], [0.38, 1]]);
  const chauffe = piste([[0.37, 0], [0.4, 1], [0.43, 0.75], [0.48, 0]]);
  const chute = (p: number) => clamp((p - 0.006) / 0.11, 0, 1);

  /* ---------- Variables de travail ---------- */
  const fond = new THREE.Color();
  const brume = new THREE.FogExp2("#000", 0.02);
  scene.background = fond;
  scene.fog = brume;
  const eauC = new THREE.Color();
  const cible = V(), tmp = V(), pos = V(), haut = V();
  const q = new THREE.Quaternion(), ech = V();
  const cFuite = pFuite.clone().add(V(0.7, 0.05, 0));
  const becPos = V(0, 5.86, 0);
  const lisser = (a: THREE.Vector3, b: THREE.Vector3, k: number) => a.lerp(b, k);
  let camD = 0, vit = 0, debut = -1;

  function maj(p: number, t: number, dt: number, camera: THREE.PerspectiveCamera, portrait: boolean) {
    const d = avance(p);
    if (dt > 0) vit += (clamp((d - camD) / dt, -60, 60) - vit) * Math.min(1, dt * 6);
    camD = d;

    // Ambiance
    cFond(p, fond);
    brume.color.copy(fond);
    brume.density = brouillard(p);
    scene.environmentIntensity = env(p);
    cEau(p, eauC);
    const ext = dehors(p), nuit = nuitTombe(p);

    // Visibilité par étape : rien n'est dessiné hors de sa zone.
    robinet.visible = p < 0.16;
    // Un tuyau n'existe que pendant son plan ; le premier s'éclaire quand la caméra plonge.
    const jourTuyau = smoothstep(p, 0.065, 0.1);
    arrivee.visible = p > 0.065 && p < 0.6;
    depart.visible = p > 0.54;
    // Dedans, on ne dessine pas l'extérieur, et inversement.
    parois[0].dehors.visible = p < 0.14 || ext > 0;
    parois[0].dedans.visible = ext < 1;
    parois[1].dedans.visible = p < 0.82;
    cuivreExt.color.copy(extC).multiplyScalar(jourTuyau);
    mCol.color.copy(cuivre.color).multiplyScalar(jourTuyau);
    cuivreInt.color.copy(intC).multiplyScalar(jourTuyau);
    soudure.color.copy(soudC).multiplyScalar(jourTuyau);
    pomme.visible = p > 0.7;
    contre.material.opacity = 0.16 * (1 - smoothstep(p, 0.05, 0.1));
    ballon.visible = p > 0.48 && p < 0.72;
    salle.visible = p > 0.7;
    bague.visible = p > 0.306 && p < 0.52;
    jet.corps.visible = jet.gouttes.visible = force(p) > 0.01 && p > 0.17;
    bouchon.visible = p > 0.79;

    // Goutte : elle grossit, tombe, puis précède la caméra.
    const c = chute(p);
    point(Math.max(d + 5.2, D.bouche), pos);
    if (c < 1) {
      const y = becPos.y - c * c * (becPos.y + 6);
      // Elle grossit, tremble de plus en plus, puis tombe dès qu'on défile.
      if (debut < 0) debut = t;
      const age = smoothstep(t - debut, 0.2, 4.5);
      const g = 0.28 + 0.12 * age;
      eauGoutte.tremble.value = age * 0.05 * (0.3 + 0.7 * Math.pow(Math.sin(t * 0.9) * 0.5 + 0.5, 3)) * (1 - c);
      eauGoutte.tunnel.value = 0;
      goutte.position.set(0, y - g * 1.05, 0);
      corps.scale.set(g, g * (1 + c * 0.35), g);
      if (c > 0.85) lisser(goutte.position, pos, (c - 0.85) / 0.15);
    } else {
      goutte.position.copy(pos);
      const g = 0.14;
      eauGoutte.tremble.value = 0.012;
      eauGoutte.tunnel.value = 1;
      corps.scale.set(g, g, g);
    }
    const visible = p < 0.79;
    goutte.visible = visible;
    if (c >= 1) corps.quaternion.setFromUnitVectors(tmp.set(0, -1, 0), repere(d + 5.2).t);
    else corps.quaternion.identity();
    auraGoutte.material.color.copy(eauC);
    auraGoutte.material.opacity = 0.17 + Math.sin(t * 3) * 0.02;
    // La goutte éclaire le métal d'une lumière chaude : le cuivre garde sa teinte, le bleu vient de l'eau.
    lampe.color.copy(eauC).lerp(tmp2, 0.94);
    lampe.intensity = visible ? THREE.MathUtils.lerp(12, 2.8, smoothstep(p, 0.075, 0.11)) * (1 - 0.62 * smoothstep(p, 0.44, 0.49)) : 0;

    // Fuite et réparation
    const f = force(p);
    // Le jet part vers la droite de l'écran et retombe avant la jauge.
    jet.f.value = f;
    jet.v0.set(portrait ? 0.8 : 1.45, 4.1, portrait ? -0.6 : -1.3).multiplyScalar(0.35 + 0.65 * f);
    const k = fermeture(p);
    for (const { g, sens } of demis) {
      g.position.set(sens * (1 - k) * 3.4, 0, 0);
      g.rotation.y = sens * (1 - k) * 0.5;
    }
    bague.scale.setScalar(smoothstep(p, 0.306, 0.318));
    const b = chauffe(p);
    mBraise.opacity = b;
    mCordon.opacity = smoothstep(p, 0.375, 0.4);
    eclat.material.opacity = b * 0.32;

    // Chauffe-eau
    if (!ballon.visible) foyer.intensity = 0;
    if (ballon.visible) {
      const h = smoothstep(p, 0.52, 0.6);
      foyer.intensity = 62 * h * (1 + Math.sin(t * 5) * 0.03);
      lueurFoyer.material.opacity = 0.34 * h;
      mSerpentin.emissiveIntensity = 0.16 * h;
      for (const { s, y, o } of brumes) {
        s.position.y = y + Math.sin(t * 0.3 + o) * 1.2;
        s.material.opacity = 0.075 * h;
      }
    }

    // Salle de bains
    if (!salle.visible) jour.intensity = froid.intensity = 0;
    if (salle.visible) {
      const j = smoothstep(p, 0.72, 0.79);
      jour.intensity = 62 * j * (1 - nuit * 0.97);
      froid.intensity = 16 * j * (1 - nuit * 0.75);
      baignoire.position.y = -38 - 7 * nuit;
      baignoire.visible = nuit < 0.98;
      uEau.t.value = t;
      uEau.k.value = nuit;
    }
    const pluie = smoothstep(p, 0.74, 0.77) * (1 - smoothstep(p, 0.885, 0.93));
    douche.visible = pluie > 0.01;
    if (douche.visible) {
      q.identity();
      q.setFromUnitVectors(Z, tmp.set(0, -1, 0));
      for (let i = 0; i < nDouche; i++) {
        const g = gouttesDouche[i];
        const h = (g.o + t * 0.13) % 1;
        const y = 19 * (h * 0.45 + h * h * 0.55);
        pos.set(4 + g.x * (1 + h * 0.25), -17.1 - y, -118 + g.z * (1 + h * 0.2));
        douche.setMatrixAt(i, mat.compose(pos, q, ech.set(g.e * pluie, g.e * pluie, g.l * (0.4 + h * 0.8) * pluie)));
      }
      douche.instanceMatrix.needsUpdate = true;
    }

    // Courant : étiré par la vitesse du scroll.
    filets.visible = bulles.visible = p > 0.09 && p < 0.79;
    uEauC.t.value = t % 600;
    uEauC.d.value = d;
    uEauC.densite.value = brume.density;
    uEauC.etire.value = Math.min(Math.abs(vit) * 0.05, 1.4);
    uEauC.eau.value.copy(eauC);
    pLampe.value.copy(goutte.position);

    // Caméra
    point(d, camera.position);
    camera.position.x += (portrait ? 7 : 5.4) * ext;
    camera.position.y += 1.5 * ext;
    camera.position.z += (portrait ? 1 : 0) * ext;
    if (portrait) camera.position.z += 4.2 * (1 - smoothstep(p, 0.03, 0.095));
    camera.position.y += Math.sin(t * 0.7) * 0.025;
    point(d + 4, cible);
    if (d + 4 > LONGUEUR) cible.addScaledVector(repere(LONGUEUR).t, d + 4 - LONGUEUR);
    const kR = 1 - smoothstep(p, 0.055, 0.105);
    lisser(cible, tmp.set(portrait ? 1.5 : 1.3, 5.7, 0), kR);
    lisser(cible, cFuite, ext);
    lisser(cible, tmp.set(4, -23, -118), viseDouche(p));
    lisser(cible, tmp.set(4, -36, -118), viseSurface(p));
    haut.set(0, 1, -1 + Math.max(ext, viseDouche(p), kR)).normalize();
    camera.up.copy(haut);
    camera.lookAt(cible);
    camera.fov = (portrait ? 66 : 52) + (portrait ? 0 : 9) * viseDouche(p) * (1 - nuit) + 16 * smoothstep(p, 0.1, 0.14) * (1 - smoothstep(p, 0.77, 0.83)) * (1 - ext);
    camera.updateProjectionMatrix();

    // La lampe éclaire la fissure de près, un peu au-dessus.
    lampeExt.position.copy(pFuite).add(tmp.set(4.6, 3, -2.9));
    lampeExt.intensity = 70 * ext;
  }
  const tmp2 = new THREE.Color("#ffd8ae");

  function liberer() {
    scene.remove(monde);
    monde.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) {
          m.map?.dispose();
          m.dispose();
        }
      }
      if (o instanceof THREE.Sprite) o.material.dispose();
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    uEauC.courbe.value.dispose();
    eauGoutte.liberer();
    grain.dispose();
    grainLong.dispose();
    texHalo.dispose();
  }
  return { maj, liberer, exposition, zones: uEauC.zones.value };
}
