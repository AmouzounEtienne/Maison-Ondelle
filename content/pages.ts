import type { Service } from "./site";

/** Textes des pages intérieures. Les prix, horaires et coordonnées viennent de content/site.ts. */
export type Scene = "goutte" | "fuite" | "bague" | "chaleur" | "douche" | "surface";
export type Question = { q: string; r: string };
export type PageService = {
  slug: string;
  id: Service["id"];
  scene: Scene;
  accroche: string;
  intro: string;
  signesTitre: string;
  signes: { titre: string; texte: string }[];
  etapesTitre: string;
  etapes: { titre: string; texte: string }[];
  prixNote: string;
  compris: string[];
  questions: Question[];
};

export const pagesServices: PageService[] = [
  {
    slug: "recherche-de-fuite",
    id: "couloir",
    scene: "fuite",
    accroche: "Trouver la fuite, pas démolir le mur.",
    intro: "Une tache qui s'étend, un compteur qui tourne la nuit. Nous localisons la fuite avant de toucher à quoi que ce soit.",
    signesTitre: "Les signes d'une fuite cachée",
    signes: [
      { titre: "Le compteur tourne tout seul", texte: "Fermez tous les robinets et relevez les chiffres. S'ils ont bougé une heure plus tard, l'eau part quelque part." },
      { titre: "Une tache revient", texte: "Vous repeignez, elle reparaît. La trace est rarement à l'endroit de la fuite : l'eau suit la pente." },
      { titre: "La facture grimpe", texte: "Même foyer, mêmes habitudes, et pourtant plus de mètres cubes que l'an dernier." },
      { titre: "Un sol tiède ou un mur humide", texte: "Un tuyau d'eau chaude qui fuit chauffe ce qui l'entoure. On le sent parfois pieds nus." },
    ],
    etapesTitre: "Comment nous la trouvons",
    etapes: [
      { titre: "Écouter", texte: "Vous racontez ce que vous avez vu, et depuis quand." },
      { titre: "Isoler", texte: "Nous testons le réseau, partie par partie, pour savoir laquelle perd de la pression." },
      { titre: "Localiser", texte: "Nous cherchons le point précis sans casser le mur ni le sol." },
      { titre: "Expliquer", texte: "Vous voyez où est la fuite, et vous recevez le prix écrit de la réparation." },
    ],
    prixNote: "La réparation est chiffrée à part, une fois la fuite trouvée. Vous êtes libre de l'accepter ou non.",
    compris: ["Le test du réseau", "La localisation sans casse", "L'explication de la réparation à prévoir"],
    questions: [
      { q: "Faudra-t-il ouvrir le mur ?", r: "Pas pour chercher. Pour réparer, il faut parfois un accès au tuyau : nous vous montrons où, et de quelle taille, avant de commencer." },
      { q: "Mon assurance prend-elle la recherche en charge ?", r: "Cela dépend de votre contrat. Gardez les photos, la facture et notre explication écrite : votre assureur vous les demandera." },
      { q: "Que faire avant votre arrivée ?", r: "Fermez le robinet général si l'eau coule encore, puis photographiez les traces avant de nettoyer." },
    ],
  },
  {
    slug: "depannage",
    id: "cuisine",
    scene: "goutte",
    accroche: "Le robinet goutte. Plus pour longtemps.",
    intro: "Évier bouché, joint fatigué, chasse d'eau qui coule sans fin : les petites pannes méritent aussi un travail propre.",
    signesTitre: "Ce que nous réparons",
    signes: [
      { titre: "Robinets et mitigeurs", texte: "Ils gouttent, grincent ou ne tiennent plus la température. Souvent, une pièce suffit." },
      { titre: "Éviers, lavabos, douches", texte: "L'eau stagne ou remonte. Nous débouchons, puis nous cherchons pourquoi." },
      { titre: "Toilettes", texte: "Une chasse qui coule en continu, un pied qui fuit, un mécanisme bloqué." },
      { titre: "Joints et raccords", texte: "Une goutte sous l'évier finit par abîmer le meuble. Mieux vaut la traiter tôt." },
    ],
    etapesTitre: "Une visite, dans l'ordre",
    etapes: [
      { titre: "Regarder", texte: "Nous examinons l'installation, pas seulement la pièce qui fuit." },
      { titre: "Chiffrer", texte: "Le prix est écrit. Vous décidez." },
      { titre: "Réparer", texte: "Sol protégé, pièce neuve, raccord net." },
      { titre: "Vérifier", texte: "Nous ouvrons l'eau devant vous et regardons le joint." },
    ],
    prixNote: "C'est le prix du déplacement et du diagnostic. La réparation est chiffrée sur place, avant de commencer.",
    compris: ["Le trajet dans notre zone", "L'examen de l'installation", "Le prix écrit des travaux"],
    questions: [
      { q: "Puis-je refuser la réparation ?", r: "Oui. Vous payez alors seulement le déplacement et le diagnostic." },
      { q: "Vaut-il mieux réparer ou remplacer ?", r: "Nous réparons quand la pièce existe et que la réparation tient. Sinon, nous vous expliquons pourquoi il faut remplacer." },
      { q: "Un déboucheur chimique, bonne idée ?", r: "Plutôt non. Il peut abîmer les tuyaux et rend l'intervention plus dangereuse. Si vous en avez déjà versé, dites-le-nous." },
    ],
  },
  {
    slug: "chauffe-eau",
    id: "cellier",
    scene: "chaleur",
    accroche: "De l'eau chaude, chaque matin.",
    intro: "Un chauffe-eau trop petit vous laisse sous l'eau froide. Trop grand, il chauffe pour rien. Nous choisissons la bonne taille avec vous.",
    signesTitre: "Quand penser à le remplacer",
    signes: [
      { titre: "L'eau chaude manque", texte: "La deuxième douche finit tiède, alors que rien n'a changé dans vos habitudes." },
      { titre: "Il fait du bruit", texte: "Des craquements pendant la chauffe : le calcaire s'est déposé au fond de la cuve." },
      { titre: "L'eau est trouble ou rousse", texte: "La cuve commence peut-être à rouiller de l'intérieur." },
      { titre: "Il fuit par le bas", texte: "Coupez son disjoncteur et son arrivée d'eau, puis appelez-nous. Une cuve percée ne se répare pas." },
    ],
    etapesTitre: "Le remplacement, étape par étape",
    etapes: [
      { titre: "Dimensionner", texte: "Combien de personnes, combien de douches, quelle place : la taille vient de là." },
      { titre: "Déposer", texte: "Nous vidangeons, débranchons et emportons l'ancien appareil." },
      { titre: "Raccorder", texte: "Raccords neufs, groupe de sécurité neuf, fixation vérifiée." },
      { titre: "Régler", texte: "Mise en eau, mise en chauffe et réglage de la température." },
    ],
    prixNote: "Prix de départ. Il dépend de la capacité, de l'emplacement et de l'état des raccordements.",
    compris: ["La dépose de l'ancien appareil", "Le nouvel appareil", "Le raccordement et la mise en service"],
    questions: [
      { q: "Quelle taille choisir ?", r: "Elle dépend surtout du nombre de personnes et de vos habitudes. Nous faisons le calcul avec vous pendant le diagnostic." },
      { q: "Peut-on le réparer ?", r: "Une résistance ou un thermostat se remplacent. Une cuve percée, non. Nous vous le disons avant de proposer un appareil neuf." },
      { q: "Combien de temps sans eau chaude ?", r: "Après la pose, il faut laisser à la cuve le temps de chauffer. Nous vous donnons la durée pour votre modèle." },
    ],
  },
  {
    slug: "chauffage",
    id: "salon",
    scene: "bague",
    accroche: "Des radiateurs chauds, et silencieux.",
    intro: "Un radiateur froid en haut, un bruit d'eau dans les tuyaux, une pression qui baisse : votre installation vous parle.",
    signesTitre: "Ce que votre chauffage essaie de dire",
    signes: [
      { titre: "Froid en haut, chaud en bas", texte: "De l'air est coincé dans le radiateur. Une purge suffit souvent." },
      { titre: "Froid en bas, chaud en haut", texte: "Des boues se sont déposées et gênent le passage de l'eau." },
      { titre: "La pression baisse", texte: "Si vous devez remettre de l'eau souvent, il y a probablement une fuite." },
      { titre: "Une pièce reste froide", texte: "L'eau chaude se répartit mal entre les radiateurs. Cela se règle." },
    ],
    etapesTitre: "Notre façon de procéder",
    etapes: [
      { titre: "Mesurer", texte: "Pression, températures, radiateurs un par un." },
      { titre: "Purger", texte: "Nous chassons l'air, puis nous remettons la bonne pression." },
      { titre: "Équilibrer", texte: "Chaque radiateur reçoit la quantité d'eau dont il a besoin." },
      { titre: "Remplacer si besoin", texte: "Vanne, circulateur, radiateur : seulement ce qui est usé." },
    ],
    prixNote: "C'est le prix du déplacement et du diagnostic. Les travaux sont chiffrés ensuite, par écrit.",
    compris: ["Le trajet dans notre zone", "L'examen de l'installation", "Le prix écrit des travaux"],
    questions: [
      { q: "Puis-je purger moi-même ?", r: "Oui. Chauffage arrêté et radiateur froid, ouvrez la vis de purge jusqu'à ce que l'eau coule, refermez, puis vérifiez la pression." },
      { q: "Quand faut-il s'en occuper ?", r: "Avant l'hiver, si possible. Un problème repéré en septembre se règle sans dormir dans le froid." },
      { q: "Et si je sens une odeur de gaz ?", r: "Ne touchez à aucun interrupteur, sortez, et appelez Urgence Sécurité Gaz depuis l'extérieur au 0 800 47 33 33." },
    ],
  },
  {
    slug: "salle-de-bains",
    id: "bain",
    scene: "douche",
    accroche: "Une salle de bains, du plan au dernier joint.",
    intro: "Une seule équipe s'occupe de la dépose, des tuyaux et de la pose. Vous n'avez qu'un numéro à appeler.",
    signesTitre: "Vous y pensez peut-être parce que",
    signes: [
      { titre: "La baignoire ne sert plus", texte: "Une douche prend moins de place et s'enjambe plus facilement." },
      { titre: "Les joints noircissent", texte: "L'eau passe derrière le carrelage. Refaire le joint ne suffit pas toujours." },
      { titre: "La pièce est mal pensée", texte: "Une porte qui cogne, un lavabo trop petit : déplacer les arrivées d'eau change tout." },
      { titre: "Les tuyaux ont fait leur temps", texte: "Autant les refaire pendant que les murs sont ouverts." },
    ],
    etapesTitre: "Le chantier, du début à la fin",
    etapes: [
      { titre: "Dessiner", texte: "Nous mesurons la pièce et plaçons chaque élément avec vous." },
      { titre: "Déposer", texte: "Les passages sont protégés, l'ancienne installation est retirée." },
      { titre: "Refaire les réseaux", texte: "Arrivées et évacuations sont posées, puis testées avant d'être cachées." },
      { titre: "Poser", texte: "Receveur, robinetterie, meuble, finitions." },
      { titre: "Contrôler", texte: "Nous ouvrons tout, partout, et nous regardons les joints." },
    ],
    prixNote: "Prix de départ. Il dépend de la surface, des équipements choisis et des tuyaux à déplacer.",
    compris: ["La dépose", "Les réseaux d'eau", "La pose des équipements et les finitions"],
    questions: [
      { q: "Combien de temps dure le chantier ?", r: "Cela dépend de la pièce et de ce qu'on déplace. Le calendrier est écrit avec le prix, avant de commencer." },
      { q: "Puis-je acheter mes équipements ?", r: "Oui. Montrez-les-nous avant de les commander : nous vérifions qu'ils se raccordent bien chez vous." },
      { q: "Aurai-je de l'eau pendant les travaux ?", r: "Dans le reste du logement, le plus souvent oui, avec des coupures que nous vous annonçons." },
    ],
  },
];

