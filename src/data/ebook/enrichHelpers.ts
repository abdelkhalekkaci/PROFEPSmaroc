import {
  CourtType,
  DiagramActor,
  DiagramArrow,
  DiagramStep,
  EbookChapterMeta,
  ResolvedSituationSheet,
  SituationQuickMarkers,
  SituationSheet,
  SituationTiming,
} from './types';
import { ARABIC_EXPLANATIONS } from './arabic';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

function cleanClause(raw: string, maxLen = 112): string {
  const txt = raw.replace(/\s+/g, ' ').trim();
  if (txt.length <= maxLen) return txt;

  // Prefer a clean first sentence if it fits reasonably
  const firstPeriod = txt.indexOf('. ');
  if (firstPeriod >= 34 && firstPeriod <= maxLen) {
    return txt.slice(0, firstPeriod + 1).trim();
  }

  const sub = txt.slice(0, maxLen);
  const splitIdx = Math.max(sub.lastIndexOf(' ; '), sub.lastIndexOf(' : '), sub.lastIndexOf(', '));
  let cut = splitIdx > 42 ? sub.slice(0, splitIdx) : (() => {
    const spaceIdx = sub.lastIndexOf(' ');
    return spaceIdx > 40 ? sub.slice(0, spaceIdx) : sub;
  })();

  cut = cut.replace(/[,;:\s]+$/g, '').trim();
  // Remove dangling trailing prepositions/articles/conjunctions after truncation
  const danglingRe = /(?:\s+)(?:à|de|du|des|d’|d'|en|et|ou|le|la|les|l’|l'|un|une|pour|par|sur|sous|dans|vers|avec|sans|chez|entre|avant|après|au|aux)$/i;
  while (danglingRe.test(cut) && cut.length > 28) {
    cut = cut.replace(danglingRe, '').replace(/[,;:\s]+$/g, '').trim();
  }

  return /[.!?]$/.test(cut) ? cut : `${cut}.`;
}

function compactWorkLabel(workPerPass: string): string {
  return workPerPass
    .replace(/\s*\(.*?\)/g, '')
    .replace(/^Passages de /i, 'Passages ')
    .replace(/^Essais de /i, 'Essais ')
    .replace(/^Manches de /i, 'Manches ')
    .replace(/^Séquences de /i, 'Séq. ')
    .replace(/^Séries de /i, 'Séries ')
    .replace(/^Fractions /i, 'Fract. ')
    .replace(/^Duels courts de /i, 'Duels ')
    .trim();
}

function extractDimensionsBadge(sheet: SituationSheet, timing: SituationTiming): string {
  const exec = sheet.executionAndConditions;
  const dimMatch = exec.match(/(\d+(?:[.,]\d+)?\s*[×x]\s*\d+(?:[.,]\d+)?\s*m)/i);
  const distMatch = exec.match(/(?:piste|couloir|distance|ligne|boucle|zone)\s*(?:de\s*)?(\d+(?:–|-)?\d*\s*m)/i);
  const shortWork = compactWorkLabel(timing.workPerPass);

  let dimPart = '';
  if (sheet.chapterId === 'badminton') {
    const isDouble = /double|6,10\s*m|4 joueurs/i.test(exec + ' ' + sheet.title);
    dimPart = isDouble ? '13,40×6,10 m (Double)' : '13,40×5,18 m (Simple)';
  } else if (dimMatch) {
    dimPart = dimMatch[1].replace(/\s+/g, '');
  } else if (distMatch) {
    dimPart = distMatch[1].replace(/\s+/g, ' ');
  } else {
    switch (sheet.chapterId) {
      case 'handball':
        dimPart = '20×20 / 40×20 m';
        break;
      case 'basketball':
        dimPart = '14×15 / 28×15 m';
        break;
      case 'volleyball':
        dimPart = '9×9 / 18×9 m';
        break;
      case 'football':
        dimPart = '30×20 / 45×30 m';
        break;
      case 'rugby':
        dimPart = '35×20 / 45×25 m';
        break;
      case 'gymnastique':
        dimPart = 'Praticable 12×2 m';
        break;
      case 'vitesse':
        dimPart = 'Piste 30–60 m';
        break;
      case 'relais':
        dimPart = 'Zone 20 m + élan';
        break;
      case 'duree':
        dimPart = 'Piste 200 / 400 m';
        break;
      case 'longueur':
        dimPart = 'Élan 20–30 m';
        break;
      case 'hauteur':
        dimPart = 'Élan courbe + tapis';
        break;
      case 'poids':
        dimPart = 'Cercle 2,135 m · 34,92°';
        break;
      case 'ppg':
        dimPart = 'Plateau 20×15 m';
        break;
      case 'jeux':
        dimPart = 'Aire 25×20 m';
        break;
    }
  }

  const combined = `${dimPart} · ${shortWork}`;
  return combined.length <= 40 ? combined : dimPart;
}

