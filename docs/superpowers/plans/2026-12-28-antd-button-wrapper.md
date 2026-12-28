# Button antd 薄包装 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 `src/components/Button` 改为薄包装 antd `Button`，对外 API 不变，外观跟 antd；`square` / `fontSize` / `radius` / `direction` 用 style + less 兜底。

**Architecture:** 在 `Button/index.tsx` 内 `import { Button as AntButton } from 'antd'`，用本地 `mapColor` / `mapSize` 把 lyrixi props 转成 antd props；保留 `Button.Group` / `Button.Text` / `Button.Icon` 挂载。自研视觉 less 停用，改为少量兜底 less。仓库无组件单测，验收以 Demo + TypeScript/lint 为准。

**Tech Stack:** React 19、TypeScript、antd `^6.7.5`（与本地参考源码能力对齐）、Less、dumi demos、father 构建。

**Spec:** `docs/superpowers/specs/2026-12-28-antd-wrapper-design.md`

## Global Constraints

- `antd` 必须写入 `dependencies`（不是 peer）。
- 对外 API 不得擅自删减：`variant` / `color`（含扩展色）/ `size` / `square` / `fontSize` / `radius` / `direction` / `block` / `disabled` / `Button.Group` 的 `list` 等。
- 扩展色映射固定为 A1：`info→blue`，`warning→orange`，`success→green`，`secondary|tertiary|quaternary→default`。
- 独有字段用 B1：style + less 强制，不得 no-op。
- `ButtonRef.element` 类型改为 `HTMLButtonElement | null`。
- 业务侧仍从 `lyrixi-web` 导入 Button，不把 antd 组件名暴露为公共 API。
- 修改后对改动文件执行 `npx prettier --write <paths>`。
- **不要自动 git commit**，除非用户明确要求提交。
- 加载实现相关 Rules：`global-coding-format`、`global-coding-risk`、`global-coding-habit`、`global-coding-types`、`global-coding-name`、`global-coding-sequence`、`component-annotation-props`；改 less 时加 `component-coding-styles`。

---

## File map

| 文件                                                        | 职责                                              |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `package.json` / lockfile                                   | 增加 `antd` dependency                            |
| `src/components/Button/mapProps.ts`（新建）                 | `mapColor` / `mapSize` / `mapExtraStyle`          |
| `src/components/Button/Button/index.tsx`                    | 薄包装 antd Button + ref                          |
| `src/components/Button/Button.less` 与 `Button/Button.less` | 改为兜底样式（square/direction 等）               |
| `src/components/Button/types/Button.types.ts`               | `ButtonRef.element` → `HTMLButtonElement \| null` |
| `src/components/Button/Group/index.tsx`                     | 用 antd `Space.Compact` + lyrixi `Button`         |
| `src/components/Button/Group/ButtonGroup.less`              | 精简为 Compact 下 separator/radius 兜底           |
| `src/components/Button/Button/getStyle/**`                  | 删除或停止引用（由 mapProps 取代）                |
| `src/components/Button/index.zh-CN.md`                      | 如有必要补一句「底层 antd」；API 表保持           |
| `组件开发进度.md`                                           | Button 验收通过后改为「已完成」                   |
| `Button.Text` / `Button.Icon`                               | 本轮保持现有实现（可不改）                        |

---

### Task 1: 安装 antd

**Files:**

- Modify: `package.json`
- Modify: `package-lock.json`（由 npm 生成）

**Interfaces:**

- Consumes: 无
- Produces: 可 `import { Button, Space } from 'antd'`

- [ ] **Step 1: 安装依赖**

```bash
npm install antd@^6.7.5
```

Expected: `package.json` 的 `dependencies` 出现 `"antd": "^6.7.5"`（或兼容的 6.x），安装成功无 peer 报错阻断。

- [ ] **Step 2: 确认可解析**

```bash
node -e "console.log(require('antd/package.json').version)"
```

Expected: 打印 `6.x.x`。

- [ ] **Step 3: 不提交**（除非用户要求）

---

### Task 2: 新增 props 映射模块

**Files:**

- Create: `src/components/Button/mapProps.ts`
- Modify: `src/components/Button/types/Button.types.ts`（仅 Ref 类型可在本任务或 Task 3 改）

**Interfaces:**

