import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Compass,
  Lightbulb,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatRelativeToPar, getScoreTerm } from '../engine/scoring';
import { getCourseById } from '../data/courses';
import type { ActiveRoundState, StepOption } from '../types/game';
import { AnatomyBoard } from './AnatomyBoard';
import { GolfHoleSVG } from './GolfHoleSVG';

interface HoleViewProps {
  round: ActiveRoundState;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
  onOpenScorecard: () => void;
  onSelectOption: (option: StepOption) => void;
  onRevealHint: () => void;
  onNextHole: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function HoleView({
  round,
  soundEnabled,
  onToggleSound,
  onBackHome,
  onOpenScorecard,
  onSelectOption,
  onRevealHint,
  onNextHole,
}: HoleViewProps) {
  const currentCase = round.holes[round.currentHoleIndex];
  const currentRecord = round.records[round.currentHoleIndex];
  const currentStep = currentCase.steps[round.currentStepIndex];
  const course = getCourseById(round.courseId);
  const holeNumber = round.currentHoleIndex + 1;
  const totalHoles = round.format;
  const isLastHole = holeNumber === totalHoles;

  const completedRecords = round.records.filter((r) => r.completed);
  const liveDiff = completedRecords.reduce(
    (acc, r) => acc + (r.strokes - r.par),
    0
  );

  const scoreBadge = currentRecord.completed
    ? getScoreTerm(currentRecord.strokes, currentCase.par)
    : null;

  const wrongSet = new Set(round.selectedWrongOptionIds);
  const completedStepsCount = round.showingExpertSheet
    ? currentCase.steps.length
    : round.currentStepIndex;

  return (
    <div className="min-h-[100dvh] bg-linen pb-10">
      {/* Compact sticky top bar */}
      <header className="sticky top-0 z-20 border-b border-border-soft bg-linen/95 backdrop-blur-md safe-top">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-3 pb-2.5">
          <button
            type="button"
            onClick={onBackHome}
            className="flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-sm font-semibold text-fairway-deep hover:bg-linen-deep"
            aria-label="Retour au Club-House (partie sauvegardée)"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Pause</span>
          </button>

          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              {course.shortTitle}
            </p>
            <p className="font-serif text-base font-semibold leading-tight text-fairway-deep">
              Trou {holeNumber}/{totalHoles} · Par {currentCase.par}{' '}
              <span className="font-sans text-xs font-medium text-muted">
                · {currentCase.distanceMeters} m
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-card text-fairway-deep hover:bg-linen-deep"
              aria-label={soundEnabled ? 'Couper le son' : 'Activer le son'}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 text-muted" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenScorecard}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-fairway px-2.5 text-xs font-bold text-linen shadow-xs hover:bg-fairway-deep"
              aria-label="Ouvrir la carte de score"
            >
              <ClipboardList className="h-3.5 w-3.5" />
              <span>
                {completedRecords.length > 0 ? formatRelativeToPar(liveDiff) : 'E'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-4 px-4 pt-3.5">
        {/* Animated SVG Hole */}
        <GolfHoleSVG
          holeNumber={holeNumber}
          par={currentCase.par}
          totalSteps={currentCase.steps.length}
          completedSteps={completedStepsCount}
          holedOut={round.showingExpertSheet}
          lastHazard={
            round.lastFeedback?.type === 'error' ? round.lastFeedback.hazard : null
          }
        />

        {/* Step progress pill bar */}
        <div className="flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-1.5">
            {currentCase.steps.map((s, idx) => {
              const isDone =
                round.showingExpertSheet || idx < round.currentStepIndex;
              const isCurrent =
                !round.showingExpertSheet && idx === round.currentStepIndex;
              return (
                <span
                  key={s.stepTitle}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                    isDone
                      ? 'bg-green text-white'
                      : isCurrent
                        ? 'bg-fairway text-linen ring-2 ring-gold/60'
                        : 'bg-linen-deep text-muted'
                  }`}
                >
                  {isDone ? '✓' : idx + 1}
                  <span className="hidden xs:inline">
                    {idx === 0
                      ? 'Départ'
                      : idx === 1
                        ? 'Approche'
                        : 'Précaution'}
                  </span>
                </span>
              );
            })}
          </div>
          <span className="text-xs font-semibold text-muted">
            {currentCase.categoryLabel}
          </span>
        </div>

        {/* Scenario card */}
        <section className="rounded-2xl border border-border-soft bg-card p-4 golf-card-shadow">
          <h2 className="font-serif text-xl font-semibold leading-snug text-fairway-deep">
            {currentCase.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {currentCase.scenario}
          </p>
        </section>

        {/* Active Step OR Completed Expert Sheet */}
        {!round.showingExpertSheet ? (
          <section className="space-y-3 animate-fade-slide-up">
            <div className="rounded-2xl border border-fairway/15 bg-sage/45 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fairway">
                <Compass className="h-4 w-4" />
                <span>
                  Étape {round.currentStepIndex + 1} / {currentCase.steps.length} ·{' '}
                  {currentStep.stepTitle}
                </span>
              </div>
              <p className="mt-1.5 text-base font-semibold leading-snug text-ink">
                {currentStep.prompt}
              </p>

              {/* Caddie Hint */}
              <div className="mt-3">
                {!round.hintRevealedForCurrentStep ? (
                  <button
                    type="button"
                    onClick={onRevealHint}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-gold/60 bg-gold-soft px-3.5 py-1.5 text-xs font-bold text-fairway-deep transition hover:brightness-95"
                  >
                    <Lightbulb className="h-4 w-4 text-gold" />
                    Conseil du Caddie
                    <span className="font-normal text-muted">
                      ({currentCase.par === 5 ? '-1 bonus' : 'remet au Par'})
                    </span>
                  </button>
                ) : (
                  <div className="rounded-xl border border-gold/50 bg-gold-soft p-3 text-sm text-ink">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fairway-deep">
                      <Lightbulb className="h-3.5 w-3.5 text-gold" />
                      Conseil du Caddie
                    </p>
                    <p className="mt-1 leading-relaxed">{currentStep.caddieHint}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Inline Feedback banner on hazard or step transition */}
            {round.lastFeedback && (
              <div
                role="status"
                className={`rounded-2xl border p-3.5 text-sm leading-relaxed animate-fade-slide-up ${
                  round.lastFeedback.type === 'correct'
                    ? 'border-green/35 bg-sage text-fairway-deep'
                    : 'border-terracotta/40 bg-terracotta-soft text-ink'
                }`}
              >
                <p className="font-bold">
                  {round.lastFeedback.type === 'correct'
                    ? 'Superbe coup !'
                    : round.lastFeedback.hazard === 'water'
                      ? "Plouf ! Obstacle d'eau (+1 coup)"
                      : round.lastFeedback.hazard === 'bunker'
                        ? 'Balle dans le bunker ! (+1 coup)'
                        : 'Dans le rough ! (+1 coup)'}
                </p>
                <p className="mt-1">{round.lastFeedback.text}</p>
              </div>
            )}

            {/* Interactive Human Anatomy Plate for Visual Acupressure QCM */}
            {currentStep.anatomyPrompt && (
              <AnatomyBoard
                mode="quiz"
                boardId={currentStep.anatomyPrompt.boardId}
                instruction={currentStep.anatomyPrompt.instruction}
                options={currentStep.options}
                wrongOptionIds={wrongSet}
                onSelectOption={onSelectOption}
              />
            )}

            {/* Answer Buttons */}
            <div className="space-y-2.5">
              {currentStep.options.map((opt, idx) => {
                const isWrong = wrongSet.has(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={isWrong}
                    onClick={() => onSelectOption(opt)}
                    className={`flex min-h-[58px] w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                      isWrong
                        ? 'cursor-not-allowed border-terracotta/25 bg-terracotta-soft/45 text-muted opacity-70'
                        : 'border-border-soft bg-card text-ink hover:border-fairway hover:bg-white active:scale-[0.99] golf-card-shadow'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isWrong
                          ? 'bg-terracotta/20 text-terracotta'
                          : 'bg-sage text-fairway'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span
                      className={`text-sm leading-snug ${
                        isWrong ? 'line-through decoration-terracotta/50' : 'font-medium'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {currentRecord.errors > 0 && (
              <p className="text-center text-xs font-medium text-muted">
                Coups de pénalité sur ce trou : +{currentRecord.errors} (plafonné à Triple
                Bogey +3)
              </p>
            )}
          </section>
        ) : (
          /* Hole Completed — Fiche de l'Expert */
          <section className="space-y-4 animate-fade-slide-up">
            {scoreBadge && (
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-fairway p-4 text-linen shadow-md">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-serif text-xl font-bold shadow-sm ${
                      scoreBadge.tier === 'eagle'
                        ? 'bg-gold text-fairway-deep ring-2 ring-gold-soft'
                        : scoreBadge.tier === 'birdie'
                          ? 'bg-terracotta text-white'
                          : scoreBadge.tier === 'par'
                            ? 'bg-sage text-fairway-deep'
                            : 'bg-water text-white'
                    }`}
                  >
                    {currentRecord.strokes}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold font-bold">
                      Trou {holeNumber} terminé · Par {currentCase.par}
                    </p>
                    <p className="font-serif text-xl font-semibold">
                      {scoreBadge.label}{' '}
                      <span className="font-sans text-sm font-medium text-linen/85">
                        ({scoreBadge.diffFormatted})
                      </span>
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-7 w-7 shrink-0 text-gold" />
              </div>
            )}

            {round.lastFeedback && (
              <div className="rounded-2xl border border-green/35 bg-sage/75 p-3.5 text-sm leading-relaxed text-fairway-deep">
                <p className="font-bold">
                  {round.lastFeedback.revealedAnswer
                    ? 'Point retenu (plafond Triple Bogey atteint)'
                    : 'Balle dans la coupe !'}
                </p>
                <p className="mt-1">{round.lastFeedback.text}</p>
              </div>
            )}

            {/* Expert Sheet Card */}
            <article className="rounded-3xl border-2 border-gold/45 bg-card p-5 golf-card-shadow-lg">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-terracotta">
                    <BookOpenCheck className="h-4 w-4" />
                    Fiche de l&apos;Expert · Ajoutée au Carnet
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-fairway-deep">
                    {currentCase.expertSheet.title}
                  </h3>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {currentCase.expertSheet.approaches.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-semibold text-fairway"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                {currentCase.expertSheet.anatomyVisual && (
                  <AnatomyBoard
                    mode="solution"
                    boardId={currentCase.expertSheet.anatomyVisual.boardId}
                    pointIds={currentCase.expertSheet.anatomyVisual.pointIds}
                    gestureTip={currentCase.expertSheet.anatomyVisual.gestureTip}
                  />
                )}

                <div className="rounded-2xl bg-linen p-3.5 border border-border-soft">
                  <p className="text-xs font-bold uppercase tracking-wider text-fairway">
                    Protocole pratique
                  </p>
                  <p className="mt-1 text-ink">{currentCase.expertSheet.protocol}</p>
                </div>

                <div className="rounded-2xl bg-gold-soft p-3.5 border border-gold/40">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fairway-deep">
                    <AlertTriangle className="h-3.5 w-3.5 text-gold" />
                    Précautions essentielles
                  </p>
                  <p className="mt-1 text-ink">{currentCase.expertSheet.precaution}</p>
                </div>

                {currentCase.expertSheet.redFlag && (
                  <div className="rounded-2xl bg-terracotta-soft p-3.5 border border-terracotta/35">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Quand consulter / alerte
                    </p>
                    <p className="mt-1 text-ink">{currentCase.expertSheet.redFlag}</p>
                  </div>
                )}
              </div>
            </article>

            <button
              type="button"
              onClick={onNextHole}
              className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-fairway px-5 py-3.5 text-base font-semibold text-linen shadow-md transition hover:bg-fairway-deep active:scale-[0.99]"
            >
              <span>
                {isLastHole
                  ? 'Voir ma carte de score finale'
                  : `Trou suivant (${holeNumber + 1}/${totalHoles})`}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
