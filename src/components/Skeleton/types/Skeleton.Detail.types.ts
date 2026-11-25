import type { CSSProperties } from 'react'

import type { SkeletonDividerType } from './Skeleton.Paragraph.types'

export interface SkeletonDetailProps {
  // Value & Display Value
  id?: string
  listLength?: number
  itemLength?: number
  // Status
  animated?: boolean
  safeArea?: boolean
  full?: boolean
  // Style
  className?: string
  style?: CSSProperties
  dividerType?: SkeletonDividerType
  animation?: string
}