- Consumes: `ButtonColor`、`ButtonSize`、`ButtonVariant` from `./types`
- Produces:

  - `mapAntColor(color?: ButtonColor): string`（antd color）
  - `mapAntSize(size?: ButtonSize \| string \| number): 'small' \| 'middle' \| 'large' \| undefined`  
    注意：antd 文档写 `medium`，实现里 size 枚举以所装 antd 类型为准；若类型是 `middle` 则用 `middle`。
  - `mapExtraStyle(params): React.CSSProperties`（square / fontSize / radius / 自定义 size 的 style 兜底）

- [ ] **Step 1: 写入 `mapProps.ts`**

```ts
import type { CSSProperties } from 'react'
import type { ButtonColor } from './types/Button.Color.types'
import type { ButtonSize } from './types/Button.Size.types'
import VariablesUtil from '../../utils/VariablesUtil'

export function mapAntColor(color?: ButtonColor): string | undefined {
  switch (color) {
    case 'primary':
    case 'danger':
    case 'default':
      return color
    case 'info':
      return 'blue'
    case 'warning':
      return 'orange'
    case 'success':
      return 'green'
    case 'secondary':
    case 'tertiary':
    case 'quaternary':
    case undefined:
      return 'default'
    default:
      return 'default'
  }
}

/** antd Button size；以安装包类型为准，常见为 small | middle | large */
export function mapAntSize(
  size?: ButtonSize | string | number
): 'small' | 'middle' | 'large' | undefined {
  if (size === undefined || size === null || size === '') return 'middle'
  if (typeof size === 'number') return undefined // 走 style
  if (size === 'xs' || size === 's') return 'small'
  if (size === 'm') return 'middle'
  if (size === 'l' || size === 'xl' || size === 'xxl') return 'large'
  // 其它 string：不映射 antd size，走 style
  return undefined
}

export function mapExtraStyle({
  size,
  square,
  fontSize,
  radius,
  style
}: {
  size?: ButtonSize | string | number
  square?: boolean
  fontSize?: string | number
  radius?: string | number
  style?: CSSProperties
}): CSSProperties {
  const next: CSSProperties = { ...style }

  const antdSize = mapAntSize(size)
  if (antdSize === undefined && size !== undefined && size !== '') {
    next.height = size as string | number
    if (square) next.width = size as string | number
  }

  if (fontSize !== undefined && fontSize !== null && fontSize !== '') {
    const fromToken =
      typeof fontSize === 'string' ? VariablesUtil.getFontSizeValue?.(fontSize) : undefined
    next.fontSize = (fromToken as string | number | undefined) ?? (fontSize as string | number)
  }

  if (radius !== undefined && radius !== null && radius !== '') {
    const fromToken =
      typeof radius === 'string' ? VariablesUtil.getRadiusValue?.(radius) : undefined
    next.borderRadius = (fromToken as string | number | undefined) ?? (radius as string | number)
  }

  if (square && next.width === undefined && next.height !== undefined) {
    next.width = next.height
  }

  return next
}
```

实现时对照 `VariablesUtil` 真实导出方法名（`getFontSizeValue` / `getRadiusValue` / `getFontSizeClass` 等），以源码为准，不要臆造 API。

- [ ] **Step 2: Prettier**

```bash
npx prettier --write src/components/Button/mapProps.ts
```

- [ ] **Step 3: 不提交**（除非用户要求）

---

### Task 3: 重写 `Button` 主实现

**Files:**

- Modify: `src/components/Button/Button/index.tsx`
- Modify: `src/components/Button/types/Button.types.ts`
- Modify: `src/components/Button/Button.less` 与/或 `src/components/Button/Button/Button.less`
- Delete or stop importing: `src/components/Button/Button/getStyle/**`（若无其它引用则删除）

**Interfaces:**

- Consumes: `mapAntColor`、`mapAntSize`、`mapExtraStyle` from `../mapProps`
- Consumes: `Button as AntButton` from `antd`
- Produces: 默认导出仍为 `forwardRef<ButtonRef, ButtonProps>`；`ref.element` 为 button DOM

- [ ] **Step 1: 改 `ButtonRef`**

在 `src/components/Button/types/Button.types.ts`：

```ts
export interface ButtonRef {
  element: HTMLButtonElement | null
}
```

`onClick` 对外类型可暂时保持 `MouseEventHandler<HTMLDivElement>`（spec：对外类型保持）；内部传给 antd 时做兼容断言，避免大范围业务类型 churn。若 `tsc` 因事件类型报错，优先在包装层断言，而不是改遍调用方。

- [ ] **Step 2: 重写 `Button/index.tsx`**

