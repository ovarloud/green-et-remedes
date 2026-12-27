import { useEffect, useState } from 'react';
import { ALL_CASES } from './data/cases';
import { createActiveRoundState } from './engine/courseGenerator';
import { calculateHoleStrokes } from './engine/scoring';
import {
  playHazardSound,
  playHoleInSound,
  playSwingSound,
  playVictorySound,
} from './engine/sound';
import { loadProfile, resetAllProgress, saveProfile } from './engine/storage';
import type {
  ActiveRoundState,
  CompletedRound,
  CourseId,
  RoundFormat,
  StepOption,
  UserProfileState,
} from './types/game';
import { BottomNav, type MainTab } from './components/BottomNav';
import { CarnetScreen } from './components/CarnetScreen';
import { HoleView } from './components/HoleView';
import { HomeScreen } from './components/HomeScreen';
import { InstallGuideModal } from './components/InstallGuideModal';
import { ProfileInstallScreen } from './components/ProfileInstallScreen';
import { RoundCompleteScreen } from './components/RoundCompleteScreen';
import { ScorecardModal } from './components/ScorecardModal';
import { WelcomeModal } from './components/WelcomeModal';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type AppScreen = 'main' | 'playing' | 'summary';

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true
  );
}

export default function App() {
  const [profile, setProfile] = useState<UserProfileState>(() => loadProfile());
  const [selectedFormat, setSelectedFormat] = useState<RoundFormat>(18);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [screen, setScreen] = useState<AppScreen>('main');
  const [scorecardOpen, setScorecardOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [summaryRound, setSummaryRound] = useState<{
    round: CompletedRound;
    isNewBest: boolean;
  } | null>(null);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(() => detectStandalone());

  // Persist profile automatically on every state update
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  // Apply senior-friendly large text scaling on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('text-scale-lg', profile.largeText);
  }, [profile.largeText]);

  // Listen for Android/Chrome PWA install prompt & standalone state
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    const mq = window.matchMedia('(display-mode: standalone)');
    const onMqChange = () => setIsStandalone(detectStandalone());
    mq.addEventListener?.('change', onMqChange);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      mq.removeEventListener?.('change', onMqChange);
    };
  }, []);

  const handleTriggerInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    }
  };

  const handleCompleteWelcome = (name: string) => {
    setProfile((prev) => ({
      ...prev,
      playerName: name,
      hasCompletedWelcome: true,
    }));
  };

  const handleStartCourse = (courseId: CourseId) => {
    const activeRound = createActiveRoundState(
      courseId,
      selectedFormat,
      ALL_CASES,
      profile.seenCases
    );
    setProfile((prev) => ({
      ...prev,
      activeRound,
    }));
    setSummaryRound(null);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeRound = () => {
    if (!profile.activeRound) return;
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAbandonRound = () => {
    setProfile((prev) => ({ ...prev, activeRound: null }));
  };

  const handleRevealHint = () => {
    setProfile((prev) => {
      const round = prev.activeRound;
      if (!round || round.hintRevealedForCurrentStep || round.showingExpertSheet) {
        return prev;
      }
      const nextRecords = [...round.records];
      const rec = { ...nextRecords[round.currentHoleIndex] };
      rec.hintsUsed += 1;
      nextRecords[round.currentHoleIndex] = rec;

      return {
        ...prev,
        activeRound: {
          ...round,
          hintRevealedForCurrentStep: true,
          records: nextRecords,
        },
      };
    });
  };

  const completeCurrentHole = (
    round: ActiveRoundState,
    prevProfile: UserProfileState,
    errorsCount: number,
    hintsCount: number,
    feedbackText: string,
    revealedAnswer: boolean
  ): UserProfileState => {
    const currentCase = round.holes[round.currentHoleIndex];
    const strokes = calculateHoleStrokes(currentCase.par, errorsCount, hintsCount);
    const nextRecords = [...round.records];
    nextRecords[round.currentHoleIndex] = {
      ...nextRecords[round.currentHoleIndex],
      errors: errorsCount,
      hintsUsed: hintsCount,
      strokes,
      completed: true,
    };

    const nextSeen = {
      ...prevProfile.seenCases,
      [currentCase.id]: Date.now(),
    };
    const nextUnlocked = prevProfile.unlockedSheets.includes(currentCase.id)
      ? prevProfile.unlockedSheets
      : [...prevProfile.unlockedSheets, currentCase.id];

    return {
      ...prevProfile,
      seenCases: nextSeen,
      unlockedSheets: nextUnlocked,
      activeRound: {
        ...round,
        records: nextRecords,
        showingExpertSheet: true,
        lastFeedback: {
          type: 'correct',
          text: feedbackText,
          revealedAnswer,
        },
      },
    };
  };

  const handleSelectOption = (option: StepOption) => {
    const currentRound = profile.activeRound;
    if (!currentRound || currentRound.showingExpertSheet) return;
    if (currentRound.selectedWrongOptionIds.includes(option.id)) return;

    const currentCase = currentRound.holes[currentRound.currentHoleIndex];
    const currentStep = currentCase.steps[currentRound.currentStepIndex];
    const currentRec = currentRound.records[currentRound.currentHoleIndex];

    if (option.isCorrect) {
      const isLastStep = currentRound.currentStepIndex === currentCase.steps.length - 1;
      if (isLastStep) {
        playHoleInSound(profile.soundEnabled);
        setProfile((prev) =>
          prev.activeRound
            ? completeCurrentHole(
                prev.activeRound,
                prev,
                prev.activeRound.records[prev.activeRound.currentHoleIndex].errors,
                prev.activeRound.records[prev.activeRound.currentHoleIndex].hintsUsed,
                option.feedback,
                false
              )
            : prev
        );
      } else {
        playSwingSound(profile.soundEnabled);
        setProfile((prev) => {
          if (!prev.activeRound) return prev;
          return {
            ...prev,
            activeRound: {
              ...prev.activeRound,
              currentStepIndex: prev.activeRound.currentStepIndex + 1,
              selectedWrongOptionIds: [],
              hintRevealedForCurrentStep: false,
              lastFeedback: {
                type: 'correct',
                text: option.feedback,
              },
            },
          };
        });
      }
      return;
    }

    // Wrong option -> hazard penalty (+1 stroke, capped at Triple Bogey +3)
    const nextErrors = currentRec.errors + 1;
    playHazardSound(profile.soundEnabled);

    if (nextErrors >= 3) {
      const correctOption = currentStep.options.find((o) => o.isCorrect);
      const explain = `${option.feedback} — Bonne réponse : « ${
        correctOption?.label ?? ''
      } ». ${correctOption?.feedback ?? ''}`;

      setProfile((prev) => {
        if (!prev.activeRound) return prev;
        const idx = prev.activeRound.currentHoleIndex;
        const isLastStep =
          prev.activeRound.currentStepIndex ===
          prev.activeRound.holes[idx].steps.length - 1;

        if (isLastStep) {
          return completeCurrentHole(
            prev.activeRound,
            prev,
            nextErrors,
            prev.activeRound.records[idx].hintsUsed,
            explain,
            true
          );
        }

        // Advance cleanly to next step after hitting the Triple Bogey cap
        const nextRecords = [...prev.activeRound.records];
        nextRecords[idx] = { ...nextRecords[idx], errors: nextErrors };
        return {
          ...prev,
          activeRound: {
            ...prev.activeRound,
            records: nextRecords,
            currentStepIndex: prev.activeRound.currentStepIndex + 1,
            selectedWrongOptionIds: [],
            hintRevealedForCurrentStep: false,
            lastFeedback: {
              type: 'correct',
              text: explain,
              revealedAnswer: true,
            },
          },
        };
      });
      return;
    }

    setProfile((prev) => {
      if (!prev.activeRound) return prev;
      const idx = prev.activeRound.currentHoleIndex;
      const nextRecords = [...prev.activeRound.records];
      nextRecords[idx] = { ...nextRecords[idx], errors: nextErrors };

      return {
        ...prev,
        activeRound: {
          ...prev.activeRound,
          records: nextRecords,
          selectedWrongOptionIds: [...prev.activeRound.selectedWrongOptionIds, option.id],
          lastFeedback: {
            type: 'error',
            hazard: option.hazard ?? 'bunker',
            text: option.feedback,
          },
        },
      };
    });
  };

  const handleNextHole = () => {
    const round = profile.activeRound;
    if (!round) return;

    const isLastHole = round.currentHoleIndex === round.format - 1;
    if (!isLastHole) {
      setProfile((prev) => {
        if (!prev.activeRound) return prev;
        return {
          ...prev,
          activeRound: {
            ...prev.activeRound,
            currentHoleIndex: prev.activeRound.currentHoleIndex + 1,
            currentStepIndex: 0,
            selectedWrongOptionIds: [],
            hintRevealedForCurrentStep: false,
            lastFeedback: null,
            showingExpertSheet: false,
          },
        };
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Round Complete!
    const totalPar = round.records.reduce((acc, r) => acc + r.par, 0);
    const totalStrokes = round.records.reduce((acc, r) => acc + r.strokes, 0);
    const relativeToPar = totalStrokes - totalPar;

    const previousSame = profile.completedRounds.filter(
      (r) => r.courseId === round.courseId && r.format === round.format
    );
    const bestPrev =
      previousSame.length > 0
        ? Math.min(...previousSame.map((r) => r.relativeToPar))
        : null;
    const isNewBest = bestPrev === null || relativeToPar < bestPrev;

    const completed: CompletedRound = {
      roundId: round.roundId,
      courseId: round.courseId,
      format: round.format,
      completedAt: Date.now(),
      totalPar,
      totalStrokes,
      relativeToPar,
      playerName: profile.playerName || 'Maman',
      holeScores: round.holes.map((h, i) => ({
        holeNumber: i + 1,
        caseId: h.id,
        par: h.par,
        strokes: round.records[i].strokes,
        title: h.title,
      })),
    };

    playVictorySound(profile.soundEnabled);
    setProfile((prev) => ({
      ...prev,
      activeRound: null,
      completedRounds: [completed, ...prev.completedRounds],
    }));
    setSummaryRound({ round: completed, isNewBest });
    setScreen('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] bg-linen text-ink">
      {screen === 'playing' && profile.activeRound ? (
        <HoleView
          round={profile.activeRound}
          soundEnabled={profile.soundEnabled}
          onToggleSound={() =>
            setProfile((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onBackHome={() => {
            setScreen('main');
            setActiveTab('home');
          }}
          onOpenScorecard={() => setScorecardOpen(true)}
          onSelectOption={handleSelectOption}
          onRevealHint={handleRevealHint}
          onNextHole={handleNextHole}
        />
      ) : screen === 'summary' && summaryRound ? (
        <RoundCompleteScreen
          round={summaryRound.round}
          isNewBest={summaryRound.isNewBest}
          onReplayCourse={handleStartCourse}
          onOpenCarnet={() => {
            setScreen('main');
            setActiveTab('carnet');
          }}
          onGoHome={() => {
            setScreen('main');
            setActiveTab('home');
          }}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <HomeScreen
              playerName={profile.playerName}
              selectedFormat={selectedFormat}
              onSelectFormat={setSelectedFormat}
              activeRound={profile.activeRound}
              onResumeRound={handleResumeRound}
              onAbandonRound={handleAbandonRound}
              onStartCourse={handleStartCourse}
              unlockedSheets={profile.unlockedSheets}
              completedRounds={profile.completedRounds}
              isStandalone={isStandalone}
              onOpenInstallGuide={() => setInstallModalOpen(true)}
            />
          )}
          {activeTab === 'carnet' && (
            <CarnetScreen unlockedSheets={profile.unlockedSheets} />
          )}
          {activeTab === 'profile' && (
            <ProfileInstallScreen
              playerName={profile.playerName}
              onUpdatePlayerName={(name) =>
                setProfile((prev) => ({ ...prev, playerName: name }))
              }
              largeText={profile.largeText}
              onToggleLargeText={() =>
                setProfile((prev) => ({ ...prev, largeText: !prev.largeText }))
              }
              soundEnabled={profile.soundEnabled}
              onToggleSound={() =>
                setProfile((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              completedRounds={profile.completedRounds}
              isStandalone={isStandalone}
              canPromptInstall={deferredPrompt !== null}
              onTriggerInstall={handleTriggerInstall}
              onOpenInstallGuide={() => setInstallModalOpen(true)}
              onResetProgress={() => setProfile((prev) => resetAllProgress(prev))}
            />
          )}
          <BottomNav
            activeTab={activeTab}
            unlockedCount={profile.unlockedSheets.length}
            onChange={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0 });
            }}
          />
        </>
      )}

      {scorecardOpen && profile.activeRound && (
        <ScorecardModal
          playerName={profile.playerName}
          courseId={profile.activeRound.courseId}
          format={profile.activeRound.format}
          records={profile.activeRound.records}
          onClose={() => setScorecardOpen(false)}
        />
      )}

      {installModalOpen && (
        <InstallGuideModal
          isStandalone={isStandalone}
          canPromptInstall={deferredPrompt !== null}
          onTriggerInstall={handleTriggerInstall}
          onClose={() => setInstallModalOpen(false)}
        />
      )}

      {!profile.hasCompletedWelcome && (
        <WelcomeModal
          initialName={profile.playerName}
          onComplete={handleCompleteWelcome}
        />
      )}
    </div>
  );
}
