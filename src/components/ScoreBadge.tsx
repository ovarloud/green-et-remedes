import { getScoreTerm } from '../engine/scoring';

interface ScoreBadgeProps {
  strokes: number;
  par: number;
  size?: 'sm' | 'md';
}

/**
 * Pastille visuelle fidèle aux codes des cartes de score de golf :
 * - Eagle (-2+) : double cercle or laiton
 * - Birdie (-1) : cercle terre cuite
 * - Par (0)     : sobre et net
 * - Bogey (+1)  : carré bleu eau
 * - Double+     : double carré ardoise
 */
export function ScoreBadge({ strokes, par, size = 'sm' }: ScoreBadgeProps) {
  const { tier } = getScoreTerm(strokes, par);
  const dim = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';

  if (tier === 'eagle') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full font-bold bg-gold text-fairway-deep ring-2 ring-gold ring-offset-2 ring-offset-card ${dim}`}
        aria-label={`${strokes} coups (Eagle)`}
      >
        {strokes}
      </span>
    );
  }
  if (tier === 'birdie') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full font-bold bg-terracotta text-white ring-1 ring-terracotta/40 ${dim}`}
        aria-label={`${strokes} coups (Birdie)`}
      >
        {strokes}
      </span>
    );
  }
  if (tier === 'par') {
    return (
      <span
        className={`inline-flex items-center justify-center font-semibold text-fairway ${dim}`}
        aria-label={`${strokes} coups (Par)`}
      >
        {strokes}
      </span>
    );
  }
  if (tier === 'bogey') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md font-semibold border-2 border-water text-water bg-water-soft ${dim}`}
        aria-label={`${strokes} coups (Bogey)`}
      >
        {strokes}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md font-bold border-2 border-slate-600 text-slate-700 bg-slate-100 ring-1 ring-slate-500 ring-offset-1 ring-offset-card ${dim}`}
      aria-label={`${strokes} coups (+2 ou plus)`}
    >
      {strokes}
    </span>
  );
}
