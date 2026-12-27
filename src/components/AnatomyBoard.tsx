import { useState } from 'react';
import { CheckCircle2, Hand, Lock, Sparkles, X } from 'lucide-react';
import { getAnatomyBoardById, getAnatomyPointById } from '../data/anatomyAtlas';
import type { AnatomyBoardId, StepOption } from '../types/game';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

interface AnatomyBoardQuizProps {
  mode: 'quiz';
  boardId: AnatomyBoardId;
  instruction?: string;
  options: readonly StepOption[];
  wrongOptionIds: ReadonlySet<string>;
  onSelectOption: (option: StepOption) => void;
}

interface AnatomyBoardSolutionProps {
  mode: 'solution';
  boardId: AnatomyBoardId;
  pointIds: readonly string[];
  gestureTip: string;
}

interface AnatomyBoardAtlasProps {
  mode: 'atlas';
  boardId: AnatomyBoardId;
  unlockedPointIds: ReadonlySet<string>;
}

type AnatomyBoardProps =
  | AnatomyBoardQuizProps
  | AnatomyBoardSolutionProps
  | AnatomyBoardAtlasProps;

export function AnatomyBoard(props: AnatomyBoardProps) {
  const board = getAnatomyBoardById(props.boardId);
  const [selectedAtlasPointId, setSelectedAtlasPointId] = useState<string | null>(() => {
    if (props.mode !== 'atlas') return null;
    const firstUnlocked = board.points.find((p) => props.unlockedPointIds.has(p.id));
    return firstUnlocked?.id ?? null;
  });

  if (props.mode === 'quiz') {
    return (
      <div className="rounded-3xl border border-border-soft bg-[#F8F5EE] p-3.5 sm:p-4 golf-card-shadow">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fairway px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-linen">
            <Hand className="h-3.5 w-3.5 text-gold" />
            {board.shortTitle}
          </span>
          <span className="text-[11px] font-semibold text-muted">
            {props.instruction ?? 'Touchez A, B, C ou D sur le schéma'}
          </span>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[330px] overflow-hidden rounded-2xl border border-border-soft/80 bg-[#F7F4EB]">
          <img
            src={board.imageUrl}
            alt={`Planche anatomique : ${board.title}`}
            className="h-full w-full object-contain select-none pointer-events-none"
            draggable={false}
          />

          {props.options.map((opt, idx) => {
            if (!opt.anatomyPointId) return null;
            const pt = getAnatomyPointById(opt.anatomyPointId);
            if (!pt || pt.boardId !== board.id) return null;
            const isWrong = props.wrongOptionIds.has(opt.id);
            const letter = OPTION_LETTERS[idx] ?? '?';

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isWrong}
                onClick={() => props.onSelectOption(opt)}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                aria-label={`Point ${letter} : ${opt.label}`}
                className={`group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isWrong ? 'cursor-not-allowed' : 'cursor-pointer active:scale-95'
                }`}
              >
                {!isWrong && (
                  <span className="pointer-events-none absolute h-9 w-9 rounded-full bg-fairway/25 animate-ping [animation-duration:2.6s]" />
                )}
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold shadow-md transition ${
                    isWrong
                      ? 'border-terracotta/50 bg-terracotta-soft text-terracotta opacity-75'
                      : 'border-linen bg-fairway text-linen group-hover:scale-110 group-hover:bg-terracotta'
                  }`}
                >
                  {isWrong ? <X className="h-4 w-4 stroke-[2.6]" /> : letter}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-2.5 text-center text-[11px] leading-snug text-muted">
          Appuyez directement sur le point choisi sur la planche (ou sur le bouton correspondant ci-dessous).
        </p>
      </div>
    );
  }

  if (props.mode === 'solution') {
    const highlightedPoints = props.pointIds
      .map((id) => getAnatomyPointById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.boardId === board.id));

    return (
      <div className="rounded-2xl border border-gold/45 bg-[#F8F5EE] p-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-fairway">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Où appuyer · {board.title}
          </span>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl border border-border-soft bg-[#F7F4EB]">
          <img
            src={board.imageUrl}
            alt={`Zone d'acupression : ${board.title}`}
            className="h-full w-full object-contain select-none pointer-events-none"
            draggable={false}
          />
          {highlightedPoints.map((pt, i) => (
            <div
              key={pt.id}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute -inset-2.5 rounded-full bg-gold/40 animate-ping [animation-duration:2.2s]" />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gold text-[10px] font-extrabold text-fairway-deep shadow-lg">
                {highlightedPoints.length > 1 ? i + 1 : '✓'}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {highlightedPoints.map((pt, i) => (
            <div
              key={pt.id}
              className="rounded-xl border border-border-soft bg-card p-2.5 text-xs leading-relaxed"
            >
              <p className="font-bold text-fairway-deep">
                {highlightedPoints.length > 1 ? `${i + 1}. ` : ''}
                {pt.code} — {pt.name}
              </p>
              <p className="mt-0.5 text-ink">
                <strong>Repère :</strong> {pt.landmark}
              </p>
            </div>
          ))}
          <div className="flex items-start gap-2 rounded-xl bg-sage/65 p-2.5 text-xs leading-relaxed text-fairway-deep">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
            <p>
              <strong>Geste conseillé :</strong> {props.gestureTip}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Atlas browsing mode (inside CarnetScreen)
  const unlockedOnBoard = board.points.filter((p) => props.unlockedPointIds.has(p.id));
  const activePoint =
    board.points.find(
      (p) => p.id === selectedAtlasPointId && props.unlockedPointIds.has(p.id)
    ) ??
    unlockedOnBoard[0] ??
    null;

  return (
    <div className="space-y-3">
      <div className="rounded-3xl border border-border-soft bg-[#F8F5EE] p-3.5 golf-card-shadow">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg font-semibold text-fairway-deep">
              {board.title}
            </h3>
            <p className="text-xs text-muted">{board.description}</p>
          </div>
          <span className="shrink-0 rounded-full bg-sage px-2.5 py-1 text-[11px] font-bold text-fairway">
            {unlockedOnBoard.length}/{board.points.length}
          </span>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[330px] overflow-hidden rounded-2xl border border-border-soft bg-[#F7F4EB]">
          <img
            src={board.imageUrl}
            alt={`Atlas anatomique : ${board.title}`}
            className="h-full w-full object-contain select-none pointer-events-none"
            draggable={false}
          />
          {board.points.map((pt) => {
            const isUnlocked = props.unlockedPointIds.has(pt.id);
            const isSelected = activePoint?.id === pt.id;
            return (
              <button
                key={pt.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => setSelectedAtlasPointId(pt.id)}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                aria-label={
                  isUnlocked
                    ? `${pt.code} : ${pt.name}`
                    : `Point à débloquer en jouant`
                }
                className={`absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none ${
                  isUnlocked ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                {isUnlocked ? (
                  <span
                    className={`flex items-center justify-center rounded-full border-2 font-extrabold shadow-md transition ${
                      isSelected
                        ? 'h-9 w-9 border-white bg-gold text-[10px] text-fairway-deep ring-2 ring-gold/60'
                        : 'h-7 w-7 border-linen bg-fairway text-[9px] text-linen hover:scale-110'
                    }`}
                  >
                    {pt.code.length <= 4 ? pt.code : '•'}
                  </span>
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border-soft bg-card/85 text-muted/65 shadow-xs">
                    <Lock className="h-3 w-3" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-center text-[11px] text-muted">
          {unlockedOnBoard.length === 0
            ? 'Jouez le Golf de l’Acupression & Réflexologie pour débloquer les points de cette planche.'
            : 'Touchez un point débloqué sur l’image pour lire son repère et son geste.'}
        </p>
      </div>

      {activePoint && (
        <article className="rounded-2xl border-2 border-gold/45 bg-card p-4 text-sm leading-relaxed golf-card-shadow">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-fairway-deep">
              {activePoint.code}
            </span>
            <h4 className="font-serif text-lg font-semibold text-fairway-deep">
              {activePoint.name}
            </h4>
          </div>
          <p className="mt-2 text-ink">
            <strong>Où appuyer :</strong> {activePoint.landmark}
          </p>
          <p className="mt-1.5 text-ink">
            <strong>Bienfaits :</strong> {activePoint.mainBenefits}
          </p>
          <div className="mt-2.5 rounded-xl bg-sage/60 p-3 text-xs text-fairway-deep">
            <strong>Geste :</strong> {activePoint.gesture}
          </div>
          <div className="mt-2 rounded-xl bg-gold-soft p-3 text-xs text-ink border border-gold/35">
            <strong>Précaution :</strong> {activePoint.precaution}
          </div>
        </article>
      )}
    </div>
  );
}
