---
category: Utils
group: 基本工具
title: AudioRecorderUtil
---

# AudioRecorderUtil

浏览器端录音工具：基于 `MediaRecorder` 产出音频文件；可通过 `onPcmData` 拿到 PCM 分片，由业务侧自行上传或做实时识别。

## 示例

<code src="./demos/AudioRecorderUtil.tsx"></code>

## API

```ts
const recorder = new AudioRecorderUtil({
  onStatusChange(status) {
    console.log(status)
  },
  onTimeChange(time) {
    console.log(time)
  },
  onVolumeChange(volume) {
    console.log(volume)
  },
  onPcmData(data) {
    console.log(data)
  }
})

await recorder.start()
recorder.pause()
recorder.resume()
const result = await recorder.stop()
// result.data.blob / result.data.duration / result.data.mimeType
```

| 成员                   | 说明                                                                    |
| ---------------------- | ----------------------------------------------------------------------- |
| `onVolumeChange`       | 录音过程中音量变化，参数为 `0–1`；暂停或 idle 时不触发                  |
| `onPcmData`            | 录音过程中 PCM 分片回调（`Int16Array`）；传入后会启用 AudioWorklet 采集 |
| `start()`              | 请求麦克风并开始录音                                                    |
| `pause()` / `resume()` | 暂停 / 继续                                                             |
| `stop()`               | 结束录音并释放资源，返回音频 Blob 与时长                                |