export const pages = {
  services: {
    titre: "Cinq métiers, une seule eau.",
    texte: "De la goutte sous l'évier à la salle de bains entière. Choisissez votre problème, nous expliquons la suite.",
    description: "Recherche de fuite, dépannage, chauffe-eau, chauffage et salles de bains à Lyon. Prix écrit avant travaux.",
    voir: "Voir ce service",
    autres: "Nos autres services",
    compris: "Ce qui est compris",
    questions: "Vos questions",
  },
  tarifs: {
    titre: "Vous savez avant de dire oui.",
    texte: "Nos prix de départ sont ici. Le vôtre est écrit et signé avant le premier coup de clé.",
    description: "Prix de départ pour un diagnostic, une recherche de fuite, un chauffe-eau ou une salle de bains à Lyon.",
    facteursTitre: "Ce qui fait bouger le prix",
    facteurs: [
      { titre: "L'accès", texte: "Un tuyau derrière une trappe se répare plus vite qu'un tuyau sous une dalle." },
      { titre: "Le matériel", texte: "La taille d'un chauffe-eau ou le choix d'une robinetterie changent le total." },
      { titre: "L'état du réseau", texte: "Un raccord ancien doit parfois être refait pour que la réparation tienne." },
      { titre: "La durée", texte: "Une heure ou une semaine : le temps prévu est dans le devis." },
    ],
    questions: [
      { q: "Le diagnostic est-il payant ?", r: "Oui, 59 € avec le déplacement dans notre zone. Vous recevez en échange un prix écrit pour les travaux." },
      { q: "Le prix peut-il changer en cours de chantier ?", r: "Pas sans vous. Si nous découvrons autre chose, nous arrêtons, nous l'expliquons, et vous signez ou non un nouveau prix." },
      { q: "Que se passe-t-il si je refuse le devis ?", r: "Rien de plus. Vous réglez le diagnostic, et le devis reste à vous." },
    ],
  },
  atelier: {
    titre: "Six personnes, et le goût du cuivre.",
    texte: "Rue des Sources-Claires, dans le 7e arrondissement de Lyon, depuis 2011.",
    description: "L'atelier Maison Ondelle à Lyon : son histoire, ses règles de chantier et sa zone d'intervention.",
    histoireTitre: "Tout part d'un joint sec",
    histoire: [
      "Bastien Ondelle ouvre l'atelier en 2011 avec une idée simple : une réparation n'est finie que lorsqu'on a ouvert l'eau, attendu, et regardé.",
      "L'atelier compte aujourd'hui six personnes. Certaines passent leurs journées en dépannage, d'autres sur des salles de bains entières. Toutes travaillent de la même manière, et rangent en partant.",
      "Le cuivre est resté. Il se coupe net, se soude proprement et vieillit bien. Quand un autre matériau convient mieux à votre installation, nous le disons.",
    ],
    reglesTitre: "Nos règles de chantier",
    regles: [
      { titre: "Le prix d'abord", texte: "Rien ne commence avant que vous ayez lu et signé." },
      { titre: "Le sol est protégé", texte: "Avant d'ouvrir la caisse à outils, pas après la première tache." },
      { titre: "Vous voyez la panne", texte: "Nous montrons la pièce usée et nous expliquons ce qui s'est passé." },
      { titre: "L'eau est ouverte devant vous", texte: "Si le joint reste sec, le chantier est fini." },
    ],
    zoneTitre: "Nous venons chez vous à",
  },
  urgence: {
    titre: "L'eau coule ? Appelez.",
    description: "Urgence plomberie à Lyon, 7 j/7 jusqu'à 22 h. Les bons gestes en attendant le plombier.",
    gestesTitre: "Les quatre gestes, dans l'ordre",
    quandTitre: "Appelez tout de suite si",
    quand: ["l'eau coule et le robinet général ne l'arrête pas", "l'eau approche d'une prise ou du tableau électrique", "un plafond gonfle ou goutte", "les toilettes ou les évacuations remontent"],
    dangerTitre: "Deux cas où il ne faut pas nous appeler en premier",
    dangers: [
      { titre: "Une odeur de gaz", texte: "Ne touchez à aucun interrupteur. Ouvrez les fenêtres si vous le pouvez, sortez, puis appelez de l'extérieur.", numero: "0 800 47 33 33", lien: "tel:0800473333", aide: "Urgence Sécurité Gaz" },
      { titre: "Une personne en danger", texte: "Électrisation, brûlure, malaise : éloignez les autres, ne marchez pas dans l'eau, et appelez les secours.", numero: "112", lien: "tel:112", aide: "Numéro d'urgence européen" },
    ],
    apresTitre: "Et après ?",
    apres: "Un dégât des eaux se déclare à votre assurance dans les cinq jours ouvrés. Gardez les objets abîmés et vos photos jusqu'au passage de l'expert.",
  },
  introuvable: { titre: "Cette page a fui.", texte: "Elle n'existe pas, ou elle a changé d'adresse.", retour: "Revenir à l'accueil" },
  final: { titre: "Un problème d'eau ?", texte: "Un appel, un diagnostic, un prix écrit. Ensuite, vous décidez." },
};
