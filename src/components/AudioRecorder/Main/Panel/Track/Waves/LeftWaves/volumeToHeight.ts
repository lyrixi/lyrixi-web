import MathUtil from '../../../../../../../utils/MathUtil'

const minWaveHeight = 12
const maxWaveHeight = 32

export function volumeToHeight(volume: number): number {
  const clamped = MathUtil.clamp(volume, 0, 1)
  return minWaveHeight + clamped * (maxWaveHeight - minWaveHeight)
}

export default volumeToHeight
