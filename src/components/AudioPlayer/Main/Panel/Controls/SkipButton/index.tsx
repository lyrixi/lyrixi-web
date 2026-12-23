import React from 'react'

// 内库使用-start
import Icons from './../../../../../../icons'
import Icon from './../../../../../Icon'
// 内库使用-end

type SkipButtonProps = {
  // Status
  direction: 'back' | 'forward'
  // Events
  onClick?: () => void
}

export default function SkipButton({
  // Status
  direction,
  // Events
  onClick
}: SkipButtonProps) {
  return (
    <div className="lyrixi-audioplayer-panel-controls-skip" onClick={onClick}>
      <Icon
        svg={Icons.Reload}
        size="24px"
        className="lyrixi-audioplayer-panel-controls-skip-icon"
        onClick={onClick}
        style={{ transform: direction === 'back' ? 'scaleX(-1) rotate(30deg)' : 'rotate(30deg)' }}
      />
      <span className="lyrixi-audioplayer-panel-controls-skip-label">5</span>
    </div>
  )
}
