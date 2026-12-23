import React, { useEffect, useRef } from 'react'
import _appendWave from './appendWave'
import trimWave from './trimWave'

function LeftWaves({ volume, duration }: { volume: number; duration: number }) {
  const rootRef = useRef<HTMLDivElement>(null)

  function appendWave(volume?: number) {
    const container = rootRef.current
    if (!container) {
      return
    }
    // 添加波形
    _appendWave(container, volume)
    // 裁剪多余的波形
    trimWave(container)
  }

  useEffect(() => {
    if (!duration) return
    appendWave(volume)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration])

  return <div ref={rootRef} className="lyrixi-audiorecorder-panel-waves-left"></div>
}

export default LeftWaves
