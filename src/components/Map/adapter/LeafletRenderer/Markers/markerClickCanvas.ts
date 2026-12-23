import type { MapPointCheckHandler } from '../../../types'
import type { CanvasMarkerLayer } from './addMarkers.types'
// 内库使用-start
import type { MapPoint } from '../../../../../types/Map.types'
// 内库使用-end

// 点击canvas绘制的marker
function markerClickCanvas({
  layerGroup,
  onCheck
}: {
  layerGroup: CanvasMarkerLayer
  onCheck: MapPointCheckHandler
}): void {
  layerGroup.addOnClickListener((e: unknown, data: unknown) => {
    void e
    const dataArr = data as {
      data: { options?: { mapPoint?: MapPoint } }
    }[]
    const mapPoint = dataArr[0]?.data?.options?.mapPoint
    if (!mapPoint) return
    onCheck(mapPoint)
  })
}

export default markerClickCanvas
