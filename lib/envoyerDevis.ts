export type DemandeDevis = { type: string; codePostal: string; telephone: string; photo: File | null };

/**
 * Seul point d'envoi du formulaire. Pour l'activer, transmettre `demande` ici
 * (Server Action, API, service d'email) et renvoyer { envoye: true }.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function envoyerDevis(demande: DemandeDevis): Promise<{ envoye: boolean }> {
  return { envoye: false };
}
