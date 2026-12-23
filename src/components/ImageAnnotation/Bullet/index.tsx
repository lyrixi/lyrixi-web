import React from 'react'

import type { BulletProps } from './Bullet.types'
import getPolygonCursorClass from '../utils/svgUtils/getPolygonCursorClass'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

const BULLET_RADIUS = 8

function Bullet({ point, index, polygon, onPointerDown, onPointerMove, onPointerUp }: BulletProps) {
  const cursorClass = getPolygonCursorClass(polygon, index)

  return (
    <circle
      cx={point[0]}
      cy={point[1]}
      r={BULLET_RADIUS}
      className={DOMUtil.classNames('lyrixi-imageannotation-svg-bullet', cursorClass)}
      onPointerDown={
        onPointerDown
          ? (e) => {
              onPointerDown(e, index)
            }
          : undefined
      }
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    />
  )
}

export default Bullet
