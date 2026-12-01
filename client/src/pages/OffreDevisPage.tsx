import { ClinicalShell } from "@/components/ClinicalShell";

// Page "Offre sur devis" : les prestations humaines (relecture, formation) se
// devisent par courriel. Aucun paiement dans l'écran, aucun faux bouton d'achat.
export default function OffreDevisPage() {
  return (
    <ClinicalShell>
      <section className="container max-w-3xl py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Offres</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Offre sur devis, par courriel</h1>
        <p className="mt-4 text-lg leading-8 text-[#3f5a56]">Le site KAKÈLAB est gratuit et le reste : modules, scénarios, quiz, atelier, sources. Certaines demandes relèvent d'un travail humain ; elles font l'objet d'un devis écrit, échangé par courriel, hors de l'application.</p>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Ce qui peut faire l'objet d'un devis</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-[#18323a]">
          <li>Relecture méthodologique d'un document (question, estimand, cohérence de protocole).</li>
          <li>Formation d'une équipe (session en ligne, support fourni).</li>
          <li>Adaptation d'un module ou d'une checklist à un contexte précis.</li>
        </ul>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Comment demander un devis</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-[#18323a]">
          <li>Décrivez le besoin, le contexte (pays, type d'étude) et le délai souhaité.</li>
          <li>N'includez aucune donnée de participant : ni nom, ni identifiant, ni dossier.</li>
          <li>Envoyez la demande à <a className="font-semibold text-[#1c5a50] underline" href="mailto:kevingiscard93@outlook.com?subject=Demande%20de%20devis%20%E2%80%94%20KAK%C3%88LAB">kevingiscard93@outlook.com</a>.</li>
        </ol>
        <p className="mt-4 text-sm leading-6 text-[#3f5a56]">La réponse indique le contenu, le délai et le prix proposés. Rien n'est engagé sans accord écrit. Il n'existe aucun paiement dans les écrans du site : si un écran vous demande de payer, ce n'est pas KAKÈLAB.</p>

        <h2 className="mt-8 text-xl font-bold text-[#0d2b36]">Ce qui ne sera jamais vendu</h2>
        <p className="mt-3 leading-7 text-[#18323a]">Les carnets, la progression et toute information saisie dans le site ne sont ni vendus, ni cédés, ni partagés. Ils restent dans le navigateur de l'appareil (voir <a className="font-semibold text-[#1c5a50] underline" href="/fr/mes-donnees">Mes données</a> et la page <a className="font-semibold text-[#1c5a50] underline" href="/fr/confidentialite">Confidentialité</a>).</p>
      </section>
    </ClinicalShell>
  );
}
