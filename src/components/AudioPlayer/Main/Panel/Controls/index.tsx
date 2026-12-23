import React from 'react'

import PlayButton from './PlayButton'
import Progress from './Progress'
import RateButton from './RateButton'
import SkipButton from './SkipButton'
import correctSeekTime from '../utils/correctSeekTime'

// 内库使用-start
import type { AudioPlayerStatus } from './../../../../../utils/AudioPlayerUtil'
import DOMUtil from './../../../../../utils/DOMUtil'
// 内库使用-end

type ControlsProps = {
  // Value & Display Value
  currentTime?: number
  duration?: number
  rate?: number
  // Status
  disabled?: boolean
  status?: AudioPlayerStatus
  // Events
  onPlay?: () => void
  onPause?: () => void
  onSeek?: (seekTime: number) => void
  onRateChange?: () => void
}

export default function Controls({
  // Value & Display Value
  currentTime = 0,
  duration = 0,
  rate = 1,
  // Status
  disabled = false,
  status,
  // Events
  onPlay,
  onPause,
  onSeek,
  onRateChange
}: ControlsProps) {
  return (
    <div
      className={DOMUtil.classNames(
        'lyrixi-audioplayer-panel-controls',
        disabled ? 'lyrixi-disabled' : ''
      )}
    >
      <Progress currentTime={currentTime} duration={duration} />
      <div className="lyrixi-audioplayer-panel-controls-main">
        <SkipButton
          direction="back"
          onClick={() => {
            onSeek?.(correctSeekTime(currentTime - 5000, duration))
          }}
        />
        <PlayButton status={status} onPlay={onPlay} onPause={onPause} />
        <SkipButton
          direction="forward"
          onClick={() => {
            onSeek?.(correctSeekTime(currentTime + 5000, duration))
          }}
        />
      </div>
      <RateButton rate={rate} onRateChange={onRateChange} />
    </div>
  )
}
