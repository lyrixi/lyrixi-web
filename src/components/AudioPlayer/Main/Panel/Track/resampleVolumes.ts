/** 将音量数组重采样到目标条数，均分映射整段音频 */
export function resampleVolumes(volumes: number[], count: number): number[] {
  if (count <= 0) {
    return []
  }
  if (!Array.isArray(volumes) || volumes.length === 0) {
    return []
  }
  if (volumes.length === count) {
    return volumes
  }

  const list: number[] = []
  for (let index = 0; index < count; index += 1) {
    const sourceIndex = Math.min(volumes.length - 1, Math.floor((index / count) * volumes.length))
    list.push(volumes[sourceIndex] ?? 0.2)
  }
  return list
}

export default resampleVolumes
