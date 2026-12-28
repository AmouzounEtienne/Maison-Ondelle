# Maison Ondelle

Site vitrine immersif (Next.js, React Three Fiber, GSAP, Lenis).

- `npm run dev` : développement
- `npm run build && npm start` : version de production, http://localhost:3000
- `node scripts/medias.mjs` : prépare les photos manquantes (`--chercher` pour de nouvelles candidates)

## Adapter à un client
1. Modifier `content/pages.ts` : textes des pages Services, Tarifs, L'atelier et Urgence.
1. Modifier `content/site.ts` : coordonnées, prix, textes, adresse du site (`url`). Les couleurs des pages sont dans `app/globals.css` (thème daisyUI « light ») ; celles de la scène 3D dans `couleurs`.
2. Déposer ses photos dans `public/media/` avec les mêmes noms (voir `MEDIAS.md`), puis relancer le build.
3. Brancher l'envoi du formulaire dans `lib/envoyerDevis.ts`, puis remplacer `devis.confirmation` et relire les mentions légales.
4. Passer `demo` à `false` pour autoriser l'indexation.
