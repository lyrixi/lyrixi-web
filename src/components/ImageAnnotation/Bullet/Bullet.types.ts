import type { PointerEvent } from 'react'

import type { ImageAnnotationPoint } from '../types/ImageAnnotation.common.types'

export interface BulletProps {
  point: ImageAnnotationPoint
  index: number
  polygon: ImageAnnotationPoint[]
  onPointerDown?: (e: PointerEvent<SVGCircleElement>, index: number) => void
  onPointerMove?: (e: PointerEvent<SVGCircleElement>) => void
  onPointerUp?: (e: PointerEvent<SVGCircleElement>) => void
}
