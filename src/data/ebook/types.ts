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

export interface DiagramStep {
  stepNumber: 1 | 2 | 3;
  title: string;
  summary: string;
  actors: DiagramActor[];
  arrows: DiagramArrow[];
  zones?: DiagramZone[];
}

export interface DiagramSpec {
  court: CourtType;
  caption: string;
  dimensionsLabel?: string;
  actors: DiagramActor[];
  arrows: DiagramArrow[];
  zones?: DiagramZone[];
  steps?: [DiagramStep, DiagramStep, DiagramStep];
}

export interface SituationTiming {
  totalDuration: string;
  workPerPass: string;
  repsOrSeries: string;
  recovery: string;
  rotations: string;
  explanationTime: string;
  observationFocus: string;
}

export interface SituationQuickMarkers {
  duration: string;
  equipment: string;
  level: string;
  safetyCue: string;
}

export interface ArabicSituationExplanation {
  titleAr: string;
  themeAr: string;
  objectiveAr: string;
  goalAr: string;
  setupAr: string;
  stepsNarrativeAr: [string, string, string];
  instructionsAr: string[];
  adaptationAr: string;
  safetyAr: string;
  stepLabelsAr: [string, string, string];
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
  timing?: SituationTiming;
  quickMarkers?: SituationQuickMarkers;
  equipmentAdaptation?: string;
  progression?: {
    prevCode?: string;
    nextCode?: string;
    cycleSession?: string;
  };
  arabic?: ArabicSituationExplanation;
  diagram: DiagramSpec;
}

export interface ResolvedSituationSheet extends SituationSheet {
  timing: SituationTiming;
  quickMarkers: SituationQuickMarkers;
  equipmentAdaptation: string;
  progression: {
    prevCode?: string;
    nextCode?: string;
    cycleSession?: string;
  };
  arabic?: ArabicSituationExplanation;
  diagram: DiagramSpec & {
    dimensionsLabel: string;
    steps: [DiagramStep, DiagramStep, DiagramStep];
  };
}

export interface EvaluationCriterionObs {
  name: string;
  positive: string;
  negative: string;
}

export interface CycleSessionPlanItem {
  session: number;
  focus: string;
  sheets?: string[];
  phase?: 'Diagnostic' | 'Apprentissage' | 'Régulation' | 'Évaluation';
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
  shortUrl?: string;
  overview: {
    rules: string[];
    dimensions: string;
    warmups: string[];
    cyclePlan: CycleSessionPlanItem[];
  };
  evaluationGrid: {
    perfLabel: string;
    procLabel: string;
    criteriaSummary?: string;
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
  situations: ResolvedSituationSheet[];
}
