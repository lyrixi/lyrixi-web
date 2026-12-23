type DurationUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day'

const unitRatios: Record<DurationUnit, number> = {
  millisecond: 1,
  second: 1000,
  minute: 60 * 1000,
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000
}

// 将指定单位的时长数值转换为目标单位
function convertDuration(duration: number, from: DurationUnit, to?: DurationUnit): number {
  if (!to) {
    return duration
  }
  return (duration * unitRatios[from]) / unitRatios[to]
}

export default convertDuration
