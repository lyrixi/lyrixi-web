import React, { useEffect, useRef } from 'react'

import _appendTick from './appendTick'
import createTick from './createTick'
import getDefaultTicks from './getDefaultTicks'
import positionTicks from './positionTicks'
import trimTick from './trimTick'

export default function Ticks({ duration = 0 }: { duration?: number }) {
  const rootRef = useRef<HTMLDivElement>(null)

  // 初始化默认刻度
  function initDefaultTicks() {
    const container = rootRef.current
    if (!container) {
      return
    }
    const defaultTicks = getDefaultTicks(duration)
    for (let index = 0; index < defaultTicks.length; index += 1) {
      container.appendChild(createTick(defaultTicks[index]))
    }
    positionTicks(container, { duration: duration })
  }

  // 追加刻度
  function appendTick() {
    const container = rootRef.current
    if (!container) {
      return
    }
    // 追加刻度
    _appendTick(container, { duration })
    // 裁剪超出最大数量的刻度
    trimTick(container)
    // 位置刻度
    positionTicks(container, { duration })
  }

  // 先按当前 duration 初始化刻度（支持初始就有值）
  useEffect(() => {
    initDefaultTicks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 再随 duration 变化追加刻度
  useEffect(() => {
    if (!duration) return
    appendTick()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration])

  return (
    <div className="lyrixi-audiorecorder-panel-ticks">
      <div ref={rootRef} className="lyrixi-audiorecorder-panel-ticks-inner">
        <div className="lyrixi-audiorecorder-panel-ticks-trash" />
      </div>
    </div>
  )
}
