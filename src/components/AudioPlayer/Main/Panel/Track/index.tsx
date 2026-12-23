import React, { useEffect, forwardRef, useImperativeHandle, useRef } from 'react'
import type { MouseEvent, TouchEvent } from 'react'

import Pointer from './Pointer'
import Ticks from './Ticks'
import Waves from './Waves'
import { waveWidth } from './constants'

import type {
  AudioPlayerPanelTrackProps,
  AudioPlayerPanelTrackRef
} from './AudioPlayer.Panel.Track.types'
import correctSeekTime from '../utils/correctSeekTime'
// 内库使用-start
import DateUtil from '../../../../../utils/DateUtil'
import DOMUtil from '../../../../../utils/DOMUtil'
// 内库使用-end

const Track = forwardRef<AudioPlayerPanelTrackRef, AudioPlayerPanelTrackProps>(function Track(
  {
    // Value & Display Value
    currentTime = 0,
    duration = 0,
    volumes,
    // Status
    disabled = false,
    // Style
    className,
    // Events
    onSeek
  },
  ref
) {
  // refs
  const seekEnabled = !!onSeek && duration > 0 && volumes && volumes.length > 0
  const touchesRef = useRef({
    start: false,
    startTranslateX: 0,
    startX: 0,
    startTime: 0
  })
  const rootRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  // 根据时间移动轨道位置（currentTime / duration 为毫秒，位移按秒与 waveWidth 对齐）
  const seekPosition = (_seekTime: number) => {
    const seekSecond = DateUtil.convertDuration(
      correctSeekTime(_seekTime, duration),
      'millisecond',
      'second'
    )
    innerRef.current!.style.transform = `translateX(-${seekSecond * waveWidth}px)`
  }

  // expose / imperative handle
  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    },
    seekPosition
  }))

  useEffect(() => {
    if (!seekEnabled || typeof currentTime !== 'number') return
    if (touchesRef.current.start) return
    seekPosition(currentTime)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTime])

  // event handlers
  const handleTouchStart = (e: TouchEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    if (e.type === 'touchstart') {
      e.currentTarget.addEventListener('touchmove', DOMUtil.preventDefault, false)
    }
    const pos = DOMUtil.getEventPosition(e)

    touchesRef.current.startTranslateX = DOMUtil.getStyle(innerRef.current!, 'translateX') ?? 0
    touchesRef.current.start = true
    touchesRef.current.startX = pos.clientX
    touchesRef.current.startTime = currentTime
  }

  const handleTouchMove = (e: TouchEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    if (!touchesRef.current.start) return
    e.stopPropagation()

    const pos = DOMUtil.getEventPosition(e)

    let moveWidth = pos.clientX - touchesRef.current.startX
    let translateX = touchesRef.current.startTranslateX + moveWidth
    innerRef.current!.style.transform = `translateX(${translateX}px)`
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    if (!touchesRef.current.start) return
    e.stopPropagation()

    let translateX = DOMUtil.getStyle(innerRef.current!, 'translateX') ?? 0
    let _currentSecond = -translateX / waveWidth
    // 纠正时间，因为时间可能超出范围或者不是整数
    const newCurrentTime = correctSeekTime(_currentSecond * 1000, duration)
    const newCurrentSecond = DateUtil.convertDuration(newCurrentTime, 'millisecond', 'second')

    innerRef.current!.style.transform = `translateX(-${newCurrentSecond * waveWidth}px)`
    onSeek?.(newCurrentTime)

    // 恢复触摸状态
    touchesRef.current = {
      startTranslateX: 0,
      start: false,
      startX: 0,
      startTime: 0
    }
  }

  return (
    <div
      ref={rootRef}
      className={DOMUtil.classNames(
        'lyrixi-audioplayer-panel-track',
        disabled ? 'lyrixi-disabled' : '',
        className
      )}
      onTouchStart={seekEnabled ? handleTouchStart : undefined}
      onTouchMove={seekEnabled ? handleTouchMove : undefined}
      onTouchEnd={seekEnabled ? handleTouchEnd : undefined}
      onTouchCancel={seekEnabled ? handleTouchEnd : undefined}
      onMouseDown={seekEnabled ? handleTouchStart : undefined}
      onMouseMove={seekEnabled ? handleTouchMove : undefined}
      onMouseUp={seekEnabled ? handleTouchEnd : undefined}
    >
      <div ref={innerRef} className="lyrixi-audioplayer-panel-track-inner">
        <Waves currentTime={currentTime} volumes={volumes} />
        <Ticks displayTime={currentTime} duration={duration} />
      </div>
      <Pointer />
    </div>
  )
})

export default Track
