import fs from "node:fs";
import path from "node:path";
import { site, type NomMedia } from "@/content/site";

/** Renvoie le média s'il est présent dans public/media, sinon null (décor en code). */
export function media(nom: NomMedia) {
  const { fichier, alt } = site.medias[nom];
  return fs.existsSync(path.join(process.cwd(), "public/media", fichier))
    ? { src: `/media/${fichier}`, alt }
    : null;
}
