import { CATEGORIES, FOODS } from '../data/foods.js';

export default function Landing({ onStart }) {
  const preview = CATEGORIES.map((cat) => ({
    cat,
    items: FOODS.filter((f) => f.category === cat).slice(0, 3)
  }));

  return (
    <div className="landing">
      <header className="landing-nav">
        <span className="logo">ThaliFit</span>
        <button className="btn btn-primary" onClick={onStart}>
          Start tracking
        </button>
      </header>

      <section className="hero">
        <p className="eyebrow">Protein tracking for Indian food</p>
        <h1>Hit your protein target eating the food you already love.</h1>
        <p className="hero-sub">
          Most trackers are built for chicken breast and broccoli. ThaliFit knows dal, paneer,
          chana and roti. Set your target, log your meals and close the gap, one katori at a time.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={onStart}>
            Start tracking, it is free
          </button>
          <a className="btn btn-ghost btn-lg" href="#how">
            How it works
          </a>
        </div>
        <p className="hero-note">No sign up. Your data stays on your device.</p>
      </section>

      <section className="problem">
        <h2>Indian meals are carb heavy. The protein hides.</h2>
        <div className="problem-grid">
          <div className="card">
            <h3>The gap is real</h3>
            <p>
              An average Indian diet delivers roughly 0.6 g of protein per kg of body weight.
              Active adults need close to double that. Most people never see the number.
            </p>
          </div>
          <div className="card">
            <h3>Generic trackers miss our food</h3>
            <p>
              Search "rajma chawal" in a global tracker and you get guesses. ThaliFit ships with
              an Indian food database, measured in katoris, rotis and glasses.
            </p>
          </div>
          <div className="card">
            <h3>Small swaps close the gap</h3>
            <p>
              You rarely need a new diet. One scoop of curd here, soya chunks there. ThaliFit
              tells you exactly what to add to reach your number today.
            </p>
          </div>
        </div>
      </section>

      <section className="how" id="how">
        <h2>How it works</h2>
        <ol className="how-steps">
          <li>
            <span className="step-num">1</span>
            <h3>Set your target</h3>
            <p>Enter your weight. ThaliFit sets a daily target at 1.2 g per kg, a solid goal for active adults.</p>
          </li>
          <li>
            <span className="step-num">2</span>
            <h3>Log what you eat</h3>
            <p>Search Indian foods by name, pick a serving and add. Your day fills up in seconds.</p>
          </li>
          <li>
            <span className="step-num">3</span>
            <h3>Close the gap</h3>
            <p>Short on protein at dinner? Get suggestions from your own kitchen that finish the job.</p>
          </li>
        </ol>
      </section>

      <section className="database">
        <h2>A food database that speaks Indian</h2>
        <p className="section-sub">A preview of what is inside. {FOODS.length} foods and counting.</p>
        <div className="db-grid">
          {preview.map(({ cat, items }) => (
            <div className="db-col" key={cat}>
              <h3>{cat}</h3>
              <ul>
                {items.map((f) => (
                  <li key={f.id}>
                    <span>{f.name}</span>
                    <span className="food-meta">{f.protein} g</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2>Your thali already has the protein. Track it.</h2>
        <button className="btn btn-primary btn-lg" onClick={onStart}>
          Start tracking
        </button>
      </section>

      <footer className="landing-footer">
        <span className="logo">ThaliFit</span>
        <p>
          Built by Tanisha Goel. Protein values are approximations from standard Indian food
          composition tables. ThaliFit is a tracking tool, not medical advice.
        </p>
      </footer>
    </div>
  );
}
