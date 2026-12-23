import type { MapNearbyTabItem, QueryNearbyResult } from '../../../types'
// 内库使用-start
import type { MapPoint } from '../../../../../types/Map.types'
// 内库使用-end
export interface MapNearbyControlMainProps {
  // Value & Display Value
  tab: MapNearbyTabItem
  value?: MapPoint
  radius?: number
  // Events
  onChange?: (item: Record<string, unknown>) => void
  onSuccess?: (result: QueryNearbyResult) => void
  onError?: (result: QueryNearbyResult) => void
}
