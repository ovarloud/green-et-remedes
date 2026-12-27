import { X } from 'lucide-react';
import { formatRelativeToPar, getScoreTerm } from '../engine/scoring';
import { getCourseById } from '../data/courses';
import type { CourseId, HolePlayRecord, RoundFormat } from '../types/game';
import { ScoreBadge } from './ScoreBadge';

interface ScorecardContentProps {
  playerName: string;
  courseId: CourseId;
  format: RoundFormat;
  records: readonly HolePlayRecord[];
}

function NineHoleGrid({
  title,
  slice,
}: {
  title: string;
  slice: readonly HolePlayRecord[];
}) {
  const sumPar = slice.reduce((acc, r) => acc + r.par, 0);
  const completedSlice = slice.filter((r) => r.completed);
  const sumStrokes = completedSlice.reduce((acc, r) => acc + r.strokes, 0);
  const hasAnyCompleted = completedSlice.length > 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-border-soft bg-card">
      <div className="flex items-center justify-between bg-fairway px-3.5 py-2 text-linen">
        <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
        <span className="text-xs font-semibold">
          Par {sumPar}
          {hasAnyCompleted ? ` · Joué ${sumStrokes}` : ''}
        </span>
      </div>
      <div className="grid grid-cols-10 divide-x divide-border-soft/70 text-center">
        {/* Header Row */}
        <div className="bg-linen/80 py-1.5 text-[10px] font-bold uppercase text-muted">
          Trou
        </div>
        {slice.map((r) => (
          <div
            key={`h-${r.holeNumber}`}
            className="bg-linen/80 py-1.5 text-[11px] font-bold text-fairway-deep"
          >
            {r.holeNumber}
          </div>
        ))}

        {/* Par Row */}
        <div className="border-t border-border-soft/70 bg-linen/40 py-1.5 text-[10px] font-semibold uppercase text-muted">
          Par
        </div>
        {slice.map((r) => (
          <div
            key={`p-${r.holeNumber}`}
            className="border-t border-border-soft/70 bg-linen/40 py-1.5 text-xs font-semibold text-muted"
          >
            {r.par}
          </div>
        ))}

        {/* Score Row */}
        <div className="flex items-center justify-center border-t border-border-soft/70 py-2 text-[10px] font-bold uppercase text-ink">
          Score
        </div>
        {slice.map((r) => (
          <div
            key={`s-${r.holeNumber}`}
            className="flex items-center justify-center border-t border-border-soft/70 py-1.5"
          >
            {r.completed ? (
              <ScoreBadge strokes={r.strokes} par={r.par} size="sm" />
            ) : (
              <span className="text-xs text-muted/40">–</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScorecardContent({
  playerName,
  courseId,
  format,
  records,
}: ScorecardContentProps) {
  const course = getCourseById(courseId);
  const front9 = records.slice(0, 9);
  const back9 = format === 18 ? records.slice(9, 18) : [];

  const totalPar = records.reduce((acc, r) => acc + r.par, 0);
  const completedRecords = records.filter((r) => r.completed);
  const playedPar = completedRecords.reduce((acc, r) => acc + r.par, 0);
  const playedStrokes = completedRecords.reduce((acc, r) => acc + r.strokes, 0);
  const diff = completedRecords.length > 0 ? playedStrokes - playedPar : 0;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-card p-3.5 border border-border-soft">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            {course.shortTitle} · {format} trous
          </p>
          <p className="font-serif text-lg font-semibold text-fairway-deep">
            {playerName || 'Joueuse'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted">
            {completedRecords.length} / {records.length} trous · Par {totalPar}
          </p>
          <p className="font-serif text-xl font-bold text-fairway-deep">
            {completedRecords.length > 0 ? (
              <>
                {playedStrokes}{' '}
                <span
                  className={`text-sm font-sans font-bold ${
                    diff < 0
                      ? 'text-terracotta'
                      : diff > 0
                        ? 'text-water'
                        : 'text-green'
                  }`}
                >
                  ({formatRelativeToPar(diff)})
                </span>
              </>
            ) : (
              '–'
            )}
          </p>
        </div>
      </div>

      <NineHoleGrid title="Aller (Trous 1 à 9)" slice={front9} />
      {back9.length > 0 && (
        <NineHoleGrid title="Retour (Trous 10 à 18)" slice={back9} />
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl bg-linen-deep/70 px-3 py-2 text-[11px] font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full bg-gold ring-1 ring-gold ring-offset-1" />
          Eagle (-2)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full bg-terracotta" />
          Birdie (-1)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full border border-fairway/30 bg-card" />
          Par (0)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded border-2 border-water bg-water-soft" />
          Bogey (+1)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded border-2 border-slate-600 bg-slate-100" />
          Double+ (+2/3)
        </span>
      </div>

      {completedRecords.length > 0 && (
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-card p-2 border border-border-soft">
            <p className="text-[11px] text-muted">Eagles / Birdies</p>
            <p className="font-serif text-base font-bold text-terracotta">
              {
                completedRecords.filter(
                  (r) => getScoreTerm(r.strokes, r.par).diff <= -1
                ).length
              }
            </p>
          </div>
          <div className="rounded-xl bg-card p-2 border border-border-soft">
            <p className="text-[11px] text-muted">Pars</p>
            <p className="font-serif text-base font-bold text-fairway">
              {
                completedRecords.filter(
                  (r) => getScoreTerm(r.strokes, r.par).diff === 0
                ).length
              }
            </p>
          </div>
          <div className="rounded-xl bg-card p-2 border border-border-soft">
            <p className="text-[11px] text-muted">Bogeys +</p>
            <p className="font-serif text-base font-bold text-water">
              {
                completedRecords.filter(
                  (r) => getScoreTerm(r.strokes, r.par).diff >= 1
                ).length
              }
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface ScorecardModalProps extends ScorecardContentProps {
  onClose: () => void;
}

export function ScorecardModal({
  playerName,
  courseId,
  format,
  records,
  onClose,
}: ScorecardModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-fairway-deep/65 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scorecard-title"
    >
      <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-linen p-4 sm:p-5 shadow-2xl max-h-[90dvh] overflow-y-auto safe-bottom animate-fade-slide-up">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2
            id="scorecard-title"
            className="font-serif text-xl font-semibold text-fairway-deep"
          >
            Carte de score officielle
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border-soft text-muted hover:text-ink"
            aria-label="Fermer la carte de score"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ScorecardContent
          playerName={playerName}
          courseId={courseId}
          format={format}
          records={records}
        />

        <button
          type="button"
          onClick={onClose}
          className="mt-4 min-h-[48px] w-full rounded-xl bg-fairway px-4 py-2.5 text-sm font-semibold text-linen hover:bg-fairway-deep"
        >
          Retour au trou
        </button>
      </div>
    </div>
  );
}
