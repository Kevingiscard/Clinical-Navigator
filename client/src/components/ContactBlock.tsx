import { useLocation } from "wouter";
import { instagramHandle, instagramUrl, tiktokHandle, tiktokUrl } from "@/lib/contactInfo";
import { ProtectedMail } from "@/components/ProtectedMail";

/** Bloc Contact : e-mail (assemblé au chargement pour limiter les robots) et Instagram. Sans formulaire. */
export function ContactBlock({ compact = false }: { compact?: boolean }) {
  const [loc] = useLocation();
  return <div className={compact ? "pf-contactblock pf-contactblock-compact" : "pf-contactblock"} data-testid="contact-block">
    <p className="pf-contactblock-title">Contact</p>
    <p>E-mail : <ProtectedMail lang={/^\/en(\/|$)/.test(loc) ? "en" : "fr"} /></p>
    <p>Instagram : <a href={instagramUrl} target="_blank" rel="noreferrer noopener">{instagramHandle}</a></p>
    <p>TikTok : <a href={tiktokUrl} target="_blank" rel="noreferrer noopener">{tiktokHandle}</a></p>
    {!compact && <p className="pf-foot">Ne transmettez aucun nom, identifiant ou donnée de patient par ces canaux.</p>}
  </div>;
}
