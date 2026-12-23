import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'

/**
 *
 * @param polygon 业务多边形点集[[x1,y1], [x2,y2], [x3,y3], [x4,y4]]
 * @returns SVG 点集字符串(x1,y1 x2,y2 x3,y3 x4,y4)
 */

function polygonToSvgPoints(polygon: ImageAnnotationPoint[]): string {
  return polygon.map((point) => point.join(',')).join(' ')
}

export default polygonToSvgPoints
