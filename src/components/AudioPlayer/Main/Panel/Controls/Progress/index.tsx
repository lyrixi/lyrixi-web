import React from 'react'

// 内库使用-start
import DateUtil from './../../../../../../utils/DateUtil'
import Text from './../../../../../Text'
// 内库使用-end

type ProgressProps = {
  // Value & Display Value
  currentTime?: number
  duration?: number
}

export default function Progress({
  // Value & Display Value
  currentTime = 0,
  duration = 0
}: ProgressProps) {
  return (
    <div className="lyrixi-audioplayer-panel-controls-progress">
      <Text color="tertiary" fontSize="s">
        {DateUtil.formatDuration(currentTime, 'mm:ss')}
      </Text>
      <div
        style={{ height: '1px', margin: '2px 0', backgroundColor: 'var(--lyrixi-bg-secondary)' }}
      ></div>
      <Text color="tertiary" fontSize="s">
        {DateUtil.formatDuration(duration, 'mm:ss')}
      </Text>
    </div>
  )
}
