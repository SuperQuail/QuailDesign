import type { CSSProperties } from 'react';
import type { ThemeDefinition } from '@neodesign/theme';

export interface ThemeSwitcherProps {
  themes: readonly ThemeDefinition[];
  currentId: string;
  onSelect: (id: string) => void;
}

/** Renders one button per registered theme. Adding a `*.theme.ts` file is enough to light up a new slot. */
export function ThemeSwitcher({ themes, currentId, onSelect }: ThemeSwitcherProps) {
  return (
    <div className="theme-switch" role="group" aria-label="Theme palette">
      <span className="theme-switch__label">Theme</span>
      <div className="theme-switch__options">
        {themes.map((theme, index) => {
          const active = theme.id === currentId;
          const style = {
            '--swatch': theme.preview.accent,
            '--swatch-ink': theme.preview.accentInk,
          } as CSSProperties;
          return (
            <button
              key={theme.id}
              type="button"
              className="theme-btn"
              style={style}
              aria-pressed={active}
              title={theme.name + ' — ' + theme.tagline + ' · press ' + (index + 1)}
              onClick={() => onSelect(theme.id)}
            >
              <span className="theme-btn__bead" aria-hidden="true" />
              <span className="theme-btn__name">{theme.name}</span>
              <span className="theme-btn__key" aria-hidden="true">{index + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
