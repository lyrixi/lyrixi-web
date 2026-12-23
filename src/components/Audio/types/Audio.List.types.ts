import type { CSSProperties, ReactNode } from 'react'

import type { FileItem } from '../../../types/File.types'

export interface AudioListProps {
  // Value & Display Value
  id?: string
  list?: FileItem[]
  // Status
  allowClear?: boolean | ((item: FileItem) => boolean)
  reUpload?: boolean
  // Style
  itemStyle?: CSSProperties
  itemClassName?: string
  // Elements
  uploadingRender?: (options: { uploadingType: string }) => ReactNode
  // Events
  onChange?: (list: FileItem[], options: { action: string }) => void
  onReUpload?: (item: FileItem, options: { index: number }) => void
  onPreview?: (item: FileItem, options: { index: number }) => unknown
}
