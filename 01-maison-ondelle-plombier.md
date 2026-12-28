# Maison Ondelle : site immersif de plombier

Construis en Next.js le site vitrine immersif de **Maison Ondelle**, plombier-chauffagiste à Lyon. Le visiteur voyage dans l'eau, à travers les tuyaux d'une maison, de la fuite jusqu'à la douche chaude. But du site : obtenir un appel ou une demande de devis.

## L'entreprise
- **Nom :** Maison Ondelle. **Slogan :** « L'eau, exactement là où il faut. »
- **Métier :** dépannage, salles de bains, chauffage. Fondée en 2011 par Bastien Ondelle, équipe de 6 personnes.
- **Adresse :** 14 rue des Sources-Claires, 69007 Lyon. **Zone :** Lyon, Villeurbanne, Caluire, Oullins.
- **Téléphone :** 04 65 71 20 14. **Email :** bonjour@maison-ondelle.example
- **Horaires :** lundi à vendredi 7 h 30 – 19 h, samedi 8 h – 13 h. Urgences 7 j/7 jusqu'à 22 h.
- **Prix de départ :** déplacement et diagnostic 59 € ; recherche de fuite 140 € ; remplacement de chauffe-eau 890 € ; salle de bains complète 7 400 €.

## Direction artistique
- **Ambiance :** précision d'horloger, cuivre poli dans l'obscurité, eau lumineuse.
- **Couleurs :** nuit `#07151B`, bleu eau `#5FD4E6`, cuivre `#C9783F`, porcelaine `#F3EFE8`.
- **Polices :** Bricolage Grotesque (titres), Instrument Sans (textes).

## La scène immersive : « Suivre l'eau »
Vraie 3D générée en code, **sans aucune vidéo nécessaire**.

- La caméra suit une `CatmullRomCurve3` à l'intérieur et le long d'un réseau de tuyaux en cuivre (`TubeGeometry`, matériau métallique, environnement studio, reflets doux). Une goutte lumineuse la précède et éclaire le métal.
- L'eau : particules instanciées allongées dans le sens du courant, vitesse liée à la vitesse du scroll.
- Raccords, vannes et soudures passent près de la caméra pour donner l'échelle.

| Progression | Ce qu'on voit | Texte à l'écran |
|---|---|---|
| 0 – 0,12 | Un robinet en cuivre dans le noir. Une goutte grossit, puis tombe. | **Maison Ondelle.** L'eau, exactement là où il faut. |
| 0,12 – 0,32 | La caméra plonge dans le tuyau. L'eau est trouble, une fissure laisse filer un jet. | **Une fuite se cache.** Nous la trouvons sans casser vos murs. Dès 140 €. |
| 0,32 – 0,50 | Une bague de cuivre se referme sur la fissure. L'eau redevient claire. | **Réparé proprement.** Une pièce neuve, une soudure nette, un chantier propre. |
| 0,50 – 0,72 | Le tuyau traverse un chauffe-eau : la lumière passe du bleu à l'ambre, légère brume. | **La bonne chaleur.** Chauffe-eau et chauffage réglés pour votre maison. |
| 0,72 – 0,90 | La caméra sort par une pomme de douche. L'eau tombe au ralenti dans une salle de bains en porcelaine. | **Et tout coule de source.** Salles de bains complètes dès 7 400 €. |
| 0,90 – 1 | L'eau forme une surface calme. Le bouton s'y reflète. | **Un problème d'eau ?** Boutons « Appeler » et « Demander un devis » |

Détail signature : une fine jauge de pression en cuivre, sur le côté, sert de barre de progression.

## Les sections suivantes
1. **Urgence :** bandeau avec le téléphone et « Que faire en attendant ? » : couper l'arrivée d'eau, couper le chauffe-eau, éponger, photographier.
2. **Services :** une coupe de maison en SVG. Au survol ou au toucher d'une pièce, son réseau s'allume et le service s'affiche avec son prix.
3. **Tarifs clairs :** tableau simple avec les quatre prix de départ et ce qu'ils comprennent.
4. **Comment ça se passe :** appel, diagnostic, prix écrit avant travaux, réparation, contrôle.
5. **L'atelier :** court portrait de Bastien et de son équipe.
6. **Devis :** type de problème, code postal, photo facultative, téléphone.

