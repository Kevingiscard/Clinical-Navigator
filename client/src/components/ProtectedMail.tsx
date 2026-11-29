import { useState } from "react";
import { contactEmail } from "@/lib/contactInfo";

/** Adresse de contact protégée contre le moissonnage : absente du HTML tant qu'on n'a pas cliqué. Sans JavaScript, une forme écrite en toutes lettres s'affiche. */
export function ProtectedMail({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const [shown, setShown] = useState(false);
  const fr = lang === "fr";
  if (shown) { const mail = contactEmail(); return <a className="underline" href={`mailto:${mail}`}>{mail}</a>; }
  return <>
    <button type="button" className="underline" style={{ minHeight: 44, background: "none", border: 0, padding: 0, color: "inherit", cursor: "pointer", font: "inherit" }} onClick={() => setShown(true)}>{fr ? "Afficher l'adresse e-mail" : "Show the e-mail address"}</button>
    <noscript> {fr ? "kevingiscard93 [arobase] outlook [point] com" : "kevingiscard93 [at] outlook [dot] com"}</noscript>
  </>;
}
