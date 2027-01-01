import { createHudTheme } from '../createHudTheme';
import { HUD_ACCENTS } from '../tokens';

export default createHudTheme({
  id: 'sodium',
  name: 'Sodium',
  group: 'hud',
  order: 2,
  accent: HUD_ACCENTS.sodium,
  tagline: 'Warm amber telemetry.',
  description: 'A sodium-vapour accent turns up the heat without changing the hull. Status colours stay semantic.',
});
