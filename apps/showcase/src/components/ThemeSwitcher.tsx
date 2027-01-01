import type { CSSProperties } from 'react';
import type { ThemeDefinition, ThemeGroup } from '@super-quail/quail-design';

export interface ThemeSwitcherProps {
  groups: readonly ThemeGroup[];
  themes: readonly ThemeDefinition[];
  currentId: string;
  onSelect: (id: string) => void;
}

/** Renders one button per registered theme, bucketed by theme family. Adding a `*.theme.ts` file is enough to light up a new slot. */
export function ThemeSwitcher({ groups, themes, currentId, onSelect }: ThemeSwitcherProps) {
  const indexById = new Map(themes.map((theme, index) => [theme.id, index]));
  return (
    <div className="theme-switch" role="group" aria-label="Theme palette">
      <div className="theme-switch__groups">
        {groups.map((group) => (
          <div className="theme-group" key={group.id} role="group" aria-label={group.name}>
            <span className="theme-group__label">{group.name}</span>
            <div className="theme-group__options">
              {group.themes.map((theme) => {
                const index = indexById.get(theme.id) ?? 0;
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
                    title={group.name + ' / ' + theme.name + ' — ' + theme.tagline + ' · press ' + (index + 1)}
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
        ))}
      </div>
    </div>
  );
}
