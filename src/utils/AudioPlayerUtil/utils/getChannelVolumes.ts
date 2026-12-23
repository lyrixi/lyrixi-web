// 按段从 channel 采样峰值并归一化到约 0.12~1，供波形条渲染
function getChannelVolumes(channelData: Float32Array, volumeCount: number): number[] {
  const sampleCount = Math.max(1, volumeCount)
  const blockSize = Math.max(1, Math.floor(channelData.length / sampleCount))
  const volumes: number[] = []
  let maxVolume = 0

  for (let index = 0; index < sampleCount; index += 1) {
    const start = index * blockSize
    const end = Math.min(channelData.length, start + blockSize)
    let blockVolume = 0
    for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
      const value = Math.abs(channelData[sampleIndex] ?? 0)
      if (value > blockVolume) {
        blockVolume = value
      }
    }
    volumes.push(blockVolume)
    if (blockVolume > maxVolume) {
      maxVolume = blockVolume
    }
  }

  if (maxVolume <= 0) {
    return volumes.map(() => 0.2)
  }

  return volumes.map((volume) => {
    const normalized = volume / maxVolume
    return Math.min(1, Math.max(0.12, normalized))
  })
}

export default getChannelVolumes
