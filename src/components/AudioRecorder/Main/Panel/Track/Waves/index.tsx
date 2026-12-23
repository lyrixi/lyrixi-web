import React from 'react'

import Pointer from './../Pointer'
import LeftWaves from './LeftWaves'
import RightWaves from './RightWaves'

export default function Waves({ volume, duration }: { volume: number; duration: number }) {
  return (
    <div className="lyrixi-audiorecorder-panel-waves">
      <LeftWaves volume={volume ?? 0} duration={duration} />
      <RightWaves />
      <Pointer />
    </div>
  )
}
