export type CourtType =
  | 'handball'
  | 'basketball'
  | 'volleyball'
  | 'football'
  | 'rugby'
  | 'badminton'
  | 'gymnastique'
  | 'vitesse'
  | 'relais'
  | 'duree'
  | 'longueur'
  | 'hauteur'
  | 'poids'
  | 'ppg'
  | 'jeux';

export type ActorRole =
  | 'attacker'
  | 'defender'
  | 'passer'
  | 'coach'
  | 'gk'
  | 'cone'
  | 'hurdle'
  | 'target'
  | 'mat'
  | 'ball';

export interface DiagramActor {
  x: number; // 0..400
  y: number; // 0..200
  role: ActorRole;
  label?: string;
}

export interface DiagramArrow {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  type: 'run' | 'pass' | 'dribble' | 'shot';
}

export interface DiagramZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  tone?: 'blue' | 'amber' | 'rose' | 'emerald';
}

export interface DiagramSpec {
  court: CourtType;
  caption: string;
  actors: DiagramActor[];
  arrows: DiagramArrow[];
  zones?: DiagramZone[];
}

export interface SituationSheet {
  id: string;
  chapterId: CourtType;
  number: number;
  theme: string;
  title: string;
  objective: string;
  goal: string;
  executionAndConditions: string;
  instructions: string[];
  variables: {
    simplify: string;
    complexify: string;
  };
  realizationCriteria: string[];
  successCriteria: string[];
  differentiation: {
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  commonErrors: {
    error: string;
    remediation: string;
  }[];
  evaluationAndSafety: string;
  diagram: DiagramSpec;
}

export interface EvaluationCriterionObs {
  name: string;
  positive: string;
  negative: string;
}

export interface EbookChapterMeta {
  id: CourtType;
  order: number;
  name: string;
  shortCode: string;
  category: 'Sports Collectifs' | 'Raquettes & Gymnastique' | 'Athlétisme' | 'Préparation & Jeux';
  themes: [string, string, string, string];
  qrUrl: string;
  qrLabel: string;
  overview: {
    rules: string[];
    dimensions: string;
    warmups: string[];
    cyclePlan: { session: number; focus: string }[];
  };
  evaluationGrid: {
    perfLabel: string;
    procLabel: string;
    criteria: [EvaluationCriterionObs, EvaluationCriterionObs, EvaluationCriterionObs, EvaluationCriterionObs];
  };
  securityAndInclusion: {
    safetyRules: string[];
    inclusionGirls: string;
    exemptedStudents: string;
    largeClasses: string;
  };
}

export interface EbookChapter extends EbookChapterMeta {
  situations: SituationSheet[];
}
