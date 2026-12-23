import type { MouseEvent, ReactNode } from 'react'

import type { AudioRecorderConfig } from '../types/Audio.types'
import type { FileItem } from '../../../types/File.types'

export interface AudioChooseProps {
  // Value & Display Value
  recorderConfig?: AudioRecorderConfig
  // Status
  disabled?: boolean
  // Style
  className?: string
  // Elements
  chooseRender?: (options: { uploadingType: string }) => ReactNode
  uploadingRender?: (options: { uploadingType: string }) => ReactNode
  // Events
  onBeforeChoose?: (e: MouseEvent<HTMLDivElement>) => boolean | void | Promise<boolean | void>
  onChoose?: (list: FileItem[], options?: { action?: string }) => unknown
}

export interface AudioChooseRef {
  choose: () => void
}
