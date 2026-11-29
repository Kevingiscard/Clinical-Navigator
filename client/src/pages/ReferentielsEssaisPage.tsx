import { ClinicalShell } from "@/components/ClinicalShell";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Link } from "wouter";

const ORDER = ["i", "p", "n"] as const;
const authorities: { n: string; s: "i" | "p" | "n"; d: string; r: string }[] = [{"n": "ANMAT, Argentine", "s": "i", "d": "8 octobre 2025", "r": "Règlement ANMAT 7516/2025"}, {"n": "EC, Europe", "s": "i", "d": "23 juillet 2025", "r": "EMA/CHMP/ICH/135/1995"}, {"n": "FDA, États-Unis", "s": "i", "d": "8 septembre 2025", "r": "Vol. 90, No. 172, p. 43460-43462"}, {"n": "HSA, Singapour", "s": "i", "d": "1er janvier 2026", "r": "adopté avec renvoi direct à ICH E6 sur la page de HSA"}, {"n": "Health Canada, Canada", "s": "i", "d": "1er avril 2026", "r": "dossier 25-105890 – 674"}, {"n": "NAFDAC, Nigeria", "s": "i", "d": "5 mai 2025", "r": "DER-GDL-009-01"}, {"n": "NMPA, Chine", "s": "i", "d": "31 mars 2026", "r": "Annonce NMPA n° 125 (2025)"}, {"n": "SFDA, Arabie saoudite", "s": "i", "d": "15 avril 2026", "r": ""}, {"n": "Swissmedic, Suisse", "s": "i", "d": "6 janvier 2025", "r": ""}, {"n": "MHRA, Royaume-Uni", "s": "p", "d": "28 avril 2026", "r": ""}, {"n": "EDA, Égypte", "s": "p", "d": "", "r": ""}, {"n": "MHLW/PMDA, Japon", "s": "p", "d": "", "r": ""}, {"n": "SAHPRA, Afrique du Sud", "s": "p", "d": "", "r": ""}, {"n": "TFDA, Taipei chinois", "s": "p", "d": "", "r": ""}, {"n": "ANVISA, Brésil", "s": "n", "d": "", "r": ""}, {"n": "JFDA, Jordanie", "s": "n", "d": "", "r": ""}, {"n": "MFDS, République de Corée", "s": "n", "d": "", "r": ""}, {"n": "TITCK, Turquie", "s": "n", "d": "", "r": ""}];
const status = {"i": "Mise en œuvre", "p": "En cours de mise en œuvre", "n": "Pas encore mise en œuvre"};
const T = {"eyebrow": "Référentiels vérifiés", "h1": "ICH E6(R3), SPIRIT 2025, CONSORT 2025", "intro": "Trois documents de référence pour conduire, rédiger et rapporter un essai. Cette page ne reprend que ce que publient leurs sites officiels, avec l'adresse et la date de consultation. Elle ne reproduit ni les textes ni les listes d'items : pour appliquer un référentiel, lire le document officiel.", "consulted": "Pages officielles consultées le 29 novembre 2026", "ich_t": "ICH E6(R3) : bonnes pratiques cliniques (BPC)", "ich_url": "https://www.ich.org/page/efficacy-guidelines", "ich_lbl": "ich.org, lignes directrices d'efficacité", "ich": ["ICH E6 est une norme internationale de bonnes pratiques cliniques pour la conduite éthique, scientifique et de qualité des essais cliniques impliquant des participants humains.", "La dernière révision, ICH E6(R3), répond à la complexité des essais actuels et s'appuie sur ICH E8(R1) : Considérations générales pour les études cliniques.", "Les Principes et l'Annexe 1 ont été adoptés le 6 janvier 2025 : un cadre souple, fondé sur le risque, pour les essais interventionnels.", "L'Annexe 2 a été adoptée le 3 juin 2026 : considérations complémentaires sur les éléments décentralisés, les éléments pragmatiques et l'usage de données en vie réelle.", "Les Principes, l'Annexe 1 et l'Annexe 2 sont consolidés en une seule ligne directrice ICH E6(R3). L'Annexe 2 reste disponible seule jusqu'à la fin de 2026 seulement, selon la page ICH."], "impl_t": "Mise en œuvre par autorité, selon la page ICH", "impl_note": "Statuts tels que publiés sur la page ICH à la date de consultation. Ils changent : vérifier la page avant de s'y fier. Le Bénin et l'ABMed n'apparaissent pas dans cette liste ; cela ne dit rien du texte applicable au Bénin, à confirmer auprès de l'autorité.", "date": "Date", "ref": "Référence", "sp_t": "SPIRIT 2025 : contenu d'un protocole d'essai randomisé", "sp_url": "https://www.spirit-statement.org/", "sp_lbl": "spirit-statement.org", "sp": ["SPIRIT (Standard Protocol Items: Recommendations for Interventional Trials) est un ensemble minimal de recommandations pour rédiger le protocole d'un essai randomisé.", "Les recommandations tiennent en une liste de 34 items et une figure.", "Le site recommande de l'utiliser avec le document « Explication et élaboration », qui explique et illustre les principes sous-jacents.", "Outil en ligne cité par le site : SEPTRE (SPIRIT Electronic Protocol Tool & Resource), pour créer, enregistrer et gérer des protocoles."], "co_t": "CONSORT 2025 : rapport des résultats d'un essai randomisé", "co_url": "https://www.consort-spirit.org/", "co_lbl": "consort-spirit.org", "co": ["CONSORT (CONsolidated Standards Of Reporting Trials) est un ensemble minimal de recommandations, fondé sur des données probantes, pour rapporter les résultats d'un essai randomisé.", "Les recommandations tiennent en une liste de 30 items et un diagramme de flux.", "Les items portent sur la façon dont l'essai a été conçu, analysé et interprété ; le diagramme de flux montre le parcours de tous les participants dans l'essai.", "Le site recommande de l'utiliser avec le document « Explication et élaboration ».", "Outil en ligne cité par le site : COBWEB (COnsort-Based WEB tool), aide à la rédaction du rapport d'un essai randomisé."], "visit": "Ouvrir la page officielle", "aside_t": "Avant de citer ces référentiels", "aside": ["Lire le document officiel : cette page est un repère, pas un substitut.", "Un référentiel de rédaction (SPIRIT, CONSORT) n'est pas une obligation légale ; l'exigence applicable vient de l'autorité et du promoteur.", "Les statuts de mise en œuvre changent : relire la page ICH à la date de votre démarche.", "Le site ne dit pas ce que ces textes exigent point par point."], "l1": "Outils étendus (dont CONSORT)", "h1u": "/fr/outils-etendus", "l2": "Concevoir un essai", "h2u": "/fr/concevoir-un-essai", "l3": "Sources du site", "h3u": "/fr/sources", "home": "/fr/campus"};

