# lyrixi-web 基于 antd 薄包装设计

日期：2026-12-28  
状态：待实现（首样板：Button）

## 背景

PC 管理后台组件库原先从 `lyrixi-mobile` 迁移，并尝试用自研 `Modal.DropdownModal` 改造业务弹层以适配 Web。该路线成本高、体验难对齐桌面习惯。

决策：**放弃以自研 PC 交互为主线**，改为 **有 antd 同名能力则包一层 antd**；对外仍使用已定好的 lyrixi API；外观以 antd 为准。

参考源码：本地 `ant-design` master（版本约 `6.7.5`）。实现时将 `antd` 写入 `dependencies`，版本与该能力对齐（`color` + `variant` 等）。

## 目标

1. 同名组件优先用 antd 实现，薄包装，保 lyrixi API。
2. 无同名组件继续自研；其内部若用到已包装件，必须用包装后的 lyrixi 组件（例：`FooterBar.Button` → lyrixi `Button` → antd `Button`）。
3. 映射拿不准、成本过高，或 **名字不同但功能相近** 时，必须停下来由维护者决策（含是否合成一个组件），不得擅自砍字段、改语义或自行合并。
4. 节奏：改完一个 → 人工验收 → 再下一个。首样板：`Button`。

## 非目标（本轮）

- 不为首个 Button 先做全库主题工程；`App` 与 antd `ConfigProvider` 是否合成，动手前单独询问维护者。
- 不再推进自研 `DropdownModal` 业务弹层改造（相关清单文档已删除）。
- 不要求一次改完所有组件对 `Button` 的引用细节（除包装实现本身）。

## 总策略

| 规则     | 说明                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------- |
| 同名优先 | lyrixi 与 antd 有对应组件 → 包 antd，不重写交互/样式内核                                       |
| 无同名   | 继续自研；内部子件能换 antd / 已包装 lyrixi 的则换                                             |
| 近义合并 | 名字不同但职责/能力接近 → **先问是否合成**（例：lyrixi `App` ↔ antd `ConfigProvider` / `App`） |
| API 冻结 | props、ref（如 `{ element }`）、子组件挂载保持现有约定；合并须维护者批准                       |
| 外观     | 跟 antd；可用少量 less / style 强制兜底 lyrixi 独有视觉能力                                    |
| 依赖     | `antd` 进入 `dependencies`                                                                     |
| 决策门禁 | 映射成本过高/不清，或近义是否合并 → 问维护者                                                   |

### 包装约定

- 业务与文档继续从 `lyrixi-web` 导入，不直接依赖 antd 组件名作为公共 API。
- 包装层负责：props 映射、ref 适配、子组件挂载、必要时的 less/style 兜底。
- 删除或停用与 antd 视觉冲突的自研 less 内核；独有能力用补充 less 强制设置。

## 文档与进度

| 文件              | 动作                                          |
| ----------------- | --------------------------------------------- |
| 本文件            | 策略与 Button 样板映射的权威说明              |
| `组件开发进度.md` | antd 包装进度；Button 为首个进行中项          |
| `README.md`       | Button 落地后再补依赖 antd 说明（本轮可不改） |

## 首样板：Button

### 结构

- 入口不变：`Button` / `Button.Group` / `Button.Text` / `Button.Icon`。
- 主按钮底层：`antd` 的 `Button`。
- `Button.Text`：继续轻量文案节点。
- `Button.Icon`：继续基于现有 `Icon`；可与 antd `icon` 槽或 children 组合，对外 API 不变。
- `Button.Group`：保留 `list` / `separator` / 统一 `variant|color|size|radius`；内部用 antd `Button` + `Space.Compact`（或等价紧凑布局）。

### 直接映射

| lyrixi                                                           | antd                                       |
| ---------------------------------------------------------------- | ------------------------------------------ |
| `variant`: solid / text / outlined / filled / dashed             | 同名 `variant`                             |
| `color`: primary / danger / default                              | 同名 `color`                               |
| `block` / `disabled` / `style` / `className` / `id` / `children` | 透传                                       |
| `onClick`                                                        | 透传（内部对齐 button 事件；对外类型保持） |

### 尺寸 `size`

| lyrixi                     | antd / 兜底                        |
| -------------------------- | ---------------------------------- |
| `xs` / `s`                 | `small`                            |
| `m`（及缺省）              | `medium`                           |
| `l` / `xl` / `xxl`         | `large`                            |
| `string` / `number` 自定义 | `style`（如 height / padding）兜底 |

### 扩展色 `color`（决策 A1）

| lyrixi       | antd                  |
| ------------ | --------------------- |
| `default`    | `default`             |
| `primary`    | `primary`             |
| `danger`     | `danger`              |
| `info`       | PresetColors `blue`   |
| `warning`    | PresetColors `orange` |
| `success`    | PresetColors `green`  |
| `secondary`  | `default`             |
| `tertiary`   | `default`             |
| `quaternary` | `default`             |

### 独有字段（决策 B1 + less）

| lyrixi      | 处理                                                     |
| ----------- | -------------------------------------------------------- |
| `square`    | style / less 强制等宽高                                  |
| `fontSize`  | style / less 强制 `font-size`                            |
| `radius`    | style / less 强制 `border-radius`                        |
| `direction` | style / less 强制内部 flex 方向（horizontal / vertical） |

### Ref

继续暴露 `{ element }`。根节点为 antd `<button>`，类型改为 `HTMLButtonElement | null`（不再假装 `HTMLDivElement`）。

## 验收节奏

1. 本 spec 经维护者确认。
2. 实现 `Button`（安装 antd、薄包装、A1/B1、Group/Text/Icon、Demo 可跑）。
3. 告知「Button 已转好」→ 人工验收。
4. 通过后再转下一个；下一组件映射不清时先问再改。

### Button 验收清单

- [ ] `Button` / `Group` / `Text` / `Icon` 文档 Demo 可点通
- [ ] 视觉为 antd 按钮；`square` / `fontSize` / `radius` / `direction` 兜底生效
- [ ] 扩展色按 A1 可见差异（info/warning/success；secondary 等为 default）
- [ ] `ref.element` 可拿到根 DOM
- [ ] 对外 API 未擅自删减字段

## 后续组件原则

- 有 antd 同名：按本策略薄包装，先出映射表；高成本项问维护者。
- 无同名：自研保留，内部可换已包装件。
- 名字不同但功能相近：先列出候选与利弊，**询问是否合成**；未批准不得合并。示例：lyrixi `App` 与 antd `ConfigProvider`（及 antd `App`）可考虑合成一个入口组件。
- 原计划走 DropdownModal 的业务弹层（Select、DatePicker、Cascader 等）：改为评估 antd 对应组件包装，不再自研下拉壳改造。