function buildSmartTiming(sheet: SituationSheet): SituationTiming {
  const all = `${sheet.title} ${sheet.goal} ${sheet.executionAndConditions}`;
  const isMatch = /match|tournoi|opposition|manche|set|contre\s+\d|(\d+\s*c\s*\d+)/i.test(all);
  const isDuel = /\b(1\s*c\s*1|1\s*contre\s*1|2\s*c\s*1|3\s*c\s*2|duel)\b/i.test(all);
  const isCircuit = /circuit|ateliers?|postes?|20"\s*\/\s*10"|30"\s*\/\s*30"/i.test(all);

  // Extract explicit pass duration / reps when present in sheet text
  const secMatch = all.match(/(\d+\s*(?:à|–|-)\s*\d+\s*s|\b(?:15|20|25|30|40|45|60|90)\s*(?:secondes?|s)\b)/i);
  const minMatch = all.match(/(\b(?:2|3|4|5|6|8|10|12)\s*(?:minutes?|min)\b)/i);
  const repsMatch = all.match(/(\d+\s*(?:passes?|tirs?|services?|essais?|lancers?|sauts?|répétitions?|sprints?|tours?|manches?))/i);
  const normalizedReps = repsMatch
    ? repsMatch[1].replace(/\b(\d+)\s+sprint\b/i, (_, n) => `${n} ${Number(n) > 1 ? 'sprints' : 'sprint'}`)
    : undefined;
  const focusClause = cleanClause(sheet.realizationCriteria[0] || sheet.objective, 86).replace(/\.$/, '');

  switch (sheet.chapterId) {
    case 'vitesse': {
      const work = secMatch ? `Sprints ${secMatch[1]}` : sheet.number >= 16 ? 'Sprints 6 à 11 s' : 'Sprints 4 à 7 s';
      return {
        totalDuration: sheet.number >= 16 ? '12 à 15 min' : '10 à 12 min',
        workPerPass: work,
        repsOrSeries: normalizedReps || (sheet.number >= 16 ? '3 à 4 passages / élève' : '4 à 6 passages / élève'),
        recovery: '2 min à 3 min (complète)',
        rotations: sheet.number <= 5 ? 'Vagues par couloir · retour hors piste' : 'Vagues de 4 à 6 · rotation chrono/coureur',
        explanationTime: '1 min 30 (consignes + sécurité)',
        observationFocus: focusClause,
      };
    }
    case 'relais': {
      const work = secMatch ? `Passages ${secMatch[1]}` : sheet.number <= 5 ? 'Passages 5 à 8 s' : 'Passages 7 à 11 s';
      return {
        totalDuration: sheet.number >= 15 ? '12 à 15 min' : '10 à 12 min',
        workPerPass: work,
        repsOrSeries: normalizedReps || (sheet.number <= 5 ? '5 à 6 passages / élève' : '4 à 5 passages / élève'),
        recovery: sheet.number <= 5 ? '1 min 30 à 2 min' : '2 min à 2 min 30 (complète)',
        rotations: 'Alternance donneur ↔ receveur · retour hors piste',
        explanationTime: '1 min 30 (consignes de zone 20 m)',
        observationFocus: focusClause,
      };
    }
    case 'duree': {
      const work = minMatch ? `Blocs de ${minMatch[1]}` : secMatch ? `Fractions ${secMatch[1]}` : 'Blocs 2 à 4 min';
      return {
        totalDuration: sheet.number >= 15 ? '14 à 18 min' : '12 à 15 min',
        workPerPass: work,
        repsOrSeries: normalizedReps || '2 à 3 séries par groupe VMA',
        recovery: sheet.number >= 10 ? '1 min 30 marche active' : '1 min à 1 min 30 marche active',
        rotations: 'Alternance coureur ↔ observateur chrono',
        explanationTime: '2 min (repères d’allure aux plots)',
        observationFocus: focusClause,
      };
    }
    case 'gymnastique':
      return {
        totalDuration: sheet.number >= 17 ? '14 à 16 min' : '12 à 14 min',
        workPerPass: sheet.number >= 17 ? 'Passages de 25 à 35 s' : 'Passages de 20 à 30 s',
        repsOrSeries: normalizedReps || '5 à 6 passages / élève',
        recovery: '45 s (rôle actif de pareur)',
        rotations: 'Binôme ou trio : gymnaste → pareur → juge',
        explanationTime: '2 min (prérequis + démonstration parade)',
        observationFocus: focusClause,
      };
    case 'longueur':
    case 'hauteur':
    case 'poids':
      return {
        totalDuration: '12 à 15 min',
        workPerPass: 'Essais de 10 à 15 s',
        repsOrSeries: normalizedReps || '4 à 6 essais mesurés / élève',
        recovery: sheet.chapterId === 'poids' ? '1 min 30 (ramassage collectif au signal)' : '1 min 15 à 1 min 30 (sécurité zone)',
        rotations: 'Passage par vague + juges/mesureurs élèves',
        explanationTime: '2 min (consignes de sécurité strictes)',
        observationFocus: focusClause,
      };
    case 'ppg': {
      const ratioMatch = all.match(/(\d+"\s*\/\s*\d+")/);
      const work = ratioMatch ? `Cadence ${ratioMatch[1]}` : secMatch ? `Efforts ${secMatch[1]}` : '20" à 30" / poste';
      return {
        totalDuration: sheet.number >= 15 ? '12 à 14 min' : '10 à 12 min',
        workPerPass: work,
        repsOrSeries: isCircuit ? '2 à 3 tours de circuit' : '3 à 4 blocs de travail',
        recovery: '15 à 30 s entre postes / 90 s entre tours',
        rotations: isCircuit ? 'Rotation horaire au signal sonore' : 'Alternance exécutant ↔ observateur postural',
        explanationTime: '1 min 30 (postures & options de niveau)',
        observationFocus: focusClause,
      };
    }
    case 'jeux': {
      if (/retour au calme|calme|zen|silencieuse/i.test(sheet.theme + ' ' + sheet.title)) {
        return {
          totalDuration: '7 à 9 min',
          workPerPass: minMatch ? `Séquences de ${minMatch[1]}` : 'Séquences posées de 60 à 90 s',
          repsOrSeries: '3 séquences coopératives calmes',
          recovery: '30 s de respiration posée entre séquences',
          rotations: 'Rotation apaisée sans classement ni élimination',
          explanationTime: '1 min (climat calme & écoute mutuelle)',
          observationFocus: focusClause,
        };
      }
      if (/adresse|cible/i.test(sheet.theme)) {
        return {
          totalDuration: '10 à 12 min',
          workPerPass: minMatch ? `Salves de ${minMatch[1]}` : 'Salves de 90 s à 2 min',
          repsOrSeries: '3 à 4 rotations d’adresse',
          recovery: '30 à 45 s (comptage & récupération)',
          rotations: 'Inversion lanceurs ↔ observateurs/ramasseurs',
          explanationTime: '1 min 30 (lignes de tir & sécurité)',
          observationFocus: focusClause,
        };
      }
      const work = minMatch ? `Manches de ${minMatch[1]}` : 'Manches de 2 à 3 min';
      return {
        totalDuration: '10 à 14 min',
        workPerPass: work,
        repsOrSeries: '3 à 4 manches actives',
        recovery: '45 s (hydratation & ajustement tactique)',
        rotations: 'Inversion des rôles (chasseurs ↔ coureurs) ou changement d’adversaire',
        explanationTime: '1 min 30 (règles d’or & zéro collision)',
        observationFocus: focusClause,
      };
    }
    default: {
      if (isMatch) {
        const work = minMatch ? `Séquences de ${minMatch[1]}` : 'Manches de 3 à 4 min';
        return {
          totalDuration: '12 à 15 min',
          workPerPass: work,
          repsOrSeries: '3 à 4 rotations / poule',
          recovery: '1 min (arbitrage & régulation)',
          rotations: 'Tournoi tournant : joueurs ↔ arbitres/observateurs',
          explanationTime: '1 min 30 (règles à thème & bonifications)',
          observationFocus: focusClause,
        };
      }
      if (isDuel) {
        return {
          totalDuration: '9 à 11 min',
          workPerPass: secMatch ? `Séquences ${secMatch[1]}` : 'Duels courts de 10 à 20 s',
          repsOrSeries: normalizedReps || '5 à 6 passages / rôle',
          recovery: '30 à 45 s (retour en file)',
          rotations: 'Inversion attaque ↔ défense à chaque passage',
          explanationTime: '1 min 15 (lancement + critère clé)',
          observationFocus: focusClause,
        };
      }
      const work = secMatch ? `Séries de ${secMatch[1]}` : normalizedReps || 'Séries de 90 s';
      return {
        totalDuration: '8 à 12 min',
        workPerPass: work,
        repsOrSeries: '3 à 4 séries actives',
        recovery: '30 à 45 s active entre séries',
        rotations: 'Permutation des rôles et côtés après chaque série',
        explanationTime: '1 min 30 (démonstration + sécurité)',
        observationFocus: focusClause,
      };
    }
  }
}

