import type { CSSProperties, ReactNode, SyntheticEvent } from 'react'

import type { AudioRecorderMainProps } from '../../AudioRecorder/types'
import type { FileItem } from '../../../types/File.types'

export type AudioRecorderConfig = Pick<
  AudioRecorderMainProps,
  'title' | 'mimeType' | 'maxDuration' | 'createSpeechRecognizer'
>

export interface AudioProps {
  // Value & Display Value
  id?: string
  list?: FileItem[]
  maxCount?: number
  recorderConfig?: AudioRecorderConfig
  allowChoose?: boolean
  async?: boolean
  reUpload?: boolean
  uploadPlacement?: 'start' | 'end'
  // Status
  disabled?: boolean
  allowClear?: boolean | ((item: FileItem) => boolean)
  // Style
  style?: CSSProperties
  className?: string
  itemStyle?: CSSProperties
  itemClassName?: string
  // Elements
  children?: ReactNode
  chooseRender?: (options: { uploadingType: string }) => ReactNode
  uploadingRender?: (options: { uploadingType: string }) => ReactNode
  // Events
  onBeforeChoose?: (e: SyntheticEvent) => boolean | void | Promise<boolean | void>
  onChoose?: (list: FileItem[], options?: { action?: string }) => unknown
  onUpload?: (item: FileItem) => unknown
  onChange?: (list: FileItem[], options?: { action?: string }) => void
  onPreview?: (item: FileItem, options: { index: number }) => unknown
}

export interface AudioRef {
  element: HTMLDivElement | null
  updateStatus: () => void
  choose: () => void
  uploadList: (list?: FileItem[] | null, options?: { action?: string }) => Promise<FileItem[]>
  showLoading: (options?: { content?: string; index?: number }) => void
  hideLoading: (options?: { failIndexes?: number[] }) => void
}
