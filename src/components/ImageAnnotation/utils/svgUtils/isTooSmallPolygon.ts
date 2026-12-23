import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'

const MIN_POLYGON_PX = 10

function isTooSmallPolygon(points: ImageAnnotationPoint[]): boolean {
  if (points.length === 0) {
    return true
  }
  const xs = points.map((point) => point[0])
  const ys = points.map((point) => point[1])
  const width = Math.max(...xs) - Math.min(...xs)
  const height = Math.max(...ys) - Math.min(...ys)
  return width < MIN_POLYGON_PX || height < MIN_POLYGON_PX
}

export default isTooSmallPolygon
