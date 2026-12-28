"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { envoyerDevis } from "@/lib/envoyerDevis";

type Champ = "type" | "codePostal" | "photo" | "telephone";
const ORDRE: Champ[] = ["type", "codePostal", "photo", "telephone"];

/** `id` est unique par page : Next garde la page précédente, cachée, dans le document. */
export function Devis({ id = "devis" }: { id?: string }) {
  const { titre, texte, types, labels, erreurs: messages, confirmation } = site.devis;
  const [erreurs, setErreurs] = useState<Partial<Record<Champ, string>>>({});
  const [retour, setRetour] = useState("");
  const [enCours, setEnCours] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  async function soumettre(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setRetour("");
    const d = new FormData(ev.currentTarget);
    const fichier = d.get("photo");
    const demande = {
      type: String(d.get("type") ?? ""),
      codePostal: String(d.get("codePostal") ?? "").trim(),
      telephone: String(d.get("telephone") ?? "").replace(/[\s.\-()]/g, ""),
      photo: fichier instanceof File && fichier.size > 0 ? fichier : null,
    };
    const e: Partial<Record<Champ, string>> = {};
    if (!demande.type) e.type = messages.type;
    if (!/^\d{5}$/.test(demande.codePostal)) e.codePostal = messages.codePostal;
    if (demande.photo && (!/^image\/|^$/.test(demande.photo.type) || demande.photo.size > 10 * 1024 * 1024)) e.photo = messages.photo;
    if (!/^(?:0|\+33|0033)[1-9]\d{8}$/.test(demande.telephone)) e.telephone = messages.telephone;
    setErreurs(e);
    const premier = ORDRE.find((c) => e[c]);
    if (premier) {
      form.current?.querySelector<HTMLElement>(`[name="${premier}"]`)?.focus();
      return;
    }
    setEnCours(true);
    try {
      await envoyerDevis(demande);
      setRetour(confirmation);
    } catch {
      setRetour(messages.envoi);
    } finally {
      setEnCours(false);
    }
  }

  const champ = "mt-2 block min-h-14 w-full rounded-field border bg-white px-4 text-lg";
  const props = (c: Champ, aide?: string) => ({
    id: `${id}-${c}`,
    name: c,
    className: `${champ} ${erreurs[c] ? "border-error border-2" : "border-base-content/60"}`,
    "aria-invalid": !!erreurs[c],
    "aria-describedby": [erreurs[c] && `${id}-erreur-${c}`, aide].filter(Boolean).join(" ") || undefined,
  });
  const erreur = (c: Champ) => erreurs[c] && <p id={`${id}-erreur-${c}`} className="mt-2 border-l-4 border-error pl-3 font-semibold">{erreurs[c]}</p>;

  return (
    <section id={id} className="bg-base-200">
      <div className="cadre grid gap-14 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:py-36">
        <div>
          <h2 className="monte titre-section max-w-[10ch]">{titre}</h2>
          <p className="mt-7 max-w-[34ch] text-lg text-base-content">{texte}</p>
          <a href={site.telephoneLien} className="titre mt-6 inline-flex min-h-11 items-center text-3xl font-semibold underline-offset-8 hover:underline">{site.telephone}</a>
        </div>
        <form ref={form} onSubmit={soumettre} noValidate className="rounded-box grid content-start gap-7 border border-base-content/15 bg-base-100 p-6 sm:grid-cols-2 sm:p-10">
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-type`} className="font-semibold">{labels.type}</label>
            <select {...props("type")} defaultValue="" required>
              <option value="" disabled>{labels.choisir}</option>
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
            {erreur("type")}
          </div>
          <div>
            <label htmlFor={`${id}-codePostal`} className="font-semibold">{labels.codePostal}</label>
            <input {...props("codePostal")} inputMode="numeric" autoComplete="postal-code" maxLength={5} required />
            {erreur("codePostal")}
          </div>
          <div>
            <label htmlFor={`${id}-telephone`} className="font-semibold">{labels.telephone}</label>
            <input {...props("telephone")} type="tel" autoComplete="tel" required />
            {erreur("telephone")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-photo`} className="font-semibold">{labels.photo}</label>
            <input {...props("photo", `${id}-aide-photo`)} type="file" accept="image/*" className={`${props("photo").className} py-3 text-base file:mr-4 file:rounded-field file:border-0 file:bg-base-200 file:px-4 file:py-1.5 file:font-semibold file:text-base-content`} />
            <p id={`${id}-aide-photo`} className="mt-2 text-base text-base-content">{labels.photoAide}</p>
            {erreur("photo")}
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={enCours} className="btn btn-primary btn-lg max-sm:w-full">{labels.envoyer}</button>
            <p role="status" className={retour ? "mt-6 border-l-4 border-accent pl-4 text-lg" : ""}>{retour}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
