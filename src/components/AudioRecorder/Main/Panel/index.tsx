import React, { forwardRef, useImperativeHandle, useRef } from 'react'

import Transcript from './Transcript'
import NavBar from './NavBar'
import Timer from './Timer'
import Track from './Track'
import ViewTypes from './ViewTypes'
import Controls from './Controls'
import Countdown from './Countdown'

import type {
  AudioRecorderPanelProps,
  AudioRecorderPanelRef
} from './AudioRecorder.Main.Panel.types'

// 内库使用-start
import DOMUtil from './../../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil } from 'lyrixi-web'
测试使用-end */

const Panel = forwardRef<AudioRecorderPanelRef, AudioRecorderPanelProps>(
  (
    {
      // Value & Display Value
      title,
      duration = 0,
      maxDuration,
      volume,
      transcript,

      // Status
      viewType,
      status = 'idle',
      transcriptEnabled = false,
      // Style
      style,
      className,
      // Events
      onCollapse,
      onCancel,
      onReset,
      onStop,
      onStart,
      onPause,
      onViewTypeChange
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
        className={DOMUtil.classNames('lyrixi-audiorecorder-panel', className)}
        style={style}
      >
        <NavBar title={title} onCollapse={onCollapse} onCancel={onCancel} onReset={onReset} />

        <Timer duration={duration} />

        {viewType === 'wave' ? (
          <Track volume={volume} duration={duration} />
        ) : (
          <Transcript status={status} volume={volume} transcript={transcript} />
        )}

        {transcriptEnabled ? (
          <ViewTypes value={viewType} onViewTypeChange={onViewTypeChange} />
        ) : null}

        <Controls
          status={status}
          onCollapse={onCollapse}
          onStop={onStop}
          onStart={onStart}
          onPause={onPause}
        />

        {typeof maxDuration === 'number' ? (
          <Countdown
            duration={duration}
            maxDuration={maxDuration}
            onPause={onPause}
            onStop={onStop}
          />
        ) : null}
      </div>
    )
  }
)

export default Panel
