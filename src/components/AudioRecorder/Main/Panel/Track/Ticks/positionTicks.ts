import { tickWidth } from './constants'
import floorTick from './floorTick'

function positionTicks(
  container: HTMLDivElement,
  params: {
    duration: number
  }
) {
  const { duration } = params

  // 获取当前刻度， 并设置active状态
  Array.from(container.children).forEach((child) => {
    if (child instanceof HTMLDivElement) {
      child.classList.remove('lyrixi-active')
    }
  })
  const currentTick = floorTick(duration)
  const currentTickElement = container.querySelector(`[data-tick="${currentTick}"]`)
  if (currentTickElement instanceof HTMLDivElement) {
    currentTickElement.classList.add('lyrixi-active')
  }

  // 左侧被删除的刻度，需要撑开
  const firstTickElement = container.children[1]
  const ticksTrash = container.querySelector('.lyrixi-audiorecorder-panel-ticks-trash')
  if (!(ticksTrash instanceof HTMLDivElement) || !(firstTickElement instanceof HTMLDivElement)) {
    return
  }
  const firstTick = Number(firstTickElement.dataset.tick)
  const ticksTrashWidth = (firstTick / 1000) * tickWidth
  ticksTrash.style.width = `${ticksTrashWidth}px`

  // 根据秒数currentTick / 1000，设置刻度左移的距离
  container.style.setProperty('--lyrixi-tick-shift-left', String(currentTick / 1000))
}

export default positionTicks
