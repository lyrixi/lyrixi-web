---
group:
  title: 数据展示
  order: 5
order: 4
title: AudioPlayer
toc: content
---

# AudioPlayer

播放界面组件，包含 `AudioPlayer.Main`，以及命令式 API（`AudioPlayer.open` / `close`）。无浮窗、无识别；传入 `transcript` 时可在「音频」和「文本」之间切换。命令式实例挂载在独立 React root，不受路由切换销毁。全局同时仅允许一个实例，重复 `open` 会返回已有节点。

## AudioPlayer.open

### 何时使用

- 打开 `AudioPlayer.Main`（配置与回调一并传入）
- 需要命令式挂到独立 root、不受页面卸载影响时

### 代码演示

<code src="./demos/AudioPlayerApi.tsx"></code>

### API

#### 参数

| 参数       | 说明                                                                | 类型                         | 默认值 |
| ---------- | ------------------------------------------------------------------- | ---------------------------- | ------ |
| title      | 播放页导航标题                                                      | `string`                     | -      |
| transcript | 文字列表；传入且非空时显示「音频 / 文本」切换，否则只展示波形       | `TranscriptItem[]`           | -      |
| portal     | 挂载节点，默认 `document.getElementById('root') \|\| document.body` | `HTMLElement`                | -      |
| onClose    | 关闭时回调。返回按钮会触发；命令式 `close()` 默认也会触发           | `() => void`                 | -      |
| onDelete   | 传入后菜单显示「删除」；确认后触发，不会自动关闭播放页              | `() => void`                 | -      |
| onRename   | 传入后菜单显示「重命名文件」；确认后回传新标题，不会自动关闭播放页  | `(newTitle: string) => void` | -      |
| onError    | 加载或播放出错                                                      | `(error: unknown) => void`   | -      |
| className  | Main 根节点类名                                                     | `string`                     | -      |
| style      | Main 根节点样式                                                     | `CSSProperties`              | -      |

#### 返回值

挂载根节点 `HTMLDivElement`；若已存在实例则返回已有节点（或 `null`）。

## AudioPlayer.close

### 何时使用

- 主动关闭命令式播放界面；默认会触发 `onClose`

### 代码演示

见 AudioPlayer.open

### API

#### 参数

| 参数       | 说明                     | 类型      | 默认值  |
| ---------- | ------------------------ | --------- | ------- |
| skipCancel | 内部销毁时不触发 onClose | `boolean` | `false` |

## AudioPlayer.Main

### 何时使用

- 在页面内嵌完整播放界面：播放 / 暂停、±5s、倍速循环、可选文字或波形
- 不需要命令式 `open` 挂到独立 root 时

### 代码演示

<code src="./demos/AudioPlayerMain.tsx"></code>

### API

#### 属性

| 参数       | 说明                                                               | 类型                         | 默认值 |
| ---------- | ------------------------------------------------------------------ | ---------------------------- | ------ |
| title      | 播放页导航标题                                                     | `string`                     | -      |
| transcript | 文字列表；传入且非空时显示「音频 / 文本」切换，否则只展示波形      | `TranscriptItem[]`           | -      |
| className  | 根节点类名                                                         | `string`                     | -      |
| style      | 根节点样式                                                         | `CSSProperties`              | -      |
| onClose    | 点击返回时回调；经 `open` 打开时同时关闭命令式实例                 | `() => void`                 | -      |
| onDelete   | 传入后菜单显示「删除」；确认后触发，不会自动关闭播放页             | `() => void`                 | -      |
| onRename   | 传入后菜单显示「重命名文件」；确认后回传新标题，不会自动关闭播放页 | `(newTitle: string) => void` | -      |
| onError    | 加载或播放出错                                                     | `(error: unknown) => void`   | -      |

#### Ref

| 属性    | 说明   | 类型                     |
| ------- | ------ | ------------------------ |
| element | 根 DOM | `HTMLDivElement \| null` |
