import React from 'react'

// 内库使用-start
import type { AudioPlayerStatus } from './../../../../../../utils/AudioPlayerUtil'
// 内库使用-end

type PlayButtonProps = {
  // Status
  status?: AudioPlayerStatus
  // Events
  onPlay?: () => void
  onPause?: () => void
}

export default function PlayButton({
  // Status
  status,
  // Events
  onPlay,
  onPause
}: PlayButtonProps) {
  const handleClick = () => {
    if (status === 'playing') {
      onPause?.()
    } else {
      onPlay?.()
    }
  }

  return (
    <div className="lyrixi-audioplayer-panel-controls-play" onClick={handleClick}>
      {status === 'playing' ? (
        <span className="lyrixi-audioplayer-panel-controls-play-icon-pause" aria-hidden>
          <span />
          <span />
        </span>
      ) : (
        <span className="lyrixi-audioplayer-panel-controls-play-icon-play" aria-hidden />
      )}
    </div>
  )
}
