// 内库使用-start
import DateUtil from '../../../../../../utils/DateUtil'
// 内库使用-end

/* 测试使用-start
import { DateUtil } from 'lyrixi-web'
测试使用-end */

function createTick(tick: number): HTMLDivElement {
  const tickElement = document.createElement('div')
  tickElement.className = 'lyrixi-audiorecorder-panel-tick'
  tickElement.dataset.tick = String(tick)
  tickElement.textContent = DateUtil.formatDuration(tick, 'mm:ss')
  return tickElement
}

export default createTick
