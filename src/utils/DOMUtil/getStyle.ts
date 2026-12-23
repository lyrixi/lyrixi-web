function getStyle(element: HTMLElement, styleKey: 'translateX' | 'translateY'): number | null
function getStyle(element: HTMLElement, styleKey: string): string
function getStyle(element: HTMLElement, styleKey: string): string | number | null {
  const styles = window.getComputedStyle(element)
  if (styleKey === 'translateX' || styleKey === 'translateY') {
    let transform = styles.transform
    if (!transform) return null

    // 生成矩阵对象
    const matrix = new WebKitCSSMatrix(styles.transform)

    const translateX = matrix.m41
    const translateY = matrix.m42

    if (styleKey === 'translateX') return translateX
    if (styleKey === 'translateY') return translateY
  }
  return styles.getPropertyValue(styleKey)
}

export default getStyle
