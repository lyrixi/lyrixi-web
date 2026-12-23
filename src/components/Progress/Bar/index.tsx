import React, {
  useImperativeHandle,
  forwardRef,
  useRef,
  useState,
  useEffect,
  type Ref
} from 'react'

import type { ProgressBarProps, ProgressBarRef } from './../types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil } from 'lyrixi-web'
测试使用-end */

const ProgressBar = forwardRef<ProgressBarRef, ProgressBarProps>(
  (
    {
      // Value & Display Value
      id,
      percent: externalPercent = 0,
      // Status
      animated,
      // Style
      color,
      className,
      style
    },
    ref: Ref<ProgressBarRef>
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null)
    const [percent, setPercent] = useState(0)

    // Expose
    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        }
      }
    })

    // Sync external percent
    useEffect(() => {
      setTimeout(() => {
        setPercent(Math.max(0, Math.min(100, Number(externalPercent) || 0)))
      }, 0)
    }, [externalPercent])

    return (
      <div
        id={id}
        style={{
          ...(style && typeof style === 'object' ? style : {}),
          ...(color ? { '--lyrixi-progress-fill-color': color } : {})
        }}
        className={DOMUtil.classNames(
          'lyrixi-progress-bar',
          animated ? 'lyrixi-animated' : '',
          className
        )}
        ref={rootRef}
      >
        <div
          className="lyrixi-progress-bar-fill"
          style={{
            width: `${percent}%`
          }}
        />
      </div>
    )
  }
)

export default ProgressBar
