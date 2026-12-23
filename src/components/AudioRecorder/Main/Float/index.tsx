import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import type {
  AudioRecorderFloatProps,
  AudioRecorderFloatRef
} from './AudioRecorder.Main.Float.types'

// 内库使用-start
import DateUtil from './../../../../utils/DateUtil'
import DOMUtil from './../../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DateUtil, DOMUtil } from 'lyrixi-web'
测试使用-end */

const waveBarHeights = [0.7, 1, 0.9, 0.4]

const Float = forwardRef<AudioRecorderFloatRef, AudioRecorderFloatProps>(
  (
    {
      // Value & Display Value
      currentTime,
      // Style
      animated,
      style,
      className,
      // Events
      onExpand,
      onStop
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => ({
      get element() {
        return rootRef.current
      }
    }))

    return (
      <div
        ref={rootRef}
        className={DOMUtil.classNames('lyrixi-audiorecorder-float', className)}
        style={style}
      >
        <button type="button" className="lyrixi-audiorecorder-float-expand" onClick={onExpand}>
          <span
            className={DOMUtil.classNames(
              'lyrixi-audiorecorder-float-wave',
              animated ? 'lyrixi-audiorecorder-float-wave-animated' : ''
            )}
          >
            {waveBarHeights.map((scale, index) => (
              <span
                key={index}
                className="lyrixi-audiorecorder-float-wave-bar"
                style={{ transform: `scaleY(${scale})` }}
              />
            ))}
          </span>
          <span className="lyrixi-audiorecorder-float-time">
            {DateUtil.formatDuration(currentTime)}
          </span>
        </button>

        <button type="button" className="lyrixi-audiorecorder-float-stop" onClick={onStop}>
          <span className="lyrixi-audiorecorder-float-stop-icon" aria-hidden />
        </button>
      </div>
    )
  }
)

export default Float
