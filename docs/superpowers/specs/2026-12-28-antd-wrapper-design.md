# lyrixi-web 基于 antd 薄包装设计

日期：2026-12-28（2026-12-29 增补 App 主题桥）  
状态：进行中（Button 包装已落地，待 App 主题 + Demo 包 App 后验收主色）

## 背景

PC 管理后台组件库原先从 `lyrixi-mobile` 迁移，并尝试用自研 `Modal.DropdownModal` 改造业务弹层以适配 Web。该路线成本高、体验难对齐桌面习惯。

决策：**放弃以自研 PC 交互为主线**，改为 **有 antd 同名能力则包一层 antd**；对外仍使用已定好的 lyrixi API；外观以 antd 为准，**颜色以 lyrixi variables 为唯一色源**。

参考源码：本地 `ant-design` master（版本约 `6.7.5`）。`antd` 写入 `dependencies`。

## 目标

1. 同名组件优先用 antd 实现，薄包装，保 lyrixi API。
2. 无同名组件继续自研；其内部若用到已包装件，必须用包装后的 lyrixi 组件（例：`FooterBar.Button` → lyrixi `Button` → antd `Button`）。
3. 映射拿不准、成本过高，或 **名字不同但功能相近** 时，必须停下来由维护者决策（含是否合成一个组件），不得擅自砍字段、改语义或自行合并。
4. **单色源**：`variables.less` ↔ `VariablesUtil/variablesDefault` / `Theme` 注册主题；禁止再维护第二套 hex。
5. **App 合成主题根**：lyrixi `App` 内包 antd `ConfigProvider` + antd `App`，把同一套主题同步到 CSS 变量与 antd token。
6. 节奏：改完一个 → 人工验收 → 再下一个。

## 非目标

- 不在 dumi 全局包 `App`；转某个组件时，再改该组件 Demo 显式包 `<App>`（让调用方知道要包）。
- 不再推进自研 `DropdownModal` 业务弹层改造（相关清单已删除）。
- 不要求一次改完所有组件对已包装件的引用细节。

## 总策略

| 规则     | 说明                                                                                          |
| -------- | --------------------------------------------------------------------------------------------- |
| 同名优先 | lyrixi 与 antd 有对应组件 → 包 antd，不重写交互/样式内核                                      |
| 无同名   | 继续自研；内部子件能换 antd / 已包装 lyrixi 的则换                                            |
| 近义合并 | 名字不同但职责接近 → **先问是否合成**；已批准：`App` = 原 App + `ConfigProvider` + antd `App` |
| API 冻结 | props、ref、子组件挂载保持现有约定；合并须维护者批准                                          |
| 外观     | 结构/交互跟 antd；**色板跟 lyrixi variables**                                                 |
| 依赖     | `antd` 进入 `dependencies`                                                                    |
| 决策门禁 | 映射成本过高/不清，或近义是否合并 → 问维护者                                                  |

### 包装约定

- 业务与文档继续从 `lyrixi-web` 导入，不直接依赖 antd 组件名作为公共 API。
- 包装层负责：props 映射、ref 适配、子组件挂载、必要时的 less/style 兜底。
- 删除或停用与 antd 视觉冲突的自研 less 内核；独有能力用补充 less 强制设置。

## App 主题桥（2026-12-29 决策）

### 合成结论

lyrixi `App` **合成** antd `ConfigProvider` 与 antd `App`（主题 + 静态反馈同一棵树）。保留现有 `language` / `preload` / `themeName`、Loading / Result。

### 单色源双通道

| 层     | 角色                                                                   |
| ------ | ---------------------------------------------------------------------- |
| 源     | `variables.less` / `variablesDefault` / `Theme.config`                 |
| 通道 A | `Theme.setTheme` → `:root --lyrixi-*`（自研件）                        |
| 通道 B | `toAntdToken(variables)` → `ConfigProvider theme.token`（antd 包装件） |

改色只改源；App / 包装层不得另写死第二套色值。

### 首批 token 映射

| lyrixi 变量              | antd `theme.token`        |
| ------------------------ | ------------------------- |
| `lyrixi-color-primary`   | `colorPrimary`            |
| `lyrixi-color-success`   | `colorSuccess`            |
| `lyrixi-color-warning`   | `colorWarning`            |
| `lyrixi-color-danger`    | `colorError`              |
| `lyrixi-color-info`      | `colorInfo`               |
| `lyrixi-color-default`   | `colorText`               |
| `lyrixi-color-secondary` | `colorTextSecondary`      |
| `lyrixi-border-color`    | `colorBorder`             |
| `lyrixi-bg-default`      | `colorBgLayout`           |
| `lyrixi-radius-m`        | `borderRadius`（解析 px） |
| `lyrixi-font-size-m`     | `fontSize`                |
| `lyrixi-height-m`        | `controlHeight`           |

