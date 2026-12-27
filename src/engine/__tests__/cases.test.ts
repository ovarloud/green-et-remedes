import { describe, expect, it } from 'vitest';
import {
  ALL_CASES,
  FLEURS_MASSIFS_SUD_CASES,
  HERBORISTE_AROMA_CASES,
  MAUX_QUOTIDIEN_CASES,
  POTAGER_VERGER_SUD_CASES,
} from '../../data/cases';
import type { GolfCase, ThematicCourseId } from '../../types/game';

const EXPECTED_BY_COURSE: Array<{ id: ThematicCourseId; list: readonly GolfCase[] }> = [
  { id: 'maux-quotidien', list: MAUX_QUOTIDIEN_CASES },
  { id: 'herboriste-aroma', list: HERBORISTE_AROMA_CASES },
  { id: 'potager-verger-sud', list: POTAGER_VERGER_SUD_CASES },
  { id: 'fleurs-massifs-sud', list: FLEURS_MASSIFS_SUD_CASES },
];

describe('Banque des 128 cas pratiques', () => {
  it('contient exactement 128 cas uniques (32 par golf thématique)', () => {
    expect(ALL_CASES.length).toBe(128);
    const ids = new Set(ALL_CASES.map((c) => c.id));
    expect(ids.size).toBe(128);

    for (const { id, list } of EXPECTED_BY_COURSE) {
      expect(list.length, `Nombre de cas pour ${id}`).toBe(32);
      expect(
        list.every((c) => c.courseId === id),
        `courseId cohérent pour ${id}`
      ).toBe(true);
    }
  });

  it('respecte la répartition exacte 8 Par 3 / 16 Par 4 / 8 Par 5 par golf', () => {
    for (const { id, list } of EXPECTED_BY_COURSE) {
      const par3 = list.filter((c) => c.par === 3).length;
      const par4 = list.filter((c) => c.par === 4).length;
      const par5 = list.filter((c) => c.par === 5).length;
      expect(par3, `${id} Par 3`).toBe(8);
      expect(par4, `${id} Par 4`).toBe(16);
      expect(par5, `${id} Par 5`).toBe(8);
    }
  });

  it('garantit la structure complète de chaque trou et de chaque étape', () => {
    const optionIds = new Set<string>();

    for (const item of ALL_CASES) {
      expect(item.title.trim().length, `${item.id} title`).toBeGreaterThan(3);
      expect(item.scenario.trim().length, `${item.id} scenario`).toBeGreaterThan(20);
      expect(item.topicKey.trim().length, `${item.id} topicKey`).toBeGreaterThan(1);
      expect(item.categoryLabel.trim().length, `${item.id} categoryLabel`).toBeGreaterThan(2);
      expect(item.distanceMeters, `${item.id} distance`).toBeGreaterThan(90);

      // Par 3 = 1 étape, Par 4 = 2 étapes, Par 5 = 3 étapes
      expect(item.steps.length, `${item.id} steps count`).toBe(item.par - 2);

      for (const [sIdx, step] of item.steps.entries()) {
        expect(step.stepTitle.trim().length, `${item.id} s${sIdx + 1} stepTitle`).toBeGreaterThan(2);
        expect(step.prompt.trim().length, `${item.id} s${sIdx + 1} prompt`).toBeGreaterThan(10);
        expect(step.caddieHint.trim().length, `${item.id} s${sIdx + 1} caddieHint`).toBeGreaterThan(10);
        expect(step.options.length, `${item.id} s${sIdx + 1} options`).toBe(4);

        const correctCount = step.options.filter((o) => o.isCorrect).length;
        expect(correctCount, `${item.id} s${sIdx + 1} exactly 1 correct`).toBe(1);

        for (const opt of step.options) {
          expect(optionIds.has(opt.id), `Option ID unique ${opt.id}`).toBe(false);
          optionIds.add(opt.id);
          expect(opt.label.trim().length, `${opt.id} label`).toBeGreaterThan(3);
          expect(opt.feedback.trim().length, `${opt.id} feedback`).toBeGreaterThan(10);
          if (!opt.isCorrect) {
            expect(['bunker', 'rough', 'water'], `${opt.id} hazard`).toContain(opt.hazard);
          }
        }
      }

      // Fiche de l'expert
      expect(item.expertSheet.title.trim().length, `${item.id} expertSheet.title`).toBeGreaterThan(3);
      expect(item.expertSheet.protocol.trim().length, `${item.id} expertSheet.protocol`).toBeGreaterThan(20);
      expect(item.expertSheet.precaution.trim().length, `${item.id} expertSheet.precaution`).toBeGreaterThan(15);
      expect(item.expertSheet.approaches.length, `${item.id} expertSheet.approaches`).toBeGreaterThan(0);

      // Drapeau rouge obligatoire pour tous les cas de santé humaine
      if (item.courseId === 'maux-quotidien' || item.courseId === 'herboriste-aroma') {
        expect(
          (item.expertSheet.redFlag ?? '').trim().length,
          `${item.id} redFlag obligatoire`
        ).toBeGreaterThan(15);
      }
    }
  });
});
