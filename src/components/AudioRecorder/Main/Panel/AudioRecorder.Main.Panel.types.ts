import type { CSSProperties } from 'react'

import type { TranscriptItem } from '../../../../types/File.types'
import type { AudioRecorderStatus } from './../../../../utils/AudioRecorderUtil'
import type { AudioRecorderViewType } from '../../types'

export interface AudioRecorderPanelProps {
  // Value & Display Value
  title?: string
  duration?: number
  maxDuration?: number
  volume?: number
  transcript?: TranscriptItem[]
  // Status
  viewType: AudioRecorderViewType
  status?: AudioRecorderStatus
  transcriptEnabled?: boolean
  // Style
  style?: CSSProperties
  className?: string
  // Events
  onCollapse?: () => void
  onCancel?: () => void
  onReset?: () => void
  onStop?: () => void
  onStart?: () => void
  onPause?: () => void
  onViewTypeChange?: (viewType: AudioRecorderViewType) => void
}

export interface AudioRecorderPanelRef {
  element: HTMLDivElement | null
}
