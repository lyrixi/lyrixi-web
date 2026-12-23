// 内库使用-start
import type { MapPoint } from '../../../../../types/Map.types'
// 内库使用-end

export interface CreateCurrentMapParams {
  center?: MapPoint
}

export interface CreateLeafletMapParams {
  center?: MapPoint
  minZoom?: number
  maxZoom?: number
  zoom?: number
}
