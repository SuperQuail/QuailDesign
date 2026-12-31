/** Shared HUD primitives. Values are sRGB conversions of the Monohud palette (OKLCH, zero chroma). */
export const HUD_PALETTE = {
  bg0: '#030303',
  bg1: '#0b0b0b',
  bg2: '#161616',
  bg3: '#262626',
  line: '#696969',
  lineStrong: '#ababab',
  fg: '#eeeeee',
  fgMuted: '#b4b4b4',
  fgFaint: '#898989',
  fgDisabled: '#5c5c5c',
  info: '#cacaca',
  ok: '#6fe79f',
  warn: '#ff9d36',
  danger: '#ff534b',
  dangerFg: '#0b0b0b',
} as const;

export const HUD_FONT_STACK = "'Geist Mono Variable', 'Geist Mono', ui-monospace, 'SF Mono', Menlo, Consolas, 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', monospace";

export interface HudAccent {
  id: string;
  accent: string;
  accentFg: string;
  accentHover: string;
  accentActive: string;
}

/** Accent ramps derived from the Monohud mono / sodium / ion / ember themes. */
export const HUD_ACCENTS = {
  mono: { id: 'mono', accent: '#f2f2f2', accentFg: '#090909', accentHover: '#ffffff', accentActive: '#d4d4d4' },
  sodium: { id: 'sodium', accent: '#fcb52c', accentFg: '#211201', accentHover: '#ffd166', accentActive: '#e2a01e' },
  ion: { id: 'ion', accent: '#63e7d4', accentFg: '#001c1a', accentHover: '#93f3e6', accentActive: '#42c9b7' },
  ember: { id: 'ember', accent: '#ff7c49', accentFg: '#200b04', accentHover: '#ff9d77', accentActive: '#e56836' },
} as const satisfies Record<string, HudAccent>;

export function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(value)) throw new Error('Expected a 6-digit hex colour, received: ' + hex);
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}

export function alpha(hex: string, opacity: number): string {
  const [r, g, b] = hexToRgb(hex);
  return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + opacity + ')';
}

/** CSS variables consumed by the skin. Every built-in theme shares the hull; only the signal changes. */
export function makeHudVars(accent: HudAccent): Record<string, string> {
  const p = HUD_PALETTE;
  return {
    '--neo-bg-0': p.bg0,
    '--neo-bg-1': p.bg1,
    '--neo-bg-2': p.bg2,
    '--neo-bg-3': p.bg3,
    '--neo-line': p.line,
    '--neo-line-strong': p.lineStrong,
    '--neo-line-soft': 'rgba(238, 238, 238, 0.13)',
    '--neo-line-faint': 'rgba(238, 238, 238, 0.07)',
    '--neo-fg': p.fg,
    '--neo-fg-muted': p.fgMuted,
    '--neo-fg-faint': p.fgFaint,
    '--neo-fg-disabled': p.fgDisabled,
    '--neo-info': p.info,
    '--neo-ok': p.ok,
    '--neo-warn': p.warn,
    '--neo-danger': p.danger,
    '--neo-danger-fg': p.dangerFg,
    '--neo-accent': accent.accent,
    '--neo-accent-fg': accent.accentFg,
    '--neo-accent-hover': accent.accentHover,
    '--neo-accent-active': accent.accentActive,
    '--neo-accent-dim': alpha(accent.accent, 0.14),
    '--neo-accent-faint': alpha(accent.accent, 0.06),
    '--neo-accent-line': alpha(accent.accent, 0.42),
    '--neo-glow': '0 0 12px ' + alpha(accent.accent, 0.42),
    '--neo-glow-strong': '0 0 6px ' + alpha(accent.accent, 0.6) + ', 0 0 22px ' + alpha(accent.accent, 0.36),
    '--neo-cut-sm': '5px',
    '--neo-cut-md': '9px',
    '--neo-cut-lg': '16px',
    '--neo-space-1': '4px',
    '--neo-space-2': '8px',
    '--neo-space-3': '12px',
    '--neo-space-4': '16px',
    '--neo-space-5': '24px',
    '--neo-space-6': '32px',
    '--neo-space-7': '48px',
    '--neo-text-2xs': '0.6875rem',
    '--neo-text-xs': '0.75rem',
    '--neo-text-sm': '0.875rem',
    '--neo-text-md': '1rem',
    '--neo-text-lg': '1.25rem',
    '--neo-text-xl': '1.75rem',
    '--neo-text-2xl': '2.75rem',
    '--neo-dur-fast': '120ms',
    '--neo-dur-med': '240ms',
    '--neo-dur-slow': '520ms',
    '--neo-ease-snap': 'cubic-bezier(0.16, 1, 0.3, 1)',
    '--neo-font-family': HUD_FONT_STACK,
  };
}
