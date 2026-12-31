# @neodesign/theme

NeoDesign 的 Ant Design 6 科幻 HUD 主题包。官方主题 token 优先，手工 HUD 皮肤只补足 token 表达不了的切角、角括号焦点、菱形/条环状态标记与分段读数。

## 使用

```tsx
import '@neodesign/theme/styles.css';
import { NeoThemeProvider } from '@neodesign/theme';

export function App() {
  return (
    <NeoThemeProvider theme="mono">
      <YourApplication />
    </NeoThemeProvider>
  );
}
```

- `theme`：已注册主题 id 或自定义 `ThemeDefinition`，缺省为排序第一的主题。
- 内置：`mono`（默认）、`sodium`、`ion`、`ember`。
- `styles.css` 会内联 Geist Mono 可变字体子集，不需要额外加载字体。
- Provider 把 `--neo-*` 变量同步到 `<html>`，让 Modal / Select / Tooltip / message 等 portal 浮层也能继承；卸载时恢复。

只取官方 token 时：

```tsx
import { ConfigProvider } from 'antd';
import { getTheme } from '@neodesign/theme';

<ConfigProvider theme={getTheme('sodium').antd}>...</ConfigProvider>;
```

## 导出

`NeoThemeProvider`、`createHudTheme`、`themeList`、`themeMap` / `themes`、`defaultThemeId`、`getTheme`、`resolveTheme`、`getThemeManifest`、`HUD_PALETTE`、`HUD_ACCENTS`、`HUD_FONT_STACK`、`makeHudVars`、`alpha`、`hexToRgb`，以及 `ThemeDefinition`、`ThemePreview`、`ThemeMode`、`ThemeInput`、`HudThemeOptions`、`HudAccent`、`NeoThemeProviderProps` 类型。

## 新增主题

把一个 `*.theme.ts` 放进 `src/themes/`，默认导出一个 `ThemeDefinition`。仓库提供 `createHudTheme` 模板：

```ts
import { createHudTheme } from '../createHudTheme';

export default createHudTheme({
  id: 'aurora',
  name: 'Aurora',
  order: 5,
  tagline: 'A brief polar perturbation.',
  description: 'A violet signal over the same monochrome hull.',
  accent: { id: 'aurora', accent: '#b69cff', accentFg: '#17102b', accentHover: '#cbb8ff', accentActive: '#9a7ef0' },
});
```

注册表用 `import.meta.glob('./themes/*.theme.ts', { eager: true })` 自动发现并校验唯一 id；重建后所有使用方自动获得新主题。`order` 决定排序与缺省主题。

## 兼容性

- `antd ^6.0.0`（验证版本 6.7.5）；不保证 antd 5 及以下。
- `react >=18`、`react-dom >=18`（demo 用 React 19.3.1）。
- 切角使用 `corner-shape: bevel`（Chrome 159 实测（其它支持 `corner-shape` 的 Chromium 浏览器预期兼容））；不支持的浏览器退化为直角，不影响功能。
- 样式覆盖按 antd 6.7.5 的实际 DOM 编写；升级 antd 后请先跑仓库的 `pnpm verify`。

完整说明、架构与设计来源见仓库根目录 README。
