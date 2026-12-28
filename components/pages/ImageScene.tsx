import { getImageProps } from "next/image";
import type { Scene } from "@/content/pages";

/** Image fixe de la scène 3D : cadrage portrait sur mobile, paysage ailleurs. Décorative, le texte dit l'essentiel. */
export function ImageScene({ scene, premiere = false, sizes = "100vw" }: { scene: Scene; premiere?: boolean; sizes?: string }) {
  const commun = { alt: "", sizes, quality: 75, loading: premiere ? "eager" : "lazy", fetchPriority: premiere ? "high" : "auto" } as const;
  const portrait = getImageProps({ ...commun, src: `/media/scene/${scene}-mobile.webp`, width: 780, height: 1688 }).props;
  const paysage = getImageProps({ ...commun, src: `/media/scene/${scene}.webp`, width: 1600, height: 1000 }).props;
  return (
    <picture>
      <source media="(max-width: 820px) and (max-aspect-ratio: 9/10)" srcSet={portrait.srcSet} sizes={sizes} />
      <img {...paysage} alt="" />
    </picture>
  );
}
