import React, { useEffect, useRef } from 'react'

import Wave from './Wave'

import type { AudioRecorderPanelProps } from '../AudioRecorder.Main.Panel.types'
import type { TranscriptItem } from '../../../../../types/File.types'
import type { ListItem } from './../../../../List'

// 内库使用-start
import DateUtil from './../../../../../utils/DateUtil'
import LocaleUtil from './../../../../../utils/LocaleUtil'
import Text from './../../../../Text'
import List from './../../../../List'
// 内库使用-end

/* 测试使用-start
import { DateUtil, LocaleUtil } from 'lyrixi-web'
测试使用-end */

type TranscriptProps = {
  // Status
  status?: AudioRecorderPanelProps['status']
  // Value & Display Value
  volume?: number
  transcript?: TranscriptItem[]
}

function getStatusText(status: NonNullable<AudioRecorderPanelProps['status']>) {
  const locale = LocaleUtil.locale
  if (status === 'recording') {
    return locale('正在识别...', 'lyrixi_d708fad8880eed454750c25c47abd68e')
  }
  if (status === 'paused') {
    return locale('已暂停', 'lyrixi_a2d930fd0381b8f032665123375a96e7')
  }
  return locale('已停止', 'lyrixi_829778546a26fce605e5526588d64e04')
}

export default function Transcript({
  status = 'idle',
  volume = 0,
  transcript = []
}: TranscriptProps) {
  const contentRef = useRef<HTMLDivElement>(null)

  // 内容默认滚动到最底部
  useEffect(() => {
    const contentElement = contentRef.current
    if (!contentElement) {
      return
    }
    contentElement.scrollTop = contentElement.scrollHeight
  }, [transcript])

  return (
    <>
      <Wave status={status} level={volume} />
      <div ref={contentRef} className="lyrixi-audiorecorder-panel-transcript-content">
        <List
          divider={null}
          list={transcript.map((item): ListItem => ({ ...item }))}
          formatViewItem={(item) => {
            const startTime = typeof item.startTime === 'number' ? item.startTime : 0
            const content = typeof item.content === 'string' ? item.content : ''
            return {
              title: `${item.name ?? ''} ${DateUtil.formatDuration(startTime)}`,
              description: content
            }
          }}
        />

        <Text color="tertiary" fontSize="m">
          {getStatusText(status)}
        </Text>
      </div>
    </>
  )
}