要点：

```tsx
import React, { useRef, forwardRef, useImperativeHandle } from 'react'
import { Button as AntButton } from 'antd'
import type { ButtonProps, ButtonRef } from './../types'
import { mapAntColor, mapAntSize, mapExtraStyle } from '../mapProps'
import DOMUtil from './../../../utils/DOMUtil'
import './../Button.less' // 或现有 less 入口路径，保持与包内一致

const Button = forwardRef<ButtonRef, ButtonProps>((props, ref) => {
  const {
    id,
    direction = 'horizontal',
    block,
    variant = 'solid',
    color = 'default',
    size,
    square,
    fontSize,
    radius,
    disabled,
    style,
    className,
    children,
    onClick
  } = props

  const rootRef = useRef<HTMLButtonElement>(null)

  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    }
  }))

  const antdSize = mapAntSize(size)
  const mergedStyle = mapExtraStyle({ size, square, fontSize, radius, style })

  return (
    <AntButton
      ref={rootRef}
      id={id}
      block={block}
      disabled={disabled}
      variant={variant}
      color={mapAntColor(color) as 'default' | 'primary' | 'danger' | /* PresetColors */}
      size={antdSize}
      style={mergedStyle}
      className={DOMUtil.classNames(
        'lyrixi-button',
        direction === 'vertical' && 'lyrixi-button-vertical',
        square && 'lyrixi-button-square',
        className
      )}
      onClick={onClick as React.MouseEventHandler<HTMLElement>}
    >
      {children}
    </AntButton>
  )
})

export default Button
```

注意：antd 的 `size` 若类型为 `middle` 而非 `medium`，以 `node_modules/antd` 类型为准。`color` 断言到 antd 联合类型。

- [ ] **Step 3: 重写兜底 less**

在包级 `Button.less`（以实际被 import 的文件为准）保留最小规则，例如：

```less
.lyrixi-button {
  &.lyrixi-button-vertical {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }

  &.lyrixi-button-square {
    aspect-ratio: 1 / 1;
    padding-inline: 0;
    justify-content: center;
  }
}
```

删除依赖旧 `lyrixi-button` 色板/变体的大段自研样式（或清空后只留兜底），避免覆盖 antd 外观。

- [ ] **Step 4: 移除 `getStyle` 引用**

确认无引用后删除：

- `src/components/Button/Button/getStyle/index.ts`
- `src/components/Button/Button/getStyle/getStyle.types.ts`
- `src/components/Button/Button/getStyle/getVariantClassName.ts`

- [ ] **Step 5: 格式化并类型检查**

```bash
npx prettier --write \
  src/components/Button/Button/index.tsx \
  src/components/Button/types/Button.types.ts \
  src/components/Button/mapProps.ts \
  src/components/Button/Button.less

npx tsc --noEmit -p tsconfig.json 2>&1 | head -80
```

Expected: 与 Button 相关的错误为 0；若项目整体有历史错误，至少不新增 Button 相关错误。

- [ ] **Step 6: 不提交**（除非用户要求）

---

### Task 4: 重写 `Button.Group`

**Files:**

- Modify: `src/components/Button/Group/index.tsx`
- Modify: `src/components/Button/Group/ButtonGroup.less`

**Interfaces:**

- Consumes: lyrixi `Button`（已包装 antd）、`Space` from `antd`
- Produces: 仍 `forwardRef<ButtonGroupRef, ButtonGroupProps>`；`list` API 不变

- [ ] **Step 1: 用 `Space.Compact` 重写 Group**

保留 `list` / `separator` / 统一 `variant|color|size|radius`。结构示意：

