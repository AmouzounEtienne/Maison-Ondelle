import Link from "next/link";
import { site } from "@/content/site";

export function Boutons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3.5 max-sm:flex-col ${className}`}>
      <a className="btn btn-cuivre" href={site.telephoneLien}>{site.boutons.appelerLe} {site.telephone}</a>
      <Link className="btn btn-ligne" href="/contact#demande">{site.boutons.devis}</Link>
    </div>
  );
}
