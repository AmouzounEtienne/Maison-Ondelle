// Recherche, télécharge et prépare les photos du site.
//   node scripts/medias.mjs             télécharge ce qui manque
//   node scripts/medias.mjs --chercher  enregistre des candidates à regarder dans .medias-cache/
// Un fichier déjà présent dans public/media n'est jamais remplacé.
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import sharp from "sharp";

const CACHE = ".medias-cache";
const SORTIE = "public/media";
const API = "https://api.openverse.org/v1/images/";

// Choix faits après examen visuel des candidates.
const CHOIX = {
  atelier: { id: "12c7e6fe-eca8-473b-8776-05d18e0f93d6", remplacer: "oui" },
  chauffage: { id: "783b3b9a-04d1-4a9a-951d-1ccb0aa57f5b", remplacer: "oui" },
  eau: { id: "4bb61808-dc7c-4798-b602-f42e5ad517ad", remplacer: "non" },
  // Aucune candidate retenue (photos datées) : le site affiche un décor en code.
  "salle-de-bains": { id: null, remplacer: "oui" },
};
const RECHERCHES = {
  atelier: ["plumbing copper pipes", "plumber workshop tools"],
  "salle-de-bains": ["modern bathroom shower", "minimal bathroom interior"],
  chauffage: ["boiler room copper", "modern radiator interior"],
  eau: ["water drop macro dark", "faucet water"],
};

async function cle() {
  if (process.env.PIXABAY_API_KEY) return process.env.PIXABAY_API_KEY;
  if (!existsSync(".env.local")) return null;
  return (await fs.readFile(".env.local", "utf8")).match(/^PIXABAY_API_KEY=(.+)$/m)?.[1].trim() ?? null;
}

async function json(url, fichier) {
  const cache = `${CACHE}/${fichier}`;
  if (existsSync(cache)) return JSON.parse(await fs.readFile(cache, "utf8"));
  const r = await fetch(url, { signal: AbortSignal.timeout(45_000) });
  if (r.status === 429) throw new Error(`limite atteinte, réessayer dans ${r.headers.get("retry-after")} s`);
  if (!r.ok) throw new Error(`réponse ${r.status}`);
  const texte = await r.text();
  const donnees = JSON.parse(texte);
  await fs.writeFile(cache, texte);
  return donnees;
}

async function chercher() {
  const pixabay = await cle();
  for (const [nom, mots] of Object.entries(RECHERCHES))
    for (const q of mots) {
      const p = new URLSearchParams(
        pixabay ? { key: pixabay, q, per_page: "20", safesearch: "true" } : { q, license: "cc0,pdm", page_size: "20" },
      );
      const base = pixabay ? "https://pixabay.com/api/" : API;
      try {
        const d = await json(`${base}?${p}`, `${pixabay ? "pixabay" : "openverse"}-${nom}-${q.replaceAll(" ", "-")}.json`);
        console.log(`${nom} « ${q} » : ${(d.hits ?? d.results).length} candidates`);
      } catch (e) {
        console.log(`${nom} « ${q} » : ${e.message}`);
      }
    }
}

async function preparer(nom, { id, remplacer }) {
  if (!id) throw new Error("aucune photo retenue");
  const fiche = await json(`${API}${id}/`, `fiche-${id}.json`);
  if (!["cc0", "pdm"].includes(fiche.license)) throw new Error(`licence refusée : ${fiche.license}`);
  const sortie = `${SORTIE}/${nom}.webp`;
  if (!existsSync(sortie)) {
    const brut = `${CACHE}/${id}`;
    if (!existsSync(brut)) {
      const r = await fetch(fiche.url, { signal: AbortSignal.timeout(90_000) });
      if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) throw new Error(`fichier refusé (${r.status})`);
      await fs.writeFile(brut, Buffer.from(await r.arrayBuffer()));
    }
    // sharp échoue si le fichier n'est pas une image complète.
    await sharp(brut)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .modulate({ saturation: 0.82, brightness: 0.94 })
      .linear([1.03, 1.0, 0.97], [-6, -2, 2]) // ombres légèrement bleues, lumières chaudes
      .webp({ quality: 78 })
      .toFile(sortie);
  }
  const { width, height } = await sharp(sortie).metadata();
  console.log(`${nom}.webp ${width}×${height}`);
  return `| ${nom}.webp | Openverse / ${fiche.source} | ${fiche.creator ?? "non indiqué"} | ${fiche.foreign_landing_url} | ${fiche.license.toUpperCase()} | ${remplacer} |`;
}

await fs.mkdir(CACHE, { recursive: true });
await fs.mkdir(SORTIE, { recursive: true });
if (process.argv.includes("--chercher")) await chercher();
else {
  const lignes = await Promise.all(
    Object.entries(CHOIX).map(([nom, c]) =>
      preparer(nom, c).catch((e) => {
        console.log(`${nom} : ${e.message}. Le décor en code reste affiché.`);
        return `| ${nom}.webp | absent : décor en code | – | – | – | ${c.remplacer} |`;
      }),
    ),
  );
  await fs.writeFile(
    "MEDIAS.md",
    `# Médias\n\n| Fichier | Source | Auteur | Lien | Licence | À remplacer par le client |\n|---|---|---|---|---|---|\n${lignes.join("\n")}\n| scene/*.webp | Images fixes tirées de la scène 3D du site | créé pour ce site | – | – | non |\n\nPour remplacer une photo, déposer un fichier du même nom dans \`public/media/\`.\n`,
  );
}
