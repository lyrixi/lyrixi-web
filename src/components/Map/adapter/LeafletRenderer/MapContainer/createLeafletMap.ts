import type { L } from '../../../Map.leaflet.types'
import pointsToMapPoints from './../../../utils/pointsToMapPoints'

import type { CreateLeafletMapParams } from './createMap.types'
// 内库使用-start
import type { MapPoint } from '../../../../../types/Map.types'
// 内库使用-end

// 内库使用-start
import GeoUtil from './../../../../../utils/GeoUtil'
// 内库使用-end

function createLeafletMap(
  container: HTMLElement | null,
  params: CreateLeafletMapParams
): L.Map | Promise<L.Map> | null {
  const { center, minZoom, maxZoom, zoom } = params
  if (!window.L || !window.L?.tileLayer?.createMapLayer) {
    return null
  }

  const tileLayerEx = window.L.tileLayer as typeof window.L.tileLayer & {
    createMapLayer?: (() => L.TileLayer) & { config?: Record<string, unknown> }
  }

  let centerPoint: [number, number] | [] = []
  if (center && !Array.isArray(center) && GeoUtil.isPoint(center)) {
    const fitted = pointsToMapPoints(center as MapPoint) as MapPoint | null
    if (GeoUtil.isPoint(fitted)) {
      centerPoint = [fitted.latitude as number, fitted.longitude as number]
    }
  }

  const config: Record<string, unknown> = {
    attributionControl: false,
    zoomControl: false,
    center: centerPoint,
    ...(tileLayerEx.createMapLayer?.config || {}),
    maxZoom: maxZoom || (tileLayerEx.createMapLayer?.config?.maxZoom as number | undefined) || 18,
    minZoom: minZoom || (tileLayerEx.createMapLayer?.config?.minZoom as number | undefined) || 3,
    zoom: zoom || (tileLayerEx.createMapLayer?.config?.zoom as number | undefined) || 13
  }

  const map = window.L.map(container as HTMLElement, config as L.MapOptions)

  if (!tileLayerEx.createMapLayer) {
    return map
  }

  const tileLayer = tileLayerEx.createMapLayer()
  tileLayer.addTo(map)

  map.mapLayer = tileLayer
  return new Promise<L.Map>((resolve) => {
    tileLayer.on('load', function () {
      resolve(map)
    })
  })
}

export default createLeafletMap
