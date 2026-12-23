/**
 * 闭合子弹多边形
 * @param bulletGroupElement 子弹组元素
 * @returns 闭合后的多边形
 */
import type { ImageAnnotationPoint } from '../types'

function closeBulletPolygon(bulletGroupElement: SVGElement): ImageAnnotationPoint[] {
  const bullets = bulletGroupElement.querySelectorAll('.lyrixi-imageannotation-svg-bullet')
  if (bullets.length < 3) {
    return []
  }
  const polygon: ImageAnnotationPoint[] = []
  for (const bullet of Array.from(bullets)) {
    const cx = bullet.getAttribute('cx')
    const cy = bullet.getAttribute('cy')
    if (cx === null || cy === null) {
      continue
    }
    polygon.push([Number(cx), Number(cy)])
  }
  return polygon
}

export default closeBulletPolygon
