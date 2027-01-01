import type { ThemeDefinition, ThemeInput } from './types';

// Drop a new `*.theme.ts` file in ./themes and it registers itself everywhere:
// the library exports, the showcase picker, keyboard shortcuts and the static bundle.
const modules = import.meta.glob<{ default: ThemeDefinition }>('./themes/*.theme.ts', { eager: true });

function validate(theme: ThemeDefinition): void {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(theme.id)) {
    throw new Error('[neodesign] Theme id must be lowercase kebab-case, received: ' + theme.id);
  }
  if (!theme.group || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(theme.group)) {
    throw new Error('[neodesign] Theme ' + theme.id + ' needs a lowercase kebab-case group.');
  }
  if (!theme.name.trim()) throw new Error('[neodesign] Theme ' + theme.id + ' needs a display name.');
  if (!theme.antd || !theme.vars) throw new Error('[neodesign] Theme ' + theme.id + ' is missing antd config or CSS vars.');
}

const seen = new Set<string>();
const discovered = Object.values(modules).map((mod) => mod.default);
for (const theme of discovered) {
  validate(theme);
  if (seen.has(theme.id)) throw new Error('[neodesign] Duplicate theme id: ' + theme.id);
  seen.add(theme.id);
}

/** Every theme currently present in the repository, in gallery order. */
export const themeList: readonly ThemeDefinition[] = Object.freeze(
  [...discovered].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id)),
);

/** Lookup map keyed by theme id. */
export const themeMap: Readonly<Record<string, ThemeDefinition>> = Object.freeze(
  Object.fromEntries(themeList.map((theme) => [theme.id, theme])),
);

/** Alias kept for consumers who prefer the plural-map naming. */
export const themes = themeMap;

export const defaultThemeId: string = themeList[0]?.id ?? 'mono';

/** Human-readable labels for the built-in families; unknown groups fall back to their id. */
const GROUP_NAMES: Readonly<Record<string, string>> = {
  hud: 'NeoDesign HUD',
  neobot: 'NeoBot',
  minimal: 'Minimal',
};

export interface ThemeGroup {
  id: string;
  name: string;
  themes: readonly ThemeDefinition[];
}

const groupOrder: string[] = [];
const groupBuckets = new Map<string, ThemeDefinition[]>();
for (const theme of themeList) {
  let bucket = groupBuckets.get(theme.group);
  if (!bucket) {
    bucket = [];
    groupBuckets.set(theme.group, bucket);
    groupOrder.push(theme.group);
  }
  bucket.push(theme);
}

/** Themes bucketed by family, in the order their first theme appears in `themeList`. */
export const themeGroups: readonly ThemeGroup[] = Object.freeze(
  groupOrder.map((id) =>
    Object.freeze({
      id,
      name: GROUP_NAMES[id] ?? id,
      themes: Object.freeze(groupBuckets.get(id) ?? []),
    }),
  ),
);

export function getTheme(id: string): ThemeDefinition {
  const theme = themeMap[id];
  if (!theme) {
    const available = themeList.map((item) => item.id).join(', ');
    throw new Error('[neodesign] Unknown theme "' + id + '". Available themes: ' + available);
  }
  return theme;
}

export function resolveTheme(input?: ThemeInput): ThemeDefinition {
  if (!input) return getTheme(defaultThemeId);
  return typeof input === 'string' ? getTheme(input) : input;
}

/** JSON-friendly catalogue for documentation, pickers and static exports. */
export function getThemeManifest() {
  return themeList.map((theme) => ({
    id: theme.id,
    name: theme.name,
    tagline: theme.tagline,
    description: theme.description,
    order: theme.order,
    group: theme.group,
    mode: theme.mode,
    preview: theme.preview,
  }));
}
