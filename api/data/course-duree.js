/**
 * Course de durée : 4 cycles de 12 séances (débutant, moyen, avancé, expert)
 * et fiches S3 à S11, d'après « Course_de_duree_4_cycles_12_seances.pdf » (ProfEPS).
 * S1, S2 et S12 (tests) restent gérées par le moteur commun (situations_fiches.js).
 */

const S1 = "Test d'observation - Situation de référence : Course de 1000m (garçons) / 600m (filles) pour mesurer le temps de base et observer la gestion spontanée de l'effort.";
const S2 = "Test Navette (Luc Léger) pour déterminer la VMA et constituer les groupes physiologiques. Partie théorique : analyse des résultats, explication des zones d'entraînement (Capacité vs Puissance) et remise des fiches de suivi.";
const S12 = "Test bilan - Évaluation finale : Course de 1000m (garçons) / 600m (filles) pour mesurer le temps de passage et observer la gestion de l'effort.";

const SEQ = {
    1: { nom: 'Séquence 1', titre: 'Capacité aérobie', texte: 'Courir de plus en plus longtemps, puis un peu plus vite, à allure régulière et sous le contrôle de la respiration.', bg: '#E3F4EF' },
    2: { nom: 'Séquence 2', titre: 'Puissance aérobie', texte: 'Répéter des efforts proches de la VMA sans perdre de vitesse, puis transférer cette allure sur la distance de S12.', bg: '#FDE9DF' }
};

const ACQ_PROC = 'tenir une allure en % de VMA, répéter un effort sans ralentir.';
const ACQ_CONC = 'VMA, capacité et puissance aérobie, récupération.';
const ACQ_COMP = 'observer, chronométrer, encourager, respecter son contrat.';

