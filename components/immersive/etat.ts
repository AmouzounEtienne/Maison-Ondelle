/** Progression partagée : écrite par le scroll, lue par la 3D. Aucune re-création React. */
export const etat = { cible: 0, p: 0, visible: true, dessiner: null as null | ((temps: number, dt: number) => void) };
