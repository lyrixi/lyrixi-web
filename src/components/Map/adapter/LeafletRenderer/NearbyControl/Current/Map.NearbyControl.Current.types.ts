// 内库使用-start
import type { MapPoint } from '../../../../../../types/Map.types'
// 内库使用-end

export interface MapNearbyControlCurrentProps {
  // Value & Display Value
  value?: MapPoint
  // Status
  readOnly?: boolean
  // Events
  onChange?: (item: unknown) => void
}
