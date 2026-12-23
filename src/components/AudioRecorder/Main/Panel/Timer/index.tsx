import React from 'react'

// 内库使用-start
import DateUtil from '../../../../../utils/DateUtil'
// 内库使用-end

type TimerProps = {
  duration?: number
}

export default function Timer({ duration = 0 }: TimerProps) {
  return (
    <div className="lyrixi-audiorecorder-panel-timer">
      {DateUtil.formatDuration(duration, 'HH:mm:ss.SS')}
    </div>
  )
}
