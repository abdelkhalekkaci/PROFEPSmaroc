import { isAllowedOrigin } from '../cloudflare/adapter.js';

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 30;
const rateLimitMap = new Map();

const VALID_HTML_SLUGS = new Set([
  'a-propos',
  'absences-conges-enseignant-eps-maroc-droits-procedures',
  'accident-scolaire-eps-maroc-rapport-procedure',
  'allure-ajustee-pente-gap-modele-minetti',
  'aps-badminton-tennis-table-eps-maroc',
  'aps-basketball-eps-maroc',
  'aps-course-duree-demi-fond-eps-maroc',
  'aps-course-haies-eps-maroc',
  'aps-course-vitesse-relais-eps-maroc',
  'aps-football-eps-maroc',
  'aps-gymnastique-sol-eps-maroc',
  'aps-handball-eps-maroc',
  'aps-lancer-poids-eps-maroc',
  'aps-rugby-scolaire-tag-eps-maroc',
  'aps-saut-hauteur-fosbury-eps-maroc',
  'aps-saut-longueur-triple-saut-eps-maroc',
  'aps-volleyball-eps-maroc',
  'ar-baremes-bac-sport-maroc',
  'ar-concours-crmef-eps-maroc',
  'ar-daraja-momtaza-kharij-salam-chorout-statut-2024',
  'ar-fiches-seance-cycles-eps-maroc',
  'ar-idara-tarbawiya-taftich-assatida-bahitin-statut-2024',
  'ar-idmaj-otour-jadida-molhaq-momawin-mostachar-statut-2024',
  'ar-inkhirat-moassassat-mohammed-6-fm6-wataiq-imtiyazat',
  'ar-istirjaa-dariba-ir-asatida-maroc',
  'ar-jadwal-taawidat-ziyada-ojour-mada-59-statut-2024',
  'ar-ma-yamnaoho-nidam-assassi-dorous-khossoussiya-statut-2024',
  'ar-orientations-pedagogiques-eps-maroc',
  'ar-otour-hayat-tadris-darajat-ostad-mobarraz-statut-2024',
  'ar-saat-amal-osbouiya-saat-idafiya-takwin-mostamir-statut-2024',
  'ar-taqyim-adaa-oqoubat-otla-haraka-intiqaliya-statut-2024',
  'ar-tarqiya-rotba-daraja-ansaq-ihada-tartib-statut-2024',
  'ar-tasjil-taadodiya-cnops-mgen-wataiq-taawidat',
  'ar-tawdif-tarsim-motadarribin-tarqiya-chahadat-master-statut-2024',
  'ar-tgr-eservices-tafil-cnie-shahadat-ojra-maroc',
  'article-6-minute-mas-test-protocol',
  'article-anaerobic-speed-reserve-asr-mas',
  'article-approche-competences',
  'article-association-sportive',
  'article-badminton-eps',
  'article-baremes-bac-sport-maroc-officiels-libres',
  'article-basket-3x3-eps',
  'article-basketball-eps',
  'article-beach-volley-eps',
  'article-calcul-allures-vma',
  'article-competition-scolaire',
  'article-concours-administration-educative',
  'article-concours-examen-professionnel-crmef-primaire',
  'article-concours-inspection-primaire',
  'article-concours-orientation-planification',
  'article-convert-beep-test-to-mas',
  'article-course-duree-eps',
  'article-creer-ass',
  'article-criteres',
  'article-difference-op-2007-2009-eps',
  'article-echauffement-eps',
  'article-eleves-timides',
  'article-eps-confiance-en-soi',
  'article-eps-coupe-du-monde-2030',
  'article-eps-inclusive-maroc',
  'article-eps-ramadan',
  'article-eps-reussite-scolaire',
  'article-erreurs-debutants',
  'article-eval',
  'article-examen-pro',
  'article-examen-sortie-crmef-eps',
  'article-fiche-seance-athletisme-eps',
  'article-football-eps',
  'article-gestes-arbitres-basketball',
  'article-gestion-grands-effectifs-dispenses-eps-maroc',
  'article-handball-eps',
  'article-inspection-pedagogique-titularisation-eps-maroc',
  'article-mas-interval-training-hiit-prescriptions',
  'article-mas-pace-chart-track-lap-splits',
  'article-mas-team-sports-conditioning-soccer-rugby',
  'article-mas-vs-vo2max-running-economy',
  'article-nouveautes-reglement-basketball-fiba-nba-2026',
  'article-nouveautes-reglement-volleyball-fivb-2026',
  'article-nutrition-sport-eps',
  'article-orientation-prof-eps',
  'article-predict-race-times-from-mas-vma',
  'article-prevention-blessures-eps',
  'article-projet-annuel-ass',
  'article-projet-etablissement-eps',
  'article-rugby-eps-maroc',
  'article-seance-gymnastique',
  'article-securite',
  'article-sport-etudes-maroc',
  'article-sport-scolaire-maroc',
  'article-structure-seance',
  'article-tennis-de-table-eps',
  'article-test-cooper-12-minutes',
  'article-test-demi-cooper-vma',
  'article-test-vameval-vma',
  'article-test-vma-eps',
  'article-volleyball-eps',
  'article-what-is-maximal-aerobic-speed-mas',
  'article-youth-mas-testing-physical-education',
  'bibliotheque-numerique-eps',
  'bibliotheque-sciences-education-crmef-pdf-maroc',
  'blog',
  'cahier-de-textes-obligations-horaires-professeur-eps-maroc',
  'calculateur-asr-reserve-vitesse',
  'calculateur-marque-elan-saut-longueur-triple-saut',
  'calculateur-course-elan-j-fosbury-saut-hauteur',
  'calculateur-haies-indice-perte-intervalle',
  'calculateur-chaleur-meteo-altitude',
  'calculateur-charge-rpe-foster-acwr',
  'calculateur-frequence-cardiaque-karvonen',
  'calculateur-gap-pente-nutrition',
  'calculateur-imc-sportif-masse-grasse',
  'calculateur-indice-endurance',
  'calculateur-note-eps-maroc',
  'calculateur-vdot-asr-endurance',
  'calculateur-vma',
  'certificat-medical-dispense-eps-maroc-procedure-evaluation',
  'cgu',
  'charge-entrainement-rpe-foster-monotonie-acwr',
  'commissions-paritaires-conseil-discipline-enseignant-maroc-droits',
  'comparatif-generateur-eps-gratuit-maroc',
  'concours',
  'concours-crmef-hub',
  'annale-crmef-anglais-specialite-novembre-2025',
  'annale-crmef-anglais-didactique-novembre-2025',
  'annale-crmef-physique-chimie-specialite-novembre-2025',
  'annale-crmef-physique-chimie-specialite-octobre-2024',
  'annale-crmef-physique-chimie-didactique-octobre-2024',
  'annale-crmef-svt-specialite-novembre-2025',
  'annale-crmef-maths-specialite-novembre-2025',
  'annale-crmef-maths-didactique-novembre-2025',
  'annale-crmef-svt-specialite-octobre-2024',
  'annale-crmef-svt-didactique-octobre-2024',
  'annale-crmef-maths-specialite-octobre-2024',
  'annale-crmef-maths-didactique-octobre-2024',
  'annale-crmef-svt-didactique-novembre-2025',
  'annale-crmef-francais-specialite-novembre-2025',
  'annale-crmef-francais-didactique-novembre-2025',
  'annale-crmef-sciences-education-francais-octobre-2024',
  'annale-crmef-francais-specialite-octobre-2024',
  'annale-crmef-francais-didactique-octobre-2024',
  'annale-crmef-francais-didactique-avril-2024',
  'annale-crmef-sciences-education-francais-fevrier-2024',
  'annale-crmef-primaire-sciences-novembre-2026',
  'annale-crmef-primaire-sciences-education-novembre-2026',
  'annale-crmef-primaire-maths-novembre-2026',
  'annale-crmef-primaire-francais-novembre-2026',
  'annale-crmef-primaire-didactique-sciences-novembre-2026',
  'annale-crmef-primaire-didactique-maths-novembre-2026',
  'annale-crmef-primaire-didactique-francais-novembre-2026',
  'annale-crmef-primaire-didactique-arabe-novembre-2026',
  'annale-crmef-primaire-arabe-novembre-2026',
  'annale-crmef-technologie-specialite-novembre-2025',
  'annale-crmef-economie-gestion-didactique-octobre-2024',
  'annale-concours-enseignement-education-islamique-didactique-decembre-2021',
  'annale-concours-enseignement-anglais-specialite-novembre-2022',
  'annale-concours-enseignement-anglais-didactique-novembre-2022',
  'annale-concours-enseignement-maths-specialite-decembre-2021',
  'annale-concours-enseignement-maths-didactique-decembre-2021',
  'annale-concours-enseignement-education-islamique-specialite-decembre-2021',
  'annale-concours-enseignement-svt-specialite-didactique-novembre-2020',
  'annale-concours-enseignement-physique-chimie-specialite-didactique-novembre-2020',
  'annale-concours-enseignement-maths-specialite-didactique-novembre-2020',
  'annale-crmef-svt-specialite-novembre-2026',
  'annale-crmef-svt-didactique-novembre-2026',
  'annale-crmef-sciences-education-francais-novembre-2026',
  'annale-crmef-sciences-education-arabe-novembre-2026',
  'annale-crmef-physique-chimie-specialite-novembre-2026',
  'annale-crmef-physique-chimie-didactique-novembre-2026',
  'annale-crmef-philosophie-specialite-novembre-2026',
  'annale-crmef-philosophie-didactique-novembre-2026',
  'annale-crmef-maths-specialite-novembre-2026',
  'annale-crmef-maths-didactique-novembre-2026',
  'annale-crmef-informatique-specialite-novembre-2026',
  'annale-crmef-informatique-didactique-novembre-2026',
  'annale-crmef-histoire-geographie-specialite-novembre-2026',
  'annale-crmef-histoire-geographie-didactique-novembre-2026',
  'annale-crmef-francais-specialite-novembre-2026',
  'annale-crmef-francais-didactique-novembre-2026',
  'annale-crmef-education-islamique-specialite-novembre-2026',
  'annale-crmef-education-islamique-didactique-novembre-2026',
  'annale-crmef-arabe-specialite-novembre-2026',
  'annale-crmef-arabe-didactique-novembre-2026',
  'annale-crmef-anglais-specialite-novembre-2026',
  'annale-crmef-anglais-didactique-novembre-2026',
  'annale-concours-agregation-sciences-physiques-physique-2-2016',
  'annale-concours-agregation-sciences-physiques-physique-2-2015',
  'annale-concours-agregation-sciences-physiques-physique-1-2015',
  'annale-concours-agregation-sciences-physiques-chimie-2015',
  'annale-concours-agregation-sciences-physiques-physique-2-casablanca-2014',
  'annale-concours-agregation-sciences-physiques-physique-1-casablanca-2014',
  'annale-concours-agregation-sciences-physiques-chimie-casablanca-2014',
  'annale-concours-agregation-sciences-physiques-physique-2-marrakech-2014',
  'annale-concours-agregation-sciences-physiques-physique-1-marrakech-2014',
  'annale-concours-agregation-sciences-physiques-chimie-marrakech-2014',
  'annale-concours-agregation-sciences-physiques-physique-2-2021',
  'annale-concours-agregation-sciences-physiques-chimie-2021',
  'annale-concours-agregation-sciences-physiques-chimie-2019',
  'annale-concours-agregation-sciences-physiques-physique-2-2018',
  'annale-concours-agregation-sciences-physiques-physique-1-marrakech-2018',
  'annale-concours-agregation-sciences-physiques-physique-1-casablanca-2018',
  'annale-concours-agregation-sciences-physiques-chimie-2018',
  'annale-concours-agregation-sciences-physiques-chimie-2017',
  'annale-concours-agregation-sciences-physiques-physique-1-2016',
  'annale-concours-agregation-sciences-physiques-chimie-2016',
  'annale-concours-agregation-economie-gestion-management-organisations-2023',
  'annale-concours-agregation-economie-gestion-management-2022',
  'annale-concours-agregation-economie-gestion-droit-economique-2022',
  'annale-concours-agregation-maths-analyse-probabilites-2021',
  'annale-concours-agregation-maths-analyse-probabilites-fes-meknes-2019',
  'annale-concours-agregation-maths-algebre-geometrie-fes-meknes-2019',
  'annale-concours-agregation-economie-gestion-sciences-economiques-2019',
  'annale-concours-agregation-maths-analyse-probabilites-2017',
  'annale-concours-agregation-maths-algebre-geometrie-2017',
  'annale-concours-agregation-maths-analyse-probabilites-2016',
  'annale-concours-agregation-maths-algebre-geometrie-2016',
  'annale-concours-agregation-maths-analyse-probabilites-2015',
  'annale-concours-agregation-maths-algebre-geometrie-2015',
  'annale-concours-agregation-economie-gestion-management-2015',
  'annale-concours-agregation-economie-gestion-fiscalite-droit-2015',
  'annale-concours-agregation-economie-gestion-etude-de-cas-2015',
  'annale-concours-agregation-maths-analyse-probabilites-marrakech-2014',
  'annale-concours-agregation-maths-algebre-geometrie-marrakech-2014',
  'annale-concours-agregation-maths-analyse-probabilites-rabat-2014',
  'annale-concours-agregation-maths-algebre-geometrie-rabat-2014',
  'annale-concours-agregation-economie-gestion-mathematiques-2003',
  'sujets-agregation-eps',
  'sujets-corriges-concours-agregation',
  'sujets-corriges-concours-orientation-planification',
  'sujets-corriges-examen-sortie-crmef',
  'sujets-corriges-concours-administration-educative',
  'sujets-corriges-examen-professionnel-eps',
  'sujets-corriges-concours-inspection',
  'annale-concours-inspection-eps-connaissances-specialite-2022',
  'annale-concours-inspection-eps-pedagogie-specialite-2018',
  'annale-concours-inspection-eps-connaissances-specialite-2018',
  'annale-concours-inspection-eps-pedagogie-specialite-2016',
  'annale-examen-sortie-administration-educative-statistique-planification-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-psychosociologie-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-leadership-changement-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-evaluation-institutionnelle-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-documentation-archivage-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-deontologie-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-analyse-pratiques-fes-meknes-2026',
  'annale-examen-sortie-administration-educative-recherche-intervention-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-psychosociologie-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-partenariat-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-leadership-changement-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-evaluation-institutionnelle-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-deontologie-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-analyse-pratiques-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-documentation-archivage-beni-mellal-2026',
  'annale-examen-sortie-administration-educative-vie-scolaire-casablanca-settat-2026',
  'annale-examen-sortie-administration-educative-ressources-humaines-casablanca-settat-2026',
  'annale-examen-sortie-administration-educative-communication-animation-casablanca-settat-2026',
  'annale-examen-sortie-administration-educative-reussite-scolaire-casablanca-2026',
  'annale-examen-sortie-administration-educative-education-inclusive-casablanca-2026',
  'annale-examen-sortie-administration-educative-composantes-missions-casablanca-2026',
  'annale-examen-sortie-administration-educative-cadre-juridique-casablanca-2026',
  'annale-examen-sortie-administration-educative-fin-formation-2023',
  'annale-examen-sortie-administration-educative-composantes-missions-tanger-2023',
  'annale-examen-sortie-administration-educative-recherche-intervention-el-jadida-2022',
  'annale-examen-sortie-administration-educative-fin-formation-2022',
  'annale-examen-sortie-administration-educative-fin-formation-2019',
  'annale-examen-sortie-administration-educative-fin-formation-2018',
  'annale-examen-sortie-administration-educative-fin-formation-2017',
  'annale-examen-sortie-administration-educative-fin-formation-2016',
  'annale-examen-sortie-administration-educative-fin-formation-2015-el-jadida',
  'annale-concours-inspection-qualifiant-connaissances-svt-2017',
  'annale-concours-inspection-qualifiant-connaissances-sciences-sociales-2017',
  'annale-concours-inspection-qualifiant-connaissances-francais-2017',
  'annale-concours-inspection-qualifiant-connaissances-education-islamique-2017',
  'annale-concours-inspection-qualifiant-connaissances-arabe-2017',
  'annale-concours-inspection-qualifiant-connaissances-philosophie-2016',
  'annale-concours-inspection-qualifiant-pedagogie-anglais-2015',
  'annale-concours-agregation-economie-gestion-etude-de-cas-2023',
  'annale-concours-agregation-sciences-physiques-physique-1-2021',
  'annale-concours-agregation-maths-algebre-geometrie-2021',
  'annale-concours-orientation-planification-politiques-publiques-2019',
  'annale-concours-orientation-planification-psychologie-education-2019',
  'annale-concours-orientation-planification-socio-economique-2018',
  'annale-concours-orientation-planification-situation-educative-2018',
  'annale-concours-orientation-planification-socio-economique-2017',
  'annale-concours-orientation-planification-psychologie-education-2017',
  'annale-concours-orientation-planification-politiques-publiques-2017',
  'annale-concours-orientation-planification-psychologie-education-2016',
  'annale-concours-orientation-planification-politiques-publiques-2016',
  'annale-concours-orientation-planification-psychologie-education-2015',
  'annale-concours-administration-educative-situation-beni-mellal-2020',
  'annale-concours-administration-educative-deux-situations-laayoune-2020',
  'annale-concours-administration-educative-projet-etablissement-souss-massa-2019',
  'annale-concours-administration-educative-conseil-gestion-rabat-2019',
  'annale-concours-administration-educative-violence-draa-tafilalet-2017',
  'annale-concours-administration-educative-gouvernance-2017',
  'annale-concours-administration-educative-tadbir-premier-grade-2016',
  'annale-concours-administration-educative-situation-marrakech-2016',
  'annale-concours-administration-educative-situations-gharb-2015',
  'annale-concours-administration-educative-ecrit-2014',
  'annale-concours-inspection-qualifiant-pedagogie-sciences-sociales-novembre-2018',
  'annale-concours-inspection-qualifiant-connaissances-sciences-sociales-novembre-2018',
  'annale-concours-inspection-qualifiant-connaissances-mathematiques-novembre-2018',
  'annale-concours-inspection-qualifiant-pedagogie-svt-2018',
  'annale-concours-inspection-qualifiant-connaissances-svt-2018',
  'annale-concours-inspection-qualifiant-connaissances-sciences-sociales-2018',
  'annale-concours-inspection-qualifiant-pedagogie-physique-chimie-2018',
  'annale-concours-inspection-qualifiant-connaissances-physique-chimie-2018',
  'annale-concours-inspection-qualifiant-pedagogie-philosophie-2018',
  'annale-concours-inspection-qualifiant-connaissances-philosophie-2018',
  'annale-concours-inspection-qualifiant-pedagogie-mathematiques-2018',
  'annale-concours-inspection-qualifiant-connaissances-mathematiques-2018',
  'annale-concours-inspection-qualifiant-pedagogie-informatique-2018',
  'annale-concours-inspection-qualifiant-connaissances-informatique-2018',
  'annale-concours-inspection-qualifiant-pedagogie-education-islamique-2018',
  'annale-concours-inspection-qualifiant-connaissances-education-islamique-2018',
  'annale-concours-inspection-qualifiant-pedagogie-anglais-2018',
  'annale-concours-inspection-qualifiant-connaissances-anglais-2018',
  'annale-concours-inspection-qualifiant-didactique-svt-2020',
  'annale-concours-inspection-qualifiant-didactique-physique-chimie-2020',
  'annale-concours-inspection-qualifiant-connaissances-physique-chimie-2020',
  'annale-concours-inspection-qualifiant-connaissances-philosophie-2020',
  'annale-concours-inspection-qualifiant-didactique-mathematiques-2020',
  'annale-concours-inspection-qualifiant-connaissances-mathematiques-2020',
  'annale-concours-inspection-qualifiant-didactique-francais-2020',
  'annale-concours-inspection-qualifiant-didactique-education-islamique-2020',
  'annale-concours-inspection-qualifiant-connaissances-education-islamique-2020',
  'annale-concours-inspection-qualifiant-connaissances-arabe-2020',
  'annale-concours-inspection-qualifiant-didactique-anglais-2020',
  'annale-concours-inspection-qualifiant-connaissances-anglais-2020',
  'annale-concours-inspection-qualifiant-pedagogie-sciences-sociales-2023',
  'annale-concours-inspection-qualifiant-connaissances-sciences-sociales-2023',
  'annale-concours-inspection-qualifiant-pedagogie-francais-2023',
  'annale-concours-inspection-qualifiant-connaissances-francais-2023',
  'annale-concours-inspection-qualifiant-pedagogie-svt-2022',
  'annale-concours-inspection-qualifiant-connaissances-svt-2022',
  'annale-concours-inspection-qualifiant-connaissances-physique-chimie-2022',
  'annale-concours-inspection-qualifiant-connaissances-mathematiques-2022',
  'annale-concours-inspection-primaire-connaissances-mathematiques-2025',
  'annale-concours-inspection-primaire-connaissances-francais-2025',
  'annale-concours-inspection-primaire-connaissances-arabe-2025',
  'annale-concours-inspection-primaire-connaissances-sciences-2025',
  'annale-concours-inspection-college-connaissances-svt-2025',
  'annale-concours-inspection-college-connaissances-physique-chimie-2025',
  'annale-concours-inspection-college-didactique-mathematiques-2025',
  'annale-concours-inspection-qualifiant-pedagogie-svt-2023',
  'annale-concours-inspection-qualifiant-connaissances-svt-2023',
  'annale-concours-inspection-qualifiant-pedagogie-physique-chimie-2023',
  'annale-concours-inspection-qualifiant-pedagogie-mathematiques-2023',
  'annale-concours-inspection-qualifiant-pedagogie-arabe-2023',
  'annale-concours-orientation-planification-socio-economique-2021',
  'annale-concours-orientation-planification-tests-psychotechniques-2021',
  'annale-concours-orientation-planification-psychologie-education-2021',
  'annale-concours-orientation-planification-politiques-publiques-2021',
  'annale-concours-inspection-primaire-connaissances-mathematiques-2023',
  'annale-concours-inspection-primaire-connaissances-francais-2023',
  'annale-concours-inspection-primaire-didactique-mathematiques-2023',
  'annale-concours-inspection-primaire-didactique-francais-2023',
  'annale-concours-inspection-primaire-didactique-arabe-2023',
  'annale-concours-inspection-primaire-didactique-activite-scientifique-2023',
  'annale-concours-inspection-primaire-connaissances-arabe-2023',
  'annale-concours-inspection-primaire-connaissances-sciences-2023',
  'annale-concours-orientation-planification-socio-economique-2022',
  'annale-concours-orientation-planification-tests-psychotechniques-2022',
  'annale-concours-orientation-planification-psychologie-education-2022',
  'annale-concours-orientation-planification-politiques-publiques-2022',
  'annale-concours-administration-educative-ecrit-adm1-2020',
  'annale-concours-administration-educative-situation-tanger-2019',
  'annale-concours-inspection-primaire-sciences-education-didactique-2025',
  'annale-concours-inspection-sujet-general-education-formation-2020',
  'annale-concours-inspection-eps-didactique-specialite-2020',
  'annale-concours-inspection-eps-connaissances-specialite-2020',
  'annale-concours-inspection-sujet-general-education-formation-2018',
  'annale-concours-orientation-planification-socio-economique-2025',
  'annale-concours-orientation-planification-tests-psychotechniques-2025',
  'annale-concours-orientation-planification-psychologie-education-2025',
  'annale-concours-orientation-planification-politiques-publiques-2025',
  'annale-concours-inspection-sujet-general-education-formation-2023',
  'annale-concours-inspection-sujet-general-education-formation-2022',
  'annale-concours-administration-educative-sciences-education-2025',
  'annale-concours-administration-educative-etude-de-cas-2025',
  'annale-concours-administration-educative-situation-professionnelle-2022',
  'annale-concours-administration-educative-nouveautes-systeme-educatif-2022',
  'annale-examen-professionnel-sciences-education-qualifiant-2023',
  'annale-examen-professionnel-eps-qualifiant-2025',
  'annale-examen-professionnel-eps-qualifiant-2024',
  'annale-examen-professionnel-eps-college-2024',
  'annale-examen-professionnel-eps-qualifiant-2023',
  'annale-examen-professionnel-eps-college-2023',
  'annale-examen-professionnel-eps-qualifiant-decembre-2022',
  'annale-examen-professionnel-eps-college-decembre-2022',
  'annale-examen-professionnel-eps-qualifiant-decembre-2021',
  'annale-examen-professionnel-eps-college-decembre-2021',
  'annale-examen-professionnel-eps-qualifiant-decembre-2020',
  'annale-examen-professionnel-eps-college-decembre-2020',
  'annale-examen-professionnel-eps-qualifiant-septembre-2019',
  'annale-examen-professionnel-eps-college-septembre-2019',
  'annale-examen-professionnel-eps-qualifiant-septembre-2018',
  'annale-examen-professionnel-eps-college-septembre-2018',
  'annale-examen-professionnel-eps-qualifiant-septembre-2015',
  'annale-examen-professionnel-eps-college-septembre-2015',
  'annale-examen-professionnel-eps-qualifiant-septembre-2014',
  'annale-examen-professionnel-eps-college-septembre-2014',
  'annale-examen-professionnel-eps-college-2e-grade-septembre-2014',
  'annale-examen-professionnel-eps-college-2e-grade-septembre-2013',
  'annale-examen-professionnel-eps-college-septembre-2012',
  'annale-concours-professionnel-eps-qualifiant-specialite-2025',
  'annale-concours-professionnel-eps-qualifiant-didactique-2025',
  'annale-crmef-eps-specialite-2015',
  'annale-crmef-eps-specialite-juillet-2014',
  'annale-crmef-eps-specialite-qualifiant-septembre-2013',
  'annale-crmef-eps-specialite-college-septembre-2013',
  'annale-crmef-eps-specialite-qualifiant-juillet-2012',
  'annale-concours-enseignement-eps-specialite-novembre-2020',
  'annale-concours-enseignement-eps-specialite-decembre-2018',
  'annale-concours-enseignement-eps-specialite-janvier-2018',
  'annale-concours-enseignement-eps-specialite-juin-2017',
  'annale-concours-enseignement-eps-specialite-novembre-2016',
  'annale-concours-enseignement-eps-didactique-novembre-2016',
  'annale-concours-enseignement-eps-specialite-novembre-2019',
  'annale-concours-enseignement-eps-didactique-decembre-2021',
  'annale-concours-enseignement-eps-specialite-decembre-2021',
  'annale-concours-enseignement-eps-didactique-novembre-2022',
  'annale-crmef-eps-didactique-octobre-2024',
  'concours-inspection-orientation-administration-maroc',
  'conseil-discipline-conseils-etablissement-incident-eps-maroc',
  'contact',
  'courir-forte-chaleur-point-de-rosee-altitude',
  'cycle-badminton-college-eps-maroc',
  'cycle-badminton-lycee-eps-maroc',
  'cycle-basketball-college-eps-maroc',
  'cycle-basketball-lycee-eps-maroc',
  'cycle-handball-college-eps-maroc',
  'cycle-handball-lycee-eps-maroc',
  'cycle-volleyball-college-eps-maroc',
  'cycle-volleyball-lycee-eps-maroc',
  'cycles-eps-maroc',
  'deplacement-sport-scolaire-ass-frmss-ordre-mission-eps',
  'ebook',
  'ebook-athletisme-performance',
  'ebook-basketball-performance',
  'ebook-football-performance',
  'ebook-preparation-physique-prevention-blessures',
  'ebook-echauffement',
  'ebook-handball-performance',
  'ebook-volleyball-performance',
  'ebooks',
  'espace-membre-ebook',
  'evaluation-eps',
  'faq',
  'formule-karvonen-zones-cardiaques-fc-reserve',
  'generateur-intermittent-hiit-cod',
  'generateur',
  'howto-preparer-bac-eps-maroc',
  'hub-aps-sports-eps-maroc',
  'hub-outils-sport-performance',
  'imc-sportif-masse-grasse-formule-deurenberg',
  'indice-endurance-peronnet-thibault-vma',
  'inspection-pedagogique-notation-avancement-professeur-eps-maroc',
  'intermittent-hiit-changement-direction-cod',
  'mentions-legales',
  'methode-vdot-jack-daniels-calcul-allures',
  'organisation-epreuves-bac-eps-maroc-candidats-libres-officiels',
  'orientations-pedagogiques-allemand-college-2009',
  'orientations-pedagogiques-allemand-lycee-2007',
  'orientations-pedagogiques-anglais-college-2009',
  'orientations-pedagogiques-anglais-lycee-2007',
  'orientations-pedagogiques-arabe-college-2009',
  'orientations-pedagogiques-arabe-lycee-2007',
  'orientations-pedagogiques-arts-appliques-lycee-2007',
  'orientations-pedagogiques-economie-gestion-lycee-2007',
  'orientations-pedagogiques-education-familiale-college-2009',
  'orientations-pedagogiques-education-islamique-college-2009',
  'orientations-pedagogiques-education-islamique-lycee-2007',
  'orientations-pedagogiques-education-musicale-college-2009',
  'orientations-pedagogiques-education-plastique-college-2009',
  'orientations-pedagogiques-eps-2007-2009',
  'orientations-pedagogiques-espagnol-college-2009',
  'orientations-pedagogiques-espagnol-lycee-2007',
  'orientations-pedagogiques-francais-college-2009',
  'orientations-pedagogiques-francais-lycee-2007',
  'orientations-pedagogiques-histoire-geographie-college-2009',
  'orientations-pedagogiques-histoire-geographie-lycee-2007',
  'orientations-pedagogiques-informatique-college-2009',
  'orientations-pedagogiques-informatique-lycee-2007',
  'orientations-pedagogiques-italien-college-2009',
  'orientations-pedagogiques-italien-lycee-2007',
  'orientations-pedagogiques-mathematiques-college-2009',
  'orientations-pedagogiques-mathematiques-lycee-2007',
  'orientations-pedagogiques-philosophie-lycee-2007',
  'orientations-pedagogiques-physique-chimie-college-2009',
  'orientations-pedagogiques-physique-chimie-lycee-2007',
  'orientations-pedagogiques-primaire-2021',
  'orientations-pedagogiques-sciences-ingenieur-lycee-2007',
  'orientations-pedagogiques-svt-college-2009',
  'orientations-pedagogiques-svt-lycee-2007',
  'orientations-pedagogiques-technologie-industrielle-college-2009',
  'orientations-pedagogiques-toutes-matieres',
  'politique-confidentialite',
  'programme-eps-maroc',
  'qa-atd-eps',
  'qa-coefficient-eps-bac-maroc',
  'qa-difference-op-2007-2009',
  'qa-duree-seance-eps',
  'qa-evaluation-eps-bac',
  'qa-volume-horaire-eps-maroc',
  'qcm-150-questions-crmef-eps',
  'qcm-concours-crmef',
  'qcm-didactique-anglais-maroc',
  'qcm-didactique-arabe-maroc',
  'qcm-didactique-economie-gestion-maroc',
  'qcm-didactique-education-islamique-maroc',
  'qcm-didactique-eps-maroc',
  'qcm-didactique-francais-maroc',
  'qcm-didactique-histoire-geographie-maroc',
  'qcm-didactique-informatique-maroc',
  'qcm-didactique-maths-maroc',
  'qcm-didactique-philosophie-maroc',
  'qcm-didactique-physique-chimie-maroc',
  'qcm-didactique-primaire-maroc',
  'qcm-didactique-svt-maroc',
  'qcm-sciences-education-crmef',
  'qcm-specialite-anglais-maroc',
  'qcm-specialite-arabe-maroc',
  'qcm-specialite-economie-gestion-maroc',
  'qcm-specialite-education-islamique-maroc',
  'qcm-specialite-eps-maroc',
  'qcm-specialite-francais-maroc',
  'qcm-specialite-histoire-geographie-maroc',
  'qcm-specialite-informatique-maroc',
  'qcm-specialite-maths-maroc',
  'qcm-specialite-philosophie-maroc',
  'qcm-specialite-physique-chimie-maroc',
  'qcm-specialite-primaire-maroc',
  'qcm-specialite-svt-maroc',
  'reglement-badminton-bwf-arbitrage-eps',
  'reglement-basket-3x3-fiba-arbitrage-eps',
  'reglement-basketball-fiba-gestes-arbitrage-eps',
  'reglement-beach-volley-fivb-arbitrage-eps',
  'reglement-course-fond-1500m-3000m-5000m-marathon-eps',
  'reglement-course-haies-100m-110m-400m-athletisme-eps',
  'reglement-course-relais-4x100m-4x400m-1200m-athletisme-eps',
  'reglement-course-steeple-3000m-2000m-athletisme-eps',
  'reglement-course-vitesse-100m-200m-400m-athletisme-eps',
  'reglement-football-lois-jeu-ifab-arbitrage-eps',
  'reglement-futsal-fifa-arbitrage-eps',
  'reglement-gymnastique-fig-code-pointage-eps',
  'reglement-handball-ihf-gestes-arbitrage-eps',
  'reglement-lancer-poids-athletisme-bac-eps',
  'reglement-lancers-disque-javelot-marteau-athletisme-eps',
  'reglement-rugby-world-rugby-arbitrage-eps',
  'reglement-saut-hauteur-perche-athletisme-eps',
  'reglement-saut-longueur-triple-saut-athletisme-eps',
  'reglement-tennis-de-table-ittf-arbitrage-eps',
  'reglement-volleyball-fivb-gestes-arbitrage-eps',
  'reserve-vitesse-anaerobie-asr-sports-co',
  'responsabilite-civile-penale-professeur-eps-maroc',
  'ressources-atd',
  'securite-eps',
  'table-de-marque-badminton-eps',
  'table-de-marque-basketball-eps',
  'table-de-marque-futsal-football-eps',
  'table-de-marque-handball-eps',
  'table-de-marque-rugby-scolaire-eps',
  'table-de-marque-volleyball-eps',
  'tables-de-marque-eps',
  'vma-differencier-course-duree-eps',
  'widget-vma',
  'bande-son-vameval-luc-leger',
  'convertisseur-allure-vitesse-course',
  'chronometre-minuteur-eps',
  'tirage-au-sort-equipes',
  'test-ruffier-dickson-calcul',
  'calculateur-1rm-force-maximale',
  'textes-officiels-eps-sport-scolaire-maroc',
  'ar-dawriya-036x21-ifaa-tarbiya-badaniya',
  'ar-murasala-3065-26-rawaiz-qudurat-badaniya-massar',
  'ar-modakira-074x21-jamiyat-riyadiya-madrasiya',
  'ar-modakira-088x26-riyada-madrasiya-2026-2027',
  'ar-modakira-089x25-taatir-hisas-tarbiya-badaniya',
  'ar-modakira-097x25-riyada-madrasiya-2025-2026',
  'ar-ittifaqiya-itar-riyada-wa-dirasa-2018',
  'ar-tasrih-hadita-damane-madrasi',
  'ar-minah-tamayoz-riyadi-dirasi-frmss',
  'ar-murasala-1023-23-irtiqa-riyada-madrasiya',
  'ar-murasala-2063-26-marakiz-riyadiya-ibtidai',
  'ar-murasala-2115-24-masalik-riyada-wa-dirasa',
  'ar-murasala-22-165-tamin-riyada-madrasiya',
  'ar-murasala-2311-26-aqsam-amal-riyadi',
  'ar-modakira-011x24-minassa-hawadit-madrasiya',
  'ar-modakira-063x21-taqwim-riyada-wa-dirasa',
  'ar-modakira-080x22-binyat-tarbiya-wa-riyada',
  'ar-modakira-100x23-anshita-itiyadiya-ibtidai',
  'ar-qarar-297-25-nidam-assassi-jamiyat-riyadiya',
  'ar-manshour-13-2022-hisab-sanawi-jamiyat',
  'ar-dahir-1-58-376-haq-taasis-jamiyat',
  'ar-frmss-dawriya-01-23-mustasharin-taqniyin',
  'ar-dalil-jamiyat-riyadiya-madrasiya-2017',
  'ar-murasala-0228-21-tahyiat-malaib-riyadiya',
  'ar-murasala-0506-22-jamiyat-riyadiya-crmef',
  'ar-murasala-4223-24-jamiyat-riyadiya-massar',
  'ar-qaimat-adawat-tarbiya-badaniya-2026',
  'ar-modakira-026x25-ittifaqiyat-malaib-riyadiya',
  'ar-masatir-tasrih-taasis-jamiya',
  'ar-muqarrar-047-26-tanzim-sana-dirasiya-2026-2027',
  'ar-crmef-2026-itar-marjii-didactique-eps',
  'ar-crmef-2026-dalil-murashah-shafawi',
  'ar-crmef-2026-wasf-ikhtibarat-shafawiya-eps',
  'ar-crmef-2026-itar-marjii-ulum-tarbiya',
  'ar-crmef-2026-itar-marjii-takhassus-eps',
  'ar-raiz-mihani-amthila-wadaiyat',
  'ar-crmef-baramij-rasmiya-mubarat-eps-2024',
  'ar-qanoun-59-21-taalim-madrasi',
  'ar-qanoun-itar-51-17-manzumat-tarbiya',
  'cours-didactique-eps-pdf',
  'cycle-course-de-duree-eps-college-lycee-pdf',
  'feuille-de-match-basketball-pdf',
  'feuille-de-match-futsal-pdf',
  'feuille-de-match-handball-pdf',
  'feuille-de-match-volleyball-pdf',
  'feuilles-de-match-frmss-sport-scolaire-pdf',
  'connexion',
  'mon-espace',
  'modele-fiche-de-seance-eps-pdf',
  'cahiers-eps-maroc-pdf',
  'ar-dars-tashri-madrasi-najjari-ens-fes',
  'ar-mojazoat-tashri-madrasi-fadeep',
  'fiche-releve-vameval-luc-leger-pdf',
  'ar-qanoun-30-09-tarbiya-badaniya-riyada',
  'guide-projet-pedagogique-eps-ass-pdf'
]);

