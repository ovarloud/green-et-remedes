import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Hand,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { ALL_CASES } from '../data/cases';
import { COURSES, getCourseById } from '../data/courses';
import { ANATOMY_BOARDS, ANATOMY_BODY_GROUPS } from '../data/anatomyAtlas';
import type { AnatomyBoardId, AnatomyBodyGroup, ThematicCourseId } from '../types/game';
import { AnatomyBoard } from './AnatomyBoard';

interface CarnetScreenProps {
  unlockedSheets: readonly string[];
}

export function CarnetScreen({ unlockedSheets }: CarnetScreenProps) {
  const [subTab, setSubTab] = useState<'fiches' | 'atlas'>('fiches');
  const [query, setQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState<ThematicCourseId | 'all'>('all');
  const [openCaseId, setOpenCaseId] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<AnatomyBodyGroup>('mains');
  const [selectedBoardId, setSelectedBoardId] = useState<AnatomyBoardId>('hand-dorsal');

  const unlockedSet = useMemo(() => new Set(unlockedSheets), [unlockedSheets]);

  // Compute all anatomy points unlocked from completed cases (both visual solutions & quiz prompts)
  const unlockedPointIds = useMemo(() => {
    const ids = new Set<string>();
    for (const c of ALL_CASES) {
      if (!unlockedSet.has(c.id)) continue;
      if (c.expertSheet.anatomyVisual) {
        for (const pid of c.expertSheet.anatomyVisual.pointIds) {
          ids.add(pid);
        }
      }
      for (const s of c.steps) {
        if (s.anatomyPrompt) {
          const correct = s.options.find((o) => o.isCorrect);
          if (correct?.anatomyPointId) {
            ids.add(correct.anatomyPointId);
          }
        }
      }
    }
    return ids;
  }, [unlockedSet]);

  const totalAtlasPoints = useMemo(
    () => ANATOMY_BOARDS.reduce((sum, b) => sum + b.points.length, 0),
    []
  );

  const boardsInGroup = useMemo(
    () => ANATOMY_BOARDS.filter((b) => b.bodyGroup === selectedGroup),
    [selectedGroup]
  );

  const unlockedCases = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ALL_CASES.filter((c) => {
      if (!unlockedSet.has(c.id)) return false;
      if (filterCourse !== 'all' && c.courseId !== filterCourse) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        c.title,
        c.categoryLabel,
        c.expertSheet.title,
        c.expertSheet.protocol,
        c.expertSheet.precaution,
        c.expertSheet.approaches.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [filterCourse, query, unlockedSet]);

  const thematicCourses = COURSES.filter(
    (c): c is typeof c & { id: ThematicCourseId } => c.id !== 'grand-tour-provence'
  );

  const handleSelectGroup = (group: AnatomyBodyGroup) => {
    setSelectedGroup(group);
    const first = ANATOMY_BOARDS.find((b) => b.bodyGroup === group);
    if (first) setSelectedBoardId(first.id);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 safe-top animate-fade-slide-up">
      <header className="rounded-3xl bg-fairway p-5 text-linen shadow-md">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-gold border border-gold/40">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-semibold">
              Mon Carnet de Remèdes
            </h1>
            <p className="text-xs text-linen/85">
              {unlockedSheets.length} / {ALL_CASES.length} fiches ·{' '}
              {unlockedPointIds.size} / {totalAtlasPoints} points débloqués
            </p>
          </div>
        </div>
        <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-fairway-deep/70">
          <div
            className="h-full rounded-full bg-gold transition-all duration-500"
            style={{
              width: `${Math.round((unlockedSheets.length / ALL_CASES.length) * 100)}%`,
            }}
          />
        </div>
      </header>

      {/* Sub-navigation: Fiches / Atlas des points */}
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-border-soft bg-linen-deep/80 p-1.5">
        <button
          type="button"
          onClick={() => setSubTab('fiches')}
          className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition ${
            subTab === 'fiches'
              ? 'bg-card text-fairway-deep shadow-sm ring-1 ring-fairway/15'
              : 'text-muted hover:text-ink'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Fiches ({unlockedSheets.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('atlas')}
          className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold transition ${
            subTab === 'atlas'
              ? 'bg-card text-fairway-deep shadow-sm ring-1 ring-fairway/15'
              : 'text-muted hover:text-ink'
          }`}
        >
          <Hand className="h-4 w-4" />
          <span>Atlas des points</span>
        </button>
      </div>

      {subTab === 'fiches' ? (
        <>
          {/* Search & Course filter */}
          <div className="mt-4 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher : mal de dos, GI4, citronnier, lavande…"
                className="w-full rounded-2xl border border-border-soft bg-card py-3 pl-10 pr-10 text-sm text-ink placeholder:text-muted/70 focus:border-fairway focus:outline-none focus:ring-2 focus:ring-fairway/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
                  aria-label="Effacer la recherche"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setFilterCourse('all')}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  filterCourse === 'all'
                    ? 'bg-fairway text-linen'
                    : 'bg-card border border-border-soft text-muted hover:text-ink'
                }`}
              >
                Toutes ({unlockedSheets.length})
              </button>
              {thematicCourses.map((c) => {
                const count = ALL_CASES.filter(
                  (item) => item.courseId === c.id && unlockedSet.has(item.id)
                ).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilterCourse(c.id)}
                    className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                      filterCourse === c.id
                        ? 'bg-fairway text-linen'
                        : 'bg-card border border-border-soft text-muted hover:text-ink'
                    }`}
                  >
                    {c.shortTitle} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div className="mt-4 space-y-3">
            {unlockedSheets.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border-soft bg-card/70 p-8 text-center">
                <BookOpen className="mx-auto h-10 w-10 text-muted/50" />
                <h2 className="mt-3 font-serif text-lg font-semibold text-fairway-deep">
                  Votre carnet est prêt à être rempli
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  À chaque trou terminé, la fiche pratique de l&apos;expert est ajoutée
                  ici pour pouvoir la relire quand vous voulez, même hors-ligne.
                </p>
              </div>
            ) : unlockedCases.length === 0 ? (
              <div className="rounded-2xl border border-border-soft bg-card p-6 text-center text-sm text-muted">
                Aucune fiche débloquée ne correspond à cette recherche.
              </div>
            ) : (
              unlockedCases.map((item) => {
                const course = getCourseById(item.courseId);
                const isOpen = openCaseId === item.id;
                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-border-soft bg-card golf-card-shadow"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCaseId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-linen/40"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                            style={{
                              backgroundColor: `${course.accentColor}1A`,
                              color: course.accentColor,
                            }}
                          >
                            {course.shortTitle}
                          </span>
                          <span className="text-[11px] font-medium text-muted">
                            Par {item.par}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-base font-semibold text-fairway-deep">
                          {item.expertSheet.title}
                        </h3>
                      </div>
                      <span className="shrink-0 text-muted">
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="space-y-3 border-t border-border-soft bg-linen/40 p-4 text-sm leading-relaxed">
                        <div className="flex flex-wrap gap-1.5">
                          {item.expertSheet.approaches.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-semibold text-fairway"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {item.expertSheet.anatomyVisual && (
                          <AnatomyBoard
                            mode="solution"
                            boardId={item.expertSheet.anatomyVisual.boardId}
                            pointIds={item.expertSheet.anatomyVisual.pointIds}
                            gestureTip={item.expertSheet.anatomyVisual.gestureTip}
                          />
                        )}

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-fairway">
                            Protocole
                          </p>
                          <p className="mt-1 text-ink">{item.expertSheet.protocol}</p>
                        </div>
                        <div className="rounded-xl bg-gold-soft p-3 border border-gold/40">
                          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fairway-deep">
                            <AlertTriangle className="h-3.5 w-3.5 text-gold" />
                            Précautions
                          </p>
                          <p className="mt-1 text-ink">{item.expertSheet.precaution}</p>
                        </div>
                        {item.expertSheet.redFlag && (
                          <div className="rounded-xl bg-terracotta-soft p-3 border border-terracotta/35">
                            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              Quand consulter / alerte
                            </p>
                            <p className="mt-1 text-ink">{item.expertSheet.redFlag}</p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </>
      ) : (
        /* Atlas des points */
        <div className="mt-4 space-y-3">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {ANATOMY_BODY_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleSelectGroup(g.id)}
                className={`min-h-[42px] shrink-0 rounded-full px-4 text-xs font-bold transition ${
                  selectedGroup === g.id
                    ? 'bg-fairway text-linen shadow-xs'
                    : 'bg-card border border-border-soft text-muted hover:text-ink'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          {boardsInGroup.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {boardsInGroup.map((b) => {
                const count = b.points.filter((p) => unlockedPointIds.has(p.id)).length;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBoardId(b.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      selectedBoardId === b.id
                        ? 'bg-gold-soft text-fairway-deep border border-gold'
                        : 'bg-card border border-border-soft text-muted hover:text-ink'
                    }`}
                  >
                    {b.shortTitle} ({count}/{b.points.length})
                  </button>
                );
              })}
            </div>
          )}

          <AnatomyBoard
            key={selectedBoardId}
            mode="atlas"
            boardId={selectedBoardId}
            unlockedPointIds={unlockedPointIds}
          />
        </div>
      )}

      <footer className="mt-6 rounded-2xl border border-border-soft bg-linen-deep/50 p-3.5 text-center text-xs leading-relaxed text-muted">
        Fiches et planches pédagogiques à titre informatif : ne se substituent jamais à
        un avis médical. Urgences : <strong>15</strong>.
      </footer>
    </div>
  );
}