// Séances : c = continue, b = blocs, i = fractionné, m = 100 m (débutant S10), t = test d'allure S11
const LEVELS = {
    debutant: {
        label: 'Débutant', cadre: '',
        objectif: "Courir 15 min sans s'arrêter à une allure choisie, puis répéter des efforts courts proches de sa VMA pour mieux gérer le 1000 m (G) / 600 m (F).",
        profil: 'Marche souvent, part trop vite, connaît mal ses sensations. VMA indicative : moins de 11,5 km/h (G), moins de 9,5 km/h (F).',
        comp: ACQ_COMP, tol: '10\u00a0%', duree: [15, 35, 5], rtype: 'marche', s11: { pct: '95 % (G) / 100 % (F)', rec: 5 },
        seances: {
            3: { k: 'b', n: 3, d: 5, p: 70, r: 1, vol: "15 min d'effort", rec: '1 min de marche', cx: '30 s' },
            4: { k: 'b', n: 2, d: 8, p: 70, r: 2, vol: "16 min d'effort", rec: '2 min de marche', cx: '1 min' },
            5: { k: 'c', d: 12, p: 70, vol: "12 min d'effort" },
            6: { k: 'c', d: 15, p: 70, vol: "15 min d'effort" },
            7: { k: 'i', s: 2, n: 6, d: '30 s', p: 90, r: '30 s', vol: "6 min d'effort" },
            8: { k: 'i', s: 2, n: 5, d: '45 s', p: 95, r: '45 s', vol: "7 min 30 d'effort" },
            9: { k: 'i', s: 2, n: 8, d: '30 s', p: 100, r: '30 s', vol: "8 min d'effort" },
            10: { k: 'm', s: 2, n: 6, p: 105, vol: "1200 m d'effort" }
        }
    },
    moyen: {
        label: 'Moyen', cadre: '',
        objectif: 'Tenir 20 à 25 min à allure régulière, puis soutenir sa VMA en fractionné court et moyen pour améliorer son temps de S1.',
        profil: 'Court 12 à 15 min sans marcher, mais avec une allure irrégulière. VMA indicative : 11,5 à 13,5 km/h (G), 9,5 à 11 km/h (F).',
        comp: ACQ_COMP, tol: '5\u00a0%', duree: [15, 35, 5], rtype: 'trot lent', s11: { pct: '100 % (G) / 105 % (F)', rec: 5 },
        seances: {
            3: { k: 'c', d: 20, p: 65, vol: "20 min d'effort" },
            4: { k: 'c', d: 25, p: 65, vol: "25 min d'effort" },
            5: { k: 'b', n: 2, d: 12, p: 75, r: 2, vol: "24 min d'effort", rec: '2 min de marche', cx: '1 min' },
            6: { k: 'c', d: 20, p: 75, vol: "20 min d'effort" },
            7: { k: 'i', s: 2, n: 8, d: '30 s', p: 100, r: '30 s', vol: "8 min d'effort" },
            8: { k: 'i', s: 2, n: 6, d: '45 s', p: 100, r: '45 s', vol: "9 min d'effort" },
            9: { k: 'i', s: 1, n: 5, d: '2 min', p: 95, r: '2 min', vol: "10 min d'effort" },
            10: { k: 'i', s: 2, n: 10, d: '30 s', p: 105, r: '30 s', vol: "10 min d'effort" }
        }
    },
    avance: {
        label: 'Avancé', cadre: 'EPS (bons coureurs) et ASS',
        objectif: "Courir 30 min en aisance puis 20 min à 80 % de VMA, et accumuler 12 à 15 min d'effort proche de la VMA pour réaliser un projet de temps en S12.",
        profil: 'Court 25 min et plus, tient une allure, connaît sa VMA. VMA indicative : 13,5 à 16 km/h (G), 11 à 13,5 km/h (F).',
        comp: ACQ_COMP, tol: '3\u00a0%', duree: [15, 35, 5], rtype: 'trot lent', s11: { pct: '100 % (G) / 105 % (F)', rec: 5 },
        seances: {
            3: { k: 'c', d: 30, p: 60, vol: "30 min d'effort" },
            4: { k: 'c', d: 30, p: 70, vol: "30 min d'effort" },
            5: { k: 'c', d: 25, p: 75, vol: "25 min d'effort" },
            6: { k: 'c', d: 20, p: 80, vol: "20 min d'effort" },
            7: { k: 'i', s: 2, n: 10, d: '30 s', p: 105, r: '30 s', vol: "10 min d'effort" },
            8: { k: 'i', s: 1, n: 6, d: '2 min', p: 100, r: '2 min', vol: "12 min d'effort" },
            9: { k: 'i', s: 1, n: 5, d: '3 min', p: 95, r: '2 min 30', vol: "15 min d'effort" },
            10: { k: 'i', s: 3, n: 8, d: '30 s', p: 105, r: '30 s', vol: "12 min d'effort" }
        }
    },
    elite: {
        label: 'Expert', cadre: 'Élite scolaire (ASS) et clubs',
        objectif: "Consolider le volume à 65-75 % de VMA, tenir 85 % de VMA, puis cumuler 10 à 18 min d'effort entre 95 et 110 % de VMA avant l'objectif de S12.",
        profil: 'Coureur licencié ou sélectionné ASS, déjà entraîné plusieurs fois par semaine. VMA indicative : plus de 16 km/h (G), plus de 13,5 km/h (F).',
        comp: 'assiduité, hygiène de vie, écoute des signes de fatigue.', tol: '2 à 3\u00a0%', duree: [20, 55, 10], rtype: 'trot lent', s11: { pct: '105 % (G) / 110 % (F)', rec: 6 },
        bilanNote: "Les 12 séances sont les séances clés : à intégrer dans la semaine d'entraînement, avec 48 h au moins entre deux séances de puissance et des footings faciles entre elles.",
        seances: {
            3: { k: 'c', d: 45, p: 65, vol: "45 min d'effort" },
            4: { k: 'c', d: 50, p: 70, vol: "50 min d'effort" },
            5: { k: 'c', d: 40, p: 75, vol: "40 min d'effort" },
            6: { k: 'b', n: 2, d: 12, p: 85, r: 3, vol: "24 min d'effort", rec: '3 min de marche', cx: '1 min 30' },
            7: { k: 'i', s: 3, n: 10, d: '30 s', p: 105, r: '30 s', vol: "15 min d'effort", rt: 'trot' },
            8: { k: 'i', s: 1, n: 6, d: '3 min', p: 95, r: '2 min', vol: "18 min d'effort", rt: 'trot' },
            9: { k: 'i', s: 1, n: 10, d: '1 min', p: 110, r: '2 min', vol: "10 min d'effort" },
            10: { k: 'i', s: 1, n: 5, d: '3 min', p: 100, r: '3 min', vol: "15 min d'effort" }
        }
    }
};

const levelOf = (key) => LEVELS[key] || LEVELS.moyen;

// ---------- Textes dérivés (mêmes formulations que le PDF) ----------
const objectifTxt = (L, num) => {
    if (num === 11) return "2 × 500 m (G) / 300 m (F) à l'allure cible de S12";
    const s = L.seances[num];
    if (s.k === 'c') return `Courir ${s.d} min à ${s.p} % de VMA`;
    if (s.k === 'b') return `Courir ${s.n} × ${s.d} min à ${s.p} % de VMA`;
    if (s.k === 'm') return `${s.s} séries de ${s.n} × 100 m à ${s.p} % de VMA`;
    if (s.s > 1) return `${s.s} séries de ${s.n} × ${s.d} à ${s.p} % de VMA / ${s.r} de récupération`;
    return `${s.n} × ${s.d} à ${s.p} % de VMA`;
};

