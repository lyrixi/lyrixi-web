import { defaultTickCount } from './constants'
import floorTick from './floorTick'

// 根据当前 duration 生成默认刻度：当前前后各 defaultTickCount 个，最多 21 个
function getDefaultTicks(duration: number): number[] {
  const currentTick = floorTick(duration)
  const defaultTicks: number[] = []

  // 前面最多 defaultTickCount 个（不小于 0）
  for (let index = defaultTickCount; index >= 1; index -= 1) {
    const pastTick = currentTick - index * 1000
    if (pastTick < 0) {
      continue
    }
    defaultTicks.push(pastTick)
  }

  // 当前
  defaultTicks.push(currentTick)

  // 后面 defaultTickCount 个
  for (let index = 1; index <= defaultTickCount; index += 1) {
    defaultTicks.push(currentTick + index * 1000)
  }

  return defaultTicks
}

export default getDefaultTicks
