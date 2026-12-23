export type MapPointType = 'wgs84' | 'gcj02' | 'bd09'

// 地图通用坐标点（与 createLeafletMap / panTo / Marker 等一致）
export interface MapPoint {
  // 业务自定义点 id
  id?: string | number
  latitude?: number
  longitude?: number
  type?: MapPointType
  address?: string
  name?: string
  // 定位时返回的精度
  accuracy?: number
  [key: string]: unknown
}
