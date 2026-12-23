import type { RefObject } from 'react'

import type { ImageAnnotationPoint } from '../types/ImageAnnotation.common.types'

export interface PolygonToolParams {
  svgRef: RefObject<SVGSVGElement | null>
  onBeforeAdd?: () => boolean
  onAdd: (polygon: ImageAnnotationPoint[]) => void
  onBlur?: () => void
}
