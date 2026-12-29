# App 主题桥（ConfigProvider + antd App）Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 让 lyrixi `App` 成为唯一主题根：同一套 variables 同步到 `:root --lyrixi-*` 与 antd `theme.token`；Button Demo 包 `App` 后主色为 `#ff9008`。

**Architecture:** 新增 `toAntdToken(variables)`；`App` 在加载成功后包 `ConfigProvider` + antd `App`；仍调用 `Theme.setTheme`。Button 语义色从「预设 blue/orange/green」改为使用 `theme.useToken()`（或等价）读取 `colorInfo` / `colorWarning` / `colorSuccess`，保证不绕开单色源。

**Tech Stack:** React 19、antd `^6.7.5`（`ConfigProvider` / `App` / `theme.useToken`）、现有 `Theme` / `VariablesUtil`、dumi demos。

**Spec:** `docs/superpowers/specs/2026-12-28-antd-wrapper-design.md`（App 主题桥章节）

## Global Constraints

- 颜色唯一源：`variables.less` ↔ `variablesDefault` / `Theme`；禁止在 App / Button 再写死第二套 hex。
- lyrixi `App` 合成 antd `ConfigProvider` + antd `App`（已批准）。
- Demo **不**做 dumi 全局包；只改本轮相关 Demo（Button 四个 demo）显式包 `<App>`。
- 保留现有 App API：`id` / `language` / `preload` / `themeName` / `children`。
- 仓库无组件单测：验收用 Demo + `tsc` / eslint + 人工目测。
- **不要自动 git commit**，除非用户明确要求。
- 改代码前按 `.ai/rules/ai-load-map.md` 加载命中 Rules；改完 `npx prettier --write` 触及文件。

---

## File map

| 文件                                                     | 职责                                                     |
| -------------------------------------------------------- | -------------------------------------------------------- |
| `src/utils/Theme/toAntdToken.ts`（新建）                 | `Variables` → antd `ThemeConfig['token']`                |
| `src/utils/Theme/index.ts`                               | 导出 `toAntdToken`（若 Theme 为 barrel）                 |
| `src/components/App/index.tsx`                           | 包 ConfigProvider + AntApp；注入 token                   |
| `src/components/App/index.zh-CN.md`                      | 说明根节点需包 App、色板来自 variables                   |
| `src/components/Button/mapProps.ts` + `Button/index.tsx` | 语义色走 token，不再绑预设色板                           |
| `src/components/Button/demos/*.tsx`                      | 根包 `<App>`                                             |
| `组件开发进度.md`                                        | 人工验收通过后再改状态（本计划实现步不提前标「已完成」） |

---

### Task 1: `toAntdToken`

**Files:**

- Create: `src/utils/Theme/toAntdToken.ts`
- Modify: `src/utils/Theme/index.ts`（导出）

**Interfaces:**

- Consumes: `Variables` from VariablesUtil；`Theme.getTheme` / `variablesDefault` 形状
- Produces: `toAntdToken(vars: Variables): Record<string, string | number>`（可赋给 `ConfigProvider` 的 `theme.token`）

- [ ] **Step 1: 实现映射（数值从 vars 读取，禁止字面量 hex）**

```ts
import type { Variables } from '../VariablesUtil'
import type { ThemeConfig } from 'antd'

function parsePx(value?: string): number | undefined {
  if (!value) return undefined
  const n = parseFloat(value)
  return Number.isFinite(n) ? n : undefined
}

export default function toAntdToken(vars: Variables): NonNullable<ThemeConfig['token']> {
  return {
    colorPrimary: vars['lyrixi-color-primary'],
    colorSuccess: vars['lyrixi-color-success'],
    colorWarning: vars['lyrixi-color-warning'],
    colorError: vars['lyrixi-color-danger'],
    colorInfo: vars['lyrixi-color-info'],
    colorText: vars['lyrixi-color-default'],
    colorTextSecondary: vars['lyrixi-color-secondary'],
    colorBorder: vars['lyrixi-border-color'],
    colorBgLayout: vars['lyrixi-bg-default'],
    borderRadius: parsePx(vars['lyrixi-radius-m']),
    fontSize: parsePx(vars['lyrixi-font-size-m']),
    controlHeight: parsePx(vars['lyrixi-height-m'])
  }
}
```

- [ ] **Step 2: 从 `Theme/index.ts` 导出**（与现有 `setTheme` / `getTheme` 同级）

- [ ] **Step 3: Prettier；用 node/ts 快速断言 primary 等于 `variablesDefault['lyrixi-color-primary']`（`#ff9008`）**

```bash
npx prettier --write src/utils/Theme/toAntdToken.ts src/utils/Theme/index.ts
npx tsx -e "import toAntdToken from './src/utils/Theme/toAntdToken'; import v from './src/utils/VariablesUtil/variablesDefault'; console.log(toAntdToken(v).colorPrimary)"
```

Expected: 打印 `#ff9008`。

- [ ] **Step 4: 不提交**

---

### Task 2: 重写 `App` 包装 ConfigProvider + antd App

**Files:**

- Modify: `src/components/App/index.tsx`
- Modify: `src/components/App/index.zh-CN.md`（简短说明）

**Interfaces:**

- Consumes: `toAntdToken`、`Theme.setTheme` / `Theme.getTheme`、`ConfigProvider` + `App as AntApp` from `antd`
- Produces: 成功态 children 处于 ConfigProvider + AntApp 树下；`:root` 仍有 `--lyrixi-*`

