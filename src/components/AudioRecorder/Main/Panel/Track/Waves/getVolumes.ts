export const LEFT_BAR_COUNT = 50
/** 单侧条数上限（按较宽屏估算；轨道 overflow:hidden 裁掉多余） */
export const WAVE_HALF_SPAN = Math.ceil(800 / 4) + 2

export const MIN_BAR_HEIGHT = 12
const MAX_BAR_HEIGHT = 32

export type WaveVolumeBar = {
  volume: number
  height: number
}

export function barColor(distance: number): string {
  if (distance === 0) return '#ffc3a3'
  if (distance <= 3) return '#e3b8ee'
  if (distance <= 8) return '#a2b4ff'
  return '#7cc4f9'
}

export function volumeToHeight(volume: number): number {
  const clamped = Math.min(1, Math.max(0, volume))
  return MIN_BAR_HEIGHT + clamped * (MAX_BAR_HEIGHT - MIN_BAR_HEIGHT)
}

/** 取最近录制的一侧波形条（最多 50 条），并固化对应高度。 */
export function getVolumes(volumes: number[]): WaveVolumeBar[] {
  if (volumes.length === 0) {
    return []
  }
  return volumes.slice(-LEFT_BAR_COUNT).map((volume) => ({
    volume,
    height: volumeToHeight(volume)
  }))
}
