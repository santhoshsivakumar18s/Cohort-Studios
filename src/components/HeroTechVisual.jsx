import { useState } from 'react';

const FLOW_MODES = [
  {
    id: 'landing',
    label: 'Landing page',
    sources: ['Google Ads', 'Social Ads', 'Search'],
    engineSpec: 'Sharp copy · Clear next step · 0.7s load',
    traits: ['Easy to find', 'Easy to trust'],
  },
  {
    id: 'store',
    label: 'Online store',
    sources: ['Instagram', 'Search', 'Repeat buyers'],
    engineSpec: 'Smooth checkout · UPI & cards · Live stock',
    traits: ['Easy to trust', 'Easy to buy from'],
  },
  {
    id: 'app',
    label: 'Web app',
    sources: ['Customers', 'Team ops', 'Partners'],
    engineSpec: 'Custom portal · Dashboards · Role access',
    traits: ['Built to scale', '99.9% uptime'],
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    sources: ['Referrals', 'LinkedIn', 'Search'],
    engineSpec: 'Case studies · Fast media · Direct brief',
    traits: ['Easy to find', 'Easy to hire'],
  },
];

export function HeroTechVisual() {
  const [activeId, setActiveId] = useState(FLOW_MODES[0].id);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const active = FLOW_MODES.find((m) => m.id === activeId) ?? FLOW_MODES[0];

  return (
    <div
      className={`conv-flow${isPaused ? ' is-paused' : ''}`}
      aria-label="Live conversion flow from attention to customers"
    >
      <div className="conv-flow__grid-bg" aria-hidden="true" />

      <div className="conv-flow__header">
        <div className="conv-flow__live">
          <span className="conv-flow__pulse" aria-hidden="true" />
          <span>CONVERSION FLOW // LIVE</span>
        </div>

        <button
          type="button"
          className="conv-flow__toggle"
          aria-label={isPaused ? 'Play signal flow' : 'Pause signal flow'}
          onClick={() => setIsPaused((prev) => !prev)}
        >
          {isPaused ? '▶ Play' : '⏸ Pause'}
        </button>
      </div>

      {/* Stage 01: Attention / Traffic Sources */}
      <div className="conv-node conv-node--source">
        <div className="conv-node__meta">
          <span className="conv-node__step">01 // ATTENTION</span>
          <span className="conv-node__tag">Traffic &amp; Intent</span>
        </div>
        <div className="conv-node__chips">
          {active.sources.map((src) => (
            <span key={src} className="conv-chip">
              {src}
            </span>
          ))}
        </div>
      </div>

      {/* Signal Connector 1 -> 2 */}
      <div className="conv-connector" aria-hidden="true">
        <svg
          className="conv-connector__svg"
          viewBox="0 0 320 40"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 60 0 C 60 22, 160 18, 160 40"
            stroke="rgba(230, 219, 255, 0.25)"
            strokeWidth="1.5"
          />
          <path
            d="M 160 0 L 160 40"
            stroke="rgba(230, 219, 255, 0.25)"
            strokeWidth="1.5"
          />
          <path
            d="M 260 0 C 260 22, 160 18, 160 40"
            stroke="rgba(230, 219, 255, 0.25)"
            strokeWidth="1.5"
          />
          <path
            className="conv-connector__pulse"
            d="M 60 0 C 60 22, 160 18, 160 40"
            stroke="#C6FF1A"
            strokeWidth="2"
            strokeDasharray="10 44"
          />
          <path
            className="conv-connector__pulse conv-connector__pulse--delay"
            d="M 160 0 L 160 40"
            stroke="#C6FF1A"
            strokeWidth="2"
            strokeDasharray="10 44"
          />
          <path
            className="conv-connector__pulse"
            d="M 260 0 C 260 22, 160 18, 160 40"
            stroke="#C6FF1A"
            strokeWidth="2"
            strokeDasharray="10 44"
          />
        </svg>
      </div>

      {/* Stage 02: Cohort Build Engine */}
      <div className="conv-node conv-node--engine">
        <div className="conv-node__meta">
          <span className="conv-node__step">02 // COHORT BUILD</span>
          <span className="conv-node__tag">Select build</span>
        </div>

        <div className="conv-engine__tabs" role="group" aria-label="Select build type">
          {FLOW_MODES.map((mode) => {
            const isActive = mode.id === active.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={isActive}
                className={`conv-engine__tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveId(mode.id)}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <p className="conv-engine__spec">{active.engineSpec}</p>

        <div className="conv-engine__traits">
          {active.traits.map((trait) => (
            <span key={trait} className="conv-trait">
              ✓ {trait}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
