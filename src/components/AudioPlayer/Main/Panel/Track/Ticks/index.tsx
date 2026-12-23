import React, { useMemo } from 'react'

// 内库使用-start
import DateUtil from '../../../../../../utils/DateUtil'
import DOMUtil from '../../../../../../utils/DOMUtil'
// 内库使用-end

import { tickInterval } from '../constants'

type TicksProps = {
  // Value & Display Value
  displayTime: number
  duration: number
}

export default function Ticks({
  // Value & Display Value
  displayTime,
  duration
}: TicksProps) {
  const ticks = useMemo(() => {
    if (duration <= 0) {
      return []
    }
    const list: Array<{ time: number; active: boolean }> = []
    for (let time = 0; time <= duration; time += tickInterval) {
      list.push({
        time,
        active: Math.abs(time - displayTime) < tickInterval / 2
      })
    }
    return list
  }, [displayTime, duration])

  if (ticks.length === 0) {
    return null
  }

  return (
    <div className="lyrixi-audioplayer-panel-ticks">
      {ticks.map((tick) => (
        <div
          key={tick.time}
          className={DOMUtil.classNames(
            'lyrixi-audioplayer-panel-tick',
            tick.active ? 'lyrixi-active' : ''
          )}
        >
          {DateUtil.formatDuration(tick.time, 'mm:ss')}
        </div>
      ))}
    </div>
  )
}
