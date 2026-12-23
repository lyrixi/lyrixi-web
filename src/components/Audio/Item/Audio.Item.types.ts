import type { CSSProperties, ReactNode } from 'react'

import type { AudioListProps } from '../types/Audio.List.types'
import type { FileItem } from '../../../types/File.types'

export interface AudioItemProps {
  // Value & Display Value
  item: FileItem
  index: number
  // Status
  reUpload?: boolean
  // Style
  style?: CSSProperties
  className?: string
  // Elements
  uploadingRender?: (options: { uploadingType: string }) => ReactNode
  // Events
  onDelete: ((item: FileItem, options: { index: number }) => void) | null
  onReUpload?: (item: FileItem, options: { index: number }) => void
  onPreview?: AudioListProps['onPreview']
}
