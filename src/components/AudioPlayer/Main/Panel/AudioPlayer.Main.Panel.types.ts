import type { CSSProperties } from 'react'

import type { TranscriptItem } from '../../../../types/File.types'
import type { AudioPlayerStatus } from '../../../../utils/AudioPlayerUtil'

export interface AudioPlayerPanelProps {
  // Value & Display Value
  title?: string
  currentTime?: number
  duration?: number
  rate?: number
  volumes?: number[]
  transcript?: TranscriptItem[]
  // Status
  status?: AudioPlayerStatus
  // Style
  style?: CSSProperties
  className?: string
  // Events
  onClose?: () => void
  onDelete?: () => void
  onRename?: (newTitle: string) => void
  onPlay?: () => void
  onPause?: () => void
  onSeek?: (time: number) => void
  onSeekBack?: () => void
  onSeekForward?: () => void
  onRateChange?: () => void
}

export interface AudioPlayerPanelRef {
  element: HTMLDivElement | null
}
