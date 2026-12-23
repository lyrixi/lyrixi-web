import React from 'react'

import CollapseButton from './CollapseButton'
import StopButton from './StopButton'
import PlayButton from './PlayButton'

// 内库使用-start
import type { AudioRecorderStatus } from './../../../../../utils/AudioRecorderUtil'
// 内库使用-end

type ControlsProps = {
  status?: AudioRecorderStatus
  onCollapse?: () => void
  onStop?: () => void
  onStart?: () => void
  onPause?: () => void
}

export default function Controls({ status, onCollapse, onStop, onStart, onPause }: ControlsProps) {
  return (
    <div className="lyrixi-audiorecorder-panel-controls">
      <CollapseButton onCollapse={onCollapse} />
      <StopButton status={status} onStop={onStop} />
      <PlayButton status={status} onStart={onStart} onPause={onPause} />
    </div>
  )
}