- [ ] **Step 1: 改成功态渲染**

要点（保持 Loading / Result / load 逻辑）：

```tsx
import { ConfigProvider, App as AntApp } from 'antd'
import Theme from './../../utils/Theme'
import toAntdToken from './../../utils/Theme/toAntdToken'
// 内库 import 模式与文件现有约定一致

// themeName effect 内仍 Theme.setTheme(themeName)

// 成功态：
const vars = Theme.getTheme()
return (
  <ConfigProvider theme={{ token: toAntdToken(vars) }}>
    <AntApp>
      <>{children}</>
    </AntApp>
  </ConfigProvider>
)
```

注意：`themeName` 变化时 `setTheme` 后需让 ConfigProvider 拿到新 token。可用 `Theme.getTheme()` 在 render 成功态读取（依赖 `themeName` state/prop 触发重渲染）。若 `setTheme` 只写 DOM 不触发 React 更新，应用 `const [themeTick, setThemeTick] = useState(0)` 在 `setTheme` 后 `setThemeTick(t => t+1)`，或把 `getTheme()` 结果放进 state。

- [ ] **Step 2: 更新 `index.zh-CN.md`**

写明：业务根节点应使用 lyrixi `App`；主题色来自 variables；内部已含 antd ConfigProvider / App。

- [ ] **Step 3: prettier + tsc（App 相关无新增错误）**

- [ ] **Step 4: 不提交**

---

### Task 3: Button 语义色跟随 token

**Files:**

- Modify: `src/components/Button/mapProps.ts`（可改为导出语义辅助，或把逻辑放进 Button）
- Modify: `src/components/Button/Button/index.tsx`

**Interfaces:**

- Consumes: antd `theme.useToken()`；现有 `mapAntSize` / `mapExtraStyle`
- Produces: `primary`/`danger`/`default` 仍走 antd `color`；`info`/`warning`/`success` 用 token 色做视觉，**不再** `blue`/`orange`/`green` 预设

- [ ] **Step 1: 调整颜色策略**

推荐实现（须在 ConfigProvider 子树内）：

```tsx
import { theme } from 'antd'
const { token } = theme.useToken()

function resolveColor(color: ButtonColor | undefined, token: GlobalToken) {
  switch (color) {
    case 'primary':
      return { antdColor: 'primary' as const, style: undefined }
    case 'danger':
      return { antdColor: 'danger' as const, style: undefined }
    case 'success':
      return {
        antdColor: 'default' as const,
        style: {
          color: token.colorSuccess,
          borderColor: token.colorSuccess,
          background: /* 按 variant 决定：solid 用 token.colorSuccess + 白字；outlined 透明底等 */
        }
      }
    // info → token.colorInfo；warning → token.colorWarning
    // secondary/tertiary/quaternary/default → antdColor 'default'
  }
}
```

`variant` 与语义色组合时：优先保证 **solid primary = colorPrimary（#ff9008）** 与 **solid danger**；info/warning/success 的 solid/outlined/filled/text/dashed 用 token 色推导，映射成本过高则先覆盖 solid + outlined，其余问维护者。

**禁止**在 Button 文件中写 `#ff9008` 等字面量。

- [ ] **Step 2: prettier + tsc（Button 包无错）**

- [ ] **Step 3: 不提交**

---

### Task 4: Button Demo 包 `App` + 验收准备

**Files:**

- Modify: `src/components/Button/demos/Button.tsx`
- Modify: `src/components/Button/demos/ButtonGroup.tsx`
- Modify: `src/components/Button/demos/ButtonText.tsx`
- Modify: `src/components/Button/demos/ButtonIcon.tsx`

**Interfaces:**

- Consumes: lyrixi `App`
- Produces: Demo 根为 `<App themeName="default">…</App>`

- [ ] **Step 1: 四个 demo 均用 App 包裹**（保留原 Page 等结构在 App 内）

```tsx
import { App, Page, Button /* … */ } from 'lyrixi-web'

export default function ButtonDemo() {
  return (
    <App themeName="default">
      <Page>…</Page>
    </App>
  )
}
```

- [ ] **Step 2: `npm run dev`，打开 Button 文档页**

人工清单（写入报告，不改进度为已完成）：

- primary solid ≈ `#ff9008`
- info / warning / success / danger 跟 variables
- Group / Text / Icon 仍可点

- [ ] **Step 3: eslint Button + App 路径**

- [ ] **Step 4: 告知用户「App 主题桥 + Button Demo 已就绪，请验收」；进度表保持进行中直到用户确认**

- [ ] **Step 5: 不提交**

---

## Spec coverage

| Spec 项                            | Task           |
| ---------------------------------- | -------------- |
| App 合成 ConfigProvider + antd App | Task 2         |
| 单色源双通道                       | Task 1–2       |
| 首批 token 映射表                  | Task 1         |
| Demo 显式包 App                    | Task 4         |
| Button 语义色跟随 token            | Task 3         |
| 验收主色 #ff9008                   | Task 4（人工） |

## Self-review notes

- 无单测基建 → Demo + tsc/eslint。
- `themeName` 切换必须触发 ConfigProvider token 更新（Task 2 要点）。
- Button 若不在 App 内，`useToken` 仍有默认 token；Demo 必须包 App 才能验品牌色。
- Commit 步骤不自动执行。
