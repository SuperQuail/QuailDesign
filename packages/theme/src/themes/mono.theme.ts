import { createHudTheme } from '../createHudTheme';
import { HUD_ACCENTS } from '../tokens';

export default createHudTheme({
  id: 'mono',
  name: 'Mono',
  group: 'hud',
  order: 1,
  accent: HUD_ACCENTS.mono,
  tagline: 'Zero-chroma instrument light.',
  description: 'The baseline cockpit. Pure monochrome hull, white signal, colour reserved for system state.',
});
