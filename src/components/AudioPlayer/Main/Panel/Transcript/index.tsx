import React, { useEffect, useRef } from 'react'

import type { TranscriptItem } from '../../../../../types/File.types'
import type { ListItem, ListValueChangeOptions } from './../../../../List'
import isActive from './isActive'

// 内库使用-start
import DateUtil from './../../../../../utils/DateUtil'
import DOMUtil from './../../../../../utils/DOMUtil'
import List from './../../../../List'
// 内库使用-end

type TranscriptProps = {
  // Value & Display Value
  currentTime?: number
  transcript?: TranscriptItem[]
  // Status
  disabled?: boolean
  // Events
  onSeek?: (time: number) => void
}

export default function Transcript({
  // Value & Display Value
  currentTime,
  transcript = [],
  // Status
  disabled = false,
  // Events
  onSeek
}: TranscriptProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lastIntervalRef = useRef<number>(0)

  useEffect(() => {
    if (typeof currentTime !== 'number' || !rootRef.current) {
      return
    }

    const interval = Math.floor(currentTime / 3000)
    if (lastIntervalRef.current === interval) {
      return
    }
    lastIntervalRef.current = interval

    rootRef.current
      .querySelector('.lyrixi-active')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTime])

  const handleChange = (_: ListItem | ListItem[] | null, options?: ListValueChangeOptions) => {
    if (disabled) {
      return
    }
    if (options?.action !== 'item') {
      return
    }
    const startTime = options.currentItem.startTime
    if (typeof startTime === 'number') {
      onSeek?.(startTime)
    }
  }

  return (
    <div
      ref={rootRef}
      className={DOMUtil.classNames(
        'lyrixi-audioplayer-panel-transcript',
        disabled ? 'lyrixi-disabled' : ''
      )}
    >
      <List
        divider={null}
        list={transcript.map((item): ListItem => ({ ...item }))}
        formatViewItem={(item) => {
          const startTime = typeof item.startTime === 'number' ? item.startTime : 0
          const endTime = typeof item.endTime === 'number' ? item.endTime : startTime
          const content = typeof item.content === 'string' ? item.content : ''
          const active = isActive(currentTime, startTime, endTime)
          return {
            title: `${item.name ?? ''} ${DateUtil.formatDuration(startTime)}`,
            description: content,
            className: DOMUtil.classNames(active ? 'lyrixi-active' : '')
          }
        }}
        onChange={handleChange}
      />
    </div>
  )
}
