import { createHudTheme } from '../createHudTheme';
import { HUD_ACCENTS } from '../tokens';

export default createHudTheme({
  id: 'ion',
  name: 'Ion',
  group: 'hud',
  order: 3,
  accent: HUD_ACCENTS.ion,
  tagline: 'Cold teal ionisation.',
  description: 'A cryo-cooled teal accent for calm telemetry, navigation and deep-space consoles.',
});
