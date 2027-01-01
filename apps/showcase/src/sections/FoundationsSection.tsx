import type { CSSProperties } from 'react';
import { Card } from 'antd';
import { themeList, type ThemeDefinition } from '@super-quail/quail-design';
import { Section } from '../components/Section';

export interface FoundationsSectionProps {
  theme: ThemeDefinition;
  themeIndex: number;
}

const SWATCHES: Array<{ label: string; variable: string }> = [
  { label: 'Canvas', variable: '--neo-bg-0' },
  { label: 'Hull', variable: '--neo-bg-1' },
  { label: 'Panel', variable: '--neo-bg-2' },
  { label: 'Grid', variable: '--neo-line' },
  { label: 'Signal', variable: '--neo-accent' },
  { label: 'Signal ink', variable: '--neo-accent-fg' },
  { label: 'Online', variable: '--neo-ok' },
  { label: 'Caution', variable: '--neo-warn' },
  { label: 'Critical', variable: '--neo-danger' },
];

export function FoundationsSection({ theme, themeIndex }: FoundationsSectionProps) {
  const usage = [
    "import '@super-quail/quail-design/styles.css';",
    "import { NeoThemeProvider } from '@super-quail/quail-design';",
    '',
    '<NeoThemeProvider theme="' + theme.id + '">',
    '  <App />',
    '</NeoThemeProvider>',
  ].join('\n');

  return (
    <Section id="foundations" index="07" title="Foundations" meta="Manifest / open registry">
      <div className="foundation-grid">
        <Card
          className="foundation-card"
          title="Active signal"
          extra={'T-' + String(themeIndex + 1).padStart(2, '0') + ' / MANIFEST'}
        >
          <div className="theme-identity">
            <div>
              <div className="theme-identity__name">{theme.name}</div>
              <div className="theme-identity__tag">{theme.tagline}</div>
            </div>
            <p className="theme-identity__description">{theme.description}</p>
          </div>
          <div className="swatch-grid">
            {SWATCHES.map((swatch) => {
              const value = theme.vars[swatch.variable] ?? '#000000';
              return (
                <div className="swatch" key={swatch.variable}>
                  <span className="swatch__chip" style={{ '--chip': value } as CSSProperties} aria-hidden="true" />
                  <span className="swatch__meta">
                    <span className="swatch__label">{swatch.label}</span>
                    <code className="swatch__value">{value}</code>
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card
          className="foundation-card foundation-card--recipe"
          title="Quick start"
          extra="TOKENS + SKIN"
        >
          <pre className="code-block" aria-label="Usage example"><code>{usage}</code></pre>
          <div className="registry-line">
            <span className="neo-micro">REGISTERED IN THIS REPO</span>
            <div className="registry-chips">
              {themeList.map((item) => (
                <span
                  key={item.id}
                  className={'registry-chip' + (item.id === theme.id ? ' is-current' : '')}
                  style={{ '--chip': item.preview.accent } as CSSProperties}
                >
                  <i aria-hidden="true" />
                  {item.id}.theme.ts
                </span>
              ))}
            </div>
          </div>
          <p className="recipe-note">
            Drop another <code>*.theme.ts</code> into <code>packages/theme/src/themes</code>. The registry, this picker, keyboard shortcuts and the standalone export pick it up automatically.
          </p>
        </Card>
      </div>
    </Section>
  );
}
