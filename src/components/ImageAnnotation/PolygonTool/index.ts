import type { PolygonToolParams } from './PolygonTool.types'
import getSvgTouchPoint from '../utils/svgUtils/getSvgTouchPoint'
import getTouchTargetType from '../utils/svgUtils/getTouchTargetType'
import isTooSmallPolygon from '../utils/svgUtils/isTooSmallPolygon'
import addBulletElement from './addBulletElement'
import closeBulletPolygon from './closeBulletPolygon'
import createBulletGroupElement from './createBulletGroupElement'
import updatePolylineElement from '../utils/svgUtils/updatePolylineElement'

// 内库使用-start
import LocaleUtil from '../../../utils/LocaleUtil'
import Toast from '../../Toast'
// 内库使用-end

const locale = LocaleUtil.locale

class PolygonTool {
  private svg: SVGSVGElement | null = null
  private bulletGroupElement: SVGElement | null = null
  private polylineElement: SVGPolylineElement | null = null
  private touchTargetType: 'bullet' | 'polygon' | '' = ''

  constructor(private params: PolygonToolParams) {}

  attach() {
    this.svg = this.params.svgRef.current
    if (!this.svg) {
      return
    }
    this.detach()
    this.svg.addEventListener('pointerdown', this.handlePointerDown)
    this.svg.addEventListener('pointerup', this.handlePointerUp)
    this.svg.addEventListener('pointercancel', this.handlePointerUp)
  }

  detach() {
    this.svg = this.params.svgRef.current
    if (!this.svg) {
      return
    }
    this.svg.removeEventListener('pointerdown', this.handlePointerDown)
    this.svg.removeEventListener('pointerup', this.handlePointerUp)
    this.svg.removeEventListener('pointercancel', this.handlePointerUp)
    this.clearDrawing()
  }

  private handlePointerDown = (e: PointerEvent) => {
    this.touchTargetType = getTouchTargetType(e.target)
  }

  private handlePointerUp = (e: PointerEvent) => {
    if (!this.svg) {
      return
    }

    const target = e.target
    const touchTargetType = this.touchTargetType
    this.touchTargetType = ''

    if (target instanceof Element && target.closest('.lyrixi-imageannotation-editing-item')) {
      return
    }

    if (touchTargetType === 'polygon') {
      return
    }

    const point = getSvgTouchPoint(this.svg, e)
    if (!point) {
      return
    }

    if (touchTargetType === 'bullet' && this.bulletGroupElement) {
      if (
        target instanceof SVGElement &&
        target.classList.contains('lyrixi-imageannotation-svg-bullet-start')
      ) {
        const bullets = this.bulletGroupElement.querySelectorAll(
          '.lyrixi-imageannotation-svg-bullet'
        )
        if (bullets.length < 3) {
          Toast.open({
            content: String(locale('至少需要 3 个点才能闭合多边形'))
          })
          return
        }

        const polygon = closeBulletPolygon(this.bulletGroupElement)
        if (polygon.length < 3 || isTooSmallPolygon(polygon)) {
          this.clearDrawing()
          return
        }

        this.clearDrawing()
        this.params.onAdd(polygon)
      }
      return
    }

    if (touchTargetType !== '') {
      return
    }

    if (this.bulletGroupElement) {
      addBulletElement(this.bulletGroupElement, point)
      this.syncPolylineFromBullets()
      return
    }

    if (this.params.onBeforeAdd?.() === false) {
      this.params.onBlur?.()
      return
    }

    this.bulletGroupElement = createBulletGroupElement(this.svg)
    addBulletElement(this.bulletGroupElement, point, true)
  }

  private syncPolylineFromBullets() {
    if (!this.svg || !this.bulletGroupElement) {
      return
    }

    const polygon = closeBulletPolygon(this.bulletGroupElement)
    if (polygon.length < 2) {
      return
    }

    if (!this.polylineElement) {
      this.polylineElement = document.createElementNS('http://www.w3.org/2000/svg', 'polyline')
      this.polylineElement.classList.add('lyrixi-imageannotation-svg-polyline')
      this.svg.insertBefore(this.polylineElement, this.bulletGroupElement)
    }

    updatePolylineElement(this.polylineElement, polygon)
  }

  private clearDrawing() {
    if (this.polylineElement?.parentNode) {
      this.polylineElement.parentNode.removeChild(this.polylineElement)
    }
    if (this.bulletGroupElement?.parentNode) {
      this.bulletGroupElement.parentNode.removeChild(this.bulletGroupElement)
    }
    this.polylineElement = null
    this.bulletGroupElement = null
  }
}

export default PolygonTool
