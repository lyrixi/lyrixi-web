import React, { useMemo } from 'react'

import { maxWaveCount } from '../constants'

export default function RightWaves() {
  const waves = useMemo(() => {
    const items: React.ReactNode[] = []
    for (let i = 0; i < maxWaveCount; i++) {
      items.push(<div key={i} className="lyrixi-audiorecorder-panel-wave" />)
    }
    return items
  }, [])

  return <div className="lyrixi-audiorecorder-panel-waves-right">{waves}</div>
}
