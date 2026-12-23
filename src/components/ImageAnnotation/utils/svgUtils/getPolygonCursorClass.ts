import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'

const resizeCursorClassNames = {
  topLeft: 'lyrixi-cursor-resize-top-left',
  topCenter: 'lyrixi-cursor-resize-top-center',
  topRight: 'lyrixi-cursor-resize-top-right',
  middleLeft: 'lyrixi-cursor-resize-middle-left',
  middleRight: 'lyrixi-cursor-resize-middle-right',
  bottomLeft: 'lyrixi-cursor-resize-bottom-left',
  bottomCenter: 'lyrixi-cursor-resize-bottom-center',
  bottomRight: 'lyrixi-cursor-resize-bottom-right'
} as const

type ResizeCursorPosition = keyof typeof resizeCursorClassNames

/** row: top → bottom，col: left → right */
const CURSOR_GRID: ResizeCursorPosition[][] = [
  ['topLeft', 'topCenter', 'topRight'],
  ['middleLeft', 'middleLeft', 'middleRight'],
  ['bottomLeft', 'bottomCenter', 'bottomRight']
]

const ANGLE_SECTOR_CURSOR_POSITIONS: ResizeCursorPosition[] = [
  'middleRight',
  'bottomRight',
  'bottomCenter',
  'bottomLeft',
  'middleLeft',
  'topLeft',
  'topCenter',
  'topRight'
]

function getBandIndex(value: number, min: number, max: number): number {
  const span = max - min
  if (span <= 0) {
    return 1
  }
  const ratio = (value - min) / span
  if (ratio <= 1 / 3) {
    return 0
  }
  if (ratio >= 2 / 3) {
    return 2
  }
  return 1
}

function getPolygonBounds(polygon: ImageAnnotationPoint[]) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const [x, y] of polygon) {
    minX = Math.min(minX, x)
    minY = Math.min(minY, y)
    maxX = Math.max(maxX, x)
    maxY = Math.max(maxY, y)
  }
  return { minX, minY, maxX, maxY }
}

function getCursorByAngle(
  point: ImageAnnotationPoint,
  bounds: ReturnType<typeof getPolygonBounds>
): ResizeCursorPosition {
  const centerX = (bounds.minX + bounds.maxX) / 2
  const centerY = (bounds.minY + bounds.maxY) / 2
  const angle = Math.atan2(point[1] - centerY, point[0] - centerX)
  const normalized = angle < 0 ? angle + 2 * Math.PI : angle
  const sectorIndex = Math.floor(((normalized + Math.PI / 8) % (2 * Math.PI)) / (Math.PI / 4)) % 8
  return ANGLE_SECTOR_CURSOR_POSITIONS[sectorIndex]
}

function getResizeCursorPosition(
  point: ImageAnnotationPoint,
  bounds: ReturnType<typeof getPolygonBounds>
): ResizeCursorPosition {
  const col = getBandIndex(point[0], bounds.minX, bounds.maxX)
  const row = getBandIndex(point[1], bounds.minY, bounds.maxY)
  if (row === 1 && col === 1) {
    return getCursorByAngle(point, bounds)
  }
  return CURSOR_GRID[row][col]
}

/**
 * 按顶点在多边形包围盒中的位置解析缩放光标类（适用任意边数）
 */
function getPolygonCursorClass(
  polygon: ImageAnnotationPoint[],
  vertexIndex: number
): (typeof resizeCursorClassNames)[ResizeCursorPosition] {
  const point = polygon[vertexIndex]
  if (!point || polygon.length === 0) {
    return resizeCursorClassNames.topLeft
  }
  return resizeCursorClassNames[getResizeCursorPosition(point, getPolygonBounds(polygon))]
}

export default getPolygonCursorClass