function buildSmartAdaptation(sheet: SituationSheet): string {
  const exec = sheet.executionAndConditions.toLowerCase();
  const adaptParts: string[] = [];

  if (/plot|cône|coupelle|latte|marque/i.test(exec)) {
    adaptParts.push('Sans plots : bouteilles d’eau lestées, chaussures ou repères à la craie');
  }
  if (/cerceau/i.test(exec)) {
    adaptParts.push('Sans cerceaux : carrés tracés à la craie ou corde fermée au sol');
  }
  if (/chasuble|maillot/i.test(exec)) {
    adaptParts.push('Sans chasubles : maillots retournés ou foulards à la ceinture');
  }
  if (/mini-but|but|cage/i.test(exec)) {
    adaptParts.push('Sans mini-buts : deux plots espacés de 2 m ou cible murale tracée');
  }
  if (/tapis|boudin|plinth/i.test(exec)) {
    adaptParts.push('Sans matériel haut : doubler 2 tapis standards au sol et supprimer la hauteur');
  }
  if (/filet|raquette|volant/i.test(exec)) {
    adaptParts.push('Sans filets multiples : corde/élastique tendu en travers · tournante rapide si peu de raquettes');
  }
  if (/haie|échelle/i.test(exec)) {
    adaptParts.push('Sans haies : lattes posées sur deux briques/bouteilles ou lignes tracées au sol');
  }
  if (/témoin/i.test(exec)) {
    adaptParts.push('Sans témoins : tubes mousse, rouleaux carton ou foulards');
  }
  if (/fitball|gros ballon|ballon de gym/i.test(exec)) {
    adaptParts.push('Sans fitball : ballon léger, ballon de plage souple ou gros ballon en mousse');
  }
  if (
    sheet.chapterId === 'poids' ||
    /lancer.*poids|médecine-ball|medecine-ball|engin de 2|engin de 3/i.test(exec)
  ) {
    adaptParts.push('Sans poids officiels : balles lestées ou bouteilles sable 1–3 kg selon catégorie');
  }
  if (adaptParts.length === 0) {
    adaptParts.push('Matériel réduit : ballons/engins partagés en binômes et repères tracés à la craie');
  }

  // Add realistic Moroccan large-class adaptation (36–42 students)
  switch (sheet.chapterId) {
    case 'handball':
    case 'basketball':
    case 'football':
    case 'rugby':
      adaptParts.push('Classe nombreuse : 2 demi-terrains en parallèle avec 1 équipe en observation/arbitrage');
      break;
    case 'volleyball':
    case 'badminton':
      adaptParts.push('Classe nombreuse : 4 terrains en largeur avec arbitrage élève et tournante continue');
      break;
    case 'gymnastique':
      adaptParts.push('Classe nombreuse : 4 ateliers tournants avec 1 pareur et 1 juge par atelier');
      break;
    case 'vitesse':
    case 'relais':
    case 'duree':
      adaptParts.push('Classe nombreuse : 2 vagues alternant course et chronométrage/observation');
      break;
    case 'longueur':
    case 'hauteur':
    case 'poids':
      adaptParts.push('Classe nombreuse : dédoubler avec 1 atelier technique sans engin lourd en parallèle');
      break;
    default:
      adaptParts.push('Classe nombreuse : travail en binômes ou 4 équipes en rotation rapide toutes les 3 min');
  }

  return `${adaptParts.slice(0, 3).join(' · ')}.`;
}

