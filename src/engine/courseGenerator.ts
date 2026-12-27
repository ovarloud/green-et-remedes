import type {
  ActiveRoundState,
  CourseId,
  GolfCase,
  HolePlayRecord,
  ParValue,
  RoundFormat,
  ThematicCourseId,
} from '../types/game';

/** Aller (Front 9) : 2 Par 3, 5 Par 4, 2 Par 5 = Par 36 */
export const FRONT_9_PARS: readonly ParValue[] = [4, 4, 3, 5, 4, 4, 3, 4, 5];

/** Retour (Back 9) : 2 Par 3, 5 Par 4, 2 Par 5 = Par 36 */
export const BACK_9_PARS: readonly ParValue[] = [4, 3, 5, 4, 4, 3, 4, 5, 4];

/** Parcours complet 18 trous : Par 72 exact */
export const FULL_18_PARS: readonly ParValue[] = [...FRONT_9_PARS, ...BACK_9_PARS];

export const THEMATIC_COURSE_IDS: readonly ThematicCourseId[] = [
  'maux-quotidien',
  'acupression-reflexo',
  'herboriste-aroma',
  'potager-verger-sud',
  'fleurs-massifs-sud',
];

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getPoolForCourse(courseId: CourseId, allCases: readonly GolfCase[]): GolfCase[] {
  if (courseId === 'grand-tour-provence') {
    return [...allCases];
  }
  return allCases.filter((c) => c.courseId === courseId);
}

/**
 * Trie les candidats par priorité anti-répétition :
 * 1) Cas jamais vus en premier
 * 2) Cas vus le plus anciennement ensuite
 * 3) Départage aléatoire
 */
function sortByFreshness(
  candidates: readonly GolfCase[],
  seenCaseHistory: Record<string, number>,
  rng: () => number
): GolfCase[] {
  return candidates
    .map((item) => ({
      item,
      seenAt: seenCaseHistory[item.id] ?? -1,
      tie: rng(),
    }))
    .sort((a, b) => {
      if (a.seenAt === -1 && b.seenAt !== -1) return -1;
      if (a.seenAt !== -1 && b.seenAt === -1) return 1;
      if (a.seenAt !== b.seenAt) return a.seenAt - b.seenAt;
      return a.tie - b.tie;
    })
    .map((entry) => entry.item);
}

/**
 * Mélange l'ordre des options A/B/C/D de chaque étape sans muter la banque source.
 */
function cloneAndShuffleCaseOptions(golfCase: GolfCase, rng: () => number): GolfCase {
  return {
    ...golfCase,
    steps: golfCase.steps.map((step) => ({
      ...step,
      options: shuffleArray(step.options, rng),
    })),
  };
}

/**
 * Génère un parcours de 18 trous (Par 72 : Aller 36 + Retour 36)
 * ou Express 9 trous (Par 36), sans doublon et avec rotation des cas.
 */
export function generateRound(
  courseId: CourseId,
  format: RoundFormat,
  allCases: readonly GolfCase[],
  seenCaseHistory: Record<string, number> = {},
  rng: () => number = Math.random
): GolfCase[] {
  const targetPars: readonly ParValue[] = format === 18 ? FULL_18_PARS : FRONT_9_PARS;
  const pool = getPoolForCourse(courseId, allCases);
  const usedIds = new Set<string>();
  const courseUsageCount: Record<ThematicCourseId, number> = {
    'maux-quotidien': 0,
    'acupression-reflexo': 0,
    'herboriste-aroma': 0,
    'potager-verger-sud': 0,
    'fleurs-massifs-sud': 0,
  };

  const orderedByPar: Record<ParValue, GolfCase[]> = {
    3: sortByFreshness(pool.filter((c) => c.par === 3), seenCaseHistory, rng),
    4: sortByFreshness(pool.filter((c) => c.par === 4), seenCaseHistory, rng),
    5: sortByFreshness(pool.filter((c) => c.par === 5), seenCaseHistory, rng),
  };

  const selected: GolfCase[] = [];

  for (let i = 0; i < targetPars.length; i++) {
    const neededPar = targetPars[i];
    const prevTopic = selected.length > 0 ? selected[selected.length - 1].topicKey : null;
    const prevCourse = selected.length > 0 ? selected[selected.length - 1].courseId : null;

    const available = orderedByPar[neededPar].filter((c) => !usedIds.has(c.id));
    if (available.length === 0) {
      throw new Error(
        `Pas assez de cas disponibles pour le parcours "${courseId}" (Par ${neededPar}, trou ${i + 1}).`
      );
    }

    let picked: GolfCase | undefined;

    if (courseId === 'grand-tour-provence') {
      // Équilibrer les 4 univers thématiques tout en évitant d'enchaîner le même thème ou sujet.
      const minCount = Math.min(...THEMATIC_COURSE_IDS.map((id) => courseUsageCount[id]));
      picked =
        available.find(
          (c) =>
            courseUsageCount[c.courseId] === minCount &&
            c.courseId !== prevCourse &&
            c.topicKey !== prevTopic
        ) ??
        available.find((c) => c.courseId !== prevCourse && c.topicKey !== prevTopic) ??
        available.find((c) => courseUsageCount[c.courseId] === minCount) ??
        available[0];
    } else {
      // Éviter deux pathologies / plantes identiques consécutives tout en gardant la priorité fraîcheur.
      picked = available.find((c) => c.topicKey !== prevTopic) ?? available[0];
    }

    usedIds.add(picked.id);
    courseUsageCount[picked.courseId] += 1;
    selected.push(cloneAndShuffleCaseOptions(picked, rng));
  }

  return selected;
}

export function createActiveRoundState(
  courseId: CourseId,
  format: RoundFormat,
  allCases: readonly GolfCase[],
  seenCaseHistory: Record<string, number>,
  rng: () => number = Math.random
): ActiveRoundState {
  const holes = generateRound(courseId, format, allCases, seenCaseHistory, rng);
  const records: HolePlayRecord[] = holes.map((hole, idx) => ({
    holeNumber: idx + 1,
    caseId: hole.id,
    par: hole.par,
    errors: 0,
    hintsUsed: 0,
    strokes: 0,
    completed: false,
  }));

  return {
    roundId: `round-${Date.now()}-${Math.floor(rng() * 10000)}`,
    courseId,
    format,
    startedAt: Date.now(),
    currentHoleIndex: 0,
    currentStepIndex: 0,
    selectedWrongOptionIds: [],
    hintRevealedForCurrentStep: false,
    lastFeedback: null,
    showingExpertSheet: false,
    holes,
    records,
  };
}
