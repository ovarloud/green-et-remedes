import { describe, expect, it } from 'vitest';
import {
  calculateHoleStrokes,
  formatRelativeToPar,
  getScoreTerm,
} from '../scoring';

describe('Calcul des scores de golf', () => {
  it('attribue Birdie (-1) sans erreur ni indice sur Par 3 et Par 4', () => {
    expect(calculateHoleStrokes(3, 0, 0)).toBe(2);
    expect(getScoreTerm(2, 3).label).toBe('Birdie');

    expect(calculateHoleStrokes(4, 0, 0)).toBe(3);
    expect(getScoreTerm(3, 4).label).toBe('Birdie');
  });

  it('attribue Eagle (-2) sans erreur ni indice sur Par 5', () => {
    expect(calculateHoleStrokes(5, 0, 0)).toBe(3);
    expect(getScoreTerm(3, 5)).toEqual({
      label: 'Eagle',
      diff: -2,
      diffFormatted: '-2',
      tier: 'eagle',
    });
  });

  it('ajuste le bonus lorsque le Conseil du Caddie est utilisé sans erreur', () => {
    expect(calculateHoleStrokes(3, 0, 1)).toBe(3); // Par
    expect(calculateHoleStrokes(4, 0, 1)).toBe(4); // Par
    expect(calculateHoleStrokes(5, 0, 1)).toBe(4); // Birdie (-1)
    expect(calculateHoleStrokes(5, 0, 2)).toBe(5); // Par
    expect(calculateHoleStrokes(5, 0, 3)).toBe(5); // Par
  });

  it('calcule Bogey, Double Bogey et plafonne à Triple Bogey (+3)', () => {
    expect(calculateHoleStrokes(4, 1, 0)).toBe(5);
    expect(getScoreTerm(5, 4).label).toBe('Bogey');

    expect(calculateHoleStrokes(4, 2, 0)).toBe(6);
    expect(getScoreTerm(6, 4).label).toBe('Double Bogey');

    expect(calculateHoleStrokes(4, 3, 0)).toBe(7);
    expect(calculateHoleStrokes(4, 6, 0)).toBe(7);
    expect(getScoreTerm(7, 4).label).toBe('Triple Bogey');

    expect(calculateHoleStrokes(3, 5, 0)).toBe(6);
    expect(calculateHoleStrokes(5, 4, 0)).toBe(8);
  });

  it('formate correctement le score relatif au Par', () => {
    expect(formatRelativeToPar(0)).toBe('E');
    expect(formatRelativeToPar(-3)).toBe('-3');
    expect(formatRelativeToPar(2)).toBe('+2');
  });
});
