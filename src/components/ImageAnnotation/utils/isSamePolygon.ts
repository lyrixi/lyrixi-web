import type { ImageAnnotationPoint } from '../types'

/**
 * 判断两个多边形是否相同（顶点数量、顺序与坐标一一对应）
 */
function isSamePolygon(
  polygonA: ImageAnnotationPoint[],
  polygonB: ImageAnnotationPoint[]
): boolean {
  if (polygonA === polygonB) {
    return true
  }
  if (polygonA.length !== polygonB.length) {
    return false
  }
  for (let index = 0; index < polygonA.length; index++) {
    const pointA = polygonA[index]
    const pointB = polygonB[index]
    if (pointA[0] !== pointB[0] || pointA[1] !== pointB[1]) {
      return false
    }
  }
  return true
}

export default isSamePolygon
