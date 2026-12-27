import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ACUPRESSION_REFLEXO_CASES,
  ALL_CASES,
  FLEURS_MASSIFS_SUD_CASES,
  HERBORISTE_AROMA_CASES,
  MAUX_QUOTIDIEN_CASES,
  POTAGER_VERGER_SUD_CASES,
} from '../../data/cases';
import { ANATOMY_BOARDS, getAnatomyBoardById, getAnatomyPointById } from '../../data/anatomyAtlas';
import type { GolfCase, ThematicCourseId } from '../../types/game';

const EXPECTED_BY_COURSE: Array<{ id: ThematicCourseId; list: readonly GolfCase[] }> = [
  { id: 'maux-quotidien', list: MAUX_QUOTIDIEN_CASES },
  { id: 'acupression-reflexo', list: ACUPRESSION_REFLEXO_CASES },
  { id: 'herboriste-aroma', list: HERBORISTE_AROMA_CASES },
  { id: 'potager-verger-sud', list: POTAGER_VERGER_SUD_CASES },
  { id: 'fleurs-massifs-sud', list: FLEURS_MASSIFS_SUD_CASES },
];

describe('Banque des 160 cas pratiques', () => {
  it('contient exactement 160 cas uniques (32 par golf thématique)', () => {
    expect(ALL_CASES.length).toBe(160);
    const ids = new Set(ALL_CASES.map((c) => c.id));
    expect(ids.size).toBe(160);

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
      if (
        item.courseId === 'maux-quotidien' ||
        item.courseId === 'herboriste-aroma' ||
        item.courseId === 'acupression-reflexo'
      ) {
        expect(
          (item.expertSheet.redFlag ?? '').trim().length,
          `${item.id} redFlag obligatoire`
        ).toBeGreaterThan(15);
      }
    }
  });
});

describe('Atlas anatomique & QCM visuels', () => {
  it('contient 8 planches valides avec images WebP existantes et coordonnées bornées', () => {
    expect(ANATOMY_BOARDS.length).toBe(8);
    const pointIds = new Set<string>();

    for (const board of ANATOMY_BOARDS) {
      const diskPath = path.resolve(process.cwd(), 'public', board.imageUrl.replace(/^\.\//, ''));
      expect(fs.existsSync(diskPath), `Fichier image existant ${diskPath}`).toBe(true);
      expect(fs.statSync(diskPath).size, `Image non vide ${diskPath}`).toBeGreaterThan(5000);
      expect(board.points.length, `Points sur ${board.id}`).toBeGreaterThanOrEqual(6);

      for (const pt of board.points) {
        expect(pointIds.has(pt.id), `Point ID unique ${pt.id}`).toBe(false);
        pointIds.add(pt.id);
        expect(pt.boardId).toBe(board.id);
        expect(pt.x, `${pt.id} x`).toBeGreaterThanOrEqual(5);
        expect(pt.x, `${pt.id} x`).toBeLessThanOrEqual(95);
        expect(pt.y, `${pt.id} y`).toBeGreaterThanOrEqual(5);
        expect(pt.y, `${pt.id} y`).toBeLessThanOrEqual(95);
      }
    }
  });

  it('garantit des pastilles A/B/C/D distinctes et sans chevauchement (>= 11) sur chaque QCM visuel', () => {
    for (const item of ACUPRESSION_REFLEXO_CASES) {
      // Chaque cas acupression-reflexo doit avoir un visuel solution valide
      expect(item.expertSheet.anatomyVisual, `${item.id} anatomyVisual`).toBeDefined();
      const vis = item.expertSheet.anatomyVisual!;
      const board = getAnatomyBoardById(vis.boardId);
      expect(vis.pointIds.length, `${item.id} pointIds`).toBeGreaterThanOrEqual(1);
      expect(vis.gestureTip.trim().length, `${item.id} gestureTip`).toBeGreaterThan(10);
      for (const pid of vis.pointIds) {
        const pt = getAnatomyPointById(pid);
        expect(pt?.boardId, `${item.id} solution point ${pid} on ${board.id}`).toBe(board.id);
      }

      // Au moins 1 étape interactive sur planche humaine
      const visualSteps = item.steps.filter((s) => s.anatomyPrompt !== undefined);
      expect(visualSteps.length, `${item.id} au moins 1 QCM visuel`).toBeGreaterThanOrEqual(1);

      for (const [sIdx, step] of visualSteps.entries()) {
        const stepBoardId = step.anatomyPrompt!.boardId;
        getAnatomyBoardById(stepBoardId);
        const pts = step.options.map((opt) => {
          expect(opt.anatomyPointId, `${item.id} s${sIdx + 1} ${opt.id} anatomyPointId`).toBeDefined();
          const pt = getAnatomyPointById(opt.anatomyPointId!);
          expect(pt, `Point connu ${opt.anatomyPointId}`).toBeDefined();
          expect(pt!.boardId, `${opt.id} sur planche ${stepBoardId}`).toBe(stepBoardId);
          return pt!;
        });

        // 4 points distincts et bien espacés (distance euclidienne >= 11)
        expect(new Set(pts.map((p) => p.id)).size, `${item.id} s${sIdx + 1} 4 points distincts`).toBe(4);
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
            expect(
              dist,
              `${item.id} s${sIdx + 1} distance ${pts[i].id} <-> ${pts[j].id} = ${dist.toFixed(1)}`
            ).toBeGreaterThanOrEqual(11);
          }
        }
      }
    }
  });
});
