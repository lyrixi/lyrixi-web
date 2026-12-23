import { defaultTickCount } from './constants'
import createTick from './createTick'
import floorTick from './floorTick'

// 追加刻度
function appendTick(
  container: HTMLDivElement,
  params: {
    duration: number
  }
) {
  const { duration } = params
  // 获取所有刻度
  const ticks: number[] = []
  const tickElements = container.children
  for (let i = 0; i < tickElements.length; i++) {
    const tickElement = tickElements[i]
    if (tickElement instanceof HTMLDivElement && tickElement.dataset.tick) {
      ticks.push(Number(tickElement.dataset.tick))
    }
  }

  // 整秒时，追加一个刻度
  const currentTick = floorTick(duration) + defaultTickCount * 1000
  if (!ticks.includes(currentTick)) {
    container.appendChild(createTick(currentTick))
  }
}

export default appendTick
