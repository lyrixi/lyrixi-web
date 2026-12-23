import type { CSSProperties, ReactNode } from 'react'

export interface AudioButtonRef {
  element: HTMLDivElement | null
}

export interface AudioButtonProps {
  // Status
  disabled?: boolean
  // Style
  style?: CSSProperties
  className?: string
  // Elements
  uploadingRender?: (options: { uploadingType: string }) => ReactNode
}
