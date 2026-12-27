import {
  ChevronRight,
  Download,
  Flag,
  Flower2,
  Hand,
  HeartPulse,
  Leaf,
  Play,
  Sprout,
  Sun,
  Trophy,
} from 'lucide-react';
import { COURSES, getCourseById } from '../data/courses';
import { ALL_CASES } from '../data/cases';
import { formatRelativeToPar } from '../engine/scoring';
import type {
  ActiveRoundState,
  CompletedRound,
  CourseId,
  CourseMetadata,
  RoundFormat,
} from '../types/game';

interface HomeScreenProps {
  playerName: string;
  selectedFormat: RoundFormat;
  onSelectFormat: (format: RoundFormat) => void;
  activeRound: ActiveRoundState | null;
  onResumeRound: () => void;
  onAbandonRound: () => void;
  onStartCourse: (courseId: CourseId) => void;
  unlockedSheets: readonly string[];
  completedRounds: readonly CompletedRound[];
  isStandalone: boolean;
  onOpenInstallGuide: () => void;
}

const COURSE_ICONS: Record<CourseMetadata['iconName'], typeof HeartPulse> = {
  HeartPulse,
  Hand,
  Leaf,
  Sprout,
  Flower2,
  Sun,
};

export function HomeScreen({
  playerName,
  selectedFormat,
  onSelectFormat,
  activeRound,
  onResumeRound,
  onAbandonRound,
  onStartCourse,
  unlockedSheets,
  completedRounds,
  isStandalone,
  onOpenInstallGuide,
}: HomeScreenProps) {
  const unlockedSet = new Set(unlockedSheets);

  const getCourseProgress = (courseId: CourseId) => {
    const pool =
      courseId === 'grand-tour-provence'
        ? ALL_CASES
        : ALL_CASES.filter((c) => c.courseId === courseId);
    const unlocked = pool.filter((c) => unlockedSet.has(c.id)).length;
    return { unlocked, total: pool.length };
  };

  const getBestScore = (courseId: CourseId, format: RoundFormat) => {
    const rounds = completedRounds.filter(
      (r) => r.courseId === courseId && r.format === format
    );
    if (rounds.length === 0) return null;
    return rounds.reduce((best, r) =>
      r.relativeToPar < best.relativeToPar ? r : best
    );
  };

  const activeCourse = activeRound ? getCourseById(activeRound.courseId) : null;
  const activeCompletedCount = activeRound
    ? activeRound.records.filter((r) => r.completed).length
    : 0;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 safe-top animate-fade-slide-up">
      {/* Club-house Header */}
      <header className="relative overflow-hidden rounded-3xl bg-fairway p-5 text-linen shadow-lg">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gold/15 blur-xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-green-light/25 blur-lg" />

        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img
              src="./icons/apple-touch-icon.png"
              alt="Logo Le Green des Remèdes"
              className="h-12 w-12 shrink-0 rounded-xl border border-gold/40 shadow-sm"
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                Club-House Provençal
              </p>
              <h1 className="font-serif text-2xl font-semibold leading-tight text-linen">
                Le Green des Remèdes
              </h1>
            </div>
          </div>

          {!isStandalone && (
            <button
              type="button"
              onClick={onOpenInstallGuide}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-fairway-deep shadow-sm transition hover:brightness-105"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Installer</span>
            </button>
          )}
        </div>

        <p className="relative mt-3.5 text-sm leading-relaxed text-linen/90">
          Bonjour <strong>{playerName || 'Maman'}</strong> ! Choisissez votre parcours du
          jour pour soigner vos proches ou chouchouter le jardin du Sud.
        </p>

        <div className="relative mt-4 flex flex-wrap items-center gap-3 text-xs text-linen/85">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fairway-deep/60 px-3 py-1">
            <Flag className="h-3.5 w-3.5 text-gold" />
            {unlockedSheets.length} / {ALL_CASES.length} fiches collectées
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fairway-deep/60 px-3 py-1">
            <Trophy className="h-3.5 w-3.5 text-gold" />
            {completedRounds.length}{' '}
            {completedRounds.length <= 1 ? 'partie terminée' : 'parties terminées'}
          </span>
        </div>
      </header>

      {/* Active Round Resume Banner */}
      {activeRound && activeCourse && (
        <section className="mt-4 rounded-2xl border-2 border-gold/60 bg-gold-soft p-4 golf-card-shadow">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Partie en cours
              </p>
              <h2 className="font-serif text-lg font-semibold text-fairway-deep">
                {activeCourse.shortTitle}
              </h2>
              <p className="mt-0.5 text-sm text-muted">
                Trou {activeRound.currentHoleIndex + 1} sur {activeRound.format} ·{' '}
                {activeCompletedCount} terminé{activeCompletedCount > 1 ? 's' : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onResumeRound}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-1.5 rounded-xl bg-fairway px-4 py-2 text-sm font-semibold text-linen shadow-sm hover:bg-fairway-deep"
            >
              <Play className="h-4 w-4 fill-current" />
              Reprendre
            </button>
          </div>
          <div className="mt-2.5 flex justify-end">
            <button
              type="button"
              onClick={onAbandonRound}
              className="text-xs font-medium text-muted underline underline-offset-2 hover:text-terracotta"
            >
              Abandonner cette partie
            </button>
          </div>
        </section>
      )}

      {/* Format Selector */}
      <section className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-fairway-deep">
            Format de votre partie
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-linen-deep/80 p-1.5 border border-border-soft">
          <button
            type="button"
            onClick={() => onSelectFormat(18)}
            className={`min-h-[50px] rounded-xl px-3 py-2 text-sm font-semibold transition ${
              selectedFormat === 18
                ? 'bg-card text-fairway-deep shadow-sm ring-1 ring-fairway/15'
                : 'text-muted hover:text-ink'
            }`}
          >
            <span className="block font-bold">18 Trous</span>
            <span className="block text-[11px] font-medium opacity-80">
              Parcours complet · Par 72
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSelectFormat(9)}
            className={`min-h-[50px] rounded-xl px-3 py-2 text-sm font-semibold transition ${
              selectedFormat === 9
                ? 'bg-card text-fairway-deep shadow-sm ring-1 ring-fairway/15'
                : 'text-muted hover:text-ink'
            }`}
          >
            <span className="block font-bold">Express 9 Trous</span>
            <span className="block text-[11px] font-medium opacity-80">
              Partie rapide · Par 36
            </span>
          </button>
        </div>
      </section>

      {/* Course Cards */}
      <section className="mt-5 space-y-3">
        <h2 className="font-serif text-lg font-semibold text-fairway-deep">
          Choisissez votre parcours
        </h2>

        {COURSES.map((course) => {
          const Icon = COURSE_ICONS[course.iconName];
          const progress = getCourseProgress(course.id);
          const pct =
            progress.total > 0
              ? Math.round((progress.unlocked / progress.total) * 100)
              : 0;
          const best = getBestScore(course.id, selectedFormat);

          return (
            <button
              key={course.id}
              type="button"
              onClick={() => onStartCourse(course.id)}
              className="group w-full rounded-2xl border border-border-soft bg-card p-4 text-left transition hover:border-fairway/40 hover:bg-white active:scale-[0.99] golf-card-shadow"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{ backgroundColor: course.accentColor }}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${course.accentColor}1A`,
                        color: course.accentColor,
                      }}
                    >
                      {course.badgeLabel}
                    </span>
                    {best && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-0.5 text-[10px] font-bold text-fairway-deep border border-gold/40">
                        <Trophy className="h-2.5 w-2.5 text-gold" />
                        Record : {formatRelativeToPar(best.relativeToPar)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-fairway-deep group-hover:text-fairway">
                    {course.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {course.description}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-linen-deep">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: course.accentColor,
                        }}
                      />
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold text-muted">
                      {progress.unlocked}/{progress.total} fiches
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-fairway transition group-hover:bg-fairway group-hover:text-linen">
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Subtle medical disclaimer */}
      <footer className="mt-6 rounded-2xl border border-border-soft bg-linen-deep/50 p-3.5 text-center text-xs leading-relaxed text-muted">
        <strong>Note bien-être :</strong> la naturopathie et les plantes accompagnent le
        confort au quotidien mais ne remplacent jamais l&apos;avis d&apos;un médecin ou un
        traitement médical. En cas d&apos;urgence, composez le <strong>15</strong>.
      </footer>
    </div>
  );
}
