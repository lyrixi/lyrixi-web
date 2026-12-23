import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

import Controls from './Controls'
import NavBar from './NavBar'
import RenameModal from './RenameModal'
import Timer from './Timer'
import Track from './Track'
import Transcript from './Transcript'
import ViewTypes from './ViewTypes'

import type { AudioPlayerPanelProps, AudioPlayerPanelRef } from './AudioPlayer.Main.Panel.types'
import type { AudioPlayerViewType } from './ViewTypes'

// 内库使用-start
import DOMUtil from './../../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { DOMUtil } from 'lyrixi-web'
测试使用-end */

const Panel = forwardRef<AudioPlayerPanelRef, AudioPlayerPanelProps>((props, ref) => {
  const {
    // Value & Display Value
    title,
    currentTime,
    duration,
    rate,
    volumes,
    transcript,

    // Status
    status,

    // Style
    style,
    className,

    // Events
    onClose,
    onDelete,
    onRename,
    onPlay,
    onPause,
    onSeek,
    onRateChange
  } = props

  const rootRef = useRef<HTMLDivElement>(null)

  const [renameOpen, setRenameOpen] = useState(false)
  const [viewType, setViewType] = useState<AudioPlayerViewType>('track')

  const hasTranscript = Array.isArray(transcript) && transcript.length > 0

  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    }
  }))

  const handleRenameClick = () => {
    setRenameOpen(true)
  }

  const handleRenameClose = () => {
    setRenameOpen(false)
  }

  const handleRenameConfirm = (newTitle: string) => {
    onRename?.(newTitle)
    setRenameOpen(false)
  }

  const isReady = typeof duration === 'number' && duration > 0 && volumes && volumes.length > 0

  return (
    <div
      ref={rootRef}
      className={DOMUtil.classNames('lyrixi-audioplayer-panel', className)}
      style={style}
    >
      <NavBar
        disabled={!isReady}
        // Value & Display Value
        title={title}
        // Events
        onClose={onClose}
        onDelete={onDelete}
        onRenameClick={onRename ? handleRenameClick : undefined}
      />
      <Timer disabled={!isReady} currentTime={currentTime} />
      {hasTranscript && viewType === 'transcript' ? (
        <Transcript
          disabled={!isReady}
          // Value & Display Value
          currentTime={currentTime}
          transcript={transcript}
          // Events
          onSeek={onSeek}
        />
      ) : (
        <Track
          disabled={!isReady}
          // Value & Display Value
          currentTime={currentTime}
          duration={duration}
          volumes={volumes}
          // Events
          onSeek={onSeek}
        />
      )}
      {hasTranscript ? (
        <ViewTypes
          disabled={!isReady}
          // Value & Display Value
          value={viewType}
          // Events
          onViewTypeChange={setViewType}
        />
      ) : null}
      <Controls
        disabled={!isReady}
        // Value & Display Value
        currentTime={currentTime}
        duration={duration}
        rate={rate}
        // Status
        status={status}
        // Events
        onPlay={onPlay}
        onPause={onPause}
        onSeek={onSeek}
        onRateChange={onRateChange}
      />
      {/* 重命名弹窗 */}
      <RenameModal
        // Value & Display Value
        title={title}
        // Status
        open={renameOpen}
        // Events
        onClose={handleRenameClose}
        onConfirm={handleRenameConfirm}
      />
    </div>
  )
})

export default Panel
