---
group:
  title: 数据展示
  order: 5
order: 2
title: AudioUploader
toc: content
---

# AudioUploader

浏览器环境下的音频上传器，基于 `Audio` 封装；录音选择完成后 `onChoose` 收到的即为完整 `FileItem`（仅 choose，无 `onFileChange`）。

## 何时使用

- 需要在 H5 / 浏览器中录音并上传到服务端
- 需要配置 `getUploadUrl` 等浏览器直传能力
- 选择阶段只需 `onChoose` 处理已格式化的列表项

## 代码演示

<code src="./demos/index.tsx"></code>

## API

### 属性

| 属性            | 说明                   | 类型                                                           | 默认值  |
| --------------- | ---------------------- | -------------------------------------------------------------- | ------- |
| list            | 音频列表               | `FileItem[]`                                                   | `[]`    |
| maxCount        | 最大数量               | `number`                                                       | -       |
| recorderConfig  | 录音面板配置           | 同 `Audio.recorderConfig`                                      | -       |
| uploadPlacement | 录音入口位置           | `'start' \| 'end'`                                             | `'end'` |
| disabled        | 禁用                   | `boolean`                                                      | -       |
| allowClear      | 允许删除               | `boolean`                                                      | `true`  |
| allowChoose     | 允许录音选择           | `boolean`                                                      | `true`  |
| async           | 选择后异步上传         | `boolean`                                                      | `false` |
| reUpload        | 支持重新上传           | `boolean`                                                      | `true`  |
| className       | 自定义类名             | `string`                                                       | -       |
| chooseRender    | 录音按钮渲染           | `(ctx: { uploadingType: string }) => ReactNode`                | -       |
| uploadingRender | 上传中渲染             | `(ctx: { uploadingType: string }) => ReactNode`                | -       |
| getUploadUrl    | 获取上传地址           | 同 `AttachUploader.getUploadUrl`                               | -       |
| formatHeaders   | 格式化请求头           | 同 `AttachUploader.formatHeaders`                              | -       |
| formatPayload   | 格式化请求体           | 同 `AttachUploader.formatPayload`                              | -       |
| formatResponse  | 格式化响应             | 同 `AttachUploader.formatResponse`                             | -       |
| onBeforeChoose  | 录音前校验             | 同 `Audio.onBeforeChoose`                                      | -       |
| onChoose        | 录音完成（项已格式化） | `(list: FileItem[], options?: { action?: string }) => unknown` | -       |
| onChange        | 列表变化               | `(list: FileItem[], options?: { action?: string }) => void`    | -       |
| onPreview       | 预览 / 播放            | 同 `Audio.onPreview`                                           | -       |

### Ref

与 [`Audio`](/components/audio) 的 Ref 一致：`element`、`choose`、`uploadList`、`showLoading`、`hideLoading`、`updateStatus`。

### 静态方法

| 方法         | 说明         |
| ------------ | ------------ |
| `uploadList` | 批量上传列表 |
