import React, { useRef } from 'react'
import type { PointerEvent } from 'react'

import type { ImageAnnotationPoint } from '../../types/ImageAnnotation.common.types'
import type { EditingItemProps } from '../EditingItem.types'
import Bullet from '../../Bullet'
import getSvgTouchPoint from '../../utils/svgUtils/getSvgTouchPoint'
import movePolygon from '../../utils/svgUtils/movePolygon'
import polygonToSvgPoints from '../../utils/svgUtils/polygonToSvgPoints'

// 内库使用-start
import DOMUtil from './../../../../utils/DOMUtil'
// 内库使用-end

type PolygonTouchTargetType = 'bullet' | 'polygon' | ''

function EditingItemPolygon({ item, onPolygonChange }: EditingItemProps) {
  const { polygon } = item

  const touchesRef = useRef<{
    touchTargetType: PolygonTouchTargetType
    startPoint: ImageAnnotationPoint | null
    startPolygon: ImageAnnotationPoint[] | null
    bulletIndex: number
  }>({
    touchTargetType: '',
    startPoint: null,
    startPolygon: null,
    bulletIndex: -1
  })

  if (polygon.length < 3) {
    return null
  }

  const clearTouches = () => {
    touchesRef.current = {
      touchTargetType: '',
      startPoint: null,
      startPolygon: null,
      bulletIndex: -1
    }
  }

  const getSvgPoint = (e: PointerEvent<SVGElement>) => {
    const svg = e.currentTarget.ownerSVGElement
    if (!svg) {
      return null
    }
    return getSvgTouchPoint(svg, e.nativeEvent)
  }

  const handlePointerMove = (e: PointerEvent<SVGElement>) => {
    const touches = touchesRef.current
    if (!touches.touchTargetType || !touches.startPoint) {
      return
    }

    const movePoint = getSvgPoint(e)
    if (!movePoint) {
      return
    }

    let nextPolygon: ImageAnnotationPoint[] | null = null

    if (touches.touchTargetType === 'bullet' && touches.startPolygon) {
      nextPolygon = touches.startPolygon.map((point, index) =>
        index === touches.bulletIndex ? movePoint : point
      )
    } else if (touches.touchTargetType === 'polygon' && touches.startPolygon) {
      const diffPoint: ImageAnnotationPoint = [
        movePoint[0] - touches.startPoint[0],
        movePoint[1] - touches.startPoint[1]
      ]
      nextPolygon = movePolygon(touches.startPolygon, diffPoint)
    }

    if (nextPolygon) {
      onPolygonChange?.(nextPolygon)
    }
  }

  const handlePointerUp = (e: PointerEvent<SVGElement>) => {
    if (!touchesRef.current.touchTargetType) {
      return
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    clearTouches()
  }

  const handleBulletPointerDown = (e: PointerEvent<SVGCircleElement>, index: number) => {
    e.stopPropagation()
    const point = getSvgPoint(e)
    if (!point) {
      return
    }

    touchesRef.current = {
      touchTargetType: 'bullet',
      startPoint: point,
      startPolygon: polygon.map(([x, y]) => [x, y] as ImageAnnotationPoint),
      bulletIndex: index
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePolygonPointerDown = (e: PointerEvent<SVGPolygonElement>) => {
    e.stopPropagation()
    const point = getSvgPoint(e)
    if (!point) {
      return
    }

    touchesRef.current = {
      touchTargetType: 'polygon',
      startPoint: point,
      startPolygon: polygon.map(([x, y]) => [x, y] as ImageAnnotationPoint),
      bulletIndex: -1
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  return (
    <g className="lyrixi-imageannotation-editing-item">
      <polygon
        points={polygonToSvgPoints(polygon)}
        className={DOMUtil.classNames(
          'lyrixi-imageannotation-svg-polygon',
          'lyrixi-editing',
          item.className
        )}
        style={item.style}
        onPointerDown={handlePolygonPointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
      {polygon.map((point, index) => (
        <Bullet
          key={index}
          point={point}
          index={index}
          polygon={polygon}
          onPointerDown={handleBulletPointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />
      ))}
    </g>
  )
}

export default EditingItemPolygon
