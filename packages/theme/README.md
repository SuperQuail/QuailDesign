# quail-design

NeoDesign 的 React + Ant Design 6 主题包，内置 HUD、NeoBot、Minimal 三个主题家族。官方主题 token 优先，手工皮肤只补足 token 表达不了的切角、角括号焦点、菱形/条环状态标记与分段读数。

```bash
pnpm add quail-design antd react react-dom
```

需要 `antd ^6.0.0`、`react` / `react-dom >=18`；包只提供 ESM。

## 使用

```tsx
import 'quail-design/styles.css';
import { NeoThemeProvider } from 'quail-design';

export function App() {
  return (
    <NeoThemeProvider theme="mono">
      <YourApplication />
    </NeoThemeProvider>
  );
}
```

- `theme`：已注册主题 id 或自定义 `ThemeDefinition`，缺省为排序第一的主题。
- 内置：`NeoDesign HUD` 组的 `mono`（默认）、`sodium`、`ion`、`ember`，`NeoBot` 组的 `neobot`（冷白天蓝、圆角无衬线），`Minimal` 组的 `minimal`（黑白灰简约）。用 `themeGroups` 可按家族渲染选择器。
- `styles.css` 会内联 Geist Mono 可变字体子集，不需要额外加载字体。
- NeoBot 主题的 Inter / JetBrains Mono 用字体栈引用本机或宿主已加载的同名可变字体，不额外打包；缺失时回退系统无衬线 / 等宽字体。
- Provider 把 `--neo-*` 变量同步到 `<html>`，让 Modal / Select / Tooltip / message 等 portal 浮层也能继承；卸载时恢复。

只取官方 token 时：

```tsx
import { ConfigProvider } from 'antd';
import { getTheme } from 'quail-design';

<ConfigProvider theme={getTheme('sodium').antd}>...</ConfigProvider>;
```

## 导出

`NeoThemeProvider`、`createHudTheme`、`createFlatTheme`、`themeList`、`themeGroups`、`themeMap` / `themes`、`defaultThemeId`、`getTheme`、`resolveTheme`、`getThemeManifest`、`HUD_PALETTE`、`HUD_ACCENTS`、`HUD_FONT_STACK`、`makeHudVars`、`alpha`、`hexToRgb`，以及 `ThemeDefinition`、`ThemeGroup`、`ThemePreview`、`ThemeMode`、`ThemeInput`、`HudThemeOptions`、`FlatThemeOptions`、`FlatPalette`、`HudAccent`、`NeoThemeProviderProps` 类型。

## 新增主题

把一个 `*.theme.ts` 放进 `src/themes/`，默认导出一个 `ThemeDefinition`。仓库提供 `createHudTheme` 模板：

```ts
import { createHudTheme } from '../createHudTheme';

export default createHudTheme({
  id: 'aurora',
  name: 'Aurora',
  group: 'hud',
  order: 5,
  tagline: 'A brief polar perturbation.',
  description: 'A violet signal over the same monochrome hull.',
  accent: { id: 'aurora', accent: '#b69cff', accentFg: '#17102b', accentHover: '#cbb8ff', accentActive: '#9a7ef0' },
});
```

注册表用 `import.meta.glob('./themes/*.theme.ts', { eager: true })` 自动发现并校验唯一 id；重建后所有使用方自动获得新主题。`order` 决定排序与缺省主题，`group` 决定所属家族（`themeGroups` 按首个主题的 `order` 排列家族）。

想要浅色、无切角的家族，用 `createFlatTheme`：

```ts
import { createFlatTheme } from '../createFlatTheme';

export default createFlatTheme({
  id: 'mist',
  name: 'Mist',
  group: 'minimal',
  order: 7,
  tagline: 'Low contrast, high clarity.',
  description: 'A quiet light deck with grey ink and rounded surfaces.',
  accent: { id: 'mist', accent: '#3f4a55', accentFg: '#ffffff', accentHover: '#2c353e', accentActive: '#1f262d' },
  palette: { /* canvas / panel / line / fg / ok / warn / danger / info ... */ },
  radii: { control: 6, small: 4, card: 10, overlay: 12 },
  fontFamily: "'Inter', system-ui, sans-serif",
  fontFamilyCode: "ui-monospace, monospace",
  shadows: { card: '...', modal: '...', popover: '...', tooltip: '...', toast: '...' },
});
```

`createFlatTheme` 生成 `mode: 'light'` 的 `ThemeDefinition`，把 HUD 的切角、锁定括号、菱形单选与分段进度等装饰关掉，同时保留 antd token 优先的接入方式。

## 兼容性

- `antd ^6.0.0`（验证版本 6.7.5）；不保证 antd 5 及以下。
- `react >=18`、`react-dom >=18`（demo 用 React 19.3.1）。
- 切角使用 `corner-shape: bevel`（Chrome 159 实测（其它支持 `corner-shape` 的 Chromium 浏览器预期兼容））；不支持的浏览器退化为直角，不影响功能。
- 样式覆盖按 antd 6.7.5 的实际 DOM 编写；升级 antd 后请先跑仓库的 `pnpm verify`。

完整说明、架构与设计来源见仓库根目录 README。