function defaultEquipmentForChapter(chapterId: CourtType, exec: string): string {
  switch (chapterId) {
    case 'handball':
      return 'Ballons T1/T2 · Plots · Chasubles';
    case 'basketball':
      return /cône|plot/i.test(exec) ? 'Ballons · Paniers · Cônes' : 'Ballons · Paniers · Chasubles';
    case 'volleyball':
      return 'Ballons VB · Filet · Plots';
    case 'football':
      return 'Ballons · Mini-buts · Coupelles';
    case 'rugby':
      return 'Ballons ovales · Ceintures tag · Plots';
    case 'badminton':
      return 'Raquettes · Volants · Filet';
    case 'gymnastique':
      return 'Tapis épais · Repères sol';
    case 'vitesse':
      return /lattes|échelle|cerceaux/i.test(exec)
        ? 'Couloirs · Lattes · Chronomètre'
        : /ruban|élastique/i.test(exec)
        ? 'Couloirs · Élastique · Chronomètre'
        : 'Couloirs · Plots · Chronomètre';
    case 'relais':
      return 'Témoins mousse · Couloirs · Marques sol';
    case 'duree':
      return /chrono/i.test(exec) ? 'Piste balisée · Plots · Chronos' : 'Piste VMA · Cônes couleur · Sifflet';
    case 'longueur':
      return 'Fosse sable · Planche · Décamètre';
    case 'hauteur':
      return 'Tapis épais · Élastique/barre · Poteaux';
    case 'poids':
      return 'Poids adaptés · Cercle · Décamètre';
    case 'ppg':
      return /tapis/i.test(exec) ? 'Tapis sol · Cônes · Chrono' : 'Cônes · Cerceaux · Chrono';
    case 'jeux':
      if (/frisbee|anneau/i.test(exec)) return 'Frisbees/anneaux · Plots · Chasubles';
      if (/foulard/i.test(exec)) return 'Foulards · Plots · Sifflet';
      if (/balle|ballon/i.test(exec)) return 'Balles souples · Plots · Chasubles';
      return 'Tapis/plots · Foulards · Sifflet';
  }
}

