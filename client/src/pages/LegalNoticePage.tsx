import { ProtectedMail } from "@/components/ProtectedMail";
import type React from "react";
import { ClinicalShell } from "@/components/ClinicalShell";
import { Link } from "wouter";

const blocks: Array<{ title: string; body: React.ReactNode }> = [
  { title: "Éditeur et directeur de la publication", body: <p>Giscard Kevin Hounsinou, personne physique, éditeur à titre non professionnel. Contact : <ProtectedMail />. Instagram : <a className="underline" href="https://www.instagram.com/kevin48life/" rel="noopener noreferrer">@kevin48life</a>. L'éditeur étant un particulier, son adresse postale et son numéro de téléphone ne sont pas publiés (article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004). Ils peuvent être communiqués à l'autorité judiciaire sur demande.</p> },
  { title: "Hébergeur", body: <p>Site public hébergé par Cloudflare Pages (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis, adresse indiquée dans la politique de confidentialité de l'hébergeur : https://www.cloudflare.com/privacypolicy/).</p> },
  { title: "Nature du site", body: <p>Site non commercial, gratuit, sans compte et sans publicité. Aucun paiement ni abonnement n'est proposé. Si cela change, cette page sera complétée avant toute offre payante.</p> },
  { title: "Limites médicales et réglementaires", body: <p>KAKÈLAB est un outil documentaire et méthodologique pour préparer une vérification humaine. Il ne pose aucun diagnostic, ne prescrit aucun traitement et ne remplace ni un professionnel de santé, ni un protocole, ni une SOP, ni un comité d'éthique, ni une autorité compétente. Les calculs des outils sont indicatifs et doivent être validés par un méthodologiste. Voir aussi <Link className="underline" href="/fr/limites">Limites</Link>.</p> },
  { title: "Sources et mises à jour", body: <p>Les contenus s'appuient sur des textes de référence cités (par exemple ICH, EMA, OMS, autorités nationales) et portent, lorsque c'est possible, une date et un statut. Une information réglementaire par pays marquée « non confirmé » n'a pas encore de source primaire vérifiée : elle ne doit pas être utilisée telle quelle. Les textes officiels restent seuls applicables. Signalez une erreur à l'adresse de contact.</p> },
  { title: "Intelligence artificielle", body: <p>Aucune IA générative n'est active sur le site à ce jour. Si une telle fonction est ajoutée, elle sera signalée, ses réponses devront citer des sources et être relues par une personne compétente. Ne saisissez aucune donnée permettant d'identifier un participant.</p> },
  { title: "Propriété intellectuelle", body: <p>Les textes, la mise en page et le code propres à KAKÈLAB sont la propriété de leur auteur, sauf mention contraire. Les textes, définitions et documents venant de tiers restent soumis à leurs licences et sont cités avec leur source. Toute reproduction massive ou republication sans autorisation est interdite.</p> },
  { title: "Droit de réponse", body: <p>Toute personne nommée ou désignée sur le site peut demander un droit de réponse par e-mail à l'éditeur. Si l'éditeur est resté anonyme, la demande peut être adressée à l'hébergeur, qui la transmet (article 6, IV de la loi du 21 juin 2004).</p> },
  { title: "Droit applicable et autorités", body: <p>Le site est édité depuis la France et s'adresse à des lecteurs en Europe et en Afrique de l'Ouest. Sont décrits dans la politique de confidentialité : le RGPD et la loi française du 6 janvier 1978 (autorité : CNIL, cnil.fr) et la loi béninoise n° 2017-20 du 20 avril 2018 portant code du numérique, Livre V (autorité : APDP, apdp.bj). Ces textes et leur application à ce site doivent être validés par un juriste avant tout usage professionnel. Contact : <ProtectedMail />.</p> },
  { title: "Données personnelles", body: <p>Le site ne crée pas de compte, n'utilise aucun cookie et n'a aucune publicité. Une mesure d'audience Umami, sans cookie, n'est chargée qu'après votre accord explicite. L'hébergeur traite techniquement l'adresse IP des visiteurs pour diffuser les pages. Le détail et vos droits figurent dans la <Link className="underline" href="/fr/confidentialite">politique de confidentialité</Link>. Vous pouvez voir et effacer ce que le site garde sur votre appareil dans <Link className="underline" href="/fr/mes-donnees">Mes données</Link>.</p> },
];

export default function LegalNoticePage() {
  return (
    <ClinicalShell>
      <section className="border-b border-[#dce9e4] bg-[#edf5f1]"><div className="container py-12">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">Cadre légal</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">Mentions légales</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#3f5a56]">Mise à jour : 29 novembre 2026.</p>
      </div></section>
      <section className="container max-w-3xl py-10">
        {blocks.map(b => <div key={b.title} className="mb-7"><h2 className="text-xl font-bold text-[#0d2b36]">{b.title}</h2><div className="mt-2 leading-7 text-[#18323a]">{b.body}</div></div>)}
      </section>
    </ClinicalShell>
  );
}
