export type ThematicCourseId =
  | 'maux-quotidien'
  | 'acupression-reflexo'
  | 'herboriste-aroma'
  | 'potager-verger-sud'
  | 'fleurs-massifs-sud';

export type CourseId = ThematicCourseId | 'grand-tour-provence';

export type ParValue = 3 | 4 | 5;

export type RoundFormat = 18 | 9;

export type ApproachTag =
  | 'Phytothérapie'
  | 'Aromathérapie'
  | 'Hygiène de vie'
  | 'Gestes doux'
  | 'Acupression'
  | 'Réflexologie'
  | 'Jardin naturel';

export type HazardType = 'bunker' | 'rough' | 'water';

export type AnatomyBoardId =
  | 'hand-dorsal'
  | 'hand-palm'
  | 'foot-sole'
  | 'foot-dorsal'
  | 'foot-inner'
  | 'head-face'
  | 'head-neck'
  | 'ear';

export type AnatomyBodyGroup = 'mains' | 'pieds' | 'tete' | 'oreille';

export interface AnatomyPointDef {
  id: string;
  boardId: AnatomyBoardId;
  code: string;
  name: string;
  landmark: string;
  x: number;
  y: number;
  mainBenefits: string;
  gesture: string;
  precaution: string;
}

export interface AnatomyBoardDef {
  id: AnatomyBoardId;
  title: string;
  shortTitle: string;
  bodyGroup: AnatomyBodyGroup;
  imageUrl: string;
  description: string;
  points: AnatomyPointDef[];
}

export interface StepOption {
  id: string;
  label: string;
  isCorrect: boolean;
  hazard?: HazardType;
  feedback: string;
  anatomyPointId?: string;
}

export interface HoleStep {
  stepTitle: string;
  prompt: string;
  caddieHint: string;
  anatomyPrompt?: {
    boardId: AnatomyBoardId;
    instruction?: string;
  };
  options: StepOption[];
}

export interface ExpertSheet {
  title: string;
  protocol: string;
  precaution: string;
  redFlag?: string;
  approaches: ApproachTag[];
  anatomyVisual?: {
    boardId: AnatomyBoardId;
    pointIds: string[];
    gestureTip: string;
  };
}

export interface GolfCase {
  id: string;
  courseId: ThematicCourseId;
  par: ParValue;
  distanceMeters: number;
  topicKey: string;
  title: string;
  categoryLabel: string;
  scenario: string;
  steps: HoleStep[];
  expertSheet: ExpertSheet;
}

export interface CourseMetadata {
  id: CourseId;
  title: string;
  shortTitle: string;
  subtitle: string;
  universe: 'health' | 'garden' | 'mixed';
  accentColor: string;
  badgeLabel: string;
  description: string;
  iconName: 'HeartPulse' | 'Hand' | 'Leaf' | 'Sprout' | 'Flower2' | 'Sun';
}

export interface HolePlayRecord {
  holeNumber: number;
  caseId: string;
  par: ParValue;
  errors: number;
  hintsUsed: number;
  strokes: number;
  completed: boolean;
}

export interface ActiveRoundState {
  roundId: string;
  courseId: CourseId;
  format: RoundFormat;
  startedAt: number;
  currentHoleIndex: number;
  currentStepIndex: number;
  selectedWrongOptionIds: string[];
  hintRevealedForCurrentStep: boolean;
  lastFeedback: {
    type: 'correct' | 'error';
    hazard?: HazardType;
    text: string;
    revealedAnswer?: boolean;
  } | null;
  showingExpertSheet: boolean;
  holes: GolfCase[];
  records: HolePlayRecord[];
}

export interface CompletedRound {
  roundId: string;
  courseId: CourseId;
  format: RoundFormat;
  completedAt: number;
  totalPar: number;
  totalStrokes: number;
  relativeToPar: number;
  playerName: string;
  holeScores: Array<{
    holeNumber: number;
    caseId: string;
    par: ParValue;
    strokes: number;
    title: string;
  }>;
}

export interface UserProfileState {
  version: 1;
  playerName: string;
  hasCompletedWelcome: boolean;
  soundEnabled: boolean;
  largeText: boolean;
  seenCases: Record<string, number>;
  unlockedSheets: string[];
  completedRounds: CompletedRound[];
  activeRound: ActiveRoundState | null;
}

export type ScoreTier = 'eagle' | 'birdie' | 'par' | 'bogey' | 'double';

export interface ScoreBadgeInfo {
  label: string;
  diff: number;
  diffFormatted: string;
  tier: ScoreTier;
}
