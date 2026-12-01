import type React from "react";
import { Link } from "wouter";
import { ClinicalShell } from "@/components/ClinicalShell";
import { ProtectedMail } from "@/components/ProtectedMail";

// Pages de transparence sur le soutien, les offres, les sources et les données.
// Aucune vente, aucun paiement et aucune collecte n'est active : tout est dit tel quel.

type Section = { title: string; body: React.ReactNode };

function MonPage({ eyebrow, title, intro, sections, children }: { eyebrow: string; title: string; intro: string; sections: Section[]; children?: React.ReactNode }) {
  return (
    <ClinicalShell>
      <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
        <div className="container py-12">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold text-[#0d2b36]">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#526b67]">{intro}</p>
        </div>
      </section>
      <section className="container max-w-4xl space-y-5 py-10">
        {sections.map(s => (
          <article key={s.title} style={{ overflowWrap: "anywhere" }} className="min-w-0 break-words rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="font-serif text-2xl font-bold text-[#153e43]">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-7 text-[#506965]">{s.body}</div>
          </article>
        ))}
        {children}
        <p className="rounded-2xl bg-[#0d2b36] p-5 text-sm leading-6 text-[#c9ded7]">
          Cette page décrit le fonctionnement réel du site. Elle n'est ni un conseil juridique ni une certification. Toute fonction commerciale reste désactivée tant qu'elle n'a pas été relue par un professionnel du droit du numérique et de la protection des données. Mise à jour : 30 novembre 2026.
        </p>
      </section>
    </ClinicalShell>
  );
}

const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1 pl-5">{items.map(i => <li key={i}>{i}</li>)}</ul>;

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0}>
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead><tr>{head.map(h => <th key={h} className="border-b border-[#dbe8e3] p-2 font-bold text-[#153e43]">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-[#eaf1ee] p-2 align-top">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function SoutenirPage() {
  return (
    <MonPage eyebrow="Contribution volontaire" title="Soutenir le projet" intro="Votre soutien peut contribuer au développement de la plateforme, à la création de ressources accessibles, à la recherche documentaire et à la diffusion des connaissances. Chaque contribution serait volontaire."
      sections={[
        { title: "État actuel : un circuit volontaire", body: <p>KAKÈLAB ouvre un circuit de contribution volontaire via PayPal. Aucun montant n'est imposé, aucune contrepartie n'est promise. Tout le contenu du site reste gratuit, sans compte. <a className="underline" href="https://www.paypal.me/Giscardkevin" target="_blank" rel="noopener noreferrer">Soutenir via PayPal</a>. Le paiement, la confirmation et les remboursements sont gérés par PayPal selon ses propres conditions.</p> },
        { title: "Ce qu'une contribution ne donnerait pas", body: <List items={["Aucun accès Premium ni contenu réservé.", "Aucune prestation automatique ni contrepartie.", "Aucun reçu fiscal ni réduction d'impôt : l'éditeur n'est pas un organisme éligible au mécénat."]} /> },
        { title: "Trois choses à ne pas confondre", body: <Table head={["Type", "Nature", "État"]} rows={[["Soutien libre", "Contribution volontaire sans contrepartie", "Actif via PayPal"], ["Abonnement de soutien", "Contribution récurrente, résiliable", "Non proposé"], ["Sponsoring", "Visibilité en contrepartie, contrat commercial", "Non proposé"]]} /> },
        { title: "Pour proposer un soutien ou un partenariat", body: <p>Écrire à <ProtectedMail />. Ce message n'engage personne. Voir aussi <Link className="underline" href="/fr/offres">Offres et services</Link> et la <Link className="underline" href="/fr/politique-contributions">politique de contributions</Link>.</p> },
      ]} />
  );
}

export function OffresPage() {
  return (
    <MonPage eyebrow="Catalogue · rien n'est en vente" title="Offres et services" intro="KAKÈLAB reste gratuit à lire et à utiliser. Les offres ci-dessous sont des services envisagés. Aucune n'est en vente, aucun prix n'est affiché, aucun paiement n'est possible."
      sections={[
        { title: "Services envisagés", body: <Table head={["Offre", "Contenu", "État"]} rows={[
          ["Rapports documentaires", "Synthèses sourcées sur un sujet de recherche clinique", "Bientôt"],
          ["Recherche documentaire personnalisée", "Veille ou revue ciblée, sur demande", "Sur devis"],
          ["Formations et ateliers", "Sessions sur les bonnes pratiques et la méthode", "Bientôt"],
          ["Production de schémas", "Schémas pédagogiques sur mesure", "Sur devis"],
          ["Outils professionnels, abonnements, API", "Non définis", "Non lancé"],
          ["Offres institutionnelles, partenariats, sponsoring, affiliation", "Toute annonce serait signalée comme telle", "Non lancé"],
        ]} /> },
        { title: "Ce qui reste libre", body: <p>Les contenus publiés sous licence CC BY 4.0 restent librement réutilisables avec attribution. Aucun contenu libre n'est placé derrière un paiement et aucune exclusivité n'est revendiquée sur eux. Seuls des services distincts (analyse sur mesure, formation, accompagnement) pourraient être payants un jour.</p> },
        { title: "Demander un devis", body: <p>Écrire à <ProtectedMail /> en décrivant le besoin, ou consulter la page <a className="font-semibold text-[#1c5a50] underline" href="/fr/offre-sur-devis">Offre sur devis</a>. Aucune vente ne démarrera avant : prix affiché, conditions de vente, politique de remboursement et statut d'éditeur adapté.</p> },
        { title: "Engagements", body: <List items={["Aucune vente de données personnelles, de listes d'e-mails ou de téléphones.", "Aucune donnée de patient, aucun dossier médical.", "Aucune publicité intrusive, aucune inscription obligatoire pour lire.", "Aucun produit construit sur une source dont la licence n'est pas vérifiée."]} /> },
      ]} />
  );
}

const reg: string[][] = [
  ["DATA-K01", "ICH (lignes directrices E6(R3) et autres)", "https://www.ich.org/page/legal-mentions", "Mentions légales ICH : réutilisation possible sous conditions (logo exclu), à relire avant tout usage commercial", "AUTORISÉE SOUS CONDITIONS"],
  ["DATA-K02", "EMA (Agence européenne des médicaments)", "https://www.ema.europa.eu/en/about-us/about-website/legal-notice", "Reproduction autorisée avec mention de la source, selon l'avis légal de l'EMA", "AUTORISÉE SOUS CONDITIONS"],
  ["DATA-K03", "OMS (publications et données)", "https://www.who.int/about/policies/publishing/copyright", "CC BY-NC-SA 3.0 IGO pour les publications de l'OMS : usage non commercial", "INTERDITE À LA VENTE"],
  ["DATA-K04", "PubMed Central (articles en accès ouvert)", "https://pmc.ncbi.nlm.nih.gov/about/copyright/", "Licence propre à chaque article ; téléchargement massif interdit", "EN ATTENTE DE VALIDATION JURIDIQUE"],
  ["DATA-K05", "ClinicalTrials.gov, registres d'essais", "https://clinicaltrials.gov/about-site/terms-conditions", "Conditions à relire ; licence non relevée ici", "EN ATTENTE DE VALIDATION JURIDIQUE"],
  ["DATA-K06", "EUR-Lex, Légifrance, textes officiels du Bénin", "", "Non vérifiée dans ce registre", "EN ATTENTE DE VALIDATION JURIDIQUE"],
  ["DATA-K07", "Statistiques de ce site (calculs sur l'appareil)", "", "Aucune donnée n'est envoyée : tout reste sur l'appareil", "AUTORISÉE"],
  ["DATA-K08", "Données de partenaires ou d'enquêtes", "", "Aucune donnée de ce type n'existe à ce jour", "AUTORISATION À OBTENIR"],
];

export function RegistreDonneesPage() {
  return (
    <MonPage eyebrow="Provenance · licences · statuts" title="Registre des données et des sources" intro="Un jeu de données sans provenance ni licence vérifiée n'est ni publié ni vendu. Aucune source de ce registre ne nourrit un produit vendu."
      sections={[
        { title: "Registre", body: <Table head={["ID", "Source", "Lien", "Licence relevée", "Statut"]} rows={reg.map(r => [r[0], r[1], r[2] ? <a className="underline" href={r[2]} target="_blank" rel="noopener noreferrer">source</a> : "-", r[3], <strong key={r[0]}>{r[4]}</strong>])} /> },
        { title: "Statuts possibles", body: <List items={["AUTORISÉE", "AUTORISÉE SOUS CONDITIONS", "AUTORISATION À OBTENIR", "INTERDITE À LA VENTE", "EN ATTENTE DE VALIDATION JURIDIQUE"]} /> },
        { title: "Ce que le site ne fait pas", body: <List items={["Aucune collecte de données de patients ni de dossiers médicaux.", "Aucun contournement de connexion, de captcha ou de paywall.", "Aucune base privée extraite sans autorisation.", "Aucune liste d'e-mails ou de téléphones revendue.", "Une donnée en ligne n'est pas libre de droits par défaut."]} /> },
        { title: "Voir aussi", body: <p><Link className="underline" href="/fr/collecte-reutilisation">Collecte et réutilisation</Link>, <Link className="underline" href="/fr/sources">Sources du site</Link>.</p> },
      ]} />
  );
}

export function PolitiqueContributionsPage() {
  return (
    <MonPage eyebrow="Contributions · règles" title="Politique de contributions" intro="Règles applicables au circuit de contribution volontaire (PayPal) et à tout moyen ouvert plus tard."
      sections={[
        { title: "Nature", body: <p>Une contribution est un geste volontaire. Elle ne donne droit à aucun produit, accès Premium ou service. Elle n'est ni un don défiscalisable ni une vente.</p> },
        { title: "Paiement et données de carte", body: <p>Le traitement est confié à PayPal, une plateforme de paiement tierce. KAKÈLAB ne reçoit ni ne stocke aucune donnée de carte bancaire. Aucun moyen de paiement n'est affiché tant qu'il n'est pas réellement opérationnel et testé.</p> },
        { title: "Reçus fiscaux", body: <p>Aucun reçu fiscal et aucune promesse de réduction d'impôt. Un tel reçu exige un organisme éligible d'intérêt général, ce que l'éditeur n'est pas.</p> },
        { title: "Séparation des circuits", body: <p>Contributions, ventes et sponsoring auraient chacun un circuit distinct. Voir <Link className="underline" href="/fr/offres">Offres et services</Link>.</p> },
        { title: "Contact", body: <p><ProtectedMail /></p> },
      ]} />
  );
}

export function CollecteReutilisationPage() {
  return (
    <MonPage eyebrow="Collecte · réutilisation" title="Collecte et réutilisation des données" intro="Le site ne collecte aucune donnée personnelle sur un serveur et n'a aucun compte. Ce qui suit est la règle à respecter avant toute évolution."
      sections={[
        { title: "Principe", body: <p>KAKÈLAB ne vend pas de données personnelles. Il pourrait proposer plus tard des analyses, des rapports et des services construits à partir de sources dont la licence est vérifiée (voir le <Link className="underline" href="/fr/registre-donnees">registre</Link>).</p> },
        { title: "Chaîne de traitement", body: <p>Collecte, contrôle juridique, nettoyage, anonymisation si nécessaire, analyse, validation, puis mise à disposition. Une source non validée n'alimente aucun produit.</p> },
        { title: "Jamais proposé", body: <List items={["Données de patients, dossiers médicaux, données de santé identifiantes.", "Adresses e-mail et téléphones personnels.", "Données confidentielles d'essais ou d'entreprises sans autorisation écrite.", "Données sous licence non commerciale."]} /> },
        { title: "Anonymisation", body: <p>Retirer un nom ne suffit pas : c'est de la pseudonymisation, qui reste une donnée personnelle. Un très petit groupe peut être reconnu. Aucune statistique n'est publiée sous un seuil minimal d'effectifs.</p> },
        { title: "Formulaires futurs", body: <p>Tout formulaire serait facultatif et dirait qui collecte, pourquoi, la base légale, les destinataires, la durée et les droits. Aucune donnée de santé individuelle ne serait demandée. Newsletter, enquête et offres auraient des cases séparées, non précochées. Voir <Link className="underline" href="/fr/mes-donnees">Mes données</Link>.</p> },
      ]} />
  );
}

export function ProprieteIntellectuellePage() {
  return (
    <MonPage eyebrow="Droits · crédits" title="Propriété intellectuelle" intro="Qui détient quoi sur KAKÈLAB, et comment signaler un problème."
      sections={[
        { title: "Contenus du site", body: <p>Les textes et schémas de KAKÈLAB sont sous licence CC BY 4.0 lorsque c'est indiqué, avec attribution. Voir <Link className="underline" href="/fr/comment-citer">Comment citer</Link>.</p> },
        { title: "Contenus de tiers", body: <p>Les textes de référence, données et images de tiers gardent leur licence d'origine. La source figure sur la page concernée ou dans <Link className="underline" href="/fr/sources">Sources</Link>. Un contenu libre n'est jamais présenté comme exclusif.</p> },
        { title: "Signaler un usage non autorisé", body: <p>Écrire à <ProtectedMail /> avec la page concernée et la preuve des droits. Le contenu est examiné et retiré si nécessaire.</p> },
      ]} />
  );
}

export function ConservationSecuritePage() {
  return (
    <MonPage eyebrow="Conservation · sécurité · droits" title="Conservation, sécurité et droits" intro="Le site est statique et sans compte. Ses données restent sur l'appareil de l'utilisateur."
      sections={[
        { title: "Conservation", body: <p>Les préférences et la progression sont gardées dans votre navigateur seulement. Vous pouvez les effacer à tout moment depuis <Link className="underline" href="/fr/mes-donnees">Mes données</Link>.</p> },
        { title: "Sécurité en place", body: <List items={["Site servi en HTTPS par l'hébergeur.", "Aucun secret ni clé privée dans le code public.", "Pas de compte utilisateur ni de base de données de personnes."]} /> },
        { title: "Exigé avant toute collecte future", body: <List items={["Rôles et authentification à deux facteurs pour l'administration.", "Journal des accès, sauvegardes chiffrées et test de restauration.", "Protection contre les abus d'API, XSS et injections.", "Webhooks de paiement signés et confirmation côté serveur.", "Rotation des clés, plan de réponse aux incidents.", "Analyse d'impact (AIPD) si le risque est élevé."]} /> },
        { title: "Exercer vos droits", body: <p>Accès, rectification, effacement, opposition, limitation, portabilité, retrait du consentement : écrire à <ProtectedMail />. Vous pouvez aussi saisir la CNIL (France) ou l'APDP (Bénin).</p> },
      ]} />
  );
}
