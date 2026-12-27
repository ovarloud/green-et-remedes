import { BookOpen, Home, RotateCcw, Trophy } from 'lucide-react';
import { formatRelativeToPar } from '../engine/scoring';
import { getCourseById } from '../data/courses';
import type { CompletedRound, CourseId, HolePlayRecord } from '../types/game';
import { ScorecardContent } from './ScorecardModal';

interface RoundCompleteScreenProps {
  round: CompletedRound;
  isNewBest: boolean;
  onReplayCourse: (courseId: CourseId) => void;
  onOpenCarnet: () => void;
  onGoHome: () => void;
}

export function RoundCompleteScreen({
  round,
  isNewBest,
  onReplayCourse,
  onOpenCarnet,
  onGoHome,
}: RoundCompleteScreenProps) {
  const course = getCourseById(round.courseId);

  const records: HolePlayRecord[] = round.holeScores.map((s) => ({
    holeNumber: s.holeNumber,
    caseId: s.caseId,
    par: s.par,
    errors: 0,
    hintsUsed: 0,
    strokes: s.strokes,
    completed: true,
  }));

  const relLabel = formatRelativeToPar(round.relativeToPar);
  const appreciation =
    round.relativeToPar <= -6
      ? 'Partie d’anthologie ! Une vraie maîtrise du green et de la nature.'
      : round.relativeToPar <= 0
        ? 'Magnifique carte ! Vous jouez dans le Par ou en dessous.'
        : round.relativeToPar <= 8
          ? 'Très belle partie pleine de belles découvertes naturelles.'
          : 'Belle balade sur le parcours ! Votre carnet s’est bien enrichi.';

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 pb-12 safe-top animate-fade-slide-up">
      <header className="relative overflow-hidden rounded-3xl bg-fairway p-6 text-center text-linen shadow-lg">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gold text-fairway-deep shadow-md">
          <Trophy className="h-8 w-8" />
        </div>

        {isNewBest && (
          <span className="mb-2 inline-block rounded-full bg-gold/25 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-gold">
            Nouveau record personnel !
          </span>
        )}

        <h1 className="font-serif text-2xl font-semibold">
          Bravo {round.playerName || 'Maman'} !
        </h1>
        <p className="mt-1 text-sm text-linen/85">
          {course.title} · {round.format} trous
        </p>

        <div className="mt-4 inline-flex items-baseline gap-2 rounded-2xl bg-fairway-deep/65 px-5 py-2.5 border border-gold/40">
          <span className="font-serif text-3xl font-bold text-gold">
            {round.totalStrokes}
          </span>
          <span className="text-sm font-semibold text-linen/90">
            coups · Par {round.totalPar} ({relLabel})
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-linen/90">{appreciation}</p>
      </header>

      <ScorecardContent
        playerName={round.playerName}
        courseId={round.courseId}
        format={round.format}
        records={records}
      />

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => onReplayCourse(round.courseId)}
          className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-fairway px-5 py-3 text-base font-semibold text-linen shadow-md hover:bg-fairway-deep"
        >
          <RotateCcw className="h-5 w-5" />
          Rejouer avec de nouveaux cas
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onOpenCarnet}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-border-soft bg-card px-4 py-2.5 text-sm font-semibold text-fairway-deep hover:bg-linen-deep"
          >
            <BookOpen className="h-4 w-4" />
            Mon Carnet
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-border-soft bg-card px-4 py-2.5 text-sm font-semibold text-fairway-deep hover:bg-linen-deep"
          >
            <Home className="h-4 w-4" />
            Club-House
          </button>
        </div>
      </div>
    </div>
  );
}
