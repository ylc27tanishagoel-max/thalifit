import { useState } from 'react';
import { searchFoods } from '../data/foods.js';

export default function FoodSearch({ onAdd }) {
  const [query, setQuery] = useState('');
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const results = searchFoods(query);

  function pick(food) {
    setSelected(food);
    setQuery(food.name);
    setError('');
  }

  function submit(event) {
    event.preventDefault();
    if (!selected) {
      setError('Pick a food from the list first.');
      return;
    }
    const amount = Number(qty);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 20) {
      setError('Servings should be between 0.5 and 20.');
      return;
    }
    onAdd(selected, amount);
    setQuery('');
    setSelected(null);
    setQty(1);
    setError('');
  }

  return (
    <form className="food-search" onSubmit={submit}>
      <div className="food-search-row">
        <div className="food-search-field">
          <label htmlFor="food-input">What did you eat?</label>
          <input
            id="food-input"
            type="text"
            placeholder="Search dal, paneer, chana..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
            }}
            autoComplete="off"
          />
          {results.length > 0 && !selected && (
            <ul className="food-results">
              {results.map((f) => (
                <li key={f.id}>
                  <button type="button" onClick={() => pick(f)}>
                    <span>{f.name}</span>
                    <span className="food-meta">
                      {f.serving} · {f.protein} g
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {query.trim() && results.length === 0 && (
            <p className="food-empty">No match yet. Try a shorter word, like "dal" or "milk".</p>
          )}
        </div>
        <div className="food-qty">
          <label htmlFor="qty-input">Servings</label>
          <input
            id="qty-input"
            type="number"
            min="0.5"
            max="20"
            step="0.5"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
