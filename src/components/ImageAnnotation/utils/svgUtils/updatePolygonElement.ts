import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'
import polygonToSvgPoints from './polygonToSvgPoints'

function updatePolygonElement(
  polygonElement: SVGPolygonElement,
  points: ImageAnnotationPoint[]
): void {
  polygonElement.setAttribute('points', polygonToSvgPoints(points))
}

export default updatePolygonElement
