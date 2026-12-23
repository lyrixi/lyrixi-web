// 内库使用-start
import type { MapPoint } from '../../../types/Map.types'
// 内库使用-end

import type { MapPointCheckHandler } from './Map.common.types'

export interface MapCirclesRef {}

export interface MapCirclesProps {
  // Value & Display Value
  id?: string
  points?: MapPoint[]
  color?: string
  radius?: number
  // Events
  onCheck?: MapPointCheckHandler
}
