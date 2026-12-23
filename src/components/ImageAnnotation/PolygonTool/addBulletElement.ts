/**
 * 添加子弹元素
 * @param bulletGroupElement 子弹组元素
 * @param point 子弹点
 * @param isFirst 是否是第一个子弹
 * @returns
 */
import type { ImageAnnotationPoint } from '../types'

function addBulletElement(
  bulletGroupElement: SVGElement,
  point: ImageAnnotationPoint,
  isFirst?: boolean
): void {
  const bulletElement = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  bulletElement.classList.add('lyrixi-imageannotation-svg-bullet')
  bulletElement.setAttribute('cx', point[0].toString())
  bulletElement.setAttribute('cy', point[1].toString())
  bulletElement.setAttribute('r', '8')
  if (isFirst) {
    bulletElement.classList.add('lyrixi-imageannotation-svg-bullet-start')
  }
  bulletGroupElement.appendChild(bulletElement)
}

export default addBulletElement
