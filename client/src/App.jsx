import { useEffect, useState } from 'react';

const defaultForm = {
  budget: '1200000',
  bodyType: 'SUV',
  usage: 'family',
  priority: 'safety',
  hybrid: false
};

function formatCurrency(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`;
}

export default function App() {
  const [form, setForm] = useState(defaultForm);
  const [results, setResults] = useState([]);
  const [shortlist, setShortlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Pick a few preferences and we will narrow the shortlist.');

  useEffect(() => {
    fetch('/api/shortlist')
      .then((res) => res.json())
      .then(setShortlist)
      .catch(() => setShortlist([]));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('Scanning the market...');

    const response = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        budget: Number(form.budget),
        hybrid: form.hybrid
      })
    });

    const data = await response.json();
    setResults(data.results || []);
    setLoading(false);
    setMessage('Here is a balanced shortlist to review.');
  }

  async function saveToShortlist(car) {
    const response = await fetch('/api/shortlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(car)
    });
    const nextShortlist = await response.json();
    setShortlist(nextShortlist);
    setMessage(`${car.make} ${car.model} is now in your shortlist.`);
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Car Matchmaker</p>
          <h1>Go from confused to confident in under 2 minutes.</h1>
          <p className="hero-copy">
            Answer a few questions and we turn a messy car list into a focused shortlist with clear reasons.
          </p>
        </div>
      </header>

      <main className="content-grid">
        <section className="card form-card">
          <h2>Tell us what you want</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Budget
              <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                <option value="800000">Up to ₹8 lakh</option>
                <option value="1200000">₹8–12 lakh</option>
                <option value="1500000">₹12–15 lakh</option>
                <option value="1800000">₹15 lakh+</option>
              </select>
            </label>

            <label>
              Body style
              <select value={form.bodyType} onChange={(e) => setForm({ ...form, bodyType: e.target.value })}>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Sedan">Sedan</option>
              </select>
            </label>

            <label>
              Main use
              <select value={form.usage} onChange={(e) => setForm({ ...form, usage: e.target.value })}>
                <option value="city">Mostly city driving</option>
                <option value="family">Family outings</option>
                <option value="road-trip">Weekend road trips</option>
              </select>
            </label>

            <label>
              Top priority
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                <option value="safety">Safety</option>
                <option value="efficiency">Fuel efficiency</option>
                <option value="value">Best value</option>
              </select>
            </label>

            <label className="checkbox-row">
              <input type="checkbox" checked={form.hybrid} onChange={(e) => setForm({ ...form, hybrid: e.target.checked })} />
              I’m open to a hybrid
            </label>

            <button type="submit" disabled={loading}>{loading ? 'Matching...' : 'Find my shortlist'}</button>
          </form>

          <p className="status">{message}</p>
        </section>

        <section className="card results-card">
          <h2>Top matches</h2>
          {results.length === 0 ? (
            <p className="empty-state">Your recommendations will appear here after you submit the form.</p>
          ) : (
            <div className="car-list">
              {results.map((car) => (
                <article key={car.id} className="car-card">
                  <div className="car-title-row">
                    <div>
                      <h3>{car.make} {car.model}</h3>
                      <p>{car.variant}</p>
                    </div>
                    <span className="badge">{car.badge}</span>
                  </div>
                  <ul>
                    <li>Price: {formatCurrency(car.price)}</li>
                    <li>Mileage: {car.mileage} km/l</li>
                    <li>Safety: {car.safety.toFixed(1)}/5</li>
                    <li>Reviews: {car.reviewScore.toFixed(1)}/5</li>
                  </ul>
                  <div className="reason-row">
                    {car.reasons.map((reason) => <span key={reason}>{reason}</span>)}
                  </div>
                  <button onClick={() => saveToShortlist(car)}>Save to shortlist</button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <section className="card shortlist-card">
        <h2>Your shortlist</h2>
        {shortlist.length === 0 ? (
          <p className="empty-state">Nothing saved yet. Add a few options to compare.</p>
        ) : (
          <div className="shortlist-list">
            {shortlist.map((car) => (
              <div key={car.id} className="shortlist-item">
                <strong>{car.make} {car.model}</strong>
                <span>{car.variant}</span>
                <span>{formatCurrency(car.price)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