function Card({ title, url, label, facts }: { title: string; url: string; label: string; facts: string[] }) {
  return (
    <article className="rounded-2xl border border-[#dbe8e3] bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-bold leading-snug text-[#143c41]">{title}</h2>
      <a href={url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#1c7566] hover:text-[#0d2b36]">{label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
      <ul className="mt-4 grid gap-2">
        {facts.map(f => <li key={f.slice(0, 40)} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]">{f}</li>)}
      </ul>
    </article>
  );
}

function Body() {
  return <>
    <section className="border-b border-[#dce9e4] bg-[#edf5f1]">
      <div className="container py-10">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#365f56]">{T.eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-bold text-[#0d2b36]">{T.h1}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#526b67]">{T.intro}</p>
        <p className="mt-3 text-sm font-bold text-[#365f56]">{T.consulted}</p>
      </div>
    </section>
    <section className="container grid gap-5 py-10 lg:grid-cols-3">
      <Card title={T.ich_t} url={T.ich_url} label={T.ich_lbl} facts={T.ich} />
      <Card title={T.sp_t} url={T.sp_url} label={T.sp_lbl} facts={T.sp} />
      <Card title={T.co_t} url={T.co_url} label={T.co_lbl} facts={T.co} />
    </section>
    <section className="container pb-10" aria-labelledby="std-impl">
      <h2 id="std-impl" className="font-serif text-2xl font-bold text-[#143c41]">{T.impl_t}</h2>
      <p className="mt-2 flex max-w-3xl items-start gap-2 rounded-xl border border-[#f0e2c0] bg-[#fdf7ea] p-3 text-xs leading-5 text-[#6b4f1d]"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{T.impl_note}</p>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {ORDER.map(k => <div key={k} className="rounded-2xl border border-[#dbe8e3] bg-white p-5 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-[#143c41]">{status[k]}</h3>
          <ul className="mt-3 grid gap-2">
            {authorities.filter(a => a.s === k).map(a => <li key={a.n} className="rounded-lg bg-[#f5f9f7] p-3 text-sm leading-6 text-[#46605b]"><strong className="text-[#143c41]">{a.n}</strong>{a.d ? <span>{" · "}{T.date} : {a.d}</span> : null}{a.r ? <span>{" · "}{T.ref} : {a.r}</span> : null}</li>)}
          </ul>
        </div>)}
      </div>
    </section>
    <section className="container pb-12">
      <aside className="rounded-2xl border border-[#dbe8e3] bg-white p-7 shadow-sm">
        <h2 className="font-serif text-2xl font-bold text-[#143c41]">{T.aside_t}</h2>
        <ul className="mt-3 grid gap-2 text-sm leading-6 text-[#4d6661]">{T.aside.map(x => <li key={x.slice(0, 30)}>{"· "}{x}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href={T.h1u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l1}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href={T.h2u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l2}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href={T.h3u} className="inline-flex items-center gap-2 text-sm font-bold text-[#1c7566] hover:text-[#0d2b36]">{T.l3}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </aside>
    </section>
  </>;
}

export default function ReferentielsEssaisPage() {
  return <ClinicalShell><Body /></ClinicalShell>;
}
