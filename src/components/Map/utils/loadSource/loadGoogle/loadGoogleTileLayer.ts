import type { L } from '../../../Map.leaflet.types'

// 加载google地图leaflet插件
function loadGoogleTileLayer() {
  const layers = {
    roadmap: 'https://www.google.cn/maps/vt?lyrs=m@189&gl=cn&x={x}&y={y}&z={z}&scale=2',
    satellite: 'https://www.google.cn/maps/vt?lyrs=y&gl=cn&x={x}&y={y}&z={z}&scale=2'
  }
  const Leaf = window.L!
  Leaf.tileLayer.createMapLayer = function () {
    return Leaf.tileLayer(layers.roadmap) as L.TileLayer
  }

  // maxBounds
  let southWest = Leaf.latLng(-85.05112878, -Infinity)
  let northEast = Leaf.latLng(85.05112878, Infinity)
  const maxBounds = Leaf.latLngBounds(southWest, northEast)

  // maxZoom, minZoom
  Leaf.tileLayer.createMapLayer.config = {
    maxBounds,
    maxZoom: 18,
    minZoom: 1
  }

  Leaf.tileLayer.createMapLayer.layers = layers
}

export default loadGoogleTileLayer
