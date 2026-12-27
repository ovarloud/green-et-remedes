import type { UserProfileState } from '../types/game';

const STORAGE_KEY = 'green_et_remedes_v1';

export function createDefaultProfile(): UserProfileState {
  return {
    version: 1,
    playerName: '',
    hasCompletedWelcome: false,
    soundEnabled: true,
    largeText: false,
    seenCases: {},
    unlockedSheets: [],
    completedRounds: [],
    activeRound: null,
  };
}

export function loadProfile(): UserProfileState {
  if (typeof window === 'undefined') return createDefaultProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProfile();
    const parsed = JSON.parse(raw) as Partial<UserProfileState>;
    if (parsed.version !== 1) return createDefaultProfile();
    return {
      ...createDefaultProfile(),
      ...parsed,
      seenCases: parsed.seenCases ?? {},
      unlockedSheets: Array.isArray(parsed.unlockedSheets) ? parsed.unlockedSheets : [],
      completedRounds: Array.isArray(parsed.completedRounds) ? parsed.completedRounds : [],
      activeRound: parsed.activeRound ?? null,
    };
  } catch {
    return createDefaultProfile();
  }
}

export function saveProfile(profile: UserProfileState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Stockage plein ou indisponible (ex. navigation privée restrictive)
  }
}

export function resetAllProgress(current: UserProfileState): UserProfileState {
  const next: UserProfileState = {
    ...createDefaultProfile(),
    playerName: current.playerName,
    hasCompletedWelcome: true,
    soundEnabled: current.soundEnabled,
    largeText: current.largeText,
  };
  saveProfile(next);
  return next;
}
