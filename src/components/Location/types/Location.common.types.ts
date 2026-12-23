// 内库使用-start
import type { MapPointType } from '../../../types/Map.types'
// 内库使用-end

export interface LocationValue {
  latitude?: number | string
  longitude?: number | string
  type?: MapPointType
  address?: string
  value?: string
  nearbyVisible?: boolean
  [key: string]: unknown
}
