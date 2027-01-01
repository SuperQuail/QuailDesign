import { createFlatTheme } from '../createFlatTheme';

const SANS = "'Inter', 'Helvetica Neue', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif";
const MONO = "'Geist Mono Variable', ui-monospace, 'SF Mono', Menlo, Consolas, 'Noto Sans SC', monospace";

export default createFlatTheme({
  id: 'minimal',
  name: 'Minimal',
  group: 'minimal',
  order: 6,
  tagline: 'Black, white and grey. Nothing else.',
  description: 'A calm paper-white deck with graphite ink, hairline borders and black primary actions. No bevels, no reticles. Status colours stay semantic.',
  accent: { id: 'minimal', accent: '#111111', accentFg: '#ffffff', accentHover: '#2b2b2b', accentActive: '#000000' },
  palette: {
    canvas: '#fafafa',
    panel: '#ffffff',
    panelAlt: '#f4f4f4',
    panelHover: '#ececec',
    line: '#d4d4d4',
    lineStrong: '#8a8a8a',
    lineSoft: '#e6e6e6',
    lineFaint: '#efefef',
    fg: '#111111',
    fgStrong: '#000000',
    fgMuted: '#4b4b4b',
    fgFaint: '#666666',
    fgDisabled: '#a3a3a3',
    ok: '#2e6b4f',
    warn: '#8a6412',
    danger: '#b3261e',
    info: '#4f6b85',
  },
  radii: { control: 6, small: 4, card: 10, overlay: 12 },
  fontFamily: SANS,
  fontFamilyCode: MONO,
  shadows: {
    card: '0 1px 2px rgb(0 0 0 / 4%)',
    modal: '0 24px 60px rgb(0 0 0 / 16%)',
    popover: '0 14px 36px rgb(0 0 0 / 12%)',
    tooltip: '0 6px 18px rgb(0 0 0 / 10%)',
    toast: '0 12px 30px rgb(0 0 0 / 12%)',
  },
});
