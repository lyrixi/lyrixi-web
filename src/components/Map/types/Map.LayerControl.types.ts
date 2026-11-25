import type { CSSProperties } from 'react'

import type { MapLayerType } from './Map.MapContainer.types'

export interface MapLayerControlProps {
  // Value & Display Value
  id?: string
  // Style
  style?: CSSProperties
  className?: string
  // Events
  onChange?: (value: MapLayerType) => void
}

export interface MapLayerControlRef {
  element: HTMLDivElement | null
}
