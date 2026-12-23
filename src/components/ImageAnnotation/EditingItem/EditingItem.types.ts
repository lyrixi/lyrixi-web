import type { ImageAnnotationItem } from '../types/ImageAnnotation.common.types'
import type { ImageAnnotationProps } from '../types/ImageAnnotation.types'

export interface EditingItemProps {
  type?: ImageAnnotationProps['editable']
  item: ImageAnnotationItem
  onPolygonChange?: (polygon: ImageAnnotationItem['polygon']) => void
}
