import type { ParValue, ScoreBadgeInfo, ScoreTier } from '../types/game';

export const MAX_OVER_PAR = 3;

/**
 * Calcule le nombre de coups réalisés sur un trou selon les règles du jeu :
 * - 0 erreur et 0 indice Caddie : Birdie (-1) sur Par 3/4, Eagle (-2) sur Par 5.
 * - 0 erreur avec indice(s) Caddie : Par (0) sur Par 3/4 ; sur Par 5, 1 indice = Birdie (-1), 2+ indices = Par (0).
 * - Dès 1 erreur : Par + erreurs, plafonné à Triple Bogey (+3).
 */
export function calculateHoleStrokes(
  par: ParValue,
  errors: number,
  hintsUsed: number
): number {
  const safeErrors = Math.max(0, errors);
  const safeHints = Math.max(0, hintsUsed);

  if (safeErrors === 0) {
    if (par === 5) {
      if (safeHints === 0) return 3; // Eagle (-2)
      if (safeHints === 1) return 4; // Birdie (-1)
      return 5; // Par (0)
    }
    return safeHints === 0 ? par - 1 : par;
  }

  return Math.min(par + MAX_OVER_PAR, par + safeErrors);
}

export function formatRelativeToPar(diff: number): string {
  if (diff === 0) return 'E';
  return diff > 0 ? `+${diff}` : `${diff}`;
}

export function getScoreTerm(strokes: number, par: number): ScoreBadgeInfo {
  const diff = strokes - par;
  let label = 'Par';
  let tier: ScoreTier = 'par';

  if (diff <= -2) {
    label = diff <= -3 ? 'Albatros' : 'Eagle';
    tier = 'eagle';
  } else if (diff === -1) {
    label = 'Birdie';
    tier = 'birdie';
  } else if (diff === 0) {
    label = 'Par';
    tier = 'par';
  } else if (diff === 1) {
    label = 'Bogey';
    tier = 'bogey';
  } else if (diff === 2) {
    label = 'Double Bogey';
    tier = 'double';
  } else {
    label = 'Triple Bogey';
    tier = 'double';
  }

  return {
    label,
    diff,
    diffFormatted: formatRelativeToPar(diff),
    tier,
  };
}

export function getTotalPar(pars: readonly number[]): number {
  return pars.reduce((sum, p) => sum + p, 0);
}
