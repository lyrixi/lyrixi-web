import getAudioBuffer from './getAudioBuffer'
import getChannelVolumes from './getChannelVolumes'

/** 从音频源采样振幅峰值，失败返回 null（调用方回退默认伪波形）；未传 count 时按总时长每秒一段 */
async function getAudioVolumes(
  source: string | AudioBuffer,
  count?: number
): Promise<number[] | null> {
  const audioBuffer = source instanceof AudioBuffer ? source : await getAudioBuffer(source)
  if (!audioBuffer) {
    return null
  }
  const channelData = audioBuffer.getChannelData(0)
  if (!channelData.length) {
    return null
  }

  const volumeCount =
    count !== undefined && count > 0 ? count : Math.max(1, Math.ceil(audioBuffer.duration))

  return getChannelVolumes(channelData, volumeCount)
}

export default getAudioVolumes
