import React from 'react'

// 内库使用-start
import DateUtil from '../../../../../utils/DateUtil'
import DOMUtil from '../../../../../utils/DOMUtil'
// 内库使用-end

type TimerProps = {
  // Value & Display Value
  currentTime?: number
  // Status
  disabled?: boolean
}

export default function Timer({ currentTime = 0, disabled = false }: TimerProps) {
  return (
    <div
      className={DOMUtil.classNames(
        'lyrixi-audioplayer-panel-timer',
        disabled ? 'lyrixi-disabled' : ''
      )}
    >
      {DateUtil.formatDuration(currentTime, 'HH:mm:ss.SS')}
    </div>
  )
}