const recupTxt = (L, num) => {
    if (num === 11) return `${L.s11.rec} min de marche puis trot`;
    const s = L.seances[num];
    if (s.k === 'c') return 'Sans pause';
    if (s.k === 'b') return s.rec;
    if (s.k === 'm') return 'Retour marché (≈ 1 min), 3 min entre séries';
    const rt = s.rt || L.rtype;
    return s.s > 1 ? `${s.r} de ${rt}, 3 min entre séries` : `${s.r} de ${rt}`;
};

const cycleRow = (L, num) => {
    if (num === 11) return { num, seq: 2, objectif: objectifTxt(L, 11), volume: '1000 m (G) / 600 m (F)', intensite: L.s11.pct, recup: recupTxt(L, 11) };
    const s = L.seances[num];
    return { num, seq: num <= 6 ? 1 : 2, objectif: objectifTxt(L, num), volume: s.vol, intensite: `${s.p} % VMA`, recup: recupTxt(L, num) };
};

/** Numéros d'origine (1 à 12) retenus pour un cycle de nb séances : S1, S2, S6, S11, S12 toujours (tests et bilans de séquence) ; le reste est prélevé régulièrement dans chaque séquence. */
const sample = (pool, k) => Array.from({ length: k }, (_, i) => pool[Math.floor(i * pool.length / k)]);
const planSeances = (nb) => {
    const k = Math.max(0, nb - 5);
    const k1 = Math.round(k * 3 / 7);
    return [1, 2, ...sample([3, 4, 5], k1), 6, ...sample([7, 8, 9, 10], k - k1), 11, 12];
};
// self-check : 12 séances = le cycle complet du PDF, S6 et S11 présentes quel que soit nb
console.assert(planSeances(12).join() === '1,2,3,4,5,6,7,8,9,10,11,12', 'planSeances(12)');
[6, 8, 10, 14, 16].forEach((n) => console.assert(planSeances(n).length === n && planSeances(n).includes(6) && planSeances(n)[n - 2] === 11, `planSeances(${n})`));

const objectifsCycle = (levelKey, nb) => {
    const L = levelOf(levelKey);
    return planSeances(nb).map((num) => (num === 1 ? S1 : num === 2 ? S2 : num === 12 ? S12 : objectifTxt(L, num)));
};

// ---------- Fiche de séance ----------
const consigneParole = (p) => {
    if (p <= 65) return '« Tu dois pouvoir parler en phrases complètes. »';
    if (p <= 70) return '« Tu dois pouvoir parler en phrases. »';
    if (p <= 75) return '« Tu peux dire une phrase courte. »';
    if (p <= 80) return '« Tu ne dis plus que quelques mots, sans être essoufflé au point de ralentir. »';
    return '« Effort soutenu mais stable : la dernière minute ressemble à la première. »';
};

const ORGA_GROUPES = "Tous les élèves courent, en binômes de même VMA : l'un règle l'allure, l'autre contrôle les repères, et on change à mi-séance. Les dispensés chronomètrent et annoncent les temps.";
const ORGA_GROUPES_EXPERT = "Groupes d'allure de 4 à 6 ; relais en tête toutes les 2 à 3 min ou à chaque répétition ; temps relevés par l'entraîneur ou un athlète.";
const FORMULE = 'Vitesse cible = VMA × % de la séance. Distance (m) = vitesse cible × durée en secondes ÷ 3,6.';
const FORMULE_TOUR = 'Temps par tour (s) = longueur du tour × 3,6 ÷ vitesse cible. Longueur du tour : _______ m.';
const NOTE_LENT = "Au-dessous d'environ 7 km/h, courir lentement devient peu naturel : l'élève trottine et alterne au besoin avec la marche rapide, sans s'arrêter.";
const SUIVI = 'Fiche de suivi : temps ou repères tenus, effort ressenti de 0 à 10';

