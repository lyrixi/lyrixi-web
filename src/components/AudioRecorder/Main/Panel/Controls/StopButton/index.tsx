import React from 'react'

// 内库使用-start
import DOMUtil from './../../../../../../utils/DOMUtil'
import type { AudioRecorderStatus } from './../../../../../../utils/AudioRecorderUtil'
// 内库使用-end

type StopButtonProps = {
  status?: AudioRecorderStatus
  onStop?: () => void
}

export default function StopButton({ status, onStop }: StopButtonProps) {
  return (
    <div className="lyrixi-audiorecorder-panel-controls-stop" onClick={onStop}>
      <div
        className={DOMUtil.classNames(
          'lyrixi-audiorecorder-panel-controls-stop-bg',
          status === 'idle' || status === 'paused' ? '' : 'lyrixi-animated-spin'
        )}
      ></div>
      <span className="lyrixi-audiorecorder-panel-controls-stop-core" aria-hidden />
    </div>
  )
}
