import { useState } from "react";
import { ClinicalShell } from "@/components/ClinicalShell";
import { saveFile } from "@/lib/saveFile";

// Page "Mise à jour" : un dossier à copier ou télécharger et à coller au début
// d'une conversation avec un assistant de code (ChatGPT, Gemini ou autre) pour
// qu'il modifie le site sans casser les règles. Aucun secret n'y figure.
const DOSSIER = `DOSSIER DE MISE A JOUR — KAKELAB (à coller avant toute demande de modification)

1. IDENTITE
- Nom : KAKÈLAB, carnet méthodologique public pour la recherche clinique.
- Adresse : https://kakelab-africa.pages.dev (hébergement Cloudflare Pages, gratuit).
- Code source : https://github.com/Kevingiscard/Clinical-Navigator (branche main).
- Licence du contenu : CC BY 4.0. Français par défaut, pages d'entrée en anglais.
- Contact public : kevingiscard93@outlook.com.

2. ARCHITECTURE
- Application React + Vite + Tailwind, 100 % statique : aucun serveur, aucun compte, aucune base de données.
- Les données de l'utilisateur (parcours guidé, quiz, carnet) restent dans localStorage, clés kakelab-* et cn_*.
- Service worker (sw.js) pour la relecture hors connexion ; manifest.webmanifest pour l'installation (PWA).
- Build de production : pnpm build:static (vite build + copies de routes + pré-rendu + méta SEO par route).
- Déploiement : Cloudflare Pages, projet kakelab-africa, branche main.

3. CONTENU (où modifier quoi)
- Modules et scénarios : shared/clinicalModules.ts et shared/clinicalContent.ts.
- Références officielles vérifiées : shared/referenceRegistry.ts (chaque source a une URL et une date).
- Liens module -> sources : shared/moduleResources.ts.
- Pages : client/src/pages/ ; styles éditoriaux : client/src/styles/.

4. REGLES NON NEGOCIABLES
- Gratuit seulement : aucun paiement, abonnement ou faux bouton d'achat dans les écrans.
- Aucune donnée patient : les textes libres passent par le filtre anti-identifiants (client/src/lib/identifierFilter.ts).
- Aucune source inventée : chaque affirmation clinique cite une source officielle datée.
- Rien n'est retiré du site sans demande explicite ; on ajoute, on ne supprime pas.
- Aucune publication sur les stores, aucun compte développeur, aucun changement de domaine ou de DNS sans décision du propriétaire.
- Pas de nom de personne ni d'adresse postale dans les pages publiques.

5. AVANT DE PUBLIER (obligatoire)
- pnpm test (suite vitest) et pnpm typecheck doivent passer.
- pnpm build:static doit réussir ; vérifier quelques pages en local puis en ligne après déploiement.

6. DEMANDE TYPE
« Voici le dossier de mise à jour de KAKÈLAB. Je veux [décrire le changement]. Propose les modifications fichier par fichier, sans retirer de contenu, en respectant les règles de la section 4, et indique quels tests lancer avant de publier. »`;

export default function MiseAJourPage() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(DOSSIER); setCopied(true); window.setTimeout(() => setCopied(false), 3000); }
    catch { setCopied(false); }
  };
  return (
    <ClinicalShell>
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Maintenance</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Dossier de mise à jour</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">Ce dossier décrit le site pour un assistant de code (ChatGPT, Gemini ou autre). Collez-le au début de la conversation avant toute demande de modification : il pose l'identité du site, son architecture et les règles à respecter. Il ne contient aucun secret.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="rounded-lg bg-[#0d2b36] px-4 py-2 text-sm font-semibold text-white">{copied ? "Copié" : "Copier le dossier"}</button>
          <button type="button" onClick={() => saveFile("kakelab-dossier-mise-a-jour.txt", DOSSIER, "text/plain")} className="rounded-lg border border-[#b8d7cd] px-4 py-2 text-sm font-semibold text-[#1c5a50]">Télécharger le dossier</button>
        </div>
        <pre tabIndex={0} aria-label="Contenu du dossier de mise à jour" className="mt-6 max-h-[34rem] overflow-auto whitespace-pre-wrap rounded-xl border border-[#dce9e4] bg-white p-5 text-xs leading-5 text-[#18323a]">{DOSSIER}</pre>
        <p className="mt-4 text-sm leading-6 text-[#3f5a56]">Après chaque modification obtenue d'un assistant, la publication passe par les tests de la section 5. En cas de doute sur un changement, demandez d'abord une explication du diff avant de l'appliquer.</p>
      </section>
    </ClinicalShell>
  );
}