const ficheData = (levelKey, num) => {
    const key = LEVELS[levelKey] ? levelKey : 'moyen';
    const L = LEVELS[key];
    if (num < 3 || num > 11) return null;
    const groupes = key === 'elite' ? ORGA_GROUPES_EXPERT : ORGA_GROUPES;
    const miseEnTrainC = 'Course lente 5 min, mobilité articulaire, montées de genoux, talons-fesses, 2 lignes droites progressives.';
    const miseEnTrainI = "Course lente 6 à 8 min, gammes (genoux, talons, foulées bondissantes légères), 3 lignes droites progressives jusqu'à l'allure du jour.";
    const finaleBase = 'Marche et respiration ample, étirements légers, boire';
    const out = { num, seq: num <= 6 ? 1 : 2, objectif: objectifTxt(L, num), duree: L.duree, materiel: 'Plots, chronomètres, sifflet, fiches de suivi' };

    if (num === 11) {
        Object.assign(out, {
            miseEnTrain: miseEnTrainI,
            orga: 'Piste mesurée, plots tous les 100 m, chronomètres. Vagues de 6 à 8 coureurs de même projet ; la vague qui récupère observe et note les temps aux 100 m de la vague qui court.',
            deroulement: `Chaque élève part de son temps de S1 et du tableau pour annoncer son temps cible. Il court 2 fois la moitié de la distance de S12 (500 m G / 300 m F) à cette allure, avec ${L.s11.rec} min de récupération (marche puis trot). Il fixe ensuite son projet définitif pour S12.`,
            recuperation: `${L.s11.rec} min de marche puis trot.`,
            consignes: ['« Annonce ton temps avant de partir. »', '« Deux fois le même temps, pas deux fois le plus vite. »', '« Garde ton accélération finale pour S12. »'],
            simplifier: 'Une seule répétition, allure libre mais annoncée.',
            complexifier: 'Deuxième répétition 2 à 3 s plus rapide que la première.',
            but: "Valider l'allure du projet de S12",
            cr: ['Départ contrôlé sur les 100 premiers mètres', 'Allure régulière entre les plots', 'Posture maintenue en fin de course'],
            cs: [`Écart au temps annoncé inférieur à ${L.tol}`, "Moins de 5 s d'écart entre les deux courses", 'Projet de S12 écrit sur la fiche de suivi'],
            finale: [finaleBase, '<b>Bilan de séquence :</b> chacun compare ses résultats à ceux de S1 sur sa fiche de suivi'],
            tableau: { cols: [`Vitesse cible (${L.s11.pct})`, 'Temps par répétition', 'Distance totale', 'Temps par tour'], formule: `Vitesse cible = VMA × % de la séance. Temps de la répétition (s) = distance × 3,6 ÷ vitesse cible. ${FORMULE_TOUR}` }
        });
        return out;
    }

    const s = L.seances[num];
    if (s.k === 'c' || s.k === 'b') {
        const blocs = s.k === 'b';
        const lent = key === 'debutant' || (key === 'moyen' && s.p <= 65);
        Object.assign(out, {
            miseEnTrain: miseEnTrainC,
            orga: `Piste ou boucle de 200 m, un plot tous les 50 m, chronomètre. Groupes de VMA issus de S2. ${groupes}`,
            deroulement: (blocs
                ? `Départ échelonné par groupe. ${s.n} blocs de ${s.d} min, séparés par ${s.r} min de marche, à ${s.p} % de VMA.`
                : `Départ échelonné par groupe. Course continue de ${s.d} min, à ${s.p} % de VMA.`)
                + ' À chaque passage aux 200 m, le coureur compare son temps au temps cible du tableau. À mi-course, test de la parole.',
            recuperation: blocs ? `${s.rec}.` : 'Sans pause.',
            consignes: [consigneParole(s.p), '« Ne pars pas plus vite que ton temps cible. »', "« Si tu t'essouffles, ralentis, mais ne t'arrête pas. »"],
            simplifier: blocs ? `${s.d - 2} min par bloc, même allure.` : `${s.d - 3} min, même allure.`,
            complexifier: blocs ? `Récupération réduite à ${s.cx}.` : `${s.d} min avec les 3 dernières à +5 % de VMA.`,
            but: blocs ? `Terminer les ${s.n} blocs à la même allure` : `Courir ${s.d} min sans s'arrêter, à son allure`,
            cr: ['Allure stable du premier au dernier tour', "Buste droit, regard à l'horizon, épaules relâchées", 'Respiration ample et régulière'],
            cs: [blocs ? `${s.n} blocs courus sans marcher` : 'Durée courue sans marcher', `Écart aux temps cibles inférieur à ${L.tol}`, s.p >= 80 ? 'Aucun ralentissement dans le dernier tiers' : 'Test de la parole validé par le partenaire'],
            finale: [finaleBase, num === 6 ? '<b>Bilan de séquence :</b> chacun compare ses résultats à ceux de S3 sur sa fiche de suivi' : SUIVI],
            tableau: { cols: [`Vitesse cible (${s.p} %)`, ...(blocs ? ['Distance par bloc'] : []), 'Distance totale', 'Temps par tour'], formule: `${FORMULE} ${FORMULE_TOUR}`, note: lent ? NOTE_LENT : '' }
        });
        return out;
    }

    // Séquence 2 : fractionné
    const marche = key === 'debutant';
    const rt = s.rt || L.rtype;
    const commun = {
        miseEnTrain: miseEnTrainI,
        consignes: ['« La première répétition doit te paraître facile. »', '« Atteins ton plot au signal, ni avant, ni après. »', marche ? '« Marche pendant la récupération, ne t\'assieds pas. »' : '« Continue à trotter pendant la récupération. »'],
        but: 'Garder la même vitesse sur toutes les répétitions',
        cr: ['Accélération progressive sur les premiers mètres', 'Foulée relâchée, appuis sous le bassin, bras actifs', "Récupération active, sans s'asseoir"],
        cs: [marche ? 'Repère atteint sur au moins 8 répétitions sur 10' : 'Repère atteint sur toutes les répétitions', 'Dernière répétition aussi rapide que la première', 'Série terminée sans abandon'],
        finale: [finaleBase, SUIVI]
    };
    const stop = " Le coureur s'arrête s'il manque son repère deux fois de suite, et reprend au groupe inférieur.";
    if (s.k === 'm') {
        Object.assign(out, commun, {
            orga: `Ligne droite de 100 m balisée, départ par vagues de VMA proche. Groupes de VMA issus de S2. ${groupes}`,
            deroulement: `${s.s} séries de ${s.n} répétitions de 100 m à ${s.p} % de VMA, dans le temps du tableau ; retour au départ en marchant ; 3 min de marche entre les séries.${stop}`,
            recuperation: 'Retour marché (≈ 1 min), 3 min entre séries.',
            simplifier: `${Math.max(4, s.n - 2)} répétitions par série.`,
            complexifier: 'Ajouter 1 répétition par série, sans augmenter la vitesse.',
            tableau: { cols: [`Vitesse cible (${s.p} %)`, 'Temps par 100 m', 'Distance totale', 'Temps par tour'], formule: `Vitesse cible = VMA × % de la séance. Temps sur 100 m (s) = 360 ÷ vitesse cible. ${FORMULE_TOUR}` }
        });
        return out;
    }
    const court = /s$/.test(s.d) || s.d === '1 min';
    const series = s.s > 1;
    Object.assign(out, commun, {
        orga: (court
            ? "Couloirs balisés : pour chaque groupe, un plot de départ et un plot d'arrivée à la distance du tableau. Sifflet ou bande sonore."
            : 'Piste de 200 m, un plot tous les 50 m, chronomètre.') + ` Groupes de VMA issus de S2. ${groupes}`,
        deroulement: (series
            ? `${s.s} séries de ${s.n} répétitions de ${s.d} à ${s.p} % de VMA ; récupération de ${s.r} (${rt}) ; 3 min de marche entre les séries.`
            : `${s.n} répétitions de ${s.d} à ${s.p} % de VMA ; récupération de ${s.r} (${rt}).`) + stop,
        recuperation: series ? `${s.r} de ${rt}, 3 min entre séries.` : `${s.r} de ${rt}.`,
        simplifier: series ? `${Math.max(4, s.n - 2)} répétitions par série.` : `${Math.max(4, s.n - 2)} répétitions.`,
        complexifier: series ? 'Ajouter 1 répétition par série, sans augmenter la vitesse.' : 'Ajouter 1 répétition, sans augmenter la vitesse.',
        tableau: { cols: [`Vitesse cible (${s.p} %)`, 'Distance par répétition', 'Distance totale', 'Temps par tour'], formule: `${FORMULE} ${FORMULE_TOUR}` }
    });
    return out;
};

