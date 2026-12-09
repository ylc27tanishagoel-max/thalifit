// LocalStorage persistence with a safe fallback.
// If storage is unavailable (private mode, blocked cookies), the app keeps
// working in memory and the UI shows a warning instead of losing state.

const KEY = 'thalifit-state-v1';

export const EMPTY_STATE = {
  weightKg: null,
  target: null,
  log: {},
  storageOk: true
};

export function loadState() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY_STATE };
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { ...EMPTY_STATE };
    return { ...EMPTY_STATE, ...parsed, storageOk: true };
  } catch {
    return { ...EMPTY_STATE, storageOk: false };
  }
}

export function saveState(state) {
  try {
    const { storageOk, ...persist } = state;
    window.localStorage.setItem(KEY, JSON.stringify(persist));
    return true;
  } catch {
    return false;
  }
}

export function todayKey(date = new Date()) {
  return date.toLocaleDateString('en-CA'); // YYYY-MM-DD in local time
}
