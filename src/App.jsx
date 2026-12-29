import React, { useState } from 'react';

// Plan data is stored in a JavaScript array and rendered with map().
const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 499,
    description: 'A simple start for personal projects.',
    seats: 5,
    features: ['5 team seats', 'Basic support', 'Core features'],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 999,
    description: 'More tools for growing teams.',
    seats: 10,
    features: ['10 team seats', 'Priority support', 'Advanced features'],
    popular: true,
  },
  {
    id: 'team',
    name: 'Team',
    price: 1999,
    description: 'Everything your team needs to scale.',
    seats: 25,
    features: ['25 team seats', 'Dedicated support', 'All features'],
    popular: false,
  },
];

function PricingCard({ plan, onBuy }) {
  const [seats, setSeats] = useState(String(plan.seats));

  function handleBuy() {
    onBuy(plan.name, seats);
  }

  return (
    <article className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
      {plan.popular && <span className="popular-label">Most popular</span>}
      <div className="plan-icon" aria-hidden="true">
        {plan.id === 'basic' ? '✦' : plan.id === 'pro' ? '◆' : '⬡'}
      </div>
      <h2 className="plan-name">{plan.name}</h2>
      <p className="plan-description">{plan.description}</p>
      <p className="price">
        <span className="currency">₹</span>{plan.price}
        <span className="per-month"> / month</span>
      </p>

      <div className="seat-control">
        <label htmlFor={`${plan.id}-seats`}>Seats</label>
        <input
          id={`${plan.id}-seats`}
          type="number"
          min="1"
          max="100"
          value={seats}
          onChange={(event) => setSeats(event.target.value)}
        />
      </div>

      <ul className="features">
        {plan.features.map((feature) => (
          <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>
        ))}
      </ul>

      <button className="buy-button" type="button" onClick={handleBuy}>
        Buy {plan.name}
      </button>
    </article>
  );
}

export default function App() {
  function handleBuy(planName, seats) {
    window.alert(`You selected the ${planName} plan with ${seats} seat(s).`);
  }

  return (
    <>
      <main className="page">
        <header className="hero">
          <p className="eyebrow">SIMPLE · FLEXIBLE · TRANSPARENT</p>
          <h1>Choose a plan</h1>
          <p className="hero-copy">The right tools for every stage of your journey.</p>
        </header>

        <section className="pricing-grid" aria-label="Pricing plans">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onBuy={handleBuy} />
          ))}
        </section>

        <footer className="footer">
          <p>Case Study No. 54 · JSXConvert · Full Stack Development – I</p>
        </footer>
      </main>
    </>
  );
}
