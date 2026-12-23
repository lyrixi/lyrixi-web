import type { RectToolParams } from './RectTool.types'
import type { ImageAnnotationPoint } from '../types/ImageAnnotation.common.types'
import getSvgTouchPoint from '../utils/svgUtils/getSvgTouchPoint'
import getTouchTargetType from '../utils/svgUtils/getTouchTargetType'
import isTooSmallPolygon from '../utils/svgUtils/isTooSmallPolygon'
import updatePolygonElement from '../utils/svgUtils/updatePolygonElement'

import getRect from './getRect'

class RectTool {
  private svg: SVGSVGElement | null = null
  private previewElement: SVGPolygonElement | null = null
  private startPoint: ImageAnnotationPoint | null = null

  constructor(private params: RectToolParams) {}

  attach() {
    this.svg = this.params.svgRef.current
    if (!this.svg) {
      return
    }
    this.detach()
    this.svg.addEventListener('pointerdown', this.handlePointerDown)
    this.svg.addEventListener('pointermove', this.handlePointerMove)
    this.svg.addEventListener('pointerup', this.handlePointerUp)
    this.svg.addEventListener('pointercancel', this.handlePointerUp)
  }

  detach() {
    this.svg = this.params.svgRef.current
    if (!this.svg) {
      return
    }
    this.svg.removeEventListener('pointerdown', this.handlePointerDown)
    this.svg.removeEventListener('pointermove', this.handlePointerMove)
    this.svg.removeEventListener('pointerup', this.handlePointerUp)
    this.svg.removeEventListener('pointercancel', this.handlePointerUp)
    this.clearDraw()
  }

  private handlePointerDown = (e: PointerEvent) => {
    if (!this.svg) {
      return
    }

    const touchTargetType = getTouchTargetType(e.target)
    if (touchTargetType !== '') {
      return
    }

    if (this.params.onBeforeAdd?.() === false) {
      return
    }

    const point = getSvgTouchPoint(this.svg, e)
    if (!point) {
      return
    }

    this.startPoint = point
    this.previewElement = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')
    this.previewElement.classList.add('lyrixi-imageannotation-svg-polygon', 'lyrixi-editing')
    this.svg.appendChild(this.previewElement)
  }

  private handlePointerMove = (e: PointerEvent) => {
    if (!this.svg || !this.previewElement || !this.startPoint) {
      return
    }

    const movePoint = getSvgTouchPoint(this.svg, e)
    if (!movePoint) {
      return
    }

    const polygon = getRect(this.startPoint, movePoint)
    updatePolygonElement(this.previewElement, polygon)
  }

  private handlePointerUp = (e: PointerEvent) => {
    if (!this.svg) {
      return
    }

    if (this.previewElement && this.startPoint) {
      const polygon = getRect(this.startPoint, getSvgTouchPoint(this.svg, e) ?? this.startPoint)

      if (!isTooSmallPolygon(polygon)) {
        this.removePreviewElement()
        this.params.onAdd(polygon)
      }

      this.clearDraw()
      return
    }

    const target = e.target
    if (target instanceof Element && target.closest('.lyrixi-imageannotation-editing-item')) {
      return
    }
    if (getTouchTargetType(target) !== '') {
      return
    }

    this.params.onBlur?.()
  }

  private removePreviewElement() {
    if (this.previewElement?.parentNode) {
      this.previewElement.parentNode.removeChild(this.previewElement)
    }
    this.previewElement = null
  }

  private clearDraw() {
    this.removePreviewElement()
    this.startPoint = null
  }
}

export default RectTool
