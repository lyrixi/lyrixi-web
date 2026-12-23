---
group:
  title: 数据展示
  order: 5
order: 3
title: AudioRecorder
toc: content
---

# AudioRecorder

录音界面组件，包含完整录音流程 `AudioRecorder.Main`，以及命令式 API（`AudioRecorder.open` / `close`）。命令式实例挂载在独立 React root，不受路由切换销毁。全局同时仅允许一个实例，重复 `open` 会直接 return。

## AudioRecorder.open

### 何时使用

- 打开 `AudioRecorder.Main`（配置与回调一并传入）；最小化后由全屏切换为悬浮条；停止时自动关闭

### 代码演示

<code src="./demos/AudioRecorderApi.tsx"></code>

### API

#### 参数

| 参数                   | 说明                                                                          | 类型                                                                                 | 默认值 |
| ---------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------ |
| title                  | 录音页导航标题                                                                | `string`                                                                             | -      |
| mimeType               | 传给 `AudioRecorderUtil` 的 mimeType                                          | `string`                                                                             | -      |
| maxDuration            | 录音最大时长（毫秒）。到达后弹窗提示，确认后触发停止并回传结果                | `number`                                                                             | -      |
| portal                 | 挂载节点，默认 `document.body`                                                | `HTMLElement`                                                                        | -      |
| createSpeechRecognizer | 工厂函数；库内固定注入 `resultType: 'list'`，业务侧使用该值创建识别器         | `AudioRecorderCreateSpeechRecognizerFn`                                              | -      |
| onComplete             | 点击停止并结束后回调；传入 `createSpeechRecognizer` 时第二参才带 `transcript` | `(result: AudioRecorderResult, options?: { transcript?: TranscriptItem[] }) => void` | -      |
| onClose                | 关闭时回调。停止完成、放弃录音或命令式 `close()` 时会触发                     | `() => void`                                                                         | -      |
| onError                | 录音或识别过程出错                                                            | `(error: unknown) => void`                                                           | -      |
| className              | Main 根节点类名                                                               | `string`                                                                             | -      |
| style                  | Main 根节点样式                                                               | `CSSProperties`                                                                      | -      |

#### 返回值

挂载根节点 `HTMLDivElement`；若已存在实例则返回已有节点（或 `null`）。

## AudioRecorder.close

### 何时使用

- 主动关闭命令式录音界面；默认会触发 `onClose`

### 代码演示

见 AudioRecorder.open

### API

#### 参数

无参数。

## AudioRecorder.Main

### 何时使用

- 在页面内嵌完整录音流程：内部管理录音生命周期，全屏录音页与底部悬浮条互相切换
- 不需要命令式 `open` 挂到独立 root 时

### 代码演示

<code src="./demos/AudioRecorderMain.tsx"></code>

### API

#### 属性

| 参数                   | 说明                                                                          | 类型                                                                                 | 默认值 |
| ---------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------ |
| title                  | 录音页导航标题                                                                | `string`                                                                             | -      |
| mimeType               | 传给 `AudioRecorderUtil` 的 mimeType                                          | `string`                                                                             | -      |
| maxDuration            | 录音最大时长（毫秒）。到达后弹窗提示，确认后触发停止并回传结果                | `number`                                                                             | -      |
| createSpeechRecognizer | 工厂函数；库内固定注入 `resultType: 'list'`，业务侧使用该值创建识别器         | `AudioRecorderCreateSpeechRecognizerFn`                                              | -      |
| className              | 根节点类名                                                                    | `string`                                                                             | -      |
| style                  | 根节点样式                                                                    | `CSSProperties`                                                                      | -      |
| onComplete             | 点击停止并结束后回调；传入 `createSpeechRecognizer` 时第二参才带 `transcript` | `(result: AudioRecorderResult, options?: { transcript?: TranscriptItem[] }) => void` | -      |
| onCancel               | 传入后录音页「放弃」中显示「放弃本次录音」，点击后触发（并会调用 `onClose`）  | `() => void`                                                                         | -      |
| onClose                | 关闭时回调。停止完成、放弃录音等场景触发                                      | `() => void`                                                                         | -      |
| onError                | 录音或识别过程出错                                                            | `(error: unknown) => void`                                                           | -      |

#### Ref

| 属性    | 说明   | 类型                     |
| ------- | ------ | ------------------------ |
| element | 根 DOM | `HTMLDivElement \| null` |
