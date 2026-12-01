import { ClinicalShell } from "@/components/ClinicalShell";

// Page "Installer" : le site est installable (PWA) gratuitement, sans store.
// Les textes de fiches Play Store / App Store sont des BROUILLONS à valider par
// le propriétaire du projet ; rien n'est soumis sans sa décision.
export default function InstallerPage() {
  return (
    <ClinicalShell>
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Application</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Installer KAKÈLAB</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">KAKÈLAB est une application web installable, gratuite, sans compte. L'installation ajoute une icône sur l'écran d'accueil et permet de rouvrir le site comme une application ; les pages déjà visitées restent lisibles hors connexion.</p>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Sur Android (Chrome)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Ouvrez https://kakelab-africa.pages.dev dans Chrome.</li>
          <li>Touchez le menu ⋮ puis « Ajouter à l'écran d'accueil » (ou « Installer l'application » si proposé).</li>
          <li>Confirmez : l'icône KAKÈLAB apparaît sur l'écran d'accueil.</li>
        </ol>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Sur iPhone (Safari)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Ouvrez https://kakelab-africa.pages.dev dans Safari.</li>
          <li>Touchez le bouton Partager puis « Sur l'écran d'accueil ».</li>
          <li>Confirmez avec « Ajouter ».</li>
        </ol>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Ce que l'installation change, et ne change pas</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[#18323a]">
          <li>Le carnet (parcours guidé, quiz) reste dans le navigateur de l'appareil, installé ou non.</li>
          <li>Aucune donnée n'est vendue ni transmise ; le site fonctionne sans compte.</li>
          <li>L'installation est gratuite et le restera.</li>
        </ul>

        <div className="mt-10 rounded-xl border border-[#e2d9c8] bg-[#fbf7ec] p-5">
          <h2 className="text-xl font-bold text-[#0d2b36]">Fiches Play Store et App Store — brouillons</h2>
          <p className="mt-2 text-sm leading-6 text-[#3f5a56]">Une publication sur les stores demande des comptes développeur (Google Play Console, Apple Developer) et des frais éventuels lus sur ces plateformes. Rien n'est soumis sans la décision du propriétaire du projet. Les textes ci-dessous sont des brouillons de travail, catégorie « Éducation » (pas « Médecine » : le site refuse le conseil médical).</p>
          <h3 className="mt-4 text-sm font-bold text-[#264b4c]">Titre</h3>
          <p className="mt-1 rounded-lg bg-white p-3 text-sm text-[#18323a]">KAKÈLAB — Recherche clinique</p>
          <h3 className="mt-4 text-sm font-bold text-[#264b4c]">Description courte (brouillon)</h3>
          <p className="mt-1 rounded-lg bg-white p-3 text-sm text-[#18323a]">Carnet méthodologique gratuit pour concevoir, vérifier et documenter des essais cliniques. Sans compte, sans donnée patient.</p>
          <h3 className="mt-4 text-sm font-bold text-[#264b4c]">Description longue (brouillon)</h3>
          <p className="mt-1 rounded-lg bg-white p-3 text-sm leading-6 text-[#18323a]">KAKÈLAB est un carnet méthodologique public pour la recherche clinique : modules opérationnels, mises en situation, quiz, atelier de conception et sources vérifiées avec dates. Le parcours guidé et le quiz restent dans le navigateur de l'appareil et s'exportent en fichier. KAKÈLAB ne donne ni avis médical, ni validation réglementaire : c'est un appui à la réflexion, avec les limites affichées. Gratuit, sans compte, données non vendues.</p>
        </div>
      </section>
    </ClinicalShell>
  );
}