// ---------- Rendu HTML (styles en ligne : lecteur, PDF et Word) ----------
const C = { primary: '#3347D6', deep: '#2434A8', light: '#EAF0FF', soft: '#F8FAFC', ink: '#0E1633', head: '#1E293B' };
const td = (s) => `border:1px solid #000;padding:4px 6px;${s || ''}`;

const renumber = (txt, nb) => String(txt).replace(/\bS12\b/g, `S${nb}`);

/** Page 1 : projet de cycle course de durée. ctx = { niveau, levelKey, nb, oti, otc, sitRef, groupeAPS, nomProf, etablissement, anneeScolaire, isCollege } */
const projetHtml = (ctx) => {
    const L = levelOf(ctx.levelKey);
    const plan = planSeances(ctx.nb);
    const nb = ctx.nb;
    const lastSeq1 = plan.reduce((acc, num, i) => (num >= 3 && num <= 6 ? i + 1 : acc), 0);
    const s11 = plan.indexOf(11) + 1;
    const groups = [];
    plan.forEach((num, i) => {
        const g = num <= 2 ? 'diag' : num === 12 ? 'term' : `seq${num <= 6 ? 1 : 2}`;
        if (!groups.length || groups[groups.length - 1].g !== g) groups.push({ g, items: [] });
        groups[groups.length - 1].items.push({ num, idx: i + 1 });
    });
    const label = { diag: ['Évaluation diagnostique et théorie', C.soft], term: ['Évaluation terminale', C.soft], seq1: [`${SEQ[1].nom}<br>${SEQ[1].titre}`, SEQ[1].bg], seq2: [`${SEQ[2].nom}<br>${SEQ[2].titre}`, SEQ[2].bg] };
    let rows = '';
    groups.forEach(({ g, items }) => {
        items.forEach((it, j) => {
            const first = j === 0 ? `<td rowspan="${items.length}" style="${td(`background:${label[g][1]};font-weight:bold;font-size:7.5pt;text-align:center;vertical-align:middle;color:${C.ink};`)}">${label[g][0]}</td>` : '';
            const bg = g === 'seq1' || g === 'seq2' ? label[g][1] : '#fff';
            if (it.num === 1 || it.num === 2 || it.num === 12) {
                const t = it.num === 1 ? S1 : it.num === 2 ? S2 : S12;
                rows += `<tr>${first}<td style="${td(`text-align:center;font-weight:bold;font-size:8pt;background:${C.soft};`)}">${it.idx}</td><td colspan="4" style="${td('font-size:7.5pt;line-height:1.35;')}">${t}</td></tr>`;
            } else {
                const r = cycleRow(L, it.num);
                rows += `<tr>${first}<td style="${td(`text-align:center;font-weight:bold;font-size:8pt;background:${bg};`)}">${it.idx}</td><td style="${td(`font-size:7.5pt;font-weight:bold;background:${bg};`)}">${renumber(r.objectif, nb)}</td><td style="${td(`font-size:7.5pt;background:${bg};`)}">${r.volume}</td><td style="${td(`font-size:7.5pt;background:${bg};`)}">${r.intensite}</td><td style="${td(`font-size:7.5pt;background:${bg};`)}">${r.recup}</td></tr>`;
            }
        });
    });
    const bilan = `<b>Bilan des séquences :</b> ${lastSeq1 ? `S${lastSeq1} clôt la séquence 1 (durée tenue et régularité) ; ` : ''}S${s11} clôt la séquence 2 (allure cible validée).${L.bilanNote ? ' ' + L.bilanNote.replace('Les 12 séances', `Les ${nb} séances`) : ''}`;
    const lbl = (t) => `<td style="${td(`background:${C.light};font-weight:bold;font-size:7.5pt;text-align:center;color:${C.ink};`)}">${t}</td>`;
    return `
<p style="text-align:center;font-size:16pt;font-weight:bold;color:${C.primary};margin:8px 0 4px 0;">📊 PROJET PÉDAGOGIQUE DE CYCLE - NIVEAU ${L.label.toUpperCase()}</p>
<p style="text-align:center;font-size:11pt;color:#0B7A99;margin:0 0 12px 0;font-weight:bold;">Course de durée - ${ctx.niveau} - Niveau élèves: ${L.label}</p>
<table style="border:none;margin-bottom:8px;width:100%;border-collapse:collapse;"><tr>
<td style="border:none;width:33%;text-align:left;font-size:9pt;"><b>Professeur:</b> ${ctx.nomProf || '________________________'}</td>
<td style="border:none;width:34%;text-align:center;font-size:9pt;"><b>Établissement:</b> ${ctx.etablissement || '________________________'}</td>
<td style="border:none;width:33%;text-align:right;font-size:9pt;"><b>Année scolaire:</b> ${ctx.anneeScolaire || '2025-2026'}</td>
</tr></table>
<table style="width:100%;border-collapse:collapse;margin-bottom:8px;table-layout:fixed;"><tr>
${lbl("GROUPE D'APS")}<td style="${td('text-align:center;font-size:8pt;')}">${ctx.groupeAPS}</td>
${lbl('APS SUPPORT')}<td style="${td(`text-align:center;font-size:9pt;font-weight:bold;color:${C.primary};`)}">Course de durée</td>
${lbl('CADRE')}<td style="${td('text-align:center;font-size:8pt;')}">${L.cadre ? `${L.cadre} · ${ctx.niveau}` : `EPS - ${ctx.niveau}`}</td>
${lbl('SÉANCES')}<td style="${td(`text-align:center;font-size:10pt;font-weight:bold;color:${C.deep};`)}">${nb}</td>
</tr></table>
<table style="width:100%;border-collapse:collapse;margin-bottom:8px;table-layout:fixed;">
<colgroup><col style="width:13%"><col style="width:29%"><col style="width:29%"><col style="width:29%"></colgroup>
<tr>${lbl('OTI')}<td colspan="3" style="${td('font-size:7.5pt;line-height:1.35;')}">${ctx.oti}</td></tr>
<tr>${lbl('OTC')}<td colspan="3" style="${td('font-size:7.5pt;line-height:1.35;')}">${ctx.otc}</td></tr>
<tr>${lbl('Objectif du cycle')}<td colspan="3" style="${td('font-size:7.5pt;font-weight:bold;')}">${renumber(L.objectif, nb)}</td></tr>
<tr>${lbl('Profil / VMA')}<td colspan="3" style="${td('font-size:7.5pt;')}">${L.profil}</td></tr>
<tr>${lbl('Acquisitions attendues')}<td style="${td('font-size:7.5pt;')}"><b>Procédurales :</b> ${ACQ_PROC}</td><td style="${td('font-size:7.5pt;')}"><b>Conceptuelles :</b> ${ACQ_CONC}</td><td style="${td('font-size:7.5pt;')}"><b>Comportementales :</b> ${L.comp}</td></tr>
<tr>${lbl('Situation de référence')}<td colspan="3" style="${td('font-size:7.5pt;')}">${ctx.sitRef}</td></tr>
</table>
<table style="width:100%;border-collapse:collapse;margin-bottom:6px;table-layout:fixed;">
<colgroup><col style="width:14%"><col style="width:4%"><col style="width:38%"><col style="width:12%"><col style="width:11%"><col style="width:21%"></colgroup>
<tr>${['Séquence', 'N°', 'Objectif / situation unique', 'Volume', 'Intensité', 'Récupération'].map((h) => `<th style="${td(`background:${C.deep};color:#fff;font-size:8pt;text-align:center;`)}">${h}</th>`).join('')}</tr>
${rows}
</table>
<p style="font-size:7pt;color:#55607A;margin:2px 0 6px 0;">${bilan}</p>
<table style="border:none;width:100%;border-collapse:collapse;"><tr><td style="border:none;text-align:right;font-size:8pt;"><b>Signature:</b> ____________________</td></tr></table>
<p style="text-align:center;font-size:7pt;color:#55607A;margin-top:6px;">Course de durée - Cycle ${L.label} · Document conforme aux Orientations Pédagogiques ${ctx.isCollege ? '2009 (Collège)' : '2007 (Lycée)'} - MEN Maroc</p>`;
};

