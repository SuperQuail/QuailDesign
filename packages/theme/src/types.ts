import type { ThemeConfig } from 'antd';

export type ThemeMode = 'dark' | 'light';

export interface ThemePreview {
  canvas: string;
  panel: string;
  line: string;
  accent: string;
  accentInk: string;
  ok: string;
  warn: string;
  danger: string;
}

/** A complete, serialisable theme: official Ant Design tokens plus the CSS variables used by the HUD skin. */
export interface ThemeDefinition {
  /** Stable, lowercase kebab-case id. Used by the provider, picker and persisted selection. */
  id: string;
  /** Display name shown in theme pickers. */
  name: string;
  /** Short one-line mood, in the voice of the interface. */
  tagline: string;
  /** Longer gallery description. */
  description: string;
  /** Ascending gallery order; lower comes first. */
  order: number;
  /** Theme family id. Themes sharing a group are presented together in pickers. */
  group: string;
  mode: ThemeMode;
  preview: ThemePreview;
  /** Official Ant Design 6 theme configuration passed to ConfigProvider. */
  antd: ThemeConfig;
  /** CSS custom properties consumed by @super-quail/quail-design/styles.css. */
  vars: Record<string, string>;
}

export type ThemeInput = string | ThemeDefinition;
