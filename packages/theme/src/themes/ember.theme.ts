import { createHudTheme } from '../createHudTheme';
import { HUD_ACCENTS } from '../tokens';

export default createHudTheme({
  id: 'ember',
  name: 'Ember',
  group: 'hud',
  order: 4,
  accent: HUD_ACCENTS.ember,
  tagline: 'Re-entry afterglow.',
  description: 'An orange-red accent with a hot edge. Built for high-energy actions and emergency decks.',
});
