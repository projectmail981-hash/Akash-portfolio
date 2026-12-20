export const INTRO_STORAGE_KEY = 'akash_portfolio_intro_played_v1';

/**
 * Determine if the cinematic opening intro should play (once per browser session).
 */
export function shouldPlayIntro() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
  } catch {
    return true;
  }
}

export function markIntroPlayed() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage quota/privacy mode failures
  }
}
