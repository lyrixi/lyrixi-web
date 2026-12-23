import type { CSSProperties } from 'react'

export interface AudioRecorderFloatProps {
  // Value & Display Value
  currentTime?: number
  // Style
  animated?: boolean
  style?: CSSProperties
  className?: string
  // Events
  onExpand?: () => void
  onStop?: () => void
}

export interface AudioRecorderFloatRef {
  element: HTMLDivElement | null
}
