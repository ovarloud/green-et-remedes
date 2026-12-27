import { describe, expect, it } from 'vitest';
import { ALL_CASES } from '../../data/cases';
import {
  BACK_9_PARS,
  FRONT_9_PARS,
  generateRound,
} from '../courseGenerator';
import { getTotalPar } from '../scoring';
import type { CourseId } from '../../types/game';

const ALL_COURSE_IDS: CourseId[] = [
  'maux-quotidien',
  'herboriste-aroma',
  'potager-verger-sud',
  'fleurs-massifs-sud',
  'grand-tour-provence',
];

function seededRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('Générateur de parcours Par 72 / Par 36', () => {
  it('définit strictement Aller 36 + Retour 36 = Par 72', () => {
    expect(FRONT_9_PARS.length).toBe(9);
    expect(BACK_9_PARS.length).toBe(9);
    expect(getTotalPar(FRONT_9_PARS)).toBe(36);
    expect(getTotalPar(BACK_9_PARS)).toBe(36);
    expect(getTotalPar([...FRONT_9_PARS, ...BACK_9_PARS])).toBe(72);

    expect(FRONT_9_PARS.filter((p) => p === 3).length).toBe(2);
    expect(FRONT_9_PARS.filter((p) => p === 4).length).toBe(5);
    expect(FRONT_9_PARS.filter((p) => p === 5).length).toBe(2);
    expect(BACK_9_PARS.filter((p) => p === 3).length).toBe(2);
    expect(BACK_9_PARS.filter((p) => p === 4).length).toBe(5);
    expect(BACK_9_PARS.filter((p) => p === 5).length).toBe(2);
  });

  it('génère exactement 18 trous Par 72 sans doublon pour les 5 golfs', () => {
    for (const courseId of ALL_COURSE_IDS) {
      const round = generateRound(courseId, 18, ALL_CASES, {}, seededRng(42));
      expect(round.length, courseId).toBe(18);
      expect(getTotalPar(round.slice(0, 9).map((h) => h.par)), `${courseId} Aller`).toBe(36);
      expect(getTotalPar(round.slice(9, 18).map((h) => h.par)), `${courseId} Retour`).toBe(36);
      expect(new Set(round.map((h) => h.id)).size, `${courseId} unique IDs`).toBe(18);

      // Pas deux topicKey identiques consécutifs
      for (let i = 1; i < round.length; i++) {
        expect(round[i].topicKey).not.toBe(round[i - 1].topicKey);
      }
    }
  });

  it('génère exactement 9 trous Par 36 en mode Express', () => {
    for (const courseId of ALL_COURSE_IDS) {
      const round = generateRound(courseId, 9, ALL_CASES, {}, seededRng(7));
      expect(round.length, courseId).toBe(9);
      expect(getTotalPar(round.map((h) => h.par)), `${courseId} Par 36`).toBe(36);
      expect(new Set(round.map((h) => h.id)).size).toBe(9);
    }
  });

  it('renouvelle prioritairement les cas non encore vus sur la partie suivante', () => {
    const firstRound = generateRound('maux-quotidien', 18, ALL_CASES, {}, seededRng(10));
    const seen: Record<string, number> = {};
    firstRound.forEach((h, i) => {
      seen[h.id] = 1000 + i;
    });

    const secondRound = generateRound('maux-quotidien', 18, ALL_CASES, seen, seededRng(20));
    const firstIds = new Set(firstRound.map((h) => h.id));
    const unseenCountInSecond = secondRound.filter((h) => !firstIds.has(h.id)).length;
    // Sur 32 cas disponibles (dont 18 vus), exactement 14 cas inédits existent et DOIVENT tous sortir
    expect(unseenCountInSecond).toBe(14);
  });

  it('équilibre les 4 univers thématiques sur le Grand Tour de Provence', () => {
    const round = generateRound('grand-tour-provence', 18, ALL_CASES, {}, seededRng(99));
    const counts: Record<string, number> = {};
    for (const hole of round) {
      counts[hole.courseId] = (counts[hole.courseId] ?? 0) + 1;
    }
    expect(Object.keys(counts).length).toBe(4);
    for (const value of Object.values(counts)) {
      expect(value).toBeGreaterThanOrEqual(4);
      expect(value).toBeLessThanOrEqual(5);
    }
  });
});
