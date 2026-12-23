import { maxTickCount } from './constants'

function trimTick(container: HTMLDivElement) {
  // childElementCount 含 ticksTrash，刻度数量 = childElementCount - 1
  while (container.childElementCount - 1 > maxTickCount) {
    container.children[1]?.remove()
  }
}

export default trimTick