Sur mobile, un bouton « Appeler » reste fixé en bas de l'écran.

## Prompts de génération d'images (option)
À utiliser seulement si je le demande, pour remplacer plus tard les médias téléchargés.

Prompts à coller dans un générateur d'images, format 3:2 :
- `atelier.webp` : *Small tidy plumbing workshop at dusk, copper pipes sorted by size on a dark wall, warm task lamp, editorial photography, no people, no text*
- `salle-de-bains.webp` : *Minimal porcelain and copper bathroom, morning light, walk-in shower, water droplets on glass, architectural photography, no text*


## Téléchargement automatique des médias

**Télécharge toi-même les images et vidéos de ce site, sans me demander de valider chaque fichier ni m'envoyer de liens à ouvrir.** Fais-le avant de construire les sections. Je t'autorise à télécharger uniquement des images et des vidéos, depuis les sources ci-dessous, dans `public/media/`.

### Sources, dans cet ordre
1. **Pixabay**, si `PIXABAY_API_KEY` existe dans `.env.local` : `https://pixabay.com/api/` pour les photos, `https://pixabay.com/api/videos/` pour les vidéos. N'affiche jamais la clé. Vérifie que `.env.local` est dans `.gitignore`.
2. **Openverse**, sans clé : `https://api.openverse.org/v1/images/?q=...&license=cc0,pdm&page_size=20`. Garde seulement les licences `cc0` et `pdm`. Les requêtes anonymes sont très limitées : regroupe-les, enregistre les réponses, et si la limite est atteinte, respecte le délai indiqué et continue la construction en attendant.

N'utilise ni Google Images, ni le site d'une vraie entreprise. Ne contourne aucune limite ni aucun blocage.

### Méthode
- Écris `scripts/medias.mjs` : il cherche, télécharge, convertit en WebP avec `sharp` et peut être relancé sans tout retélécharger. Vérifie que chaque fichier reçu est bien une image ou une vidéo.
- **Regarde réellement les images candidates** avant de choisir. Rejette ce qui est hors sujet, flou, daté, avec un filigrane, un logo, une marque, du texte ou un visage reconnaissable.
- Garde un ensemble cohérent : même lumière, mêmes tons. Harmonise avec un léger traitement de couleur commun.
- Taille : photos d'au moins 1200 px de large. N'agrandis pas une petite image : utilise-la dans un cadre plus petit.
- Ne présente jamais une personne photographiée comme le patron, le chef ou l'équipe.
- Si une recherche ne donne rien de bon, essaie deux autres formulations, puis garde le décor en code. Une belle scène en code vaut mieux qu'une mauvaise photo.
- Tiens `MEDIAS.md` à jour : fichier, source, auteur, lien, licence, et « à remplacer par le client : oui/non ». Les photos de réalisations, de chambres et de plats sont toujours « oui ».

### Recherches pour ce site
| Fichier | Mots à chercher |
|---|---|
| `atelier` | plumbing copper pipes ; plumber workshop tools |
| `salle-de-bains` | modern bathroom shower ; minimal bathroom interior |
| `chauffage` | boiler room copper ; modern radiator interior |
| `eau` | water drop macro dark ; faucet water |

La scène principale reste en 3D : ces photos servent aux sections.

---

## Règles de construction

### Technique
- Next.js, dernière version stable (`npx create-next-app@latest`), App Router, TypeScript, Tailwind CSS. Travaille dans le dossier ouvert dans VS Code.
- Animation au scroll : GSAP + ScrollTrigger, avec Lenis pour le défilement fluide. Une seule horloge : Lenis est piloté par le ticker de GSAP.
- 3D, seulement si le concept la demande : `three`, `@react-three/fiber`, `@react-three/drei`, chargés avec `next/dynamic` et `ssr: false` depuis un composant client.
- Polices avec `next/font/google`. Images avec `next/image`, sauf les images dessinées dans un canvas.
- Tout le texte est rendu côté serveur : le contenu doit être lisible même si le JavaScript échoue.

