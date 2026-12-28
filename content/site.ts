/**
 * Toutes les informations de l'entreprise.
 * Pour adapter le site à un autre client : modifier ce fichier et public/media/.
 */
export type Avis = { auteur: string; texte: string; travaux?: string; date?: string };
export type Service = {
  id: "cuisine" | "couloir" | "cellier" | "salon" | "bain";
  piece: string;
  titre: string;
  texte: string;
  prix: string;
};

const telephone = "04 65 71 20 14";

export const site = {
  /** true : le site n'est pas indexé et se présente comme un concept. */
  demo: true,
  studio: "Etienne AMOUZOUN",
  /** Adresse publique du site, utilisée pour l'image de partage. */
  url: "http://localhost:3000",

  nom: "Maison Ondelle",
  slogan: "L'eau, exactement là où il faut.",
  metier: "Plombier-chauffagiste à Lyon",
  description:
    "Maison Ondelle, plombier-chauffagiste à Lyon : dépannage, recherche de fuite, chauffe-eau, chauffage et salles de bains. Prix écrit avant travaux.",
  fondateur: "Bastien Ondelle",
  fondation: 2011,
  equipe: 6,

  telephone,
  telephoneLien: "tel:+33" + telephone.replace(/\s/g, "").slice(1),
  email: "bonjour@maison-ondelle.example",
  adresse: { rue: "14 rue des Sources-Claires", ville: "69007 Lyon" },
  /** Informations fictives, à remplacer par celles du client (le SIRET est volontairement invalide). */
  legal: { forme: "SARL au capital de 10 000 €", siret: "912 345 679 00018" },
  zone: ["Lyon", "Villeurbanne", "Caluire", "Oullins"],
  horaires: [
    { jours: "Lundi à vendredi", heures: "7 h 30 – 19 h" },
    { jours: "Samedi", heures: "8 h – 13 h" },
    { jours: "Urgences", heures: "7 j/7 jusqu'à 22 h" },
  ],

  /**
   * Couleurs de la scène 3D et de l'image de partage, reprises du thème.
   * Les couleurs des pages sont dans app/globals.css (thème daisyUI « light »).
   */
  couleurs: {
    fond: "#ECFEFF",
    fondDoux: "#CFFAFE",
    fondFort: "#A2F4FD",
    encre: "#104E64",
    eau: "#00A6F4",
    eauSombre: "#007595",
    chaleur: "#FE9A00",
    bon: "#00C950",
    alerte: "#FF2056",
    cuivre: "#E09A72",
  },

  /** Couleurs de la scène « Suivre l'eau » : cuivre poli dans la nuit, eau bleutée. */
  scene: {
    nuit: "#07151B",
    eau: "#5FD4E6",
    cuivre: "#C9783F",
    porcelaine: "#F3EFE8",
    ambre: "#FFAE5C",
  },

  navigation: [
    { href: "/services", label: "Services" },
    { href: "/tarifs", label: "Tarifs" },
    { href: "/atelier", label: "L'atelier" },
    { href: "/urgence", label: "Urgence" },
    { href: "/contact", label: "Contact" },
  ],
  boutons: {
    appeler: "Appeler",
    appelerLe: "Appeler le",
    devis: "Demander un devis",
    passer: "Passer la scène",
    defiler: "Défilez pour suivre l'eau",
    menu: "Menu",
    fermer: "Fermer",
  },

  /** Scène « Suivre l'eau » : textes et bornes de progression (0 à 1). */
  voyage: [
    { id: "goutte", de: 0, a: 0.12, titre: "L'eau, exactement là où il faut.", texte: "Dépannage, salles de bains, chauffage. Urgences 7\u00a0j/7 jusqu'à 22\u00a0h.", alt: "Un robinet en cuivre poli dans la nuit, une goutte d'eau au bout du bec." },
    { id: "fuite", de: 0.12, a: 0.32, titre: "Une fuite se cache.", texte: "Nous la trouvons sans casser vos murs. Dès 140\u00a0€.", alt: "Un tuyau en cuivre fissuré laisse échapper un jet d'eau." },
    { id: "bague", de: 0.32, a: 0.5, titre: "Réparé proprement.", texte: "Une pièce neuve, une soudure nette, un chantier propre.", alt: "Une bague de cuivre refermée sur le tuyau réparé." },
    { id: "chaleur", de: 0.5, a: 0.72, titre: "La bonne chaleur.", texte: "Chauffe-eau et chauffage réglés pour votre maison.", alt: "L'intérieur d'un chauffe-eau baigné d'une lumière ambrée." },
    { id: "douche", de: 0.72, a: 0.9, titre: "Et tout coule de source.", texte: "Salles de bains complètes dès 7\u00a0400\u00a0€.", alt: "L'eau tombe d'une pomme de douche en cuivre dans une salle de bains en porcelaine." },
    { id: "surface", de: 0.9, a: 1, titre: "Un problème d'eau\u00a0?", texte: "", alt: "Une surface d'eau calme dans la pénombre." },
  ],
  urgence: {
    titre: "Une urgence ? Appelez.",
    texte: "Nous répondons 7 j/7 jusqu'à 22 h.",
    attenteTitre: "Que faire en attendant ?",
    attente: [
      { titre: "Couper l'arrivée d'eau", texte: "Le robinet général se trouve près du compteur. Fermez-le à fond, sans forcer." },
      { titre: "Couper le chauffe-eau", texte: "Abaissez son disjoncteur au tableau électrique, ou fermez le gaz de l'appareil." },
      { titre: "Éponger", texte: "Écartez les meubles et les appareils branchés, puis retirez l'eau au sol." },
      { titre: "Photographier", texte: "La fuite, le mur, le sol : ces photos nous aident, et votre assurance les demandera." },
    ],
  },

  servicesTitre: "Choisissez une pièce, suivez le tuyau.",
  services: [
    { id: "bain", piece: "Salle de bains", titre: "Salle de bains complète", texte: "Du premier plan au dernier joint : dépose, réseaux, receveur, robinetterie. Une seule équipe du début à la fin.", prix: "Dès 7 400 €" },
    { id: "couloir", piece: "Dans le mur", titre: "Recherche de fuite", texte: "Une tache, un compteur qui tourne la nuit ? Nous localisons la fuite sans casser vos murs.", prix: "Dès 140 €" },
    { id: "salon", piece: "Séjour", titre: "Chauffage", texte: "Radiateur froid, bruit dans les tuyaux, pression qui baisse : nous réglons, purgeons ou remplaçons.", prix: "Diagnostic 59 €" },
    { id: "cuisine", piece: "Cuisine", titre: "Dépannage", texte: "Évier bouché, robinet qui goutte, joint fatigué. Nous venons, nous regardons, vous connaissez le prix.", prix: "Diagnostic 59 €" },
    { id: "cellier", piece: "Cellier", titre: "Remplacement de chauffe-eau", texte: "Un appareil à la taille de votre foyer, raccordé et réglé à la bonne température.", prix: "Dès 890 €" },
  ] satisfies Service[],

  tarifs: {
    titre: "Tarifs clairs",
    texte: "Ce sont des prix de départ. Le prix exact est écrit et signé avant le premier coup de clé.",
    colonnes: ["Intervention", "Ce qui est compris", "À partir de"],
    lignes: [
      { nom: "Déplacement et diagnostic", compris: "Le trajet dans notre zone, l'examen de l'installation, le prix écrit des travaux.", prix: "59 €" },
      { nom: "Recherche de fuite", compris: "La localisation sans casse et l'explication de la réparation à prévoir.", prix: "140 €" },
      { nom: "Remplacement de chauffe-eau", compris: "La dépose de l'ancien appareil, le nouveau, son raccordement et sa mise en service.", prix: "890 €" },
      { nom: "Salle de bains complète", compris: "La dépose, les réseaux d'eau, la pose des équipements et les finitions.", prix: "7 400 €" },
    ],
  },

  deroulement: {
    titre: "Comment ça se passe",
    etapes: [
      { titre: "L'appel", texte: "Vous décrivez le problème. Nous fixons un rendez-vous." },
      { titre: "Le diagnostic", texte: "Nous cherchons la cause, pas seulement la trace d'eau." },
      { titre: "Le prix écrit", texte: "Vous le lisez et vous décidez. Rien ne commence avant." },
      { titre: "La réparation", texte: "Sols protégés, pièces neuves, soudures nettes." },
      { titre: "Le contrôle", texte: "Remise en eau, vérification de la pression, nettoyage." },
    ],
  },

  atelier: {
    titre: "Six personnes et beaucoup de cuivre.",
    paragraphes: [
      "Bastien Ondelle a ouvert l'atelier en 2011, rue des Sources-Claires, dans le 7e arrondissement. Il y règle encore les chantiers comme on règle une montre : une pièce après l'autre, sans rien forcer.",
      "Ils sont six aujourd'hui, pour le dépannage, les salles de bains et le chauffage. Avant de partir, ils ouvrent l'eau devant vous et regardent le joint. S'il reste sec, le chantier est fini.",
    ],
    contactTitre: "Nous trouver",
  },

  contact: {
    titre: "Appelez ou écrivez.",
    texte: "Dites-nous ce qui se passe, dans quelle pièce et depuis quand. Pour une fuite en cours, le téléphone est le plus rapide.",
    description: "Contacter Maison Ondelle, plombier-chauffagiste à Lyon : téléphone, email, adresse, horaires et demande de devis.",
    labels: { telephone: "Téléphone", email: "Email", adresse: "Adresse", horaires: "Horaires", zone: "Zone d'intervention" },
  },

  devis: {
    titre: "Quel est le problème ?",
    texte: "Quatre réponses suffisent. Nous vous rappelons pour la suite.",
    types: ["Fuite ou dégât des eaux", "Robinet, évier ou toilettes", "Chauffe-eau", "Chauffage", "Salle de bains", "Autre"],
    labels: { type: "Type de problème", choisir: "Choisir", codePostal: "Code postal", photo: "Photo (facultative)", photoAide: "JPG, PNG, WebP ou HEIC, 10 Mo maximum.", telephone: "Téléphone", envoyer: "Demander un devis" },
    erreurs: {
      type: "Choisissez un type de problème.",
      codePostal: "Entrez un code postal à 5 chiffres, par exemple 69007.",
      telephone: "Entrez un numéro français à 10 chiffres.",
      photo: "Choisissez une image de 10 Mo maximum.",
      envoi: "La demande n'a pas pu partir. Réessayez ou appelez-nous.",
    },
    confirmation: "Aperçu : votre demande n'a pas été envoyée. L'envoi sera activé à la mise en service du site.",
  },

  /**
   * `liste` : uniquement de vrais avis, avec l'accord de leurs auteurs. Dès qu'elle est remplie, les exemples disparaissent.
   * `exemples` : avis inventés pour la maquette, à remplacer. Ils ne s'affichent jamais quand `demo` vaut false.
   */
  avis: {
    titre: "Ce qu'en disent nos clients",
    liste: [] as Avis[],
    exemples: [
      { auteur: "Claire M., Lyon 3e", travaux: "Recherche de fuite", date: "octobre 2026", texte: "La fuite était derrière la douche. Un seul carreau déposé, et le prix écrit avant de commencer." },
      { auteur: "Karim B., Villeurbanne", travaux: "Chauffe-eau", date: "septembre 2026", texte: "Appel le matin, chauffe-eau remplacé, et l'installation expliquée avant de partir." },
      { auteur: "Hélène et Marc T., Caluire", travaux: "Salle de bains", date: "juin 2026", texte: "Le chantier était rangé chaque soir. On savait toujours quelle étape venait ensuite." },
    ] as Avis[],
  },

  /** Noms des fichiers dans public/media/ (remplaçables sans toucher au code). */
  medias: {
    eau: { fichier: "eau.webp", alt: "Bulles d'eau et d'huile en gros plan, bleu nuit et ambre." },
    atelier: { fichier: "atelier.webp", alt: "Coudes en cuivre neufs, en gros plan." },
    chauffage: { fichier: "chauffage.webp", alt: "Réseau de chauffage en cuivre avec ses vannes rouges." },
    "salle-de-bains": { fichier: "salle-de-bains.webp", alt: "Douche à l'italienne carrelée." },
  },

  hebergeur: "Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
};

export type NomMedia = keyof typeof site.medias;
