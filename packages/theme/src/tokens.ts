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
  const accentDim = alpha(accent.accent, 0.14);
  const accentFaint = alpha(accent.accent, 0.06);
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
    '--neo-color-scheme': 'dark',
    '--neo-ink-rgb': '238 238 238',
    '--neo-highlight-rgb': '255 255 255',
    '--neo-fg-strong': '#ffffff',
    '--neo-bg-disabled': '#080808',
    '--neo-line-disabled': '#2c2c2c',
    '--neo-checkbox-disabled-bg': '#343434',
    '--neo-checkbox-disabled-mark': '#777777',
    '--neo-danger-text': '#ff6b63',
    '--neo-danger-text-hover': '#ff837c',
    '--neo-danger-text-active': '#ff9a94',
    '--neo-danger-hover': '#ff6b63',
    '--neo-danger-active': '#e54840',
    '--neo-danger-border': 'color-mix(in srgb, #ff534b 55%, #171717)',
    '--neo-mask': 'rgba(3, 3, 3, 0.78)',
    '--neo-surface-modal': '#0c0c0c',
    '--neo-surface-popover': '#0f0f0f',
    '--neo-surface-tooltip': '#181818',
    '--neo-surface-toast': '#101010',
    '--neo-card-sheen': 'linear-gradient(180deg, rgba(255, 255, 255, 0.035) 0%, rgba(255, 255, 255, 0.008) 42%, rgba(255, 255, 255, 0) 100%)',
    '--neo-modal-sheen': 'linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.008) 34%, rgba(255, 255, 255, 0) 100%)',
    '--neo-primary-sheen': 'rgba(255, 255, 255, 0.2)',
    '--neo-shadow-card': 'inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 18px 36px rgba(0, 0, 0, 0.22)',
    '--neo-shadow-modal': '0 36px 100px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(255, 255, 255, 0.035), 0 0 48px ' + accentFaint,
    '--neo-shadow-popover': '0 24px 64px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.03), 0 0 28px ' + accentFaint,
    '--neo-shadow-tooltip': '0 12px 32px rgba(0, 0, 0, 0.62), 0 0 18px ' + accentFaint,
    '--neo-shadow-toast': '0 16px 44px rgba(0, 0, 0, 0.68), 0 0 24px ' + accentFaint,
    '--neo-radius-xs': '3px 0 3px 0',
    '--neo-radius-sm': '4px 0 4px 0',
    '--neo-radius-cut-sm': '5px 0 5px 0',
    '--neo-radius-cut-sm-lg': '7px 0 7px 0',
    '--neo-radius-card': '9px 0 9px 0',
    '--neo-radius-overlay': '16px 0 16px 0',
    '--neo-radius-switch': '4px 0 4px 0',
    '--neo-corner-shape': 'bevel',
    '--neo-reticle-opacity': '1',
    '--neo-radio-transform': 'rotate(45deg)',
    '--neo-radio-radius': '0px',
    '--neo-radio-dot-radius': '0px',
    '--neo-tab-counter-display': 'inline',
    '--neo-slider-rail-image': 'repeating-linear-gradient(90deg, rgb(238 238 238 / 0.36) 0 1px, transparent 1px 6px)',
    '--neo-slider-handle-width': '8px',
    '--neo-slider-handle-height': '18px',
    '--neo-slider-handle-radius': '1px',
    '--neo-bar-radius': '0px',
    '--neo-progress-height': '12px',
    '--neo-progress-rail-image': 'repeating-linear-gradient(90deg, transparent 0 5px, var(--neo-bg-1) 5px 7px)',
    '--neo-progress-track-image': 'repeating-linear-gradient(90deg, transparent 0 5px, var(--neo-bg-1) 5px 7px)',
    '--neo-progress-glow': 'drop-shadow(0 0 5px ' + accentDim + ')',
    '--neo-card-title-size': '12px',
    '--neo-card-title-tracking': '0.12em',
    '--neo-card-title-transform': 'uppercase',
    '--neo-card-extra-tracking': '0.08em',
    '--neo-card-extra-transform': 'uppercase',
    '--neo-table-head-size': '10.5px',
    '--neo-table-head-tracking': '0.12em',
    '--neo-table-head-transform': 'uppercase',
    '--neo-tag-size': '10px',
    '--neo-tag-tracking': '0.1em',
    '--neo-tag-transform': 'uppercase',
  };
}
