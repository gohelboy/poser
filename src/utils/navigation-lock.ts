/** Prevents stacking multiple screens when the user taps navigation targets quickly. */
const NAV_LOCK_MS = 480;

let lockedUntil = 0;

export function runWithNavigationLock(action: () => void): boolean {
  const now = Date.now();
  if (now < lockedUntil) {
    return false;
  }
  lockedUntil = now + NAV_LOCK_MS;
  action();
  return true;
}

/** Call when a transition finishes early (optional). */
export function clearNavigationLock(): void {
  lockedUntil = 0;
}
