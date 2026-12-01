// Filtre anti-identifiants pour les textes libres saisis dans les parcours guidés.
// Tout se passe dans le navigateur : un texte refusé n'est ni conservé ni envoyé.
// Détecte les identifiants directs vérifiables (courriel, longs numéros, date de
// naissance déclarée, nom après civilité ou étiquette). Un nom seul sans indice
// typographique ne peut pas être détecté de façon fiable : l'avertissement de la
// page reste la règle, ce filtre est le garde-fou.

export type IdentifierKind = "courriel" | "numero" | "naissance" | "nom";

export type IdentifierScan = { ok: true } | { ok: false; kinds: IdentifierKind[] };

// Courriel complet.
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

// Long numéro : 8 chiffres ou plus en une séquence (espaces, points, tirets, slash
// ou parenthèses comme séparateurs, indicatif + possible). Les références usuelles
// du domaine (loi 2010-40, ICH E6, SPIRIT 2025, n = 120) restent acceptées.
const LONG_NUMBER_RE = /\+?\d(?:[\d ()./-]{0,3}\d){7,}/;

// Dates calendaires ordinaires (visites, versions) : retirées avant le test des
// longs numéros, une date de visite est une information de recherche légitime.
const CALENDAR_DATE_RE = /(\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}\.\d{1,2}\.\d{2,4}\b)/g;

// Date de naissance déclarée : mot-clé de naissance suivi de près par une date.
// (\b est ASCII en JavaScript : après « é », il faut une assertion explicite.)
const BIRTH_KEYWORD_RE = /(n[ée]e?(?=[^A-Za-zÀ-ÿ]|$)[^.]{0,40}|naissance[^.]{0,40}|date de naissance[^.]{0,40}|\bddn\b[^.]{0,40}|\bdob\b[^.]{0,40})\d{1,2}[\s/.-]\d{1,2}[\s/.-]\d{2,4}/i;

// Nom après civilité ou après une étiquette explicite (nom :, prénom :).
const HONORIFIC_NAME_RE = /\b(M\.|Mme|Mlle|Dr|Pr)\s+[A-ZÀ-Þ][a-zà-ÿ-]{2,}(?:\s+[A-ZÀ-Þ][a-zà-ÿ-]{2,})?/;
const LABELED_NAME_RE = /\b(?:nom|pr[ée]nom|patiente?|participant)\s*[:=]\s*[A-Za-zÀ-ÿ'-]{2,}/i;

export function scanIdentifiers(text: string): IdentifierScan {
  if (!text) return { ok: true };
  const kinds: IdentifierKind[] = [];
  if (EMAIL_RE.test(text)) kinds.push("courriel");
  if (LONG_NUMBER_RE.test(text.replace(CALENDAR_DATE_RE, " "))) kinds.push("numero");
  if (BIRTH_KEYWORD_RE.test(text)) kinds.push("naissance");
  if (HONORIFIC_NAME_RE.test(text) || LABELED_NAME_RE.test(text)) kinds.push("nom");
  return kinds.length ? { ok: false, kinds } : { ok: true };
}

const KIND_LABEL: Record<IdentifierKind, string> = {
  courriel: "une adresse courriel",
  numero: "un long numéro (téléphone, dossier, identifiant)",
  naissance: "une date de naissance",
  nom: "un nom identifiable",
};

export function identifierMessage(kinds: IdentifierKind[]): string {
  const list = kinds.map(k => KIND_LABEL[k]).join(" et ");
  return `Ce texte semble contenir ${list}. Supprimez tout élément permettant d'identifier une personne : le texte refusé n'est ni conservé ni envoyé.`;
}
