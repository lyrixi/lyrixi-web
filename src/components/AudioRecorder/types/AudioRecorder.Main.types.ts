import type { CSSProperties } from 'react'

import type { AudioRecorderResult, SpeechRecognizer } from '../../../utils/AudioRecorderUtil'

// 内库使用-start
import type { ErrorResult, TranscriptItem } from '../../../types'
// 内库使用-end

export type AudioRecorderCreateSpeechRecognizerFn = (options: {
  /** 内部固定为 list，业务侧勿再传其它值 */
  resultType: 'list'
  onChange: (result: unknown) => void
  onComplete: (result: unknown) => void
  onError: (error: unknown) => void
}) => SpeechRecognizer

export interface AudioRecorderMainProps {
  // Value & Display Value
  title?: string
  mimeType?: string
  /** 录音最大时长（毫秒）。到达后弹窗提示，确认后触发停止并回传结果 */
  maxDuration?: number
  // Style
  style?: CSSProperties
  className?: string
  // Elements
  createSpeechRecognizer?: AudioRecorderCreateSpeechRecognizerFn
  // Events
  onComplete?: (result: AudioRecorderResult, options?: { transcript?: TranscriptItem[] }) => void
  onCancel?: () => void
  onError?: (error: ErrorResult) => void
  onClose?: () => void
  onExpand?: () => void
  onCollapse?: () => void
}

export interface AudioRecorderMainRef {
  element: HTMLDivElement | null
  collapse: () => void
  expand: () => void
  stop: () => Promise<void>
}
