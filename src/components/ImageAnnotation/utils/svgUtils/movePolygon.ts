import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'

function movePolygon(
  polygon: ImageAnnotationPoint[],
  diffPoint: ImageAnnotationPoint
): ImageAnnotationPoint[] {
  const [dx, dy] = diffPoint
  return polygon.map(([x, y]) => [x + dx, y + dy])
}

export default movePolygon
