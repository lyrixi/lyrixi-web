import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'
import polygonToSvgPoints from './polygonToSvgPoints'

/**
 * 更新折线点集（未闭合绘制阶段）
 */
function updatePolylineElement(
  polylineElement: SVGPolylineElement,
  points: ImageAnnotationPoint[]
): void {
  polylineElement.setAttribute('points', polygonToSvgPoints(points))
}

export default updatePolylineElement
