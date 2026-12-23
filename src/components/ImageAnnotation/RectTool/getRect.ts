import type { ImageAnnotationPoint } from '../types/ImageAnnotation.common.types'

/**
 * 根据起始点和结束点获取矩形点集
 * @param start 起始点
 * @param end 结束点
 * @returns 矩形点集[[x1,y1], [x2,y2], [x3,y3], [x4,y4]]
 */
function getRect(
  startPoint: ImageAnnotationPoint,
  endPoint: ImageAnnotationPoint
): ImageAnnotationPoint[] {
  return [
    [Math.min(startPoint[0], endPoint[0]), Math.min(startPoint[1], endPoint[1])],
    [Math.max(startPoint[0], endPoint[0]), Math.min(startPoint[1], endPoint[1])],
    [Math.max(startPoint[0], endPoint[0]), Math.max(startPoint[1], endPoint[1])],
    [Math.min(startPoint[0], endPoint[0]), Math.max(startPoint[1], endPoint[1])]
  ]
}

export default getRect
