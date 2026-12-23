import type { CSSProperties } from 'react'

import type {
  ImageAnnotationChangeOptions,
  ImageAnnotationItem
} from './ImageAnnotation.common.types'

export interface ImageAnnotationRef {
  element: HTMLDivElement | null
  // 删除标注；传 deleteId 删指定项，否则删当前编辑态项；成功返回 true
  delete: (deleteId?: string) => boolean
}

export interface ImageAnnotationProps {
  // Value & Display Value
  id?: string
  src?: string
  list?: ImageAnnotationItem[]
  borderColor?: string
  // Status
  editable?: 'rect' | 'polygon'
  // Style
  style?: CSSProperties
  className?: string
  // Events
  onChange?: (list: ImageAnnotationItem[], options: ImageAnnotationChangeOptions) => void
}
