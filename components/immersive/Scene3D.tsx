"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";
import { site } from "@/content/site";
import { etat } from "./etat";
import { creerMonde } from "./monde";

function Monde({ leger, pret }: { leger: boolean; pret: () => void }) {
  const get = useThree((s) => s.get);

  useEffect(() => {
    const monde = creerMonde(get().scene, site.scene, leger);
    // L'eau s'efface sous le menu et sous le texte de l'étape en cours.
    const textes = [...document.querySelectorAll<HTMLElement>("[data-etape] .etape-texte")];
    let mesure = "";
    const mesurer = (l: number, h: number, dpr: number) => {
      const i = site.voyage.findLastIndex((e) => etat.p >= e.de);
      const cle = `${i} ${l} ${h} ${dpr}`;
      if (cle === mesure) return;
      mesure = cle;
      const r = [...textes[i].children].filter((e) => !e.classList.contains("reflet")).map((e) => {
        const plage = document.createRange();
        plage.selectNodeContents(e);
        return plage.getBoundingClientRect();
      });
      const haut = textes[i].closest("[data-etape]")!.getBoundingClientRect().top;
      const x0 = Math.min(...r.map((b) => b.left)), x1 = Math.max(...r.map((b) => b.right));
      const y0 = Math.min(...r.map((b) => b.top)) - haut, y1 = Math.max(...r.map((b) => b.bottom)) - haut;
      monde.zones[0].set(x0, h - y1, x1, h - y0).multiplyScalar(dpr);
      monde.zones[1].set(0, h - 58, l, h).multiplyScalar(dpr);
    };
    // Si la machine peine, la définition baisse par paliers : le défilement reste fluide.
    let lentes = 0, vues = 0, somme = 0, avant = 0;
    const doser = (temps: number) => {
      const dt = temps - avant;
      avant = temps;
      if (images < 20 || dt > 0.25) return;
      vues++;
      somme += dt;
      if (dt > 0.021) lentes++;
      if (vues < 18) return;
      const { viewport, setDpr } = get();
      if (lentes > 7 && viewport.dpr > 0.8) setDpr(Math.max(0.8, viewport.dpr * (somme / vues > 0.028 ? 0.72 : 0.86)));
      vues = lentes = somme = 0;
    };
    let images = 0;
    let compile = false;
    let actif = true;
    // Compilation en arrière-plan de toute la scène, avant la première image.
    const { gl, scene, camera } = get();
    gl.compileAsync(scene, camera).catch(() => {}).then(() => { compile = actif; });
    etat.dessiner = (temps, dt) => {
      if (!compile) return;
      doser(temps); // avant le dessin : changer la définition efface le canvas
      const { camera, size, advance, viewport } = get();
      mesurer(size.width, size.height, viewport.dpr);
      const cam = camera as THREE.PerspectiveCamera;
      const portrait = size.width / size.height < 0.9;
      // Le sujet se décale pour laisser la place au texte.
      const centre = THREE.MathUtils.smoothstep(etat.p, 0.88, 0.95);
      const dx = portrait ? 0 : -size.width * 0.13 * (1 - centre);
      const dy = portrait ? size.height * 0.13 * (1 - centre) : 0;
      cam.setViewOffset(size.width, size.height, dx, dy, size.width, size.height);
      monde.maj(etat.p, temps, dt, cam, portrait);
      gl.toneMappingExposure = monde.exposition(etat.p);
      advance(temps);
      if (++images === 3) pret();
    };
    return () => {
      actif = false;
      etat.dessiner = null;
      monde.liberer();
    };
  }, [get, leger, pret]);

  return null;
}

export default function Scene3D({ leger, pret }: { leger: boolean; pret: () => void }) {
  const { cuivre } = site.scene;
  return (
    <Canvas
      frameloop="never"
      dpr={[1, leger ? 1.4 : 1.25]}
      camera={{ fov: 52, near: 0.05, far: 140 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.toneMapping = THREE.NeutralToneMapping; }}
      aria-hidden
      tabIndex={-1}
    >
      {/* Studio photo : de longues sources qui glissent sur le métal. */}
      <Environment resolution={leger ? 128 : 256} frames={1}>
        <color attach="background" args={["#05090b"]} />
        <Lightformer form="rect" intensity={5} color="#fff3e4" position={[-4, 6, 4]} scale={[2, 9, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 9, 0]} scale={[10, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3.2} color="#eef3ff" position={[8, 1, -3]} scale={[1, 10, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} color={cuivre} position={[-8, -2, -4]} scale={[3, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#ffe2c4" position={[3, -7, 5]} scale={[7, 1, 1]} target={[0, 0, 0]} />
      </Environment>
      <Monde leger={leger} pret={pret} />
    </Canvas>
  );
}
