import { ClinicalShell } from "@/components/ClinicalShell";
import { IllustratedPrimer, TrialIllustration } from "@/components/IllustratedPrimer";
import { modules } from "@shared/clinicalModules";
import { scenarios } from "@shared/clinicalContent";
import { navGroups } from "@/lib/navigation";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { ArrowRight, BookOpenCheck, CheckCircle2, ClipboardCheck, Compass, GraduationCap, Search, ShieldCheck, Wrench } from "lucide-react";
import { Link } from "wouter";
import { Collapsible, HomeShowcase, ReadingProgress, StudioJourney, useScrollReveal } from "@/components/HomeMotion";
import "@/styles/editorial.css";

const paths = [
  { n:"01", title:"J'ai une question de terrain", text:"Décrire une situation et repérer les vérifications à préparer.", action:"Trouver mes repères", href:"/fr/probleme", icon:Compass },
  { n:"02", title:"Je prépare un essai", text:"Relier question scientifique, design, critères de jugement et hypothèses.", action:"Ouvrir l'atelier", href:"/fr/concevoir-un-essai", icon:Wrench },
  { n:"03", title:"Je vérifie un projet", text:"Explorer sa cohérence scientifique, statistique et opérationnelle.", action:"Préparer une revue", href:"/fr/auditer-un-essai", icon:ClipboardCheck },
  { n:"04", title:"Je veux apprendre", text:"Comprendre les termes, consulter les sources et travailler par niveau.", action:"Explorer la formation", href:"/fr/formation", icon:BookOpenCheck },
];
const orientations = [
  { id:"decouvrir", icon:GraduationCap, title:"Je découvre la recherche clinique", text:"Comprendre les notions, avancer par niveau, me tester.", primary:{ href:"/fr/campus", label:"Entrer au campus" }, links:[{ href:"/fr/formation", label:"Formation par niveau" },{ href:"/fr/entrainement", label:"Quiz et mises en situation" }] },
  { id:"situation", icon:Compass, title:"J'ai une situation concrète", text:"Être orienté pas à pas, en langage simple, sans données patient.", primary:{ href:"/fr/probleme", label:"Décrire ma situation" }, links:[{ href:"/fr/explorer", label:"Explorer les scénarios" },{ href:"/fr/consentement-cas", label:"Consentement, cas par cas" }] },
  { id:"projet", icon:Wrench, title:"Je prépare ou vérifie un essai", text:"Atelier guidé, outils de planification, revue de cohérence.", primary:{ href:"/fr/concevoir-un-essai", label:"Ouvrir l'atelier" }, links:[{ href:"/fr/concevoir-un-essai/outils", label:"Outils avancés" },{ href:"/fr/auditer-un-essai", label:"Auditer un essai" }] },
  { id:"reference", icon:BookOpenCheck, title:"Je cherche un document ou une référence", text:"Ressources gratuites, modèles, sources et structures de la région.", primary:{ href:"/fr/ressources", label:"Explorer les ressources" }, links:[{ href:"/fr/modeles", label:"Modèles de documents" },{ href:"/fr/afrique-ouest", label:"Bénin & Afrique de l'Ouest" }] },
];

