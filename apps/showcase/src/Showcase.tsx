import { useEffect, useState } from 'react';
import { themeGroups, themeList, type ThemeDefinition } from '@super-quail/quail-design';
import { BrandMark } from './components/Icons';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { Hero } from './sections/Hero';
import { ButtonsSection } from './sections/ButtonsSection';
import { FormSection } from './sections/FormSection';
import { FeedbackSection } from './sections/FeedbackSection';
import { ReadoutsSection, TabsSection, TelemetrySection } from './sections/DataSections';
import { FoundationsSection } from './sections/FoundationsSection';

const NAV = [
  { id: 'buttons', index: '01', label: 'Controls' },
  { id: 'forms', index: '02', label: 'Form' },
  { id: 'feedback', index: '03', label: 'Feedback' },
  { id: 'tabs', index: '04', label: 'Tabs' },
  { id: 'readouts', index: '05', label: 'Readouts' },
  { id: 'telemetry', index: '06', label: 'Data' },
  { id: 'foundations', index: '07', label: 'Foundations' },
] as const;

export interface ShowcaseProps {
  theme: ThemeDefinition;
  themeIndex: number;
  themeCount: number;
  onThemeChange: (id: string) => void;
}

export function Showcase({ theme, themeIndex, themeCount, onThemeChange }: ShowcaseProps) {
  const [activeSection, setActiveSection] = useState<string>('buttons');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.32;
      let current: string = 'buttons';
      for (const item of NAV) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= probe) current = item.id;
      }
      setActiveSection((previous) => (previous === current ? previous : current));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div id="top" className="showcase">
      <a className="skip-link" href="#main-content">Skip to components</a>

      <header className="hud-topbar">
        <a className="brand" href="#top" aria-label="NeoDesign — back to top">
          <BrandMark size={34} />
          <span className="brand__text">
            <span className="brand__word">NEO<span className="brand__diamond" aria-hidden="true">◆</span>DESIGN</span>
            <span className="brand__sub">THEME SYSTEM / NS–01</span>
          </span>
        </a>

        <nav className="hud-nav" aria-label="Component sections">
          {NAV.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={'#' + item.id}
                className={'hud-nav__link' + (active ? ' is-active' : '')}
                aria-current={active ? 'location' : undefined}
              >
                <span className="hud-nav__index" aria-hidden="true">{item.index}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <ThemeSwitcher groups={themeGroups} themes={themeList} currentId={theme.id} onSelect={onThemeChange} />
      </header>

      <main id="main-content" className="page" tabIndex={-1}>
        <Hero theme={theme} themeIndex={themeIndex} themeCount={themeCount} />
        <div className="catalog">
          <ButtonsSection />
          <FormSection />
          <FeedbackSection />
          <TabsSection />
          <ReadoutsSection />
          <TelemetrySection />
          <FoundationsSection theme={theme} themeIndex={themeIndex} />
        </div>
      </main>

      <footer className="hud-footer">
        <div className="hud-footer__inner">
          <div className="hud-footer__brand">
            <BrandMark size={24} />
            <span>NEODESIGN / COMPONENT DECK</span>
          </div>
          <div className="hud-footer__meta">
            <span>ANT DESIGN 6.7.5</span>
            <span>REACT 19</span>
            <span>{String(themeCount).padStart(2, '0')} THEMES</span>
          </div>
          <p className="hud-footer__note">
            Visual language inspired by <a href="https://jshguo-labs.github.io/monohud/" target="_blank" rel="noreferrer">Monohud</a>. Official Ant Design tokens first; hand-cut skin where tokens stop.
          </p>
          <div className="hud-footer__keys">
            <span><kbd>1</kbd>–<kbd>{themeCount}</kbd> select theme</span>
            <span><kbd>[</kbd> <kbd>]</kbd> cycle theme</span>
            <span>V0.1 / {theme.id.toUpperCase()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