/** Fiche S3 à S11 (numéro d'origine num) affichée en séance idx/nb ; renvoie null pour S1, S2, S12. */
const ficheHtml = (ctx, num, idx) => {
    const f = ficheData(ctx.levelKey, num);
    if (!f) return null;
    const L = levelOf(ctx.levelKey);
    const nb = ctx.nb;
    const seq = SEQ[f.seq];
    const R = (t) => renumber(t, nb);
    const li = (arr) => arr.map((x) => `• ${R(x)}`).join('<br>');
    const lbl = (t, w) => `<td style="${td(`background:${C.light};font-weight:bold;font-size:7pt;text-align:center;color:${C.ink};${w ? `width:${w};` : ''}`)}">${t}</td>`;
    const cols = f.tableau.cols;
    const grid = [1, 2, 3, 4].map((g) => `<tr><td style="${td(`font-weight:bold;font-size:7pt;background:${C.soft};`)}">Groupe ${g}</td>${'<td style="border:1px solid #000;padding:4px 6px;">&nbsp;</td>'.repeat(cols.length + 1)}</tr>`).join('');
    return `
<table style="border:none;margin-bottom:5px;width:100%;border-collapse:collapse;"><tr>
<td style="border:none;width:25%;font-size:8pt;"><b>Professeur:</b> ${ctx.nomProf || '________'}</td>
<td style="border:none;width:30%;text-align:center;font-size:8pt;"><b>Établissement:</b> ${ctx.etablissement || '________'}</td>
<td style="border:none;width:20%;text-align:center;font-size:8pt;"><b>Séance:</b> ${idx}/${nb}</td>
<td style="border:none;width:25%;text-align:right;font-size:8pt;"><b>Année:</b> ${ctx.anneeScolaire || '2025-2026'}</td>
</tr></table>
<table style="width:100%;border-collapse:collapse;margin-bottom:5px;table-layout:fixed;"><tr><td style="${td(`text-align:center;font-size:11pt;font-weight:bold;background:${C.primary};color:#fff;`)}">FICHE DE SÉANCE EPS - COURSE DE DURÉE - NIVEAU ${L.label.toUpperCase()} - SÉANCE ${idx}/${nb}</td></tr></table>
<table style="width:100%;border-collapse:collapse;margin-bottom:5px;table-layout:fixed;">
<tr>${lbl('Groupe APS', '10%')}<td style="${td('font-size:7.5pt;text-align:center;')}">${ctx.groupeAPS}</td>${lbl('APS', '6%')}<td style="${td(`font-size:8pt;text-align:center;font-weight:bold;color:${C.primary};`)}">Course de durée</td>${lbl('Niveau', '7%')}<td style="${td('font-size:7.5pt;text-align:center;font-weight:bold;')}">${ctx.niveau} - ${L.label}</td>${lbl('Matériel', '8%')}<td colspan="2" style="${td('font-size:7.5pt;text-align:center;')}">${f.materiel}</td></tr>
<tr>${lbl('OTC')}<td colspan="8" style="${td('font-size:6.5pt;line-height:1.25;')}">${ctx.otc}</td></tr>
<tr><td style="${td(`background:${seq.bg};font-weight:bold;font-size:7pt;text-align:center;color:${C.ink};`)}">${seq.nom}</td><td colspan="8" style="${td(`background:${seq.bg};font-size:7pt;`)}"><b>${seq.titre} :</b> ${R(seq.texte)}</td></tr>
<tr><td style="${td(`background:${C.deep};color:#fff;font-weight:bold;font-size:7pt;text-align:center;`)}">OBJECTIF</td><td colspan="8" style="${td(`background:${C.light};font-size:8.5pt;font-weight:bold;color:${C.ink};`)}">${R(f.objectif)}</td></tr>
</table>
<table style="width:100%;border-collapse:collapse;margin-bottom:5px;table-layout:fixed;">
<colgroup><col style="width:7%"><col style="width:50%"><col style="width:11%"><col style="width:16%"><col style="width:16%"></colgroup>
<tr>${['Parties', "Contenu / situation d'apprentissage", 'But', 'C. réalisation', 'C. réussite'].map((h) => `<th style="${td(`background:${C.primary};color:#fff;font-size:7pt;text-align:center;`)}">${h}</th>`).join('')}</tr>
<tr><td style="${td(`font-weight:bold;text-align:center;background:${C.soft};font-size:7pt;vertical-align:middle;`)}">INTRO<br>${f.duree[0]} min</td>
<td style="${td('font-size:7pt;line-height:1.3;')}"><b>Prise en main :</b> appel, tenues, état de santé, objectif, consignes de sécurité.<br><b>Mise en train :</b> ${f.miseEnTrain}</td>
<td style="${td(`background:${C.soft};font-size:7pt;text-align:center;vertical-align:middle;`)}">Préparer le corps</td><td style="${td('text-align:center;color:#666;vertical-align:middle;')}">-</td><td style="${td('text-align:center;color:#666;vertical-align:middle;')}">-</td></tr>
<tr><td style="${td(`font-weight:bold;text-align:center;background:${C.soft};font-size:7pt;vertical-align:middle;`)}">FONDA<br>${f.duree[1]} min</td>
<td style="${td('font-size:7pt;line-height:1.3;')}"><div style="font-weight:bold;color:${C.primary};font-size:7.5pt;margin-bottom:2px;">SITUATION UNIQUE : ${R(f.objectif)}</div>
<b>Orga :</b> ${R(f.orga)}<br><b>Déroulement :</b> ${R(f.deroulement)}<br><b>Récupération :</b> ${f.recuperation}<br><b>Consignes :</b> ${f.consignes.map(R).join(' ')}<br><b>Simplifier :</b> ${f.simplifier} <b>Complexifier :</b> ${f.complexifier}</td>
<td style="${td(`background:${C.soft};font-size:7pt;text-align:center;vertical-align:middle;`)}">${R(f.but)}</td>
<td style="${td('font-size:6.8pt;line-height:1.35;vertical-align:middle;')}">${li(f.cr)}</td>
<td style="${td('font-size:6.8pt;line-height:1.35;vertical-align:middle;')}">${li(f.cs)}</td></tr>
<tr><td style="${td(`font-weight:bold;text-align:center;background:${C.soft};font-size:7pt;vertical-align:middle;`)}">FINALE<br>${f.duree[2]} min</td>
<td style="${td('font-size:7pt;line-height:1.3;')}">${li(f.finale)}</td>
<td style="${td(`background:${C.soft};font-size:7pt;text-align:center;vertical-align:middle;`)}">Retour au calme</td><td style="${td('text-align:center;color:#666;vertical-align:middle;')}">-</td><td style="${td('text-align:center;color:#666;vertical-align:middle;')}">-</td></tr>
</table>
<p style="font-size:7.5pt;font-weight:bold;margin:4px 0 2px 0;">Tableau des groupes de VMA (à remplir)</p>
<table style="width:100%;border-collapse:collapse;margin-bottom:3px;table-layout:fixed;">
<tr>${['Groupe', 'VMA (km/h)', ...cols].map((h) => `<th style="${td(`background:${C.head};color:#fff;font-size:7pt;text-align:center;`)}">${h}</th>`).join('')}</tr>
${grid}
</table>
<p style="font-size:6.5pt;color:#55607A;margin:0;">${f.tableau.formule}${f.tableau.note ? '<br>' + f.tableau.note : ''}</p>`;
};

module.exports = { LEVELS, S1, S2, S12, planSeances, objectifsCycle, ficheData, projetHtml, ficheHtml, cycleRow };
