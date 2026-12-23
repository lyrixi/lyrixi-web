import React, { useMemo } from 'react'

import DateUtil from '../../../../../../utils/DateUtil'
import DOMUtil from '../../../../../../utils/DOMUtil'

import { maxWaveCount, waveWidth } from '../constants'

type WavesProps = {
  currentTime: number
  volumes?: number[]
}

// 为已经播放的波形着色
const getWaveColorClass = (index: number, activeIndex: number): string => {
  if (index >= activeIndex) {
    return ''
  }
  // 已经播放的波形着色
  const last = activeIndex - index - 1
  if (last === 0) {
    return 'lyrixi-audioplayer-panel-wave-color-active'
  }
  if (last <= 3) {
    return 'lyrixi-audioplayer-panel-wave-color-near'
  }
  if (last <= 8) {
    return 'lyrixi-audioplayer-panel-wave-color-middle'
  }
  return 'lyrixi-audioplayer-panel-wave-color-distant'
}

export default function Waves({ currentTime, volumes }: WavesProps) {
  const minHeight = 12
  const maxHeight = 48
  // 当前时间秒数即当前选中的项数
  const activeIndex = Math.floor(DateUtil.convertDuration(currentTime, 'millisecond', 'second'))
  const waveCount = volumes?.length ?? 0

  const { leftWidth, rightWidth, visibleVolumes, startIndex } = useMemo(() => {
    if (waveCount <= 0) {
      return {
        leftWidth: 0,
        rightWidth: 0,
        visibleVolumes: [] as number[],
        startIndex: 0
      }
    }

    if (waveCount <= maxWaveCount) {
      return {
        leftWidth: 0,
        rightWidth: 0,
        visibleVolumes: volumes ?? [],
        startIndex: 0
      }
    }

    // 计算左右占位宽度
    let startIndex = activeIndex - Math.floor(maxWaveCount / 2)
    if (startIndex < 0) {
      startIndex = 0
    }
    let endIndex = startIndex + maxWaveCount
    if (endIndex > waveCount) {
      endIndex = waveCount
      startIndex = Math.max(0, endIndex - maxWaveCount)
    }

    return {
      leftWidth: startIndex * waveWidth,
      rightWidth: (waveCount - endIndex) * waveWidth,
      visibleVolumes: volumes?.slice(startIndex, endIndex) ?? [],
      startIndex: startIndex
    }
  }, [activeIndex, waveCount, volumes])

  if (!visibleVolumes.length && waveCount <= 0) {
    return null
  }

  return (
    <div className="lyrixi-audioplayer-panel-waves">
      {leftWidth > 0 ? (
        <div
          aria-hidden
          className="lyrixi-audioplayer-panel-waves-left"
          style={{ flexShrink: 0, width: leftWidth }}
        />
      ) : null}
      {visibleVolumes.map((volume, visibleVolumeIndex) => {
        const index = startIndex + visibleVolumeIndex
        return (
          <div
            key={index}
            className={DOMUtil.classNames(
              'lyrixi-audioplayer-panel-wave',
              getWaveColorClass(index, activeIndex)
            )}
            style={{
              height: minHeight + volume * (maxHeight - minHeight)
            }}
          />
        )
      })}
      {rightWidth > 0 ? (
        <div
          aria-hidden
          className="lyrixi-audioplayer-panel-waves-right"
          style={{ flexShrink: 0, width: rightWidth }}
        />
      ) : null}
    </div>
  )
}
