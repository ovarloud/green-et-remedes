import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  History,
  RotateCcw,
  Smartphone,
  Type,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatRelativeToPar } from '../engine/scoring';
import { getCourseById } from '../data/courses';
import type { CompletedRound } from '../types/game';

interface ProfileInstallScreenProps {
  playerName: string;
  onUpdatePlayerName: (name: string) => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  completedRounds: readonly CompletedRound[];
  isStandalone: boolean;
  canPromptInstall: boolean;
  onTriggerInstall: () => void;
  onOpenInstallGuide: () => void;
  onResetProgress: () => void;
}

export function ProfileInstallScreen({
  playerName,
  onUpdatePlayerName,
  largeText,
  onToggleLargeText,
  soundEnabled,
  onToggleSound,
  completedRounds,
  isStandalone,
  canPromptInstall,
  onTriggerInstall,
  onOpenInstallGuide,
  onResetProgress,
}: ProfileInstallScreenProps) {
  const [draftName, setDraftName] = useState(playerName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim() || 'Maman';
    onUpdatePlayerName(cleaned);
    setDraftName(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 pb-28 safe-top animate-fade-slide-up">
      <header className="rounded-3xl bg-fairway p-5 text-linen shadow-md">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-gold border border-gold/40">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-semibold">
              Profil &amp; Application
            </h1>
            <p className="text-xs text-linen/85">
              Confort de lecture, sons et installation sur téléphone
            </p>
          </div>
        </div>
      </header>

      {/* Player name */}
      <section className="rounded-2xl border border-border-soft bg-card p-4 golf-card-shadow">
        <h2 className="font-serif text-lg font-semibold text-fairway-deep">
          Prénom sur la carte de score
        </h2>
        <form onSubmit={handleSaveName} className="mt-2.5 flex gap-2">
          <input
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            maxLength={24}
            placeholder="Maman"
            className="min-w-0 flex-1 rounded-xl border border-border-soft bg-linen/50 px-3.5 py-2.5 text-sm text-ink focus:border-fairway focus:outline-none focus:ring-2 focus:ring-fairway/15"
          />
          <button
            type="submit"
            className="min-h-[46px] shrink-0 rounded-xl bg-fairway px-4 text-sm font-semibold text-linen hover:bg-fairway-deep"
          >
            Enregistrer
          </button>
        </form>
        {savedNotice && (
          <p className="mt-2 text-xs font-semibold text-green">
            Prénom mis à jour ✓
          </p>
        )}
      </section>

      {/* Accessibility & Audio */}
      <section className="divide-y divide-border-soft overflow-hidden rounded-2xl border border-border-soft bg-card golf-card-shadow">
        <button
          type="button"
          onClick={onToggleLargeText}
          className="flex min-h-[60px] w-full items-center justify-between gap-3 p-4 text-left hover:bg-linen/50"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-fairway">
              <Type className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Grand texte</p>
              <p className="text-xs text-muted">
                Agrandit l&apos;écriture pour encore plus de confort
              </p>
            </div>
          </div>
          <span
            className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition ${
              largeText ? 'bg-fairway justify-end' : 'bg-border-soft justify-start'
            }`}
          >
            <span className="h-6 w-6 rounded-full bg-white shadow-sm" />
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="flex min-h-[60px] w-full items-center justify-between gap-3 p-4 text-left hover:bg-linen/50"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-fairway">
              {soundEnabled ? (
                <Volume2 className="h-5 w-5" />
              ) : (
                <VolumeX className="h-5 w-5 text-muted" />
              )}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Sons doux du parcours</p>
              <p className="text-xs text-muted">
                Petit bruit de club, coupe et bunker
              </p>
            </div>
          </div>
          <span
            className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition ${
              soundEnabled ? 'bg-fairway justify-end' : 'bg-border-soft justify-start'
            }`}
          >
            <span className="h-6 w-6 rounded-full bg-white shadow-sm" />
          </span>
        </button>
      </section>

      {/* PWA Install Section */}
      <section className="rounded-2xl border border-gold/50 bg-gold-soft p-4 golf-card-shadow">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fairway text-gold">
            <Smartphone className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <h2 className="font-serif text-lg font-semibold text-fairway-deep">
              Installer sur mon téléphone
            </h2>
            {isStandalone ? (
              <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-green">
                <CheckCircle2 className="h-4 w-4" />
                Application installée et prête hors-ligne !
              </p>
            ) : (
              <>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Ajoutez Le Green des Remèdes sur l&apos;écran d&apos;accueil de votre
                  iPhone, Android ou tablette pour jouer plein écran et hors-ligne.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {canPromptInstall && (
                    <button
                      type="button"
                      onClick={onTriggerInstall}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-fairway px-4 py-2 text-sm font-semibold text-linen hover:bg-fairway-deep"
                    >
                      <Download className="h-4 w-4" />
                      Installer maintenant
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenInstallGuide}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-fairway/25 bg-card px-4 py-2 text-sm font-semibold text-fairway-deep hover:bg-linen"
                  >
                    Voir les 3 étapes
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Round History */}
      <section className="rounded-2xl border border-border-soft bg-card p-4 golf-card-shadow">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-fairway" />
          <h2 className="font-serif text-lg font-semibold text-fairway-deep">
            Historique des parties ({completedRounds.length})
          </h2>
        </div>

        {completedRounds.length === 0 ? (
          <p className="mt-2 text-sm text-muted">
            Vos cartes de score terminées apparaîtront ici.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border-soft/70">
            {completedRounds.slice(0, 12).map((r) => {
              const c = getCourseById(r.courseId);
              return (
                <li
                  key={r.roundId}
                  className="flex items-center justify-between gap-2 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">
                      {c.shortTitle} · {r.format} trous
                    </p>
                    <p className="text-xs text-muted">
                      {new Date(r.completedAt).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-serif text-base font-bold text-fairway-deep">
                      {r.totalStrokes}
                    </span>{' '}
                    <span
                      className={`text-xs font-bold ${
                        r.relativeToPar < 0
                          ? 'text-terracotta'
                          : r.relativeToPar > 0
                            ? 'text-water'
                            : 'text-green'
                      }`}
                    >
                      ({formatRelativeToPar(r.relativeToPar)})
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Reset Progress */}
      <section className="rounded-2xl border border-border-soft bg-card p-4">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-terracotta/30 bg-terracotta-soft/40 px-4 py-2 text-xs font-semibold text-terracotta hover:bg-terracotta-soft"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réinitialiser toute ma progression
          </button>
        ) : (
          <div className="space-y-2.5 text-center">
            <p className="text-sm font-semibold text-ink">
              Effacer l&apos;historique et les fiches débloquées ?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] rounded-xl border border-border-soft bg-linen px-3 text-sm font-semibold text-ink"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[44px] rounded-xl bg-terracotta px-3 text-sm font-semibold text-white"
              >
                Confirmer
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
