# Plan SEO ProfEPS.ma 2027 — version 2 (plan d'exécution)

**Mise à jour du 21 déc. 2026** · remplace le « Plan SEO ProfEPS.ma 2027 » du 20 déc. 2026 pour l'exécution.
Le diagnostic, les chiffres Search Console / GA4 et les objectifs du plan d'origine restent valables : ce document ne les répète pas. Il les confronte au **code réel du dépôt** (`public/`, `functions/_middleware.js`, `public/_redirects`, `public/sitemap.xml`, le kit) et donne l'ordre exact des tâches, fichier par fichier.

---

## État d'avancement (22/12/2026)

- ✅ Boucle de redirection de concours.html corrigée et vérifiée en production.
- ✅ Semaine 1 : 6 outils du kit en ligne (bande son + MP3 + fiches PDF, convertisseur, chronomètre, tirage au sort, Ruffier-Dickson, 1RM), inscrits au sitemap, au middleware, à llms.txt et à l'index de recherche ; liens internes ajoutés ; compteurs d'outils retirés du hub et du pied de page.
- ✅ Section 3 : 10 titres réécrits (sans « PDF » là où la page n'en propose pas). Le titre FR du calculateur VMA était aussi réécrit par JavaScript : aligné.
- ✅ OP EPS : PDF officiels arabes (collège 2009, lycée 2007) hébergés, boutons directs sur la page OP (titre/H1/URL inchangés). Traductions françaises non publiées (droits des traducteurs à régler).
- ✅ Nouvelle page textes-officiels-eps-sport-scolaire-maroc.html : 48 PDF (sport scolaire 2026-2027, dispense, ASS, sport-études, matériel EPS 2026, lois 51.17/59.21, CRMEF 2026, modèles ProfEPS).
- ⏭ Après le 18/01/2027 : lien vers les documents CRMEF depuis concours.html et ar-concours-crmef-eps-maroc.html.
- 📒 Suivi dans docs/JOURNAL-SEO.md (contrôle J+28 le 18/01/2027).
- ✅ 22/12/2026 : article-op.html fusionnée dans la page OP EPS (301, FAQ + FAQPage, date de mise à jour visible).
- ✅ 22/12/2026 : hub des documents officiels à 108 PDF, une page explicative par document ; guide du projet pédagogique EPS et d’ASS.
- ✅ 22/12/2026 : 6 pages outils à 800 mots et plus ; cycles-eps-maroc enrichie ; barème harmonisé (perf/processus/comportemental/conceptuel).
- ⏭ Suite : page pilier course de durée (décision à prendre avec Search Console), hub CRMEF, blocs ebooks.

---

## ⚠ URGENT (constaté en production le 21 déc. 2026) : `concours.html` en boucle de redirection

`https://profeps.ma/concours.html` répond 308 → `/concours`, puis 301 → `/concours.html`, sans fin. Les navigateurs et Google reçoivent une erreur « trop de redirections » au lieu de la page. `/article-concours.html` (1 471 clics) aboutit dans la même boucle. **La 2ᵉ page du site est donc inaccessible.**

- **Cause :** la ligne `/concours /concours.html 301` de `public/_redirects`. Pour éviter le 308 de Cloudflare, le middleware lit le contenu de chaque page `.html` à l'adresse `/slug`. Pour `/concours`, cette lecture tombe sur la règle de `_redirects` et reçoit une 301 au lieu de la page. C'est la seule page concernée.
- **Correction (faite dans le dépôt local le 21 déc.) :** ligne supprimée. Le middleware redirige déjà `/concours` → `/concours.html` (le slug est dans `VALID_HTML_SLUGS`).
- [x] Commit et push, puis vérifier : `curl -I https://profeps.ma/concours.html` doit répondre **200**, et `/article-concours.html` une seule 301 vers `/concours.html`.
- [ ] Search Console : inspecter `https://profeps.ma/concours.html` et demander l'indexation.
- [x] Ajouter à `JOURNAL-SEO.md` : « 21/12/2026 : correction de la boucle sur concours.html ». Toute baisse des clics concours avant cette date vient de la boucle, pas des titres.
- **Règle à retenir :** ne jamais mettre dans `_redirects` une règle `/slug → /slug.html` pour une page qui existe.

---

## 0. Ce que la lecture du code change au plan d'origine

| # | Le plan d'origine dit | Ce que montre le dépôt | Nouvelle consigne |
|---|---|---|---|
| 1 | `article-concours.html` est la 2ᵉ page du site (1 471 clics), à protéger et à ajouter au sitemap | Le fichier n'existe plus : `/article-concours.html` est redirigé en 301 vers `/concours.html` (dans `_redirects` **et** dans `functions/_middleware.js`). C'est `concours.html` qui porte aujourd'hui l'article « Concours EPS Maroc (CRMEF) : Annales PDF, QCM & Oral MSP ». | **`concours.html` EST l'article concours EPS.** C'est elle qu'on protège. |
| 2 | Rediriger `concours.html` vers le hub ou l'article EPS | `concours.html` est la cible des redirections de `article-concours`, `concours-eps-maroc` et `article-oral-crmef-eps`. | **NE PAS rediriger `concours.html`.** Ce serait supprimer la 2ᵉ page du site et créer des chaînes de redirections. Tâche supprimée. |
| 3 | 12 pages reçoivent du trafic sans être au sitemap : les y ajouter | 11 sur 12 sont déjà redirigées en 301 dans le code (`concours-eps-maroc`, `article-oral-crmef-eps`, `article-gestes-arbitres-volleyball`, `article-arbitrage-volleyball`, `article-cours`, `article-séance`, `qa-fiche-seance-eps`, `qa-situation-apprentissage-eps`, `orientations-pedagogiques-2007-2009`, `alternative-gratuite-generateur-eps-maroc`, `en-heart-rate-zones-karvonen-calculator`). La 12ᵉ, `article-concours`, voir ligne 1. | Plus rien à ajouter. Reste à **vérifier en production** que les 301 répondent bien (section 2, tâche T0.3). |
| 4 | Renommer `article-séance.html` sans accent | Déjà redirigée vers `article-structure-seance.html`. | Fait. |
| 5 | `/qcm-didactique-svt-maroc` existe avec et sans `.html` | Le middleware redirige déjà toute URL sans `.html` vers la version `.html` pour les pages de sa liste `VALID_HTML_SLUGS` (la page SVT y est). | Fait dans le code, à vérifier en production. |
| 6 | `ebook.html` et `ebooks.html` sont des doublons : en rediriger un | Ce ne sont pas des doublons : `ebook.html` = fiche produit « Le Grand Guide EPS », `ebooks.html` = catalogue des 15 PDF. Chacune a sa propre canonical. | **Ne rien rediriger.** Vérifier seulement que les liens « Ebooks » du menu pointent vers `ebooks.html` (c'est le cas). |
| 7 | Créer la page Futsal Performance | `ebook-futsal-performance.html` existe et est dans le sitemap. | Tâche réduite : la relier (catalogue, règlement futsal, table de marque futsal, accueil). |
| 8 | Créer une page unique « Test de Cooper » | `article-test-cooper-12-minutes.html` existe et est dans le sitemap. | Tâche réduite : la renforcer (calculateur intégré en haut, lien vers et depuis demi-Cooper). |
| 9 | Ajouter les données structurées (Organization, BreadcrumbList, FAQPage…) | Déjà en place : BreadcrumbList sur 287 des 291 pages, Organization sur 272, FAQPage sur 204, Article sur 84, WebApplication sur 20. | Plus un chantier : seulement un contrôle (section 9). |
| 10 | Compteurs contradictoires (hub : 9, 10, 11, 17 ; QCM : 29 et 17) | QCM : désormais cohérents (« 29 QCM », « 29 simulateurs »). Hub outils : il reste « 9 calculateurs » (titre, description, texte) et « 10 outils ». Avec le kit, le hub passera à environ 19 outils. | Corriger le hub **après** l'ajout des outils du kit, avec un seul chiffre partout. |
| 11 | Réécrire les titres de 12 pages | Plusieurs titres ont déjà été réécrits dans le dépôt : VAMEVAL, demi-Cooper, gestes basket (« 72 signaux »), hub CRMEF (« Taalim 2026-2027 »), calculateur VMA (description). | Ne retoucher que les titres encore faibles ou trop longs (section 3). Pour les titres déjà changés : **attendre 28 jours** de données avant d'y toucher à nouveau. |
| 12 | Le kit : « déposer les fichiers à la racine » | Une nouvelle page qui n'est pas dans `VALID_HTML_SLUGS` reste accessible avec et sans `.html` (doublon d'URL). Les pages du kit ont leur propre style, sans le menu ni le pied de page du site. Leurs titres font 70 à 95 caractères. | Suivre la **checklist « nouvelle page »** (section 1.3) pour chaque fichier du kit. |
| 13 | Page « Inscription au concours Taalim, pas à pas » (dans le kit) | La page décrit la **session de novembre 2026**, qui est passée. | La publier comme « Concours Taalim 2027 : inscription sur wolouj, étapes et documents », avec un encadré « Dates 2027 : en attente de l'annonce officielle » et le déroulé 2026 comme référence. |
| 14 | Version installable (PWA) | `manifest.json` existe, mais aucun service worker. | Reste à faire (mois 4 à 6). |
| 15 | Page OP EPS : un lien PDF par document | Confirmé : les 4 boutons pointent vers le même dossier Google Drive. Aucune FAQPage sur la page. | À faire (mois 2). |
| 16 | Générateur : bloc ebook placé avant le formulaire | Confirmé : `PROFEPS_EBOOK_STRIP` est ligne 1622, le formulaire ligne 1673. | À faire (mois 2). |

**Conséquence :** les semaines 1 et 2 du plan d'origine sont en grande partie **déjà faites dans le code**. Le vrai point de départ est de vérifier que la production correspond au dépôt, puis d'enchaîner directement sur les titres et sur la mise en ligne du kit.

---

## 1. Avant de commencer (jour 0, environ 2 heures)

### 1.1 Travailler dans le dépôt git
Le site est versionné sur GitHub, mais le dossier local `PROFEPSmaroc-main` est une copie téléchargée en ZIP, sans historique. Or la méthode sans risque repose sur « revenir à l'ancienne version si les clics baissent de plus de 20 % ».
- [x] Cloner le dépôt (`git clone`) et y travailler, ou recopier les modifications locales (`public/_redirects`, `docs/PLAN-SEO-2027-V2.md`) dans le clone.
- [x] Un commit par changement SEO, avec la page et la date dans le message : c'est aussi le journal de retour arrière.

### 1.2 Figer la ligne de base
- [ ] Exporter Search Console sur 3 mois (requêtes, pages, pays, appareils) et GA4 (acquisition, pages) : c'est le « avant ».
- [x] Créer `docs/JOURNAL-SEO.md` : un tableau avec date, page, changement, et clics, position et CTR avant puis à J+28.
- [ ] Noter le nombre de requêtes dans le top 3 (indicateur « à mesurer en janvier »).

### 1.3 La checklist « nouvelle page » (8 endroits à mettre à jour)
Chaque nouvelle page HTML doit passer par tous ces points, sinon elle crée un doublon d'URL ou reste invisible :
1. Le fichier dans `public/<slug>.html`, dans le gabarit du site (menu et pied de page : scripts `scripts/normalize-navbar.js` et `scripts/normalize-footer.js`).
2. Le slug ajouté à `VALID_HTML_SLUGS` dans `functions/_middleware.js`, pour que `/slug` redirige vers `/slug.html`.
3. L'URL ajoutée à `public/sitemap.xml`, avec la date `lastmod`.
4. Un titre de 55 à 60 caractères et une description de 150 à 155 caractères (le kit dépasse : à raccourcir).
5. La canonical vers `https://profeps.ma/<slug>.html`.
6. Une ligne dans `public/llms.txt` (et dans `llms-full.txt` si c'est une page pilier).
7. L'index de recherche régénéré (`node scripts/generate-search-index.mjs`).
8. Au moins 3 liens entrants depuis des pages existantes, plus la soumission via `scripts/indexnow-submit.js` et Search Console (inspection de l'URL, demande d'indexation).

### 1.4 La checklist « redirection »
Les redirections sont écrites **à deux endroits** : `public/_redirects` et `LEGACY_REDIRECTS` dans `functions/_middleware.js`. Toute nouvelle 301 va dans les deux, avec et sans `.html`, puis :
- retirer la page source du sitemap et de `VALID_HTML_SLUGS` ;
- remplacer les liens internes vers l'ancienne URL ;
- supprimer le fichier source de `public/`.

*Plus tard :* garder une seule source pour les redirections (le middleware), afin d'éviter les oublis.

---

## 2. Semaine 1 : vérifier la production et brancher le kit (aucun risque)

### Vérifications
- [x] **T0.1** Le 21 déc. : la production correspond au dépôt. `/article-concours.html` répond en 301 vers `/concours.html`, mais `concours.html` était en boucle (voir l'encadré URGENT).
- [ ] **T0.2** Après la correction : Search Console, Pages, vérifier que `concours.html` est indexée et récupère les clics d'`article-concours`.
- [x] **T0.3** Le 21 déc. : les 11 autres anciennes URL répondent en 301 vers leur cible.
- [x] **T0.4** Le 21 déc. : `/qcm-didactique-svt-maroc` → 301 → `.html`.
- [ ] **T0.6** Ajouter au contrôle mensuel le test des 20 pages qui rapportent le plus de clics : chacune doit répondre 200 sans redirection.
- [ ] **T0.5** Envoyer `sitemap.xml` dans Search Console et noter les pages « détectées, non indexées ».

### Mise en ligne des 6 outils du kit (prêts)
Ordre de mise en ligne, avec le titre raccourci à utiliser :

| Fichier du kit | Titre à publier (≤ 60 car.) | Liens entrants à ajouter |
|---|---|---|
| `bande-son-vameval-luc-leger.html` + `audio/*.mp3` + `pdf/Fiche releve*.pdf` | Bande son VAMEVAL et Luc Léger gratuite : MP3 et paliers | VAMEVAL, Cooper, demi-Cooper, calculateur VMA, course de durée, hub outils |
| `convertisseur-allure-vitesse-course.html` | Convertisseur allure ↔ vitesse (min/km, km/h) et temps | VDOT, calcul des allures, MAS pace chart, prédiction de temps |
| `chronometre-minuteur-eps.html` | Chronomètre multi-coureurs et minuteur d'intervalles EPS | course de durée, HIIT, tables de marque |
| `tirage-au-sort-equipes.html` | Tirage au sort d'équipes équilibrées en ligne (EPS) | hub tables de marque, 6 tables de marque |
| `test-ruffier-dickson-calcul.html` | Test de Ruffier-Dickson : calcul en ligne et interprétation | hub outils, IMC sportif, Karvonen |
| `calculateur-1rm-force-maximale.html` | Calculateur 1RM : estimer sa charge maximale (Epley) | hub outils |

- [x] Renommer les MP3 sans espaces ni majuscules (`/audio/vameval-bande-son-20m.mp3`, `/audio/luc-leger-navette-20m.mp3`) et les PDF de la même façon (`/pdf/fiche-releve-vameval.pdf`), puis mettre à jour les liens dans la page.
- [ ] Remplacer le bloc `:root{}` des pages du kit par les variables du site, ou insérer leur `<body>` dans le gabarit.
- [ ] Tester sur téléphone : le son démarre au toucher, l'annonce vocale est en français.
- [x] Appliquer la checklist 1.3 à chaque page.

### Hub outils
- [x] Après l'ajout du kit, compter les outils réels et mettre **le même chiffre** dans le titre, la description, le H1 et le texte de `hub-outils-sport-performance.html`. Le plus sûr : un titre sans chiffre, par exemple « Calculateurs et outils sportifs EPS gratuits (VMA, FC…) ».

---

## 3. Semaines 2 et 3 : titres et descriptions (le gain le plus rapide)

Règles inchangées : le mot exact recherché en premier, une promesse concrète (PDF, gratuit, en images, bande son), l'année si le sujet est daté, 55 à 60 caractères pour le titre et 150 à 155 pour la description.

| Page | Titre actuel (longueur) | Action |
|---|---|---|
| `index.html` | « ProfEPS.ma : générateur de cycles et séances EPS, QCM CRMEF… » (100) | **« EPS Maroc : cours, OP, concours et outils pour profs d'EPS »** ; description ramenée à 155 car. |
| `concours.html` (article concours EPS) | « Concours EPS Maroc (CRMEF 2025/2026)… » (80) | **« Concours EPS Maroc 2026/2027 : annales PDF, QCM et oral »** ; H1 et texte : 2025/2026 → 2026/2027 ; chiffres QCM/simulateurs alignés sur « 29 » |
| `ar-concours-crmef-eps-maroc.html` | 110 car. | Raccourcir à environ 60 car. en gardant « مباراة التعليم 2026 التربية البدنية » au début ; description réduite de 278 à 155 car. |
| `article-structure-seance.html` | 107 car. | **« Structure d'une séance d'EPS : modèle et exemple (PDF) »** ; description de 274 à 155 car. |
| `article-course-duree-eps.html` | « Cycle Course en Durée EPS Maroc : VMA, Séances & Barème /20 » (66) | **« Course de durée EPS : cycle collège et lycée, barème (PDF) »** |
| `article-orientation-prof-eps.html` | « Prof d'EPS Maroc 2026 : Études, Salaire, Concours & Privé » | **« Devenir prof d'EPS au Maroc : études, diplômes, concours »**, plus les blocs du kit (section 5) |
| `programme-eps-maroc.html` | « Programme EPS Maroc : Horaires, Modules & MEN » | **« Programme EPS Maroc (PDF officiel) : primaire, collège, lycée »** |
| `article-criteres.html` (position 3,9) | « Critère de Réalisation vs Réussite en EPS (+ Tableau APS) » | **« Critères de réalisation et de réussite EPS : exemples par APS »** |
| `calculateur-vma.html` | « Calculateur VMA en Ligne : Cooper, VAMEVAL & Allures » | **« Calculateur VMA gratuit : Cooper, VAMEVAL, Léger, demi-Cooper »**. Vérifier que le script de langue (`id="metaDesc"`) ne remplace pas le titre français au chargement. |
| `article-mas-pace-chart-track-lap-splits.html` (CTR 0,2 %) | « MAS Pace Chart & 400m Track Splits (10–22 km/h) » | **« MAS pace chart: lap times by % VMA (100 to 400 m) »** |
| `article-test-vameval-vma.html` | déjà bon | Ne pas toucher au titre : la page promet un MP3 qu'elle ne donne pas. Ajouter la bande son du kit en haut de page (section 4). |
| `article-test-demi-cooper-vma.html` | déjà bon | Ne pas toucher au titre. |
| `article-gestes-arbitres-basketball.html` | déjà réécrit (« 72 Signaux SVG + PDF ») | Attendre 28 jours, puis comparer. |
| `concours-crmef-hub.html` | déjà en 2026-2027 | Titre conservé ; le travail porte sur le contenu (section 4). |
| `orientations-pedagogiques-eps-2007-2009.html` | — | **Ne pas toucher** au titre, au H1 ni à l'URL (CTR 26 %). |

- [x] Une ligne dans `JOURNAL-SEO.md` par titre changé, avec la date.
- [ ] Contrôle à J+28 ; revenir à l'ancien titre si les clics baissent de plus de 20 % à saison égale.

### Fusions encore à faire (une seule par semaine, avec la checklist 1.4)
- [x] `article-op.html` → 301 vers `orientations-pedagogiques-eps-2007-2009.html` (reprendre la FAQ de synthèse OTI/OTC dans la page OP avant de rediriger).
- [ ] Choisir une intention pour chaque paire : `article-securite` / `securite-eps`, `article-eval` / `evaluation-eps`, `article-gestes-arbitres-basketball` / `reglement-basketball-fiba-gestes-arbitrage-eps`. Si les deux pages d'une paire disent la même chose : 301 de la plus faible (selon Search Console) vers la plus forte.

---

## 4. Mois 2 : les pages qui visent le top 3

- [ ] **Hub CRMEF** (`concours-crmef-hub.html`) : bloc « Taalim 2027 : en attente de l'annonce officielle » avec la date de mise à jour visible, conditions (âge, diplôme), épreuves et coefficients (aujourd'hui seulement 2 mentions), FAQ enrichie, compte à rebours (absent aujourd'hui) activé dès l'annonce, lien vers la page inscription.
- [ ] **Page concours en arabe** : mêmes compléments, en arabe.
- [ ] **Page inscription** (kit `pages/inscription-concours-taalim-wolouj.html`) : la mettre en ligne en version 2027 (section 0, ligne 13), reliée au hub et à la page en arabe.
- [x] **Page OP EPS** (22/12 : PDF hébergés, FAQ + FAQPage, date visible ; bandeau Grand Guide déjà présent sous l’en-tête) : 4 liens PDF distincts (un fichier par document, hébergé dans `public/pdf/` ou un lien Drive par fichier), une FAQ avec FAQPage (absente aujourd'hui), « Mis à jour le … » visible, bloc Grand Guide juste après les boutons de téléchargement.
- [x] **Pages VAMEVAL, Cooper, demi-Cooper** (22/12 : barre outils + autres tests avant la 1re section, scripts/vma-tests-nav.mjs) : bande son et calculateur en haut de page ; liens croisés Cooper ↔ demi-Cooper ↔ VAMEVAL ↔ bande son.
- [ ] **Page pilier « Course de durée EPS »** : décider laquelle de `article-course-duree-eps`, `aps-course-duree-demi-fond-eps-maroc` et `vma-differencier-course-duree-eps` est la page pilier, et que les deux autres pointent vers elle avec l'ancre exacte.
- [ ] **Blocs ebooks** sur les 10 pages les plus vues (tableau 7.1 du plan d'origine) ; générateur : déplacer `PROFEPS_EBOOK_STRIP` **sous** le résultat généré.

---

## 5. Mois 3 : les nouvelles pages à forte demande

- [ ] **Épreuves sportives des concours** (kit `pages/epreuves-sportives-concours-police-gendarmerie-far-maroc.html`) : la mettre en ligne. Avant publication, vérifier sur les portails officiels les deux chiffres contestés : nombre de postes DGSN 2026 (8 330 ou 8 427) et CRMEF 2026 (15 590 ou 17 953).
- [ ] **Article « devenir prof d'EPS »** : coller les blocs de `enrichissement/article-orientation-prof-eps-blocs.html` et appliquer `CORRECTIONS-article-orientation-prof-eps.md`.
- [ ] **IMC de l'enfant** (kit `outils/calculateur-imc-enfant-oms.html`) : le relier à l'IMC sportif et au Ruffier-Dickson.
- [ ] **Hub « Le métier d'enseignant au Maroc »** à rédiger : il regroupe absences, accident scolaire, responsabilité, dispense, inspection, cahier de textes, conseils de discipline, statut 2024, impôts, CNOPS et Fondation Mohammed VI, avec les pages arabes correspondantes.
- [ ] **Annales corrigées par spécialité** : à construire à partir de vos archives (il n'existe pas de corrigés officiels). Commencer par l'EPS.
- [ ] **Futsal Performance** : liens depuis le catalogue, le règlement futsal, la table de marque futsal et l'accueil.

---

## 6. Mois 4 à 6 : les outils ouverts au monde

- [ ] **`/en/mas-calculator.html`** : page anglaise du calculateur VMA (le même outil, réglé en anglais par défaut), avec un texte, une FAQ et des exemples propres à la page. hreflang `fr` / `en` / `x-default` sur les deux pages.
- [ ] **Hub `/en/`** qui regroupe les 8 articles MAS anglais et renvoie vers `/en/mas-calculator.html`.
- [ ] **`/ar/hisab-vma.html`** : page arabe du calculateur.
- [ ] Note : les sous-dossiers `/en/` et `/ar/` ne sont pas gérés par le middleware actuel, qui ne connaît que les slugs à la racine. Il faudra soit l'adapter, soit nommer ces pages à la racine (`en-mas-calculator.html`, sur le modèle des pages `ar-…` existantes). **Recommandation : à la racine**, plus simple et cohérent avec le site.
- [ ] Harmoniser les formules et constantes du calculateur VMA (une seule formule par test, avec sa source affichée).
- [ ] PWA : ajouter un service worker qui met en cache les pages outils pour un usage hors connexion.
- [ ] Campagne de diffusion du widget (`widget-vma.html`, déjà en noindex : c'est correct) auprès de 50 blogs, clubs et établissements.

---

## 7. Mois 7 à 12 : autorité et rayonnement

- [ ] Pages anglaises Karvonen, VDOT et allures ; version espagnole du calculateur VMA.
- [ ] Lexique français-arabe de l'EPS (`data/lexique-eps-francais-arabe.csv`, 140 termes) : **relecture par un enseignant bilingue avant publication**, puis une page HTML avec un tableau et une recherche.
- [ ] Page « À propos » : elle existe déjà ; y ajouter le parcours vérifiable, les diplômes, les sources utilisées et les liens vers les profils officiels.
- [ ] Étude annuelle citable (« Les chiffres du concours Taalim 2027 ») et partenariats (associations, centres de préparation, clubs).
- [ ] Réseaux sociaux : rythme de la partie 8.2 du plan d'origine.
- [ ] Wikidata : utiliser `docs/WIKIDATA_DRAFT.md`.
- [ ] Bilan des 12 mois et nouvelle feuille de route.

---

## 8. Indicateurs (inchangés) et routine mensuelle

| Indicateur | Aujourd'hui | Objectif déc. 2027 |
|---|---|---|
| Clics Google par trimestre | 15 600 | 45 000 |
| CTR moyen | 8,6 % | 11 % |
| Requêtes dans le top 3 | à mesurer au jour 0 | × 3 |
| Clics des pages outils par trimestre | ≈ 350 | 5 000 |
| Clics hors Maroc | 5 % | 20 % |
| Part des réseaux sociaux | 2 % | 8 % |
| Visiteurs venant d'autres sites | 30 en 2 mois | 500 par trimestre |
| Visiteurs venant des IA | 627 en 2 mois | × 3 |

**Routine mensuelle :** exports Search Console et GA4 ; contrôle J+28 des lignes du journal ; pages qui gagnent des affichages sans gagner de clics → retravailler le titre ; nouvelles requêtes en positions 4 à 15 → les ajouter à la liste ; mise à jour des pages datées (concours, barèmes) ; rapport Pages de Search Console.

---

## 9. Contrôles techniques restants (une fois, puis chaque trimestre)

- [ ] Les 4 pages sans BreadcrumbList et les 19 pages sans Organization : les identifier et corriger, ou confirmer que c'est voulu (404, CGU…).
- [ ] FAQPage sur les pages concours et outils qui n'en ont pas (dont la page OP EPS).
- [ ] WebApplication sur les 7 nouveaux outils (déjà présent dans le kit).
- [ ] PageSpeed Insights mobile sur l'accueil, le générateur, le calculateur VMA et la bande son ; objectif : vert.
- [ ] Images : noms de fichiers et textes alternatifs descriptifs, en WebP.
- [ ] Rassembler `docs/PLAN-SEO-100-REQUETES-ET-CALENDRIER-3-MOIS.md`, `GEO-AEO-PLAN.md` et `NETLINKING_STRATEGY.md` : les tâches encore utiles passent dans ce plan, et les anciens fichiers sont marqués « archivé ».

---

## 10. Ce qu'il ne faut pas faire (rappel, avec les ajouts de la v2)

- Ne pas rediriger `concours.html` ni `ebook.html` (voir section 0).
- Ne pas toucher au titre, au H1 ni à l'URL de la page OP EPS.
- Ne pas publier une page du kit sans la checklist 1.3 (doublon d'URL garanti).
- Ne pas faire plus d'un changement par page et par période de 28 jours.
- Ne pas annoncer de dates, de barèmes ni de nombre de postes sans source officielle.
- Ne pas copier de PDF d'autres sites : résumer, citer et apporter un outil.

---

## Démarrage : les 10 premières actions, dans l'ordre

1. **Pousser la correction de la boucle `concours.html`** (`public/_redirects`) et vérifier que la page répond 200.
2. Travailler dans un clone git ; export de la ligne de base (Search Console et GA4) ; création de `JOURNAL-SEO.md`.
3. Search Console : demander l'indexation de `concours.html`.
4. Envoyer le sitemap et relever les pages non indexées.
5. Mettre en ligne la bande son VAMEVAL / Luc Léger, avec les MP3 et les PDF (checklist 1.3).
6. La relier depuis les pages VAMEVAL, Cooper, demi-Cooper et le calculateur VMA.
7. Mettre en ligne les 5 autres outils du kit, puis corriger les compteurs du hub outils.
8. Changer les titres de l'accueil et de `concours.html` (2026/2027).
9. Changer les titres de structure de séance, course de durée, programme, critères, calculateur VMA et MAS pace chart.
10. Noter toutes les dates dans le journal ; prochain point de contrôle à J+28.
