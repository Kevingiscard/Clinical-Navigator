import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: { translation: {
    language: "Français", switchLanguage: "English", home: "Accueil", design: "Concevoir un essai", tools: "Outils avancés", toolsExt: "Outils étendus", audit: "Auditer un essai", problem: "J’ai un problème", explore: "Explorer", modules: "Modules", complex: "Essais complexes", training: "Formation", resources: "Ressources", research: "Veille", system: "État du système", author: "À propos du créateur",
    navWork: "Travailler", navLearn: "Apprendre", navResources: "Ressources", navReference: "Référence", navBenin: "Bénin & région", standards: "ICH E6(R3), SPIRIT, CONSORT",
    trainingQuiz: "Se tester et s’entraîner", templates: "Modèles de documents", consentCases: "Consentement, cas par cas", consentAudio: "Consentement audio", sources: "Sources", limits: "Limites", howItWorks: "Comment ça marche", sitemap: "Plan du site", westAfrica: "Bénin & Afrique de l’Ouest", campus: "Campus",
  } },
  en: { translation: {
    language: "English", switchLanguage: "Français", home: "Home", design: "Design a trial", tools: "Advanced tools", toolsExt: "Extended tools", audit: "Audit a trial", problem: "I have a problem", explore: "Explore", modules: "Modules", complex: "Complex trials", training: "Training", resources: "Resources", research: "Research", system: "System status", author: "About the creator",
    navWork: "Work", navLearn: "Learn", navResources: "Resources", navReference: "Reference", navBenin: "Benin & region", standards: "ICH E6(R3), SPIRIT, CONSORT",
    trainingQuiz: "Practice and quizzes", templates: "Document templates", consentCases: "Consent, case by case", consentAudio: "Audio consent", sources: "Sources", limits: "Limits", howItWorks: "How it works", sitemap: "Site map", westAfrica: "Benin & West Africa", campus: "Campus",
  } },
} as const;

// Les pages sont rédigées en français : les libellés de navigation restent en français par défaut,
// la langue ne change que sur choix explicite (mémorisé) de l’utilisateur.
const browserLanguage = "fr";

void i18n.use(initReactI18next).init({
  resources,
  lng: browserLanguage, // la langue suit l'adresse (/fr/ ou /en/), plus un choix mémorisé
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});

export function setLanguage(language: "fr" | "en") {
  void i18n.changeLanguage(language);
  if (typeof window !== "undefined") {
    window.localStorage.setItem("clinical-navigator-language", language);
    document.documentElement.lang = language;
  }
}

if (typeof document !== "undefined") document.documentElement.lang = i18n.language;

export default i18n;
