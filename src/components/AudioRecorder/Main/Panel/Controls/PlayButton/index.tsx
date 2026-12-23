import React from 'react'

// 内库使用-start
import type { AudioRecorderStatus } from './../../../../../../utils/AudioRecorderUtil'
import Button from './../../../../../Button'
// 内库使用-end

type PlayButtonProps = {
  status?: AudioRecorderStatus
  onStart?: () => void
  onPause?: () => void
}

export default function PlayButton({ status, onStart, onPause }: PlayButtonProps) {
  const handleClick = () => {
    if (status === 'paused' || status === 'idle') {
      onStart?.()
    } else {
      onPause?.()
    }
  }

  return (
    <Button
      square
      variant="filled"
      color="default"
      size="56px"
      radius="50%"
      style={{ padding: 16, color: 'var(--lyrixi-color-secondary)' }}
      onClick={handleClick}
    >
      {status === 'paused' || status === 'idle' ? (
        <span className="lyrixi-audiorecorder-panel-controls-start-icon-start" aria-hidden />
      ) : (
        <span className="lyrixi-audiorecorder-panel-controls-start-icon-pause" aria-hidden>
          <span />
          <span />
        </span>
      )}
    </Button>
  )
}
