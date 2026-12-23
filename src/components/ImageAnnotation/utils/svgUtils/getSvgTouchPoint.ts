import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'

/**
 * 获取点在 SVG 中的坐标
 * @param svg
 * @param e
 * @returns ImageAnnotationPoint | null
 */
function getSvgTouchPoint(svg: SVGSVGElement, e: PointerEvent): ImageAnnotationPoint | null {
  const point = svg.createSVGPoint()
  point.x = e.clientX
  point.y = e.clientY
  const matrix = svg.getScreenCTM()
  if (!matrix) {
    return null
  }
  const mapped = point.matrixTransform(matrix.inverse())
  return [mapped.x, mapped.y]
}

export default getSvgTouchPoint
