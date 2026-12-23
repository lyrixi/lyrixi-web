function getDisplaySize(
  container: HTMLElement,
  naturalWidth: number,
  naturalHeight: number
): {
  width: number
  height: number
  scale: number
} {
  const containerWidth =
    container.clientWidth ||
    (container.style.width ? Number(container.style.width.replace(/px/, '')) : 0)
  const containerHeight =
    container.clientHeight ||
    (container.style.height ? Number(container.style.height.replace(/px/, '')) : 0)

  const widthScale = containerWidth / naturalWidth
  const heightScale = containerHeight / naturalHeight
  const scale = widthScale < heightScale ? widthScale : heightScale

  return {
    width: naturalWidth * scale,
    height: naturalHeight * scale,
    scale
  }
}

export default getDisplaySize
