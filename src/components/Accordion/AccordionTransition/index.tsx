import React, { useEffect, useRef, useState } from 'react'

import type { AccordionTransitionProps } from '../types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil } from 'lyrixi-web'
测试使用-end */

// AccordionTransition组件
const AccordionTransition = ({
  // Value & Display Value
  open,
  children,
  collapsedHeight = 0,

  // Status
  animated = true
}: AccordionTransitionProps) => {
  const innerRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState(0)

  // 计算内容高度, 否则折叠高度collapsedHeight大于内容高度时会出现空白
  useEffect(() => {
    const innerElement = innerRef.current
    if (!innerElement || !collapsedHeight) {
      setContentHeight(0)
      return
    }

    const resizeObserver = new ResizeObserver(() => {
      setContentHeight(innerElement.clientHeight)
    })
    resizeObserver.observe(innerElement)

    return () => {
      resizeObserver.disconnect()
    }
  }, [children, collapsedHeight])

  // 折叠时最小高度样式
  let minHeightStyle: React.CSSProperties | undefined = undefined
  if (collapsedHeight && contentHeight) {
    if (contentHeight < collapsedHeight) {
      minHeightStyle = {
        minHeight: contentHeight
      }
    } else {
      minHeightStyle = {
        minHeight: collapsedHeight
      }
    }
  }

  return (
    <div
      className={DOMUtil.classNames(
        animated ? 'lyrixi-accordion-transition' : 'lyrixi-accordion-transition-no-animated',
        open ? 'lyrixi-expanded' : 'lyrixi-collapsed'
      )}
      style={minHeightStyle}
    >
      <div className="lyrixi-accordion-transition-inner">
        <div ref={innerRef}>{children}</div>
      </div>
    </div>
  )
}

export default AccordionTransition
