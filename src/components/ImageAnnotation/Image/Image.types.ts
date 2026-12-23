import type { CSSProperties, ReactNode } from 'react'

export interface ImageSize {
  width: number
  height: number
}

export interface ImageLoadOptions {
  displaySize: ImageSize
  naturalSize: ImageSize
  scale: number
}

export interface ImageProps {
  // Value & Display Value
  id?: string
  src?: string
  wrapperId?: string
  // Style
  style?: CSSProperties
  className?: string
  // Elements
  children?: ReactNode
  // Events
  onLoad?: (options: ImageLoadOptions) => void
}