function buildSmartQuickMarkers(sheet: SituationSheet, timing: SituationTiming): SituationQuickMarkers {
  const level =
    sheet.number <= 4
      ? 'Niv. 1–2 (Bases)'
      : sheet.number <= 10
      ? 'Niv. 2 (Interm.)'
      : sheet.number <= 16
      ? 'Niv. 2–3 (Consolid.)'
      : 'Niv. 3–4 (Maîtrise)';

  const exec = sheet.executionAndConditions;
  const items: string[] = [];
  const matches = exec.matchAll(
    /(\d+(?:–|-)?\d*\s*(?:ballons?|plots?|cônes?|coupelles?|cerceaux?|haies?|tapis|raquettes?|volants?|témoins?|poids|médecine-balls?|chasubles?|ceintures?\s*tag|mini-buts?|lattes?|balles?|foulards?|quilles?|frisbees?|anneaux?\s*mousse|élastiques?|chronomètres?|chronos?))/gi
  );
  for (const m of matches) {
    const tok = m[1].replace(/\s+/g, ' ').trim();
    if (!items.some((x) => x.toLowerCase() === tok.toLowerCase())) {
      items.push(tok);
    }
    if (items.length >= 3) break;
  }

  const equipment = items.length > 0 ? items.join(' · ') : defaultEquipmentForChapter(sheet.chapterId, exec);

  const rawSafety = sheet.evaluationAndSafety.split(/[.;]/)[0]?.trim() || 'Espaces dégagés · Zéro collision';
  const safetyCue = rawSafety.length <= 54 ? rawSafety : cleanClause(rawSafety, 54).replace(/\.$/, '');

  return {
    duration: timing.totalDuration,
    equipment,
    level,
    safetyCue,
  };
}

