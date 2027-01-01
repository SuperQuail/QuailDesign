import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { createHudTheme } from './createHudTheme';
import { NeoThemeProvider } from './provider';
import { defaultThemeId, getTheme, getThemeManifest, resolveTheme, themeGroups, themeList, themeMap } from './registry';
import { HUD_ACCENTS, alpha, hexToRgb, makeHudVars } from './tokens';

function luminance(hex: string): number {
  const channels = hexToRgb(hex).map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe('theme registry', () => {
  it('auto-discovers the built-in themes in gallery order', () => {
    // Built-ins must exist, but the list is open: a new *.theme.ts file is expected to pass these tests too.
    expect(themeList.map((theme) => theme.id)).toEqual(
      expect.arrayContaining(['mono', 'sodium', 'ion', 'ember', 'neobot', 'minimal']),
    );
    expect(themeList).toEqual([...themeList].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)));
    expect(defaultThemeId).toBe(themeList[0]?.id);
    expect(themeMap.mono).toBe(getTheme('mono'));
    expect(new Set(themeList.map((theme) => theme.id)).size).toBe(themeList.length);
  });

  it('groups the existing HUD themes into one family and keeps every theme bucketed', () => {
    const flattened = themeGroups.flatMap((group) => group.themes.map((theme) => theme.id));
    expect(flattened).toEqual(themeList.map((theme) => theme.id));
    expect(new Set(themeGroups.map((group) => group.id)).size).toBe(themeGroups.length);
    for (const theme of themeList) {
      expect(theme.group).toMatch(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
      const group = themeGroups.find((entry) => entry.id === theme.group);
      expect(group?.themes).toContain(theme);
    }
    expect(themeGroups.find((group) => group.id === 'hud')?.themes.map((theme) => theme.id)).toEqual([
      'mono',
      'sodium',
      'ion',
      'ember',
    ]);
    expect(themeGroups.find((group) => group.id === 'neobot')?.name).toBe('NeoBot');
    expect(themeGroups.find((group) => group.id === 'minimal')?.name).toBe('Minimal');
  });

  it('exposes a JSON-friendly manifest without leaking mutable theme config', () => {
    const manifest = getThemeManifest();
    expect(manifest).toHaveLength(themeList.length);
    for (const entry of manifest) {
      expect(typeof entry.id).toBe('string');
      expect(typeof entry.group).toBe('string');
      expect(Object.keys(entry)).not.toContain('antd');
      expect(Object.keys(entry)).not.toContain('vars');
    }
  });

  it('accepts a theme id, a custom ThemeDefinition, or falls back to the default', () => {
    expect(resolveTheme().id).toBe(defaultThemeId);
    expect(resolveTheme('ion').id).toBe('ion');
    const custom = createHudTheme({ id: 'custom', name: 'Custom', tagline: 'x', description: 'x', order: 99, accent: { ...HUD_ACCENTS.ion, id: 'custom' } });
    expect(resolveTheme(custom)).toBe(custom);
    expect(() => getTheme('missing')).toThrow(/Available themes/);
  });

  it('publishes complete official tokens and HUD variables for every theme', () => {
    for (const theme of themeList) {
      expect(['dark', 'light']).toContain(theme.mode);
      expect(theme.antd.algorithm).toBeDefined();
      expect(theme.antd.token?.colorPrimary).toBe(theme.preview.accent);
      expect(theme.vars['--neo-accent']).toBe(theme.preview.accent);
      expect(theme.vars['--neo-accent-fg']).toBe(theme.preview.accentInk);
      expect(theme.vars['--neo-bg-1']).toBe(theme.preview.panel);
      expect(theme.vars['--neo-fg']).toBeDefined();
      expect(theme.vars['--neo-radius-cut-sm']).toBeDefined();
      expect(theme.vars['--neo-color-scheme']).toBe(theme.mode);
      expect(theme.antd.components?.Button?.primaryColor).toBe(theme.preview.accentInk);
    }
    for (const theme of themeList.filter((entry) => entry.group === 'hud')) {
      expect(theme.mode).toBe('dark');
      expect(theme.antd.token?.borderRadius).toBe(0);
      expect(String(theme.antd.token?.fontFamily)).toContain('Geist Mono');
      expect(theme.vars['--neo-bg-1']).toBe('#0b0b0b');
      expect(theme.vars['--neo-cut-md']).toBe('9px');
    }
    for (const id of ['neobot', 'minimal']) {
      const theme = getTheme(id);
      expect(theme.mode).toBe('light');
      expect(theme.antd.token?.borderRadius).toBeGreaterThan(0);
      expect(theme.vars['--neo-corner-shape']).toBe('round');
      expect(theme.vars['--neo-reticle-opacity']).toBe('0');
    }
  });

  it('keeps status colours semantic and separate from the accent', () => {
    for (const accent of Object.keys(HUD_ACCENTS) as Array<keyof typeof HUD_ACCENTS>) {
      const vars = makeHudVars(HUD_ACCENTS[accent]);
      expect(vars['--neo-ok']).toBe('#6fe79f');
      expect(vars['--neo-warn']).toBe('#ff9d36');
      expect(vars['--neo-danger']).toBe('#ff534b');
      expect(vars['--neo-danger']).not.toBe(vars['--neo-accent']);
    }
  });
});

describe('accessibility guardrails', () => {
  it('meets WCAG AA for signal-on-hull and body text pairs', () => {
    for (const theme of themeList) {
      expect(contrast(theme.vars['--neo-fg'], theme.vars['--neo-bg-1'])).toBeGreaterThanOrEqual(7);
      expect(contrast(theme.vars['--neo-fg-muted'], theme.vars['--neo-bg-1'])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(theme.vars['--neo-fg-faint'], theme.vars['--neo-bg-1'])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(theme.vars['--neo-accent'], theme.vars['--neo-accent-fg'])).toBeGreaterThanOrEqual(4.5);
      expect(contrast(theme.vars['--neo-danger'], theme.vars['--neo-bg-1'])).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('formats alpha colours from hex for derived tokens', () => {
    expect(hexToRgb('#ff7c49')).toEqual([255, 124, 73]);
    expect(alpha('#f2f2f2', 0.14)).toBe('rgba(242, 242, 242, 0.14)');
    expect(() => hexToRgb('red')).toThrow();
  });
});

describe('NeoThemeProvider', () => {
  it('renders a token provider scope with the selected theme variables', () => {
    const html = renderToStaticMarkup(
      createElement(NeoThemeProvider, { theme: 'ion', className: 'demo' }, createElement('span', null, 'scope')),
    );
    expect(html).toContain('class="neo-theme-root demo"');
    expect(html).toContain('data-neo-theme="ion"');
    expect(html).toContain('--neo-accent:#63e7d4');
    expect(html).toContain('scope');
  });

  it('falls back to the first registered theme when no theme is provided', () => {
    const html = renderToStaticMarkup(createElement(NeoThemeProvider, null, 'child'));
    expect(html).toContain('data-neo-theme="' + defaultThemeId + '"');
  });
});