```tsx
import React, { Fragment, forwardRef, useRef, useImperativeHandle } from 'react'
import { Space } from 'antd'
import Button from '../Button'
import type { ButtonGroupProps, ButtonGroupRef } from './../types'
import DOMUtil from './../../../utils/DOMUtil'
import VariablesUtil from './../../../utils/VariablesUtil'
import './ButtonGroup.less'

const ButtonGroup = forwardRef<ButtonGroupRef, ButtonGroupProps>((props, ref) => {
  const {
    id,
    list,
    separator = true,
    block = false,
    variant = 'outlined',
    color,
    size = 'm',
    radius = 'm',
    className,
    style
  } = props

  const rootRef = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    }
  }))

  if (!Array.isArray(list) || list.length === 0) return null

  const radiusValue = VariablesUtil.getRadiusValue(radius)

  return (
    <div
      id={id}
      ref={rootRef}
      style={{
        ...style,
        ...(radiusValue ? { ['--lyrixi-button-group-radius' as string]: radiusValue } : null),
        width: block ? '100%' : style?.width
      }}
      className={DOMUtil.classNames(
        'lyrixi-button-group',
        block && 'lyrixi-button-group-block',
        className
      )}
    >
      <Space.Compact block={block}>
        {list.map((item, index) => {
          const key = item.id ?? `lyrixi-button-group-item-${index}`
          const isLast = index === list.length - 1
          return (
            <Fragment key={key}>
              <Button
                id={item.id}
                variant={variant}
                color={item.color ?? color}
                size={size}
                block={block}
                disabled={item.disabled}
                style={item.style}
                className={item.className}
                onClick={item.onClick}
              >
                {item.name}
              </Button>
              {separator && !isLast && React.isValidElement(separator) ? separator : null}
            </Fragment>
          )
        })}
      </Space.Compact>
    </div>
  )
})

export default ButtonGroup
```

说明：antd `Space.Compact` 自带紧凑拼接；默认 `separator===true` 时不必再画自研竖线（避免双分隔）。若 Demo 强依赖自定义 `separator` 节点，仅在 `React.isValidElement(separator)` 时插入。若视觉验收认为必须保留默认竖线，再用 less 做极简分隔，并在验收时对照 Demo。

- [ ] **Step 2: 精简 `ButtonGroup.less`**

去掉依赖旧 button 色板的边框组样式；保留 block 宽度与（如需要）radius CSS 变量。

- [ ] **Step 3: 格式化 + tsc**

```bash
npx prettier --write src/components/Button/Group/index.tsx src/components/Button/Group/ButtonGroup.less
npx tsc --noEmit -p tsconfig.json 2>&1 | head -80
```

- [ ] **Step 4: 不提交**（除非用户要求）

---

### Task 5: Demo / 文档验收与进度更新

**Files:**

- Possibly touch: `src/components/Button/index.zh-CN.md`（补一句底层 antd，可选）
- Modify: `组件开发进度.md`（验收通过后）

**Interfaces:**

- Consumes: Task 3–4 的 Button / Group
- Produces: 可人工点通的 Demo；进度表 Button → 已完成

- [ ] **Step 1: 启动文档站并目测**

```bash
npm run dev
```

打开 Button 文档页，按 spec 验收清单勾选：

- [ ] `Button` / `Group` / `Text` / `Icon` Demo 可点
- [ ] 视觉为 antd 按钮
- [ ] `square` / `fontSize` / `radius` / `direction` 兜底可见
- [ ] 扩展色 A1：info/warning/success 有差异；secondary 等接近 default
- [ ] 在控制台或临时代码确认 `ref.element` 为 `HTMLButtonElement`

- [ ] **Step 2: lint 改动文件（如有 eslintrc）**

```bash
npx eslint "src/components/Button/**/*.{ts,tsx}"
```

Expected: 无新增 error。

- [ ] **Step 3: 更新进度（仅在人工验收通过后）**

`组件开发进度.md`：`Button` → `已完成`；统计「进行中 0 / 已完成 1」；「进行中备注」移到「已完成备注」。

- [ ] **Step 4: 告知用户「Button 已转好」**，等待验收；**不自动开下一个组件**。

---

## Spec coverage checklist

| Spec 项                        | Task                           |
| ------------------------------ | ------------------------------ |
| antd 进 dependencies           | Task 1                         |
| 薄包装 + API 冻结              | Task 3                         |
| A1 扩展色                      | Task 2                         |
| B1 + less 兜底                 | Task 2–3                       |
| Ref → HTMLButtonElement        | Task 3                         |
| Group 保留 list API            | Task 4                         |
| Text/Icon 入口保留             | 不改挂载；Task 5 验 Demo       |
| 验收节奏 / 进度表              | Task 5                         |
| 近义合并（App/ConfigProvider） | 本计划不实现（非 Button 范围） |

## Self-review notes

- 无组件单测基础设施 → 用 Demo + tsc/eslint 代替 TDD。
- `mapAntSize` 的 `middle` vs `medium` 必须以安装的 antd 类型为准（Task 2/3）。
- `VariablesUtil` 方法名以实现为准，计划中的 `?.` 仅提示核对。
- Commit 步骤刻意省略自动执行，服从用户「未要求不提交」规则。
