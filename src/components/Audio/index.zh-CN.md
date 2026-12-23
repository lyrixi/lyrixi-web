---
group:
  title: 数据展示
  order: 5
order: 2
title: Audio
toc: content
---

# Audio

录音列表组件，用于展示录音文件及上传状态。点击「去录音」调用 `AudioRecorder.open` 完成录制，录制完成后可走同步/异步上传流程，列表项可进入 `AudioPlayer.open` 播放。

## Audio

### 何时使用

- 表单字段需要展示多条录音及上传状态时
- 需要与 `AudioRecorder`、`AudioPlayer` 命令式 API 串联时

### 代码演示

<code src="./demos/Audio.tsx"></code>

### API

#### 属性

| 属性            | 说明                                                                            | 类型                                                                 | 默认值  |
| --------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------- |
| list            | 录音列表                                                                        | `FileItem[]`                                                         | `[]`    |
| maxCount        | 最大条数                                                                        | `number`                                                             | -       |
| recorderConfig  | 录音弹窗配置（`title`、`mimeType`、`maxDuration`、`createSpeechRecognizer`）    | `AudioRecorderConfig`                                                | -       |
| allowChoose     | 显示「去录音」按钮                                                              | `boolean`                                                            | `false` |
| allowClear      | 允许删除                                                                        | `boolean \| (item) => boolean`                                       | `false` |
| async           | 异步上传（录制后不自动 upload）                                                 | `boolean`                                                            | `false` |
| reUpload        | 失败项显示重试                                                                  | `boolean`                                                            | `true`  |
| disabled        | 禁用录音入口                                                                    | `boolean`                                                            | -       |
| uploadPlacement | 录音按钮位置                                                                    | `'start' \| 'end'`                                                   | `'end'` |
| chooseRender    | 自定义录音按钮                                                                  | `(ctx: { uploadingType: string }) => ReactNode`                      | -       |
| uploadingRender | 上传中渲染                                                                      | `(ctx: { uploadingType: string }) => ReactNode`                      | -       |
| onBeforeChoose  | 录音前校验（返回 `false` 中止）                                                 | `(e: SyntheticEvent) => boolean \| void \| Promise<boolean \| void>` | -       |
| onChoose        | 录音完成：传出本次 `choose` 态的 `FileItem[]`（一般为 1 条），由业务并入 `list` | `(list: FileItem[], options?: { action?: string }) => unknown`       | -       |
| onUpload        | 单条上传                                                                        | `(item: FileItem) => unknown`                                        | -       |
| onChange        | 列表强控：删除、上传结束等（见 `action`）                                       | `(list, options?: { action?: string }) => void`                      | -       |
| onPreview       | 点击标题；返回 `false` 阻止默认播放                                             | `(item, { index }) => unknown`                                       | -       |

#### FileItem（列表项）

与 Attach / Media 共用 `FileItem`；录音场景常用字段如下（其余见类型 `FileItem` / `FileItemStatus`）。

| 字段       | 说明                                                                           |
| ---------- | ------------------------------------------------------------------------------ |
| status     | `choose` \| `uploading` \| `error` \| `success`                                |
| fileAlias  | 列表标题（展示优先）；点击「去录音」时按此刻时间自动生成（`YYYY-MM-DD HH:mm`） |
| fileName   | 实际文件名（含扩展名等），非展示别名                                           |
| duration   | 时长（毫秒）                                                                   |
| fileUrl    | 音频地址，成功后可播放                                                         |
| transcript | 识别文本，播放页可展示                                                         |
| message    | 上传失败说明（`Media.uploadItem` 会 Toast 展示）                               |

#### Ref

| 属性         | 说明     | 类型                                                       |
| ------------ | -------- | ---------------------------------------------------------- |
| element      | 根元素   | `HTMLDivElement \| null`                                   |
| updateStatus | 刷新展示 | `() => void`                                               |
| choose       | 打开选择 | `() => void`                                               |
| uploadList   | 上传列表 | `(list?, options?) => Promise<FileItem[]>`                 |
| showLoading  | 显示加载 | `(options?: { content?: string; index?: number }) => void` |
| hideLoading  | 隐藏加载 | `(options?: { failIndexes?: number[] }) => void`           |

## Audio.List

录音列表子组件。

### 代码演示

<code src="./demos/AudioList.tsx"></code>

### API

与 `Audio` 列表相关属性一致，见上文 `list`、`allowClear`、`reUpload`、`onChange`、`onReUpload`、`onPreview`。

## Audio.Button

「去录音」按钮，一般由 `Audio` 内部使用，也可单独引用。
