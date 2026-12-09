import { useEffect, useMemo, useState } from 'react';
import { loadState, saveState, todayKey } from '../lib/storage.js';
import {
  entriesFor,
  lastNDays,
  proteinToday,
  streakDays,
  suggestFoods,
  sumEntries,
  targetFromWeight
} from '../lib/protein.js';
import ProgressRing from './ProgressRing.jsx';
import FoodSearch from './FoodSearch.jsx';

export default function Tracker({ onBack }) {
  const [state, setState] = useState(loadState);
  const [weightInput, setWeightInput] = useState('');
  const [weightError, setWeightError] = useState('');
  const [saveWarning, setSaveWarning] = useState(false);

  useEffect(() => {
    const ok = saveState(state);
    setSaveWarning(!ok);
  }, [state]);

  const today = todayKey();
  const todayEntries = entriesFor(state, today);
  const consumed = proteinToday(state);
  const target = state.target || 0;
  const remaining = Math.max(0, Math.round((target - consumed) * 10) / 10);
  const streak = streakDays(state);
  const suggestions = useMemo(() => suggestFoods(remaining), [remaining]);
  const week = lastNDays(7);

  function setTargetFromWeight(event) {
    event.preventDefault();
    const t = targetFromWeight(weightInput);
    if (!t) {
      setWeightError('Enter your weight in kg, numbers only.');
      return;
    }
    setWeightError('');
    setState((s) => ({ ...s, weightKg: Number(weightInput), target: t }));
  }

  function addEntry(food, qty) {
    const entry = {
      id: `${Date.now()}-${food.id}`,
      foodId: food.id,
      name: food.name,
      serving: food.serving,
      qty,
      protein: Math.round(food.protein * qty * 10) / 10
    };
    setState((s) => {
      const dayLog = [...(s.log[today] || []), entry];
      return { ...s, log: { ...s.log, [today]: dayLog } };
    });
  }

  function removeEntry(id) {
    setState((s) => ({
      ...s,
      log: { ...s, [today]: (s.log[today] || []).filter((e) => e.id !== id) }
    }));
  }

  function clearToday() {
    setState((s) => {
      const next = { ...s.log };
      delete next[today];
      return { ...s, log: next };
    });
  }

  function resetTarget() {
    setState((s) => ({ ...s, weightKg: null, target: null }));
    setWeightInput('');
  }

  return (
    <div className="tracker">
      <header className="tracker-nav">
        <button className="btn btn-ghost" onClick={onBack}>
          &larr; Home
        </button>
        <span className="logo">ThaliFit</span>
        {streak > 0 && <span className="streak-badge">{streak} day streak</span>}
      </header>

      {saveWarning && (
        <div className="banner banner-warn">
          Your browser is blocking storage, so today&apos;s log will not survive a refresh. The
          tracker still works for this session.
        </div>
      )}

      {!state.target ? (
        <section className="onboard card">
          <h1>Set your daily protein target</h1>
          <p>
            ThaliFit uses 1.2 g of protein per kg of body weight, a solid daily goal for an
            active adult. You can reset this any time.
          </p>
          <form className="target-form" onSubmit={setTargetFromWeight}>
            <label htmlFor="weight-input">Your weight (kg)</label>
            <div className="target-form-row">
              <input
                id="weight-input"
                type="number"
                min="20"
                max="300"
                step="0.1"
                placeholder="e.g. 58"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">
                Set my target
              </button>
            </div>
            {weightError && <p className="form-error">{weightError}</p>}
          </form>
        </section>
      ) : (
        <main className="tracker-main">
          <section className="today card">
            <div className="today-top">
              <ProgressRing value={consumed} target={target} />
              <div className="today-side">
                <h1>Today</h1>
                {remaining > 0 ? (
                  <p>
                    <strong>{remaining} g to go.</strong> You have got this.
                  </p>
                ) : (
                  <p>
                    <strong>Target hit.</strong> See you tomorrow.
                  </p>
                )}
                <p className="muted">
                  Target: {target} g ({state.weightKg} kg x 1.2 g).{' '}
                  <button className="linklike" onClick={resetTarget}>
                    change weight
                  </button>
                </p>
              </div>
            </div>

            <div className="week">
              {week.map((day) => {
                const total = sumEntries(entriesFor(state, day));
                const pct = target > 0 ? Math.min(100, Math.round((total / target) * 100)) : 0;
                const label = new Date(`${day}T00:00:00`).toLocaleDateString('en-IN', {
                  weekday: 'short'
                });
                return (
                  <div className="week-day" key={day} title={`${total} g`}>
                    <div className="week-bar">
                      <div
                        className={`week-fill ${total >= target ? 'done' : ''}`}
                        style={{ height: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="log card">
            <h2>Log a meal</h2>
            <FoodSearch onAdd={addEntry} />

            {todayEntries.length > 0 ? (
              <>
                <ul className="entries">
                  {todayEntries.map((e) => (
                    <li key={e.id}>
                      <div>
                        <span className="entry-name">{e.name}</span>
                        <span className="food-meta">
                          {e.qty} x {e.serving}
                        </span>
                      </div>
                      <div className="entry-right">
                        <span className="entry-protein">{e.protein} g</span>
                        <button
                          className="linklike danger"
                          onClick={() => removeEntry(e.id)}
                          aria-label={`Remove ${e.name}`}
                        >
                          remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <button className="linklike danger" onClick={clearToday}>
                  Clear today
                </button>
              </>
            ) : (
              <p className="muted">Nothing logged yet. Search above to add your first item.</p>
            )}
          </section>

          {remaining > 0 && (
            <section className="suggest card">
              <h2>Close the gap</h2>
              <p className="muted">You need {remaining} g more today. Any of these helps:</p>
              <ul className="suggest-list">
                {suggestions.map((f) => (
                  <li key={f.id}>
                    <div>
                      <span className="entry-name">{f.name}</span>
                      <span className="food-meta">{f.serving}</span>
                    </div>
                    <span className="entry-protein">{f.protein} g</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      )}

      <footer className="tracker-footer">
        <p>Your data never leaves this device. ThaliFit is a tracking tool, not medical advice.</p>
      </footer>
    </div>
  );
}
