/**
 * 创建子弹组元素
 * @param svg
 * @returns
 */
function createBulletGroupElement(svg: SVGSVGElement): SVGElement {
  const bulletGroupElement = document.createElementNS('http://www.w3.org/2000/svg', 'g')
  svg.appendChild(bulletGroupElement)
  return bulletGroupElement
}

export default createBulletGroupElement