function shiftActor(actor: DiagramActor, dx: number, dy: number): DiagramActor {
  return {
    ...actor,
    x: clamp(actor.x + dx, 24, 376),
    y: clamp(actor.y + dy, 20, 180),
  };
}

function deriveStepTitles(sheet: SituationSheet): [string, string, string] {
  const arrows = sheet.diagram.arrows;
  const hasDribble = arrows.some((a) => a.type === 'dribble');
  const hasPass = arrows.some((a) => a.type === 'pass');
  const hasShot = arrows.some((a) => a.type === 'shot');

  switch (sheet.chapterId) {
    case 'basketball':
    case 'handball':
    case 'football':
      return [
        '1. Placement & Lancement',
        hasDribble ? '2. Progression & Prise d’espace' : hasPass ? '2. Combinaison & Démarquage' : '2. Fixation & Duel',
        hasShot ? '3. Finition & Repli' : '3. Continuité & Rotation',
      ];
    case 'rugby':
      return ['1. Alignement & Prise de balle', '2. Avancée & Soutien arrière', '3. Continuité après tag / Essai'];
    case 'volleyball':
    case 'badminton':
      return [
        '1. Mise en jeu & Posture prête',
        hasPass ? '2. Relais & Construction' : '2. Déplacement & Frappe ciblée',
        hasShot ? '3. Attaque / Placement de rupture' : '3. Replacement au centre',
      ];
    case 'gymnastique':
      return ['1. Élan & Pose d’appuis', '2. Passage clé sous parade', '3. Réception stabilisée & Liaison'];
    case 'vitesse':
    case 'relais':
      return [
        '1. Position de départ & Signal',
        sheet.chapterId === 'relais' ? '2. Lancement sur marque (Zone 20 m)' : '2. Accélération & Axe de course',
        sheet.chapterId === 'relais' ? '3. Transmission & Dégagement' : '3. Pleine vitesse & Finish',
      ];
    case 'duree':
      return ['1. Départ groupé par VMA', '2. Régularité aux plots d’allure', '3. Gestion finale & Récupération'];
    case 'longueur':
    case 'hauteur':
      return ['1. Course d’élan étalonnée', '2. Impulsion dynamique (appel)', '3. Suspension & Réception sécurisée'];
    case 'poids':
      return ['1. Tenue au cou & Placement', '2. Translation / Chaîne motrice', '3. Lâcher haut & Sortie arrière'];
    case 'ppg':
      return ['1. Installation aux ateliers', '2. Exécution posturale rythmée', '3. Transition sonore & Rotation'];
    case 'jeux':
      return ['1. Répartition & Signal de départ', '2. Coopération & Prise d’info', '3. Validation cible & Inversion'];
  }
}

