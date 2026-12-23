import type { CSSProperties } from 'react'

import type { TranscriptItem } from '../../../types/File.types'

export interface AudioPlayerMainProps {
  // Value & Display Value
  title?: string
  source: string
  // 跨域无法读取 audioBuffer 时，可由后端直接给前端 channelData，用于获取音量波形
  channelData?: Float32Array
  transcript?: TranscriptItem[]
  // Style
  style?: CSSProperties
  className?: string
  // Events
  onClose?: () => void
  onDelete?: () => void
  onRename?: (newTitle: string) => void
  onError?: (error: unknown) => void
}

export interface AudioPlayerMainRef {
  element: HTMLDivElement | null
}
