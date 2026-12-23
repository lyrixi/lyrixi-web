---
category: Utils
group: 基本工具
title: AudioPlayerUtil
---

# AudioPlayerUtil

浏览器端音频播放：支持 URL、`blob:` 或 `Blob` 音源，状态与进度回调；时间单位均为 **毫秒**。传入 `Blob` 时由播放器内部创建 Object URL，并在 `destroy()` 时释放。

## 示例

<code src="./demos/AudioPlayerUtil.tsx"></code>

## API

```ts
const player = new AudioPlayerUtil({
  onStatusChange(status) {
    console.log(status)
  },
  onTimeChange(currentTime) {
    console.log(currentTime)
  },
  onDurationChange(duration) {
    console.log(duration)
  },
  onEnded() {},
  onError(result: LoadAudioResult) {
    // result.status === 'error'
    // result.code: MEDIA_ERR_ABORTED | MEDIA_ERR_NETWORK | MEDIA_ERR_DECODE | MEDIA_ERR_SRC_NOT_SUPPORTED
    // result.message
  }
})

await player.loadSource(url)
const volumes = await player.getAudioVolumes()
await player.play()
player.pause()
player.seek(3000)
player.setVolume(0.8)
player.setRate(1.25)
player.destroy()
```

### 状态说明

| 状态      | 含义                                          |
| --------- | --------------------------------------------- |
| `idle`    | 未加载完成、加载失败无 audio，或 `destroy` 后 |
| `loading` | 加载音源中                                    |
| `ready`   | 音源已加载，可播放                            |
| `playing` | 播放中                                        |
| `paused`  | 从 `playing` 暂停                             |
| `ended`   | 自然播完                                      |

| 成员                      | 说明                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 构造 `params`             | 状态与进度等回调                                                                                              |
| `loadSource(source)`      | 加载音源：`string`（URL / `blob:`）或 `Blob`；返回 `Promise<LoadAudioResult>`；换源须 `destroy` 后再调        |
| `getAudioVolumes(volumeCount?)` | 基于已加载音源采样振幅峰值；未传 `volumeCount` 时按音源总时长每秒一段，归一化到约 `0.12~1`；未加载或失败返回 `null` |
| `play()`                  | 开始播放；暂停后再次 `play()` 即从当前进度继续                                                                |
| `pause()`                 | 暂停                                                                                                          |
| `seek(time)`              | 跳转进度（ms）                                                                                                |
| `destroy()`               | 释放资源，状态回到 idle                                                                                       |
