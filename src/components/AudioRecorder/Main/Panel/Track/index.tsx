import React from 'react'

import Waves from './Waves'
import Ticks from './Ticks'

type TrackProps = {
  volume?: number
  duration?: number
}

export default function Track({ volume, duration = 0 }: TrackProps) {
  return (
    <div className="lyrixi-audiorecorder-panel-track">
      <Waves volume={volume ?? 0} duration={duration} />
      <Ticks duration={duration} />
    </div>
  )
}