其余 size / space 首轮可不映；映射不清再问维护者。

### Demo 约定

- 不改 dumi 全局布局。
- 转某个组件时：该组件 Demo 根包 `<App themeName="default">…</App>`。
- App 落地后：给 Button Demo 包上 `App`，验收主色为 `#ff9008`（variables primary）。

## 文档与进度

| 文件              | 动作                                                  |
| ----------------- | ----------------------------------------------------- |
| 本文件            | 策略权威说明（含 App 主题桥）                         |
| `组件开发进度.md` | App + Button 均为进行中，直到主题验收通过             |
| `README.md`       | 可后续补：依赖 antd、根节点包 App、色板来自 variables |

## 首样板：Button

### 结构

- 入口不变：`Button` / `Button.Group` / `Button.Text` / `Button.Icon`。
- 主按钮底层：`antd` 的 `Button`。
- `Button.Group`：保留 `list` / `separator`；内部 `Space.Compact`。

### 直接映射

| lyrixi                                                           | antd                                       |
| ---------------------------------------------------------------- | ------------------------------------------ |
| `variant`: solid / text / outlined / filled / dashed             | 同名 `variant`                             |
| `color`: primary / danger / default                              | 同名 `color`                               |
| `block` / `disabled` / `style` / `className` / `id` / `children` | 透传                                       |
| `onClick`                                                        | 透传（内部对齐 button 事件；对外类型保持） |

### 尺寸 `size`

| lyrixi                     | antd / 兜底                      |
| -------------------------- | -------------------------------- |
| `xs` / `s`                 | `small`                          |
| `m`（及缺省）              | `middle`                         |
| `l` / `xl` / `xxl`         | `large`                          |
| `string` / `number` 自定义 | `style`（数值字符串补 `px`）兜底 |

### 扩展色 `color`

**初版（包装落地时）A1 → 预设色板**（在无 App 主题时可见差异）：

| lyrixi                                  | 初版 antd             |
| --------------------------------------- | --------------------- |
| `info`                                  | PresetColors `blue`   |
| `warning`                               | PresetColors `orange` |
| `success`                               | PresetColors `green`  |
| `secondary` / `tertiary` / `quaternary` | `default`             |

**App 主题桥落地后（跟随修正）**：语义色必须走 variables → token（`colorInfo` / `colorWarning` / `colorSuccess` / `colorError` / `colorPrimary`），**不得**再绑死 antd 预设蓝/橙/绿，否则会绕开单色源。具体改法写入 App 实现计划；成本过高则停下来问维护者。

### 独有字段（决策 B1 + less）

| lyrixi      | 处理                                                     |
| ----------- | -------------------------------------------------------- |
| `square`    | style / less 强制等宽高                                  |
| `fontSize`  | style / less 强制 `font-size`                            |
| `radius`    | style / less 强制 `border-radius`                        |
| `direction` | style / less 强制内部 flex 方向（horizontal / vertical） |

### Ref

继续暴露 `{ element }`。类型为 `HTMLButtonElement | null`。

## 验收节奏

1. Button 包装实现（已完成工程侧）→ 待主题。
2. 实现 App 主题桥 + Button Demo 包 `App` + 语义色跟随修正。
3. 人工验收主色与语义色跟 variables。
4. 通过后更新进度；再转下一个组件（其 Demo 同样包 `App`）。

### Button 验收清单（主题就绪后）

- [ ] Demo 包在 `App` 内可点通
- [ ] `primary` 为 variables 主色（`#ff9008`），而非 antd 默认蓝
- [ ] info / warning / success / danger 跟 variables 对应色
- [ ] `square` / `fontSize` / `radius` / `direction` 兜底仍可用
- [ ] `ref.element` 可拿到根 DOM
- [ ] 对外 API 未擅自删减字段

## 后续组件原则

- 有 antd 同名：薄包装；高成本项问维护者。
- 无同名：自研保留，内部可换已包装件。
- Demo：显式包 lyrixi `App`，不依赖 dumi 全局注入。
- 原 DropdownModal 业务弹层：改评估 antd 对应组件包装。
