import { createFlatTheme } from '../createFlatTheme';

const SANS = "'Inter Variable', 'Inter', 'Noto Sans SC', 'Microsoft YaHei UI', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif";
const MONO = "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, 'Noto Sans SC', monospace";

export default createFlatTheme({
  id: 'neobot',
  name: 'NeoBot',
  group: 'neobot',
  order: 5,
  tagline: 'Cool sky light for long shifts.',
  description: 'Extracted from the NeoBot dashboard: cool-white decks, a sky-blue signal, 8/12/16 rounded corners and Inter-led sans type. Status colours keep their own semantic hue.',
  accent: { id: 'neobot', accent: '#0369a1', accentFg: '#ffffff', accentHover: '#075985', accentActive: '#0c4a6e' },
  palette: {
    canvas: '#f6fcff',
    panel: '#ffffff',
    panelAlt: '#eef9ff',
    panelHover: '#e0f2fe',
    line: '#d2e5f0',
    lineStrong: '#8fb3c9',
    lineSoft: '#e6f0f7',
    lineFaint: '#eff6fb',
    fg: '#1f3a4d',
    fgStrong: '#0f2238',
    fgMuted: '#3f5e73',
    fgFaint: '#526e80',
    fgDisabled: '#879eae',
    ok: '#2c7552',
    warn: '#916010',
    danger: '#bc3c36',
    info: '#326da8',
  },
  radii: { control: 8, small: 6, card: 12, overlay: 16 },
  fontFamily: SANS,
  fontFamilyCode: MONO,
  shadows: {
    card: '0 1px 2px rgb(24 32 48 / 3%)',
    modal: '0 16px 48px rgb(24 32 48 / 16%), 0 2px 8px rgb(24 32 48 / 5%)',
    popover: '0 12px 36px rgb(24 32 48 / 12%), 0 2px 8px rgb(24 32 48 / 4%)',
    tooltip: '0 8px 24px rgb(24 32 48 / 12%)',
    toast: '0 12px 32px rgb(24 32 48 / 14%)',
  },
});
