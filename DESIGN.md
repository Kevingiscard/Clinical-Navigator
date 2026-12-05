---
name: KAKÈLAB — Clinical Navigator
colors:
  primary: "#17419c"
  ink: "#0d2b36"
  blue: "#17419c"
  blue-deep: "#1a304e"
  blue-soft: "#e4eeea"
  cream: "#fffef9"
  navy: "#111f32"
  slate: "#253750"
  ochre: "#8a5125"
  surface: "#ffffff"
  text: "#14243a"
  text-secondary: "#3b4b61"
  text-muted: "#5b6b80"
  border: "#e5eaf0"
  on-primary: "#ffffff"
  success: "#166534"
  danger: "#991b1b"
typography:
  display:
    fontFamily: Cormorant Garamond
    fontSize: 36px
    fontWeight: "600"
    lineHeight: 44px
    letterSpacing: -0.01em
  headline:
    fontFamily: Cormorant Garamond
    fontSize: 28px
    fontWeight: "600"
    lineHeight: 36px
  title:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
  body:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  body-sm:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  label:
    fontFamily: DM Sans
    fontSize: 13px
    fontWeight: "600"
    lineHeight: 18px
    letterSpacing: 0.01em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 14px
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
components:
  page:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  card-subtitle:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-sm}"
  caption:
    textColor: "{colors.text-muted}"
    typography: "{typography.body-sm}"
  card-tinted:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  badge:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.blue-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  badge-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  badge-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  footer:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    padding: "{spacing.lg}"
  footer-secondary:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-primary}"
  quote:
    textColor: "{colors.ochre}"
    typography: "{typography.headline}"
  link:
    textColor: "{colors.blue}"
    typography: "{typography.body}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

## Overview

KAKÈLAB (Clinical Navigator) est un outil pédagogique de recherche clinique pour l'Afrique de l'Ouest : guides, checklists, matrices de risque, simulateurs. L'identité est celle d'un instrument professionnel et fiable, à la rigueur clinique, avec une chaleur africaine discrète. Bleu profond et encre pétrole dominent, sur des fonds crème très clairs. Rien de ludique : la confiance et la lisibilité priment.

## Colors

- **Ink (#0d2b36) :** encre principale, titres, textes forts, éléments de marque.
- **Bleu (#17419c) :** accent dominant tel qu'affiché en production (liens, focus, pictogrammes, boutons d'action, grands éléments). **Bleu profond (#1a304e) :** survol et variante sombre. Le code source garde les anciennes classes teal (#2c8777, #0d5b52), remplacées à l'affichage par theme-2026.css. Blanc sur #17419c : contraste supérieur à 9:1 (AA et AAA). Variante douce #e4eeea pour les fonds teintés et badges.
- **Cream (#fffef9) :** fond de page chaud, alterné avec le blanc pur #ffffff des surfaces.
- **Navy (#111f32) et Slate (#253750) :** sections institutionnelles, pieds de page, éléments secondaires.
- **Ochre (#8a5125) :** accent chaud rare (citations, repères pédagogiques), jamais pour l'action principale.
- **Success #166534 / Danger #991b1b :** réservés aux états (validation, erreur), pas à la décoration.

Ne pas introduire de violet, de dégradés néon ni de gris froid corporate.

## Typography

Deux familles : **DM Sans** (interface, texte courant) et **Cormorant Garamond** (titres éditoriaux, pages de guide).

- **Titres de pages et de modules :** Cormorant Garamond 600.
- **Interface, checklists, tableaux :** DM Sans ; corps 16px, interligne 26px.
- **Labels et boutons :** DM Sans 13px semi-bold, casse phrase (pas de capitales).
- Les données chiffrées restent en DM Sans (tabular-nums), pas de monospace hors extraits de code.

## Layout & Spacing

- **Échelle de 4px** (4, 8, 16, 24, 40, 64).
- Contenu centré, lisible, pensé mobile d'abord (utilisateurs sur téléphone).
- Sections aérées ; les checklists et outils restent compacts et denses en informations utiles, sans espace perdu.

## Elevation & Depth

- Profondeur faible : surfaces blanches ou bleu doux sur fond crème, bordures #e5eaf0.
- Ombres diffuses et légères, teintées ink à faible opacité ; jamais d'ombres dures.

## Shapes

Langage modérément arrondi, professionnel.

- **Boutons : 8px.** **Cartes et panneaux : 12px.** **Champs : 4px.** Badges en pill.

## Components

### Buttons & Inputs

Bouton principal bleu, texte blanc, survol bleu profond. Bouton secondaire navy. Champs blancs à bordure #e5eaf0, rayon 4px, focus bleu.

### Cards

Carte standard blanche, rayon 12px, padding 24px. Variante card-tinted en bleu doux pour les encadrés pédagogiques (points clés, avertissements de méthode).

## Do's and Don'ts

- **Do :** bleu + encre pétrole + crème ; Cormorant Garamond pour les titres de guides ; pictogrammes avant les titres ; lisibilité mobile.
- **Don't :** violet/néon, dégradés agressifs, ombres dures, capitales espacées pour les labels, plus de deux polices.