### Organisation
```
app/layout.tsx, app/page.tsx, app/mentions-legales/page.tsx, app/opengraph-image.tsx
content/site.ts          ← TOUTES les informations de l'entreprise
components/immersive/    ← la scène immersive
components/sections/     ← les autres sections
public/media/            ← images, vidéos, séquences
MEDIAS.md                ← source et licence de chaque média
scripts/medias.mjs       ← recherche et téléchargement
```
`content/site.ts` contient le nom, le slogan, les coordonnées, les horaires, les prix, les textes et les couleurs. Aucune de ces valeurs n'est écrite en dur dans un composant : je dois pouvoir adapter le site à un vrai client en ne modifiant que ce fichier et les médias.

### La scène immersive
- Un conteneur haut avec une scène `sticky` plein écran. Le scroll donne une valeur `progress` de 0 à 1, et cette valeur unique pilote l'image, la caméra, les textes et les boutons. En remontant, tout se rejoue à l'envers.
- Si le concept utilise un film : n'anime jamais `video.currentTime`. Convertis le film en suite d'images WebP dessinées dans un `<canvas>`.
  - Environ 150 images en 1600 px pour ordinateur, 90 images en 900 px pour mobile :
    `ffmpeg -i film.mp4 -vf "fps=25,scale=1600:-2" -c:v libwebp -quality 72 public/media/seq/desktop/%04d.webp`
  - Affiche d'abord l'image 1, charge une image sur huit, puis complète. Dessine toujours l'image disponible la plus proche : jamais d'écran noir.
- **Médias :** suis la partie « Téléchargement automatique des médias ». Si un fichier reste introuvable, construis un décor soigné en code (dégradés, formes, lumière, couches en parallaxe) aux couleurs du site : jamais de cadre vide. Quand je dépose plus tard un fichier du client portant le même nom, il remplace l'ancien sans changer le code.
- Un texte posé sur une image reste lisible à chaque étape (voile ou dégradé derrière lui).

### Qualité visuelle
- Niveau visé : site primé, fait sur mesure. Une idée forte par écran, de grands espaces, une typographie affirmée.
- À éviter : cartes toutes identiques avec icône et ombre, dégradé violet, texte centré partout, émojis, phrases creuses (« solutions innovantes », « qualité et excellence »).
- Mobile pensé à part et non réduit : scène plus courte, textes en bas de l'écran, boutons d'au moins 44 px.
- `prefers-reduced-motion` : remplace la scène par 3 ou 4 images fixes avec leurs textes.

### Contenu
- Utilise les informations de ce fichier telles quelles. Le site se présente comme celui d'une entreprise complète : pas de lorem ipsum, pas de crochets, pas de « texte à remplacer ».
- N'ajoute ni avis clients, ni note, ni label, ni récompense, ni certification, ni nombre de clients. Prépare un composant `Avis` vide et masqué, activé par `content/site.ts` quand un vrai client fournira ses vrais avis.
- Le formulaire valide les champs, puis affiche : « Aperçu : votre demande n'a pas été envoyée. L'envoi sera activé à la mise en service du site. » Isole l'envoi dans une seule fonction pour le brancher plus tard.
- Pied de page, en petit et élégant : « Concept de site réalisé par {studio} ». La valeur `studio` vient de `content/site.ts` : demande-moi le nom de mon studio avant de commencer.
- `robots: { index: false, follow: false }` tant que `content/site.ts` contient `demo: true`.

### Performance et accessibilité
- Mesure avec Lighthouse sur la version de production. Objectifs sur mobile : performance d'au moins 80, accessibilité d'au moins 95.
- Le premier écran s'affiche sans attendre la 3D ni la séquence. Coupe le rendu 3D quand la scène sort de l'écran.
- Navigation complète au clavier, focus visible, contrastes AA, textes alternatifs.

### Déroulement
1. Lis tout ce fichier. Résume la scène en 5 lignes et demande-moi le nom de mon studio.
2. Télécharge et prépare les médias, puis construis le site complet, scène immersive d'abord.
3. Lance `npm run build`, corrige toutes les erreurs, puis contrôle le site en 1440 px et en 390 px : défilement lent vers le bas puis vers le haut, liens, menu, formulaire, console sans erreur.
4. Donne-moi la commande pour le voir, la liste des médias que le client devra remplacer et les étapes pour le déployer sur Vercel. Ne déploie pas sans mon accord.
