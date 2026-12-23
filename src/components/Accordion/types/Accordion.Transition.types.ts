import type { ReactNode } from 'react'

export interface AccordionTransitionProps {
  // Value & Display Value
  collapsedHeight?: number
  // Status
  open: boolean
  animated?: boolean
  // Elements
  children?: ReactNode
}
