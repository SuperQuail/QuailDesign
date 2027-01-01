import type { CSSProperties } from 'react';
import type { ThemeDefinition } from '@super-quail/quail-design';
import { IconDiamond } from '../components/Icons';

export interface HeroProps {
  theme: ThemeDefinition;
  themeIndex: number;
  themeCount: number;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

const TICKS = Array.from({ length: 72 }, (_, index) => {
  const angle = ((index * 5 - 90) * Math.PI) / 180;
  const major = index % 6 === 0;
  const inner = major ? 145 : 155;
  return {
    major,
    index,
    x1: 200 + Math.cos(angle) * inner,
    y1: 200 + Math.sin(angle) * inner,
    x2: 200 + Math.cos(angle) * 168,
    y2: 200 + Math.sin(angle) * 168,
  };
});

/** Decorative original instrument built in the showcase only — not part of the theme package API. */
function SignalCore({ theme, themeIndex, themeCount }: HeroProps) {
  return (
    <div className="signal-core" style={{ '--core-spin': themeIndex % 2 === 0 ? '16s' : '22s' } as CSSProperties}>
      <div className="signal-core__halo" aria-hidden="true" />
      <svg className="signal-core__scope" viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <linearGradient id="neo-sweep-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--neo-accent)" stopOpacity="0.05" />
            <stop offset="70%" stopColor="var(--neo-accent)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--neo-accent)" stopOpacity="0.95" />
          </linearGradient>
          <radialGradient id="neo-core-gradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--neo-accent)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--neo-accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="186" className="signal-core__orbit signal-core__orbit--outer" />
        <circle cx="200" cy="200" r="117" className="signal-core__orbit signal-core__orbit--inner" />
        <circle cx="200" cy="200" r="78" className="signal-core__orbit signal-core__orbit--inner" />
        <circle cx="200" cy="200" r="44" className="signal-core__orbit signal-core__orbit--inner" />
        <circle cx="200" cy="200" r="110" fill="url(#neo-core-gradient)" />

        <g className="signal-core__crosshair">
          <path d="M12 200H388M200 12V388" />
          <path d="M60 80 80 60M320 60l20 20M320 340l20-20M60 340l20 20" />
        </g>

        <g className="signal-core__ticks">
          {TICKS.map((tick) => (
            <line
              key={tick.index}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              className={tick.major ? 'is-major' : undefined}
            />
          ))}
        </g>

        <g className="signal-core__bearings" aria-hidden="true">
          <text x="200" y="29">000</text>
          <text x="373" y="204">090</text>
          <text x="200" y="381">180</text>
          <text x="28" y="204">270</text>
        </g>

        <g className="signal-core__sweep">
          <path d="M200 200H346" stroke="url(#neo-sweep-gradient)" strokeWidth="1.4" />
          <path d="M200 200H316" stroke="var(--neo-accent)" strokeOpacity="0.12" strokeWidth="1" />
        </g>

        <path d="M 200 52 A 148 148 0 0 1 328.2 89.3" className="signal-core__arc" />
        <path d="M 200 46 A 154 154 0 0 1 333.4 84.3" className="signal-core__arc signal-core__arc--faint" />

        <g className="signal-core__nodes">
          <path d="M154 144l8-8 8 8-8 8-8-8Z" />
          <path d="M264 268l5-5 5 5-5 5-5-5Z" />
          <circle cx="110" cy="238" r="3.2" />
        </g>

        <g className="signal-core__hub">
          <path d="M200 181l19 19-19 19-19-19 19-19Z" />
          <path d="M200 191l9 9-9 9-9-9 9-9Z" className="signal-core__hub-inner" />
          <circle cx="200" cy="200" r="2" />
        </g>
      </svg>

      <div className="signal-core__readout">
        <span className="signal-core__index">THEME {pad(themeIndex + 1)} / {pad(themeCount)}</span>
        <strong className="signal-core__name">{theme.name}</strong>
        <span className="signal-core__tagline">{theme.tagline}</span>
      </div>
    </div>
  );
}

export function Hero({ theme, themeIndex, themeCount }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="page-title">
      <div className="hero__copy">
        <p className="hero__eyebrow"><IconDiamond aria-hidden="true" /> NeoDesign / Theme system for Ant Design</p>
        <h1 id="page-title" className="hero__title">Components</h1>
        <p className="hero__lede">
          Theme families for Ant Design: the instrument HUD, NeoBot's cool sky workspace and a black-white-grey minimal. <strong>Official tokens first</strong>; skin where tokens stop.
        </p>

        <div className="hero__theme-note" aria-live="polite">
          <span className="hero__theme-key">ACTIVE THEME</span>
          <span className="hero__theme-name">{theme.name}</span>
          <span className="hero__theme-description">{theme.description}</span>
        </div>

        <dl className="hero__meta">
          <div><dt>Engine</dt><dd>Ant Design 6.7.5</dd></div>
          <div><dt>Runtime</dt><dd>React 19</dd></div>
          <div><dt>Themes in repo</dt><dd>{pad(themeCount)} registered</dd></div>
        </dl>
      </div>
      <div className="hero__instrument">
        <SignalCore theme={theme} themeIndex={themeIndex} themeCount={themeCount} />
        <div className="hero__instrument-caption">
          <span>NS–01 / SIGNAL SCOPE</span>
          <span className="hero__instrument-pulse" aria-hidden="true"><i /> LINK STABLE</span>
        </div>
      </div>
    </section>
  );
}