function buildSmartSteps(sheet: SituationSheet): [DiagramStep, DiagramStep, DiagramStep] {
  const { actors, arrows, zones } = sheet.diagram;
  const n = arrows.length;
  const [t1, t2, t3] = deriveStepTitles(sheet);

  // Distribute arrows progressively across the 3 phases without overcrowding Step 1
  const step1Arrows: DiagramArrow[] =
    n >= 3 ? arrows.slice(0, Math.max(1, Math.floor(n / 2))) : arrows.slice(0, 1);
  const step2Arrows: DiagramArrow[] =
    n >= 3 ? arrows.slice(0, Math.min(n, Math.ceil((n * 2) / 3) + 1)) : arrows;
  const step3Arrows: DiagramArrow[] =
    n >= 2 ? arrows.slice(Math.max(0, Math.floor(n / 2))) : arrows;

  const movingRoles = new Set(['attacker', 'defender', 'passer', 'ball']);

  const findMotionArrow = (act: DiagramActor): DiagramArrow | undefined => {
    const direct = arrows.find(
      (a) => (a.type === 'run' || a.type === 'dribble') && Math.hypot(a.x1 - act.x, a.y1 - act.y) <= 45
    );
    if (direct) return direct;
    if (act.role === 'ball') {
      return arrows.find((a) => a.type === 'pass' || a.type === 'shot');
    }
    return undefined;
  };

  const step2Actors = actors.map((act) => {
    if (!movingRoles.has(act.role)) return act;
    const arr = findMotionArrow(act);
    if (arr) {
      return shiftActor(act, (arr.x2 - arr.x1) * 0.48, (arr.y2 - arr.y1) * 0.48);
    }
    if (act.role === 'defender') {
      const ballTarget = arrows.find((a) => a.type === 'pass' || a.type === 'dribble');
      if (ballTarget) {
        const dx = clamp((ballTarget.x2 - act.x) * 0.18, -18, 18);
        const dy = clamp((ballTarget.y2 - act.y) * 0.18, -14, 14);
        return shiftActor(act, dx, dy);
      }
    }
    return act;
  });

  const step3Actors = actors.map((act) => {
    if (!movingRoles.has(act.role)) return act;
    const arr = findMotionArrow(act);
    if (arr) {
      return shiftActor(act, (arr.x2 - arr.x1) * 0.9, (arr.y2 - arr.y1) * 0.9);
    }
    if (act.role === 'defender') {
      const shotOrEnd = arrows[arrows.length - 1];
      if (shotOrEnd) {
        const dx = clamp((shotOrEnd.x2 - act.x) * 0.25, -24, 24);
        const dy = clamp((shotOrEnd.y2 - act.y) * 0.25, -18, 18);
        return shiftActor(act, dx, dy);
      }
    }
    return act;
  });

  const setupSnippet = cleanClause(sheet.executionAndConditions, 98).replace(/\.$/, '');
  const goalSnippet = cleanClause(sheet.goal, 96).replace(/\.$/, '');
  const rotSnippet = cleanClause(sheet.successCriteria[0] || sheet.objective, 96).replace(/\.$/, '');

  const sum1 = cleanClause(`Mise en place : ${setupSnippet}.`, 112);
  const sum2 = cleanClause(`En action : ${goalSnippet}.`, 112);
  const sum3 = cleanClause(`Validation : ${rotSnippet}.`, 112);

  return [
    {
      stepNumber: 1,
      title: t1,
      summary: sum1,
      actors,
      arrows: step1Arrows,
      zones,
    },
    {
      stepNumber: 2,
      title: t2,
      summary: sum2,
      actors: step2Actors,
      arrows: step2Arrows,
      zones,
    },
    {
      stepNumber: 3,
      title: t3,
      summary: sum3,
      actors: step3Actors,
      arrows: step3Arrows,
      zones,
    },
  ];
}

export function resolveSituationSheet(
  sheet: SituationSheet,
  meta: EbookChapterMeta
): ResolvedSituationSheet {
  const timing = sheet.timing || buildSmartTiming(sheet);
  const quickMarkers = sheet.quickMarkers || buildSmartQuickMarkers(sheet, timing);
  const equipmentAdaptation = sheet.equipmentAdaptation || buildSmartAdaptation(sheet);
  const prevCode =
    sheet.number > 1 ? `${meta.shortCode}-${String(sheet.number - 1).padStart(2, '0')}` : undefined;
  const nextCode =
    sheet.number < 20 ? `${meta.shortCode}-${String(sheet.number + 1).padStart(2, '0')}` : undefined;

  const matchingSessions = meta.overview.cyclePlan
    .filter((s) =>
      s.sheets?.includes(`${meta.shortCode}-${String(sheet.number).padStart(2, '0')}`)
    )
    .map((s) => `S${String(s.session).padStart(2, '0')}`);

  const defaultSession =
    matchingSessions.length > 0
      ? matchingSessions.join(' / ')
      : `S${String(Math.min(12, Math.max(2, Math.ceil(sheet.number / 2) + 1))).padStart(2, '0')}`;

  return {
    ...sheet,
    timing,
    quickMarkers,
    equipmentAdaptation,
    arabic: sheet.arabic ?? ARABIC_EXPLANATIONS[sheet.id],
    progression: {
      prevCode: sheet.progression?.prevCode ?? prevCode,
      nextCode: sheet.progression?.nextCode ?? nextCode,
      cycleSession: sheet.progression?.cycleSession ?? defaultSession,
    },
    diagram: {
      ...sheet.diagram,
      dimensionsLabel: sheet.diagram.dimensionsLabel || extractDimensionsBadge(sheet, timing),
      steps: sheet.diagram.steps || buildSmartSteps(sheet),
    },
  };
}