function OrientationSection() {
  const [selected, setSelected] = useState(0);
  const current = orientations[selected];
  return <section className="container cn-orient" id="orientation" aria-labelledby="cn-orient-title">
    <div className="cn-section-heading"><div><p className="cn-eyebrow">Orientation immédiate</p><h2 id="cn-orient-title">Qu'est-ce qui vous amène ?</h2></div><p>Un choix suffit : la suite vous montre directement les bonnes portes d'entrée, sans chercher dans tout le site.</p></div>
    <div className="cn-orient-grid" role="group" aria-label="Choisir ce qui vous amène">
      {orientations.map((item, index) => <button key={item.id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className="cn-orient-btn"><item.icon size={24} strokeWidth={1.6} aria-hidden="true" /><span className="cn-orient-btn-title">{item.title}</span><span className="cn-orient-btn-text">{item.text}</span></button>)}
    </div>
    <div className="cn-orient-panel" aria-live="polite">
      <div><p className="cn-orient-panel-eyebrow">Votre point de départ</p><p className="cn-orient-panel-title">{current.title}</p><p className="cn-orient-panel-text">{current.text}</p></div>
      <div className="cn-orient-panel-actions">
        <Link className="cn-action-primary" href={current.primary.href}>{current.primary.label} <ArrowRight size={17} aria-hidden="true"/></Link>
        {current.links.map(link => <Link key={link.href} className="cn-action-text" href={link.href}>{link.label} <ArrowRight size={15} aria-hidden="true"/></Link>)}
      </div>
    </div>
  </section>;
}

function SiteOverviewSection() {
  const { t } = useTranslation();
  return <section className="cn-map" aria-labelledby="cn-map-title">
    <div className="container">
      <div className="cn-section-heading cn-section-heading-light"><div><p className="cn-eyebrow">Se repérer</p><h2 id="cn-map-title">Tout le site, en quatre rubriques.</h2></div><Link className="cn-action-text cn-action-text-light" href="/fr/plan-du-site">Plan du site détaillé <ArrowRight size={17} aria-hidden="true"/></Link></div>
      <div className="cn-map-grid">
        {navGroups.map(group => <details key={group.id} className="cn-map-col">
          <summary><span><span className="cn-map-col-title">{t(group.labelKey)}</span><span className="cn-map-col-tagline">{group.tagline}</span></span><span className="cn-fold-plus" aria-hidden="true">+</span></summary>
          <ul>{group.items.filter(item => !item.inactive).map(item => <li key={item.href}><Link href={item.href}>{t(item.labelKey)}{item.inactive ? <span className="cn-map-inactive">inactif ici</span> : null}</Link></li>)}</ul>
          <ul>{group.items.filter(item => !item.inactive).map(item => <li key={item.href}><Link href={item.href}>{t(item.labelKey)}{item.inactive ? <span className="cn-map-inactive">inactif ici</span> : null}</Link></li>)}</ul>
        </details>)}
      </div>
      <p className="cn-map-counts">{modules.length} modules · {scenarios.length} scénarios · {navGroups.reduce((total, group) => total + group.items.length, 0)} pages de rubrique, sans compter les guides, modèles et outils.</p>
    </div>
  </section>;
}

export default function Home() {
  useScrollReveal();
  return <ClinicalShell>
    <ReadingProgress/>
    <div className="cn-editorial">
      <section className="cn-hero"><div className="container cn-hero-grid">
        <div><p className="cn-eyebrow"><span className="cn-small-rule"/> Recherche clinique · Repères & méthode</p><h1>Concevoir avec méthode.<br/><em>Comprendre à chaque étape.</em></h1><p className="cn-hero-intro">De la question scientifique aux vérifications du protocole, un espace pour apprendre, structurer et documenter votre réflexion.</p><div className="cn-hero-actions"><Link className="cn-action-primary" href="/fr/concevoir-un-essai">Concevoir un essai <ArrowRight size={18}/></Link><a className="cn-action-text" href="#orientation">Trouver mon point de départ <span aria-hidden="true">↓</span></a></div><ul className="cn-hero-reassurance"><li><CheckCircle2 size={16}/>Sources à portée de lecture</li><li><CheckCircle2 size={16}/>Sans données patient</li><li><CheckCircle2 size={16}/>Hypothèses à vérifier</li></ul></div>
        <figure className="cn-hero-figure"><div className="cn-figure-label"><span>Le carnet de recherche</span><span>Édition méthodologique / 01</span></div><TrialIllustration/><figcaption><span>Une question bien définie,<br/><strong>avant un résultat chiffré.</strong></span><a href="#cn-primer-title" aria-label="Explorer le carnet méthodologique"><ArrowRight size={23}/></a></figcaption><p className="cn-figure-footnote">Représentation pédagogique originale, sans données réelles.</p></figure>
      </div></section>
      <div className="cn-scope-strip"><div className="container"><ShieldCheck size={21}/><p><strong>Un appui à la réflexion, pas une validation.</strong> Ni conseil médical individuel, ni autorisation réglementaire. Les décisions critiques demandent une revue compétente.</p><Link href="/fr/limites">Lire les limites ↗</Link></div></div>
      <HomeShowcase lang="fr" stats={[{ value: modules.length, label: "modules" },{ value: scenarios.length, label: "scénarios" },{ value: 13, label: "étapes dans l'atelier" }]}/>
      <OrientationSection/>
      <Collapsible id="cn-primer-block" targetId="cn-primer-title" eyebrow="Le carnet méthodologique" title="Leçons, glossaire et auto-test" hint="Quatre leçons illustrées, termes clés et une question de compréhension. Cliquez pour déplier."><IllustratedPrimer/></Collapsible>
      <section className="container cn-library" aria-labelledby="cn-library-title"><div className="cn-section-heading"><div><p className="cn-eyebrow">La bibliothèque de travail</p><h2 id="cn-library-title">Les briques du quotidien.</h2></div><Link className="cn-action-text" href="/fr/modules">Tous les modules <ArrowRight size={17}/></Link></div><p className="cn-module-legend" style={{fontSize:".88rem",color:"#49556d",margin:"0 0 14px"}}>Vérifié : contrôlé à la source à la date indiquée. À vérifier : pas encore contrôlé, à lire avec prudence.</p><div className="cn-module-grid">{modules.slice(0,6).map((m,i)=><Link href={`/fr/modules/${m.id}`} key={m.id} className="cn-module-card"><div className="cn-module-top"><span>0{i+1}</span><span>{({VERIFIED:"Vérifié",NEEDS_REVIEW:"À vérifier",DRAFT:"Brouillon",OUTDATED:"À actualiser"} as Record<string,string>)[m.status] ?? m.status}</span></div><h3>{m.title}</h3><p>{m.summary}</p><div className="cn-topic-list">{m.topics.slice(0,3).map(t=><span key={t}>{t}</span>)}</div><ArrowRight className="cn-module-arrow" size={18}/></Link>)}</div></section>
      <section className="container cn-paths" aria-labelledby="cn-platform-title"><div className="cn-section-heading"><div><p className="cn-eyebrow">La plateforme</p><h2 id="cn-platform-title">Ce qui marche aujourd'hui, ce qui arrive.</h2></div><p>Chaque fonction affiche son état réel. Sans compte, sans donnée patient.</p></div><div className="cn-path-grid">{[{n:"01",t:"Fonctionnalités et cas d'usage",x:"Par rôle : investigateur, ARC, chef de projet, formateur.",h:"/fr/plateforme"},{n:"02",t:"Gratuit",x:"Tout est gratuit, sans compte.",h:"/fr/gratuit"},{n:"03",t:"Questions fréquentes",x:"Limites, données, IA : des réponses courtes.",h:"/fr/faq"},{n:"04",t:"Contact",x:"Signaler une erreur ou demander un contenu.",h:"/fr/contact"}].map(c=><Link key={c.n} href={c.h} className="cn-path-card"><div className="cn-path-top"><span>{c.n}</span></div><h3>{c.t}</h3><p>{c.x}</p><span className="cn-card-action">Voir<ArrowRight size={17}/></span></Link>)}</div></section>
      <StudioJourney lang="fr"/>
      <SiteOverviewSection/>
      <section className="cn-trust-section"><div className="container cn-trust-grid"><div><p className="cn-eyebrow">La règle de confiance</p><h2>Les sources d'abord.<br/><em>Les limites aussi.</em></h2><p>La présentation facilite la lecture. Elle ne transforme pas un repère documentaire en preuve de conformité.</p><Link className="cn-action-text" href="/fr/sources">Consulter les sources <ArrowRight size={17}/></Link><Link className="cn-action-text" href="/fr/veille">Consulter la veille <ArrowRight size={17}/></Link></div><div className="cn-trust-notes">{[["Aucune donnée patient","Les scénarios et projets restent abstraits et non identifiants."],["Traçabilité","Calculs, sources, versions et hypothèses doivent rester visibles."],["Juridictions distinctes","Une règle européenne ne devient pas automatiquement une règle béninoise."],["Revue humaine","Un audit de cohérence ne remplace ni une expertise ni une approbation."]].map(([title,text],i)=><div key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
      <section className="container cn-start-section"><Search size={26}/><p className="cn-eyebrow">Du repère au travail</p><h2>Commencer par une vraie question.</h2><p>L'atelier vous aide à relier design, critères de jugement, estimands, effectif, calendrier et revue de cohérence. Les calculs restent hypothétiques.</p><div className="cn-start-links"><Link className="cn-action-primary" href="/fr/concevoir-un-essai">Ouvrir l'atelier <ArrowRight size={18}/></Link><Link className="cn-action-text" href="/fr/ressources">Explorer les ressources ↗</Link><Link className="cn-action-text" href="/fr/formation">Consulter le guide embarqué ↗</Link></div><p className="cn-start-note">Le guide embarqué rapproche des contenus du site et s'abstient sans correspondance suffisante. Ce n'est pas une IA générative. L'activation d'un modèle reste suspendue.</p></section>
    </div>
  </ClinicalShell>;
}
