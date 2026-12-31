# Theme registry

Each `*.theme.ts` file in this directory is discovered automatically by `../registry.ts` (`import.meta.glob`).

To add a theme:

1. Create `<id>.theme.ts`; default-export a `ThemeDefinition`.
2. Reuse the shared hull with `createHudTheme({ id, name, order, tagline, description, accent })` and a custom accent ramp that meets WCAG AA against its foreground.
3. Or bypass `createHudTheme` entirely and return `{ id, name, tagline, description, order, mode, preview, antd, vars }` for a completely different hull.

After rebuilding, the theme appears in `themeList`, the showcase picker, number-key shortcuts, theme cycling and the standalone export automatically. `order` controls gallery order and which theme is the default (lowest first).

This README is ignored by the glob; only `*.theme.ts` files become themes.
