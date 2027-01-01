# NeoDesign

面向 React + Ant Design 6 的科幻 HUD 组件主题库。

NeoDesign 把 [Monohud](https://jshguo-labs.github.io/monohud/) 的单色驾驶舱视觉语言移植到 Ant Design：近黑分层甲板、细线仪表框、对角线切角、锁定括号、分段读数与克制的状态色。**官方主题 token 优先，CSS 皮肤只做 token 表达不了的部分。**

> 独立展示页：[artifacts/NeoDesign-Showcase.html](artifacts/NeoDesign-Showcase.html)  
> 一个文件、离线可开、无需服务器或构建，可直接发给别人。

![NeoDesign Components 展示页预览](artifacts/NeoDesign-Showcase-preview.png)

## 现在有什么

- **6 套内置主题，3 个主题组**：`NeoDesign HUD` 组保留 `mono`（默认纯黑白）、`sodium`（琥珀）、`ion`（青色）、`ember`（余烬橙红）；`NeoBot` 组是从本机 NeoBot 面板提取的冷白天蓝皮肤；`Minimal` 组是黑白灰简约主题。切换只改强调信号，状态色保持语义独立。
- **自动主题注册表**：在 `packages/theme/src/themes/` 放一个 `*.theme.ts`，主题按钮、分组、快捷键、库注册表、Foundations 清单与单文件导出自动更新。
- **高保真 HUD 皮肤**：Button、Input、InputNumber、Select、Checkbox、Radio、Switch、Slider、Form、Tabs、Card、Table、Pagination、Modal、Tooltip、Dropdown/Menu、Alert、Progress（线/环/仪表盘）、Tag、message。
- **官方 token 打底**：颜色、字体、圆角、控件高度、阴影、动效与组件状态都先走 `ConfigProvider` 的 `theme`；其余组件至少继承暗色 token 层。
- **可分享的 Components 展示页**：原创的星点、行星弧、信号扫描仪与 HUD 外壳；支持按钮点击、数字键 `1`–`4`、`[` `]` 循环切换、URL `?theme=ion` 与 `localStorage` 记忆。
- **离线单文件**：Geist Mono 字体子集、Ant Design 运行时、主题 CSS/JS 全部内联，不依赖任何外部资源。
- **可验证**：10 条 Vitest 单元测试（注册表、主题分组、Provider、token 完整性、对比度）；46 条 Playwright 离线检查（主题切换、分组、键盘、hover/focus、表单校验、浮层、分页、移动端、减少动效）。

## 立即看展示页

直接用 Chrome / Edge 打开 [NeoDesign-Showcase.html](artifacts/NeoDesign-Showcase.html)。

- 顶部主题按钮按家族分组：`NeoDesign HUD` / `NeoBot` / `Minimal`；数字角标是快捷键。
- 键盘：`1`–`9` 直选主题，`[` / `]` 前后循环；在输入框打字时快捷键自动让位。
- 分享链接带上主题：`NeoDesign-Showcase.html?theme=sodium`。
- 鼠标悬停或键盘聚焦按钮可看到 **lock-on 角括号**；表单支持真实校验、Select 可展开、Modal/Tooltip/Dropdown/message 都是真实 antd 交互。
- 已验证桌面 1440、平板 768、手机 390 宽度无横向溢出；`prefers-reduced-motion` 下扫描仪与脉冲动画停止。

## 本地运行

验证环境：Node.js 24、pnpm 12.15（Vite 8 需要较新的 Node；建议 Node ≥ 22）。

```bash
pnpm install
pnpm dev                 # 构建主题包后启动 Vite，默认 http://127.0.0.1:5173（被占用会自动顺延）
pnpm build               # 构建主题包 + 生成 artifacts/NeoDesign-Showcase.html
pnpm typecheck
pnpm test                # 主题单元测试
pnpm verify              # 用本机 Chrome/Edge 离线验收独立 HTML（39 checks）
```

`pnpm verify` 默认寻找本机 Chrome / Edge；也可用 `CHROME_PATH` 指定 Chromium 可执行文件。

## 在 React + antd 应用中使用

主题包是 workspace 包 `@super-quail/quail-design@0.1.0`；发布前执行 `pnpm --filter @super-quail/quail-design build`，将 `packages/theme/dist` 一起发布即可。

```tsx
import '@super-quail/quail-design/styles.css';
import { NeoThemeProvider } from '@super-quail/quail-design';

export function App() {
  return (
    <NeoThemeProvider theme="mono">
      <YourApplication />
    </NeoThemeProvider>
  );
}
```

- `theme` 接受已注册主题 id，或一份自定义 `ThemeDefinition`；缺省为当前排序第一的主题（`mono`）。
- 需要动态换肤时把 state 传给 `theme` 即可；Provider 会重新计算 `ConfigProvider` token，并把 `--neo-*` 变量临时写到 `<html>`，卸载时恢复。写到根元素是为了让 Modal、Select 下拉、Tooltip、message 等 portal 浮层也继承主题。
- `NeoThemeProvider` 接收 `className` / `style`；也导出 `ThemeDefinition`、`themeList`、`themeMap`、`themeGroups`、`getTheme`、`resolveTheme`、`getThemeManifest`、`createHudTheme`、`createFlatTheme`、`HUD_PALETTE`、`HUD_ACCENTS`、`makeHudVars` 等。

只想要官方 token、不需要切角/角括号 HUD 皮肤时，可以直接取主题的 `antd` 配置：

```tsx
import { ConfigProvider } from 'antd';
import { getTheme } from '@super-quail/quail-design';

<ConfigProvider theme={getTheme('sodium').antd}>...</ConfigProvider>;
```

此时颜色、字体、尺寸与组件状态仍是 NeoDesign 的 token；切角、菱形单选、扫描线等视觉皮肤需要 `styles.css` + `NeoThemeProvider`。

## 仓库结构

```text
NeoDesign/
├─ packages/theme/                 # 可发布的主题包 @super-quail/quail-design
│  ├─ src/
│  │  ├─ types.ts                  # ThemeDefinition 等类型
│  │  ├─ tokens.ts                 # 色板、强调色、字体、--neo-* 变量
│  │  ├─ createHudTheme.ts         # 深色 HUD 主题模板
│  │  ├─ createFlatTheme.ts        # 浅色圆角主题模板（NeoBot / Minimal 共用）
│  │  ├─ themes/*.theme.ts         # 每个主题一个文件；自动发现
│  │  ├─ registry.ts               # import.meta.glob 自动注册 / 排序 / 校验
│  │  ├─ provider.tsx              # NeoThemeProvider
│  │  ├─ styles/                   # 仅承载 token 无法表达的外观
│  │  └─ index.test.ts
│  ├─ dist/                        # 构建产物：index.js + styles.css + d.ts
│  └─ README.md
├─ apps/showcase/                  # 原创 HUD 展示页（Vite + React 19 + antd 6.7.5）
│  ├─ src/sections/                # Buttons / Form / Feedback / Tabs / Readouts / Telemetry / Foundations
│  ├─ src/components/              # 原创星点画布、信号扫描仪、主题切换器、图标
│  └─ scripts/export-standalone.mjs
├─ artifacts/NeoDesign-Showcase.html   # 最终单文件展示页
├─ scripts/verify-standalone.mjs       # 离线浏览器验收
└─ README.md
```

## 新增主题（自动注册）

1. 在 `packages/theme/src/themes/` 新建 `mysignal.theme.ts`（文件名即稳定 id 的约定，id 用小写 kebab-case）。
2. 共用 HUD 骨架时使用 `createHudTheme`：

```ts
import { createHudTheme } from '../createHudTheme';

export default createHudTheme({
  id: 'aurora',
  name: 'Aurora',
  group: 'hud',
  order: 5,
  tagline: 'A brief polar perturbation.',
  description: 'A violet signal over the same monochrome hull.',
  accent: {
    id: 'aurora',
    accent: '#b69cff',
    accentFg: '#17102b',
    accentHover: '#cbb8ff',
    accentActive: '#9a7ef0',
  },
});
```

3. `pnpm dev` 下 Vite 直接读取主题包源码，新文件会立刻成为新的主题按钮；生产环境执行 `pnpm build` 后，它自动进入注册表、分组、快捷键、Foundations 清单与独立 HTML。
4. 若要一套完全不同的甲板而不仅是换强调色，可直接 `export default` 一个满足 `ThemeDefinition` 的对象：提供 `id / name / group / tagline / description / order / mode / preview / antd / vars`。

说明：

- `order` 决定展示顺序，数值越小越靠前；缺省主题就是排序后的第一个。
- `group` 决定所属家族（内置 `hud` / `neobot` / `minimal`，注册表导出为 `themeGroups`）；同组主题在主题切换器里聚在一起，分组顺序取该组首个主题的 `order`。
- 浅色、无切角的新主题用 `createFlatTheme`（传入 `palette`、`radii`、`fontFamily`、`shadows`、`accent`、`group`），它复用同一份样式表并把切角、括号、菱形单选等 HUD 装饰关掉。
- 强调色需同时给出 `accent` / `accentFg` 等配对；`pnpm test` 会自动对新注册主题做对比度门槛检查（信号色与正文组合至少 WCAG AA，正文甲板至少 7:1）。
- 已验证：临时放入第 5 个 `aurora.theme.ts` 后，构建产物自动出现 `Aurora5` 按钮、正确驱动 antd 主色并在 Foundations 列出文件名；验证后已移除，当前仓库保留 6 个主题、3 个分组。

## 设计如何落成

| Monohud 视觉特征 | NeoDesign 的实现层 |
|---|---|
| 零彩度黑阶、白信号、绿/橙/红状态色、四套强调色 | `createHudTheme` → antd 种子/别名/组件 token + `--neo-*` 变量。OKLCH 参考色转换为 sRGB 后交给 antd（antd 6.7.5 的颜色引擎不解析 OKLCH） |
| Geist Mono 全站等宽、表格数字 | `@fontsource-variable/geist-mono`（OFL-1.1）内联字体 + antd `fontFamily` token |
| 不对称切角（左上/右下）、直角圆角策略 | antd `borderRadius: 0`；切角由 CSS `corner-shape: bevel` 在支持的 Chromium 中实现，不支持时自动退化为直角而不丢功能 |
| 主按钮白/强调色填充深字、次按钮暗底描边、危险按钮暗红描边/实心 | Button token + 少量状态 CSS；初始状态与 hover/focus 均由 CSS 变量驱动 |
| 锁定角括号 | 仅按钮等可安全使用伪元素的控件：`:hover` / `:focus-visible` 绘制四角括标，替代默认焦点框 |
| 菱形单选、方形切角复选、条/环开关、竖条滑块、分段进度 | 官方 token 设尺寸/颜色；形状只在必要处覆写稳定 `ant-*` 类，集中放在 `styles/controls.css`、`styles/data.css` |
| 下划标签带 01/02 编号、卡片细线、表头大写小字、分页方框 | `styles/data.css` + Tabs/Card/Table/Pagination token |
| Modal / Tooltip / Dropdown / Select 浮层、message 提示 | 变量提升到 `<html>` 使 portal 继承；按 antd 6.7.5 实际 DOM（`.ant-modal-container`、`.ant-tooltip-container`、`.ant-message-notice-wrapper` 等）收敛在 `styles/overlays.css` |
| 星点、行星弧、扫描仪、鼠标指针轨道与展示页版式 | **仅展示页**的原创装饰层（`apps/showcase`），不属于主题包公开组件 API |

### CSS 覆盖的边界

遵循项目目标 P2/P3：

1. 颜色、字体、尺寸、圆角、语义状态等凡是官方 token 能表达的先写进 `ThemeDefinition.antd`。
2. CSS 只负责官方 token 无法表达的辨识度部分：切角轮廓、角括号焦点、菱形/条环状态标记、分段条纹、微光、浮层轮廓、标签编号。
3. 选择器统一以 `html[data-neo-theme]` 限定在主题生效时，不污染未使用 Provider 的页面。
4. 没有引入 Monohud、Base UI 或额外样式框架；主题包运行依赖只有 React / antd（peer）与内联的 Geist Mono。

## 兼容性与边界

- **Ant Design**：`peerDependencies: antd ^6.0.0`，构建与验证锁定 **6.7.5**；不承诺 antd 5 或更早版本。
- **React**：demo 用 **19.3.1**；antd 6 peer 要求 React ≥ 18，本包 peer 写 `react >=18` / `react-dom >=18`。
- **浏览器**：Chrome 159 实测（其它支持 `corner-shape` 的 Chromium 浏览器预期兼容）；切角需要 `corner-shape`（不支持时保留完整功能，仅切角退化为直角）；其余用到的 `color-mix` 等属于现代浏览器基线。
- **其余 antd 组件**：继承官方 token 的暗色底、字体、主色、状态色和尺寸，不等同于逐个做过专属 HUD 皮肤；新增组件皮肤应沿用同样的 token → 必要 CSS 顺序。
- **不要做**：本库不做独立 HUD 小部件（雷达/全息/战术场景）、WebGL 星空引擎、音效或业务组件库；展示页的星点是纯展示装饰。
- **品牌**：`NeoDesign`、`Neo◆Design`、页面文案、信号扫描仪与布局为项目原创；视觉语言与部分色板数值参考 Monohud（MIT，© jshguo-labs），与其无隶属关系。

## 质量与验证记录

- `pnpm typecheck`：主题包与展示页均通过。
- `pnpm test`：Vitest 10 条通过；覆盖主题自动发现、主题分组、缺失主题报错、Provider SSR 输出、token 完整性、状态色语义与 WCAG 对比度。
- `pnpm verify`：**46 条检查通过**，直接以 `file://` 打开独立 HTML，覆盖：
  - 离线加载、字体就绪、默认 mono；
  - 六套主题（三个分组）切换、强调 token 驱动真实 antd 主按钮、状态色保持独立；NeoBot / Minimal 浅色主题同样通过 HUD 皮肤渲染；
  - `]`、数字键与输入框内不误触发的快捷键行为；
  - 按钮 hover/focus 角括号；Tabs 切换；会真实更新的 Select；必填校验红框与错误文案；成功提交的 message；
  - Dropdown、Tooltip、Modal 的 portal 样式与开关；三类 message；Table 分页真实换页；
  - 桌面与 390px 移动端无横向溢出；移动端切主题仍驱动 token；`prefers-reduced-motion` 停止装饰动画；全程无 console error/warning、page error 或失败请求。
- 已知取舍：独立 HTML 约 1.24 MB（未 gzip），包含 antd 运行时与内联字体；单文件优先于首屏拆包。

## 第三方与许可

见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
