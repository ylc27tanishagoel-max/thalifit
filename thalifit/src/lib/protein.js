import { FOODS } from '../data/foods.js';
import { todayKey } from './storage.js';

// Recommended protein target: 1.2 g per kg of body weight per day.
// This is a sensible middle ground for moderately active adults and sits
// inside the commonly cited 1.0-1.6 g/kg range.
export function targetFromWeight(weightKg) {
  const w = Number(weightKg);
  if (!Number.isFinite(w) || w <= 0) return null;
  return Math.round(w * 1.2);
}

export function entriesFor(state, dateKey) {
  return state.log[dateKey] || [];
}

export function sumEntries(entries) {
  return Math.round(entries.reduce((total, e) => total + e.protein, 0) * 10) / 10;
}

export function proteinToday(state) {
  return sumEntries(entriesFor(state, todayKey()));
}

// Consecutive days, ending today or yesterday, where the target was met.
export function streakDays(state) {
  if (!state.target) return 0;
  let streak = 0;
  const day = new Date();
  // Allow today to be incomplete without breaking the streak.
  if (sumEntries(entriesFor(state, todayKey(day))) < state.target) {
    day.setDate(day.getDate() - 1);
  }
  while (sumEntries(entriesFor(state, todayKey(day))) >= state.target) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

// Suggest foods that close the remaining gap. Prefers single items that
// cover at least half of what is left, then falls back to the densest
// options so there is always a useful suggestion.
export function suggestFoods(remaining) {
  if (!Number.isFinite(remaining) || remaining <= 0) return [];
  const byDensity = [...FOODS].sort((a, b) => b.protein - a.protein);
  const close = FOODS.filter((f) => f.protein >= remaining * 0.5)
    .sort((a, b) => Math.abs(a.protein - remaining) - Math.abs(b.protein - remaining));
  const picks = close.slice(0, 4);
  if (picks.length < 4) {
    for (const f of byDensity) {
      if (picks.length >= 4) break;
      if (!picks.some((p) => p.id === f.id)) picks.push(f);
    }
  }
  return picks.slice(0, 4);
}

export function lastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(todayKey(d));
  }
  return days;
}
