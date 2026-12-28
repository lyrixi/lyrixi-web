# Web 弹窗 → DropdownModal 改造清单

> **已废弃（2026-12-28）**  
> 已放弃「自研 DropdownModal 改造业务弹层」路线，改为基于 antd 薄包装（有同名则包 antd，API 仍用 lyrixi）。  
> 新策略见：`docs/superpowers/specs/2026-12-28-antd-wrapper-design.md`  
> 下文仅作历史记录，**不再推进**。

对照 `ActionSheet` 的改造方法：业务弹层壳从 `Modal` / `Modal.NavBarModal` 统一换成 `Modal.DropdownModal`，支持 `referenceElement` 跟随触发节点；无锚点时用样式给默认落点（如 `position: absolute`）。

- 样板：`ActionSheet`（已完成，工作区未提交改动）
- 进度总表：`组件开发进度.md`（本清单只跟踪「基于 Modal 的业务弹窗」）
- 约定：改完一个，人工验收通过后再改下一个

## 改造要点（对齐 ActionSheet）

1. **壳**：`Modal`（`slideUp`）或 `NavBarModal` → `Modal.DropdownModal`
2. **锚点**：`Modal` / `Combo` 增加并透传 `referenceElement`（Combo 传 `comboRef.current?.element`）
3. **无锚点**：组件 less 默认绝对定位落点（ActionSheet 当前为贴底/侧向菜单宽）
4. **有锚点**：`left={0}`（或按需 `right`）交给 DropdownModal 算位置
5. **带导航栏的弹层**：换成 DropdownModal 后仍要保留标题 / 确定 / 取消（可复用 `NavBarModal/NavBar`），不能丢交互

## 推荐顺序与状态

| #   | 组件           | 弹层入口                   | 当前壳          | 状态   | 备注                                                      |
| --- | -------------- | -------------------------- | --------------- | ------ | --------------------------------------------------------- |
| 0   | ActionSheet    | `ActionSheet/Modal`        | `DropdownModal` | 已完成 | Combo / API / Demo 已传 `referenceElement`                |
| 1   | Select         | `Select/Modal`             | `DropdownModal` | 待验收 | 已改：DropdownModal + NavBar；Combo 传 `referenceElement` |
| 2   | Picker         | `Picker/Modal`             | `NavBarModal`   | 待改造 |                                                           |
| 3   | Cascader       | `Cascader/Modal`           | `NavBarModal`   | 待改造 |                                                           |
| 4   | Cascader       | `Cascader/DistrictModal`   | `NavBarModal`   | 待改造 | 地区选择                                                  |
| 5   | DatePicker     | `DatePicker/Modal`         | `NavBarModal`   | 待改造 | 进度表曾标「已完成」，源码仍为 NavBarModal                |
| 6   | DatePicker     | `DatePicker/RangeModal`    | `NavBarModal`   | 待改造 |                                                           |
| 7   | DatePicker     | `DatePicker/WeekModal`     | `NavBarModal`   | 待改造 |                                                           |
| 8   | DatePicker     | `DatePicker/MultipleModal` | `NavBarModal`   | 待改造 |                                                           |
| 9   | Transfer       | `Transfer/Modal`           | `NavBarModal`   | 待改造 |                                                           |
| 10  | Tree           | `Tree/Modal`               | `NavBarModal`   | 待改造 |                                                           |
| 11  | ListPagination | `ListPagination/Modal`     | `NavBarModal`   | 待改造 |                                                           |
| 12  | Location       | `Location/Modal`           | `NavBarModal`   | 待改造 |                                                           |

## 暂不纳入本轮（原因）

| 组件      | 入口                                            | 原因                                         |
| --------- | ----------------------------------------------- | -------------------------------------------- |
| Message   | `Message/Modal`                                 | 居中 `zoom` 对话框，不是下拉/贴底选择层      |
| Signature | `Signature/Modal`                               | 走 `Page` 全屏，不是 Modal 壳                |
| Media     | `Media/PreviewModal`                            | 媒体预览全屏场景，优先保留现有 NavBarModal   |
| Attach    | `Attach/PreviewModal`                           | 附件预览场景，同上                           |
| Keyboard  | `Keyboard/Number`                               | 数字键盘专用底栏，交互与选择器不同           |
| Tooltip   | `Tooltip/Popup`                                 | 已有锚点定位体系                             |
| Modal     | `NavBarModal` / `FilterModal` / `DropdownModal` | 底座能力，业务弹层改造的目标壳，本身不「转」 |
| ToolBar   | `ToolBar/Dropdown`                              | 已使用 `DropdownModal`                       |

若预览类、键盘类也要统一成 DropdownModal，验收完上表后再单开一轮。

## 每个组件验收清单

- [ ] 无 `referenceElement`：打开位置与动画符合预期（默认落点）
- [ ] Combo / 有锚点：面板相对触发节点定位正确
- [ ] 原有确定 / 取消 / 单选即关 / 多选确认行为不变
- [ ] Demo（Modal / Combo / API 如有）可点通
- [ ] 样式 class（如 `lyrixi-modal-*`）在 Dropdown 壳下仍可用

## 改造记录

| 日期       | 组件        | 结果                   |
| ---------- | ----------- | ---------------------- |
| 2026-12-24 | ActionSheet | 通过（进行中人工验收） |
| 2026-12-24 | Select      | 待验收                 |