const LEGACY_REDIRECTS = new Map([
  ['/index', '/'],
  ['/index.html', '/'],
  ['/hub-tables-de-marque', '/tables-de-marque-eps.html'],
  ['/hub-tables-de-marque.html', '/tables-de-marque-eps.html'],
  ['/article-bareme-eps-bac-maroc', '/qa-coefficient-eps-bac-maroc.html'],
  ['/article-bareme-eps-bac-maroc.html', '/qa-coefficient-eps-bac-maroc.html'],
  ['/concours-eps-maroc', '/concours.html'],
  ['/concours-eps-maroc.html', '/concours.html'],
  ['/article-op', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/article-op.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/article-concours', '/concours.html'],
  ['/article-concours.html', '/concours.html'],
  ['/article-oral-crmef-eps', '/concours.html'],
  ['/article-oral-crmef-eps.html', '/concours.html'],
  ['/alternative-gratuite-generateur-eps-maroc', '/comparatif-generateur-eps-gratuit-maroc.html'],
  ['/alternative-gratuite-generateur-eps-maroc.html', '/comparatif-generateur-eps-gratuit-maroc.html'],
  ['/qa-fiche-seance-eps', '/article-structure-seance.html'],
  ['/qa-fiche-seance-eps.html', '/article-structure-seance.html'],
  ['/qa-situation-apprentissage-eps', '/article-structure-seance.html'],
  ['/qa-situation-apprentissage-eps.html', '/article-structure-seance.html'],
  ['/article-séance', '/article-structure-seance.html'],
  ['/article-séance.html', '/article-structure-seance.html'],
  ['/article-seance', '/article-structure-seance.html'],
  ['/article-seance.html', '/article-structure-seance.html'],
  ['/article-structure-seance', '/article-structure-seance.html'],
  ['/orientations-pédagogiques-eps-2007-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pédagogiques-eps-2007-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-2007-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-2007-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-eps-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-eps-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-septembre-2007-et-2009', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/orientations-pedagogiques-septembre-2007-et-2009.html', '/orientations-pedagogiques-eps-2007-2009.html'],
  ['/bibliothèque-numérique-eps', '/bibliotheque-numerique-eps.html'],
  ['/bibliothèque-numérique-eps.html', '/bibliotheque-numerique-eps.html'],
  ['/bibliotheque-numerique-', '/bibliotheque-numerique-eps.html'],
  ['/bibliotheque-numerique', '/bibliotheque-numerique-eps.html'],
  ['/article-cours', '/bibliotheque-numerique-eps.html'],
  ['/article-cours.html', '/bibliotheque-numerique-eps.html'],
  ['/article-arbitrage-volleyball', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-arbitrage-volleyball.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-gestes-arbitres-volleyball', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/article-gestes-arbitres-volleyball.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/volleyball-eps-reglement-cycles-2bac', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/volleyball-eps-reglement-cycles-2bac.html', '/reglement-volleyball-fivb-gestes-arbitrage-eps.html'],
  ['/ar-calculateur-zones-cardiaques-karvonen', '/calculateur-frequence-cardiaque-karvonen.html'],
  ['/ar-calculateur-zones-cardiaques-karvonen.html', '/calculateur-frequence-cardiaque-karvonen.html'],
  ['/en-heart-rate-zones-karvonen-calculator', '/calculateur-frequence-cardiaque-karvonen.html'],
  ['/en-heart-rate-zones-karvonen-calculator.html', '/calculateur-frequence-cardiaque-karvonen.html']
]);

const TOOL_QUERY_PARAMS = new Set(['aps', 'tab', 'niveau', 'level', 'vma', 'type', 'sexe', 'mode']);
const TRACKING_QUERY_PARAMS = new Set([
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id',
  'fbclid', 'gclid', 'srsltid', 'mc_cid', 'mc_eid', '_gl'
]);

function getRedirectTarget(url) {
  const host = url.hostname.toLowerCase();

  if (
    host === 'vmacalculateur.com' ||
    host === 'www.vmacalculateur.com' ||
    host === 'mascalculator.com' ||
    host === 'www.mascalculator.com'
  ) {
    return 'https://profeps.ma/calculateur-vma.html';
  }

  const rawPath = url.pathname;
  if (rawPath.startsWith('/api/')) {
    if (host === 'www.profeps.ma') {
      return `https://profeps.ma${rawPath}${url.search}`;
    }
    return null;
  }

  let decodedPath = rawPath;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    decodedPath = rawPath;
  }

  const normalizedRaw = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  const normalizedDecoded = decodedPath.length > 1 && decodedPath.endsWith('/') ? decodedPath.slice(0, -1) : decodedPath;

  let canonicalPath =
    LEGACY_REDIRECTS.get(normalizedRaw) ||
    LEGACY_REDIRECTS.get(normalizedDecoded) ||
    LEGACY_REDIRECTS.get(normalizedDecoded.toLowerCase()) ||
    normalizedRaw;

  // Canonicalize Cloudflare Pretty URLs (/<slug> or /<slug>/) -> /<slug>.html
  if (canonicalPath === normalizedRaw && !canonicalPath.includes('.') && canonicalPath.length > 1 && !canonicalPath.slice(1).includes('/')) {
    const slug = canonicalPath.slice(1);
    if (VALID_HTML_SLUGS.has(slug)) {
      canonicalPath = `/${slug}.html`;
    } else if (VALID_HTML_SLUGS.has(slug.toLowerCase())) {
      canonicalPath = `/${slug.toLowerCase()}.html`;
    }
  }

  let hashFragment = '';
  let nextSearch = url.search;
  const isHtmlOrHome = canonicalPath === '/' || canonicalPath.endsWith('.html');

  if (isHtmlOrHome && url.search) {
    const remainingParams = new URLSearchParams();
    const hashParts = [];
    let modifiedQuery = false;

    for (const [key, value] of url.searchParams.entries()) {
      const lowerKey = key.toLowerCase();
      if (TOOL_QUERY_PARAMS.has(lowerKey)) {
        hashParts.push(`${encodeURIComponent(lowerKey)}=${encodeURIComponent(value)}`);
        modifiedQuery = true;
      } else if (TRACKING_QUERY_PARAMS.has(lowerKey)) {
        modifiedQuery = true;
      } else {
        remainingParams.append(key, value);
      }
    }

    if (modifiedQuery) {
      const remStr = remainingParams.toString();
      nextSearch = remStr ? `?${remStr}` : '';
      if (hashParts.length > 0) {
        hashFragment = `#${hashParts.join('&')}`;
      }
    }
  }

  const targetOrigin = host === 'www.profeps.ma' ? 'https://profeps.ma' : url.origin;
  const hostChanged = host === 'www.profeps.ma';
  const pathChanged = canonicalPath !== rawPath;
  const queryChanged = nextSearch !== url.search || hashFragment !== '';

  if (hostChanged || pathChanged || queryChanged) {
    return `${targetOrigin}${canonicalPath}${nextSearch}${hashFragment}`;
  }

  return null;
}

function checkApiRateLimit(request) {
  const now = Date.now();
  const forwarded = request.headers.get('x-forwarded-for');
  const clientIp =
    request.headers.get('cf-connecting-ip') ||
    (forwarded ? forwarded.split(',')[0].trim() : null) ||
    'unknown';

  if (rateLimitMap.size > 2000) {
    for (const [ip, entry] of rateLimitMap.entries()) {
      if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
        rateLimitMap.delete(ip);
      }
    }
  }

  const entry = rateLimitMap.get(clientIp);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(clientIp, { count: 1, start: now });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function applyResponseHeaders(response, pathname) {
  const headers = new Headers(response.headers);

  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-XSS-Protection', '1; mode=block');
  headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  if (pathname.includes('widget-vma.html')) {
    headers.delete('X-Frame-Options');
  } else {
    headers.set('X-Frame-Options', 'SAMEORIGIN');
  }

  if (!pathname.startsWith('/api/')) {
    if (/\.(png|jpg|jpeg|gif|svg|webp|ico|woff2?)$/i.test(pathname)) {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
    } else if (/\.pdf$/i.test(pathname)) {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
      headers.set('X-Robots-Tag', 'noindex, follow');
      headers.delete('Link');
    } else if (pathname === '/' || /\.(html|css|js)$/i.test(pathname)) {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  if (url.pathname.startsWith('/_protected/') || url.pathname === '/_protected') {
    return new Response('Accès interdit.', { status: 403 });
  }

  const redirectTarget = getRedirectTarget(url);
  if (redirectTarget) {
    return Response.redirect(redirectTarget, 301);
  }

  if (url.pathname.startsWith('/api/')) {
    const origin = request.headers.get('origin');
    if (origin && !isAllowedOrigin(origin)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Origine non autorisée par la politique CORS' }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        }
      );
    }

    if (
      request.method !== 'OPTIONS' &&
      url.pathname !== '/api/health' &&
      checkApiRateLimit(request)
    ) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Trop de requêtes simultanées. Veuillez patienter quelques secondes avant de relancer la génération.'
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Retry-After': '60'
          }
        }
      );
    }
  }

  let response = await context.next();

  // Cloudflare Pages Pretty URLs returns 308 /slug for requests to /slug.html.
  // Because this middleware canonicalizes /slug -> /slug.html (301), serving /slug
  // via env.ASSETS.fetch prevents an infinite 308 <-> 301 redirect loop while
  // keeping canonical .html URLs returning HTTP 200 directly.
  if (
    url.pathname.endsWith('.html') &&
    (response.status === 308 || response.status === 301) &&
    context.env &&
    context.env.ASSETS
  ) {
    const rawLoc = response.headers.get('location');
    if (rawLoc) {
      try {
        const locPath = new URL(rawLoc, url.origin).pathname;
        const slugPath = url.pathname.slice(0, -5);
        if (locPath === slugPath && slugPath.length > 1) {
          const assetUrl = new URL(url.href);
          assetUrl.pathname = slugPath;
          const assetReq = new Request(assetUrl.toString(), {
            method: request.method === 'HEAD' ? 'HEAD' : 'GET',
            headers: request.headers,
            redirect: 'manual'
          });
          const assetRes = await context.env.ASSETS.fetch(assetReq);
          if (assetRes && ((assetRes.status >= 200 && assetRes.status < 300) || assetRes.status === 304)) {
            response = assetRes;
          }
        }
      } catch {
        // Ignore malformed Location URL
      }
    }
  }

  return applyResponseHeaders(response, url.pathname);
}
