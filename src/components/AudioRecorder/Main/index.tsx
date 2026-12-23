import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

import type { AudioRecorderMainProps, AudioRecorderMainRef, AudioRecorderViewType } from '../types'
import type { TranscriptItem } from '../../../types/File.types'
import type { AudioRecorderStatus } from './../../../utils/AudioRecorderUtil'

import Float from './Float'
import Panel from './Panel'

// 内库使用-start
import AudioRecorderUtil from './../../../utils/AudioRecorderUtil'
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
// 内库使用-end

/* 测试使用-start
import { AudioRecorderUtil, DOMUtil, LocaleUtil } from 'lyrixi-web'
测试使用-end */

const locale = LocaleUtil.locale

const Main = forwardRef<AudioRecorderMainRef, AudioRecorderMainProps>((props, ref) => {
  const {
    // Value & Display Value
    title,
    mimeType,
    maxDuration,

    // Style
    style,
    className,

    // Elements
    createSpeechRecognizer,

    // Events
    onComplete,
    onCancel,
    onError,
    onClose,
    onExpand,
    onCollapse
  } = props

  const rootRef = useRef<HTMLDivElement>(null)
  const recorderRef = useRef<InstanceType<typeof AudioRecorderUtil> | null>(null)
  const completingRef = useRef(false)

  const [expanded, setExpanded] = useState<boolean>(true)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0)
  const [status, setStatus] = useState<AudioRecorderStatus>('idle')
  const [transcript, setTranscript] = useState<TranscriptItem[]>([])
  const [viewType, setViewType] = useState<AudioRecorderViewType>('wave')

  // 更新文字识别结果
  const updateTranscript = (result: unknown) => {
    if (!result) {
      setTranscript([])
      return
    }
    if (Array.isArray(result)) {
      setTranscript(
        (result as TranscriptItem[]).map((item, index) => {
          return {
            id: index,
            name: locale(`第${index + 1}段`, 'lyrixi_491dc179fa689a4a1903b68a8412ee05', [
              index + 1
            ]) as string,
            startTime: Number(item.startTime) || 0,
            endTime: Number(item.endTime) || 0,
            content:
              item.content ||
              (locale('内容出错', 'lyrixi_b05f1542e7de8792c448bb660d1bb6fb') as string)
          }
        })
      )
    }
  }

  useEffect(() => {
    const speechRecognizer = createSpeechRecognizer?.({
      resultType: 'list',
      onChange: updateTranscript,
      onComplete: updateTranscript,
      onError: (error) => {
        console.error(error)
        onError?.({
          status: 'error',
          message: locale('语音识别失败', 'lyrixi_d8c2f367c7a46572998f26b718c8bedd') as string
        })
      }
    })

    recorderRef.current = new AudioRecorderUtil({
      mimeType,
      speechRecognizer,
      onStatusChange: (nextStatus) => {
        setStatus(nextStatus)
      },
      onTimeChange: setDuration,
      onVolumeChange: setVolume
    })

    // 显示并完成初始化后默认开始录音
    void handleStart()

    return () => {
      const recorder = recorderRef.current
      recorderRef.current = null
      if (recorder && recorder.getStatus() !== 'idle') {
        void recorder.stop()
      }
    }
    // 仅挂载时初始化一次；open 入参在创建时已固定
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handlePauseOrStart = async () => {
    const recorder = recorderRef.current
    if (!recorder) return

    const recorderStatus = recorder.getStatus()
    if (recorderStatus === 'idle') {
      try {
        await recorder.start()
      } catch (error) {
        console.error(error)
        onError?.({
          status: 'error',
          message: locale('恢复录音异常', 'lyrixi_c1430fbc98a3b880449e57a4189dd552') as string
        })
      }
      return
    }
    if (recorderStatus === 'recording') {
      await recorder.pause()
    }
  }

  const handleStart = async () => {
    const recorder = recorderRef.current
    if (!recorder) return

    try {
      if (recorder.getStatus() === 'idle') {
        await recorder.start()
        return
      }
      await recorder.resume()
    } catch (error) {
      console.error(error)
      onError?.({
        status: 'error',
        message: locale('初始化录音失败', 'lyrixi_5a3e14d83e8333044bb690f32356cf5a') as string
      })
    }
  }

  const handleStop = async () => {
    if (completingRef.current) return
    completingRef.current = true

    try {
      const result = await recorderRef.current?.stop()
      if (result) {
        if (createSpeechRecognizer) {
          onComplete?.(result, { transcript })
        } else {
          onComplete?.(result)
        }
      } else {
        onError?.({
          status: 'error',
          message: locale('录音失败', 'lyrixi_33ca1fff62bdbb05a02513afae7739e0') as string
        })
      }
      onClose?.()
    } catch (error) {
      console.error(error)
      completingRef.current = false
      onError?.({
        status: 'error',
        message: locale('录音异常', 'lyrixi_e38a8bfa0ec542444b891bc8d6746c9e') as string
      })
    }
  }

  const handleCancel = () => {
    onCancel?.()
    onClose?.()
  }

  const handleReset = async () => {
    const recorder = recorderRef.current
    if (recorder && recorder.getStatus() !== 'idle') {
      await recorder.stop()
    }
    setDuration(0)
    setVolume(0)
    setStatus('idle')
    setTranscript([])
  }

  const handleCollapse = () => {
    setExpanded(false)
    onCollapse?.()
  }

  const handleExpand = () => {
    setExpanded(true)
    onExpand?.()
  }

  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    },
    collapse: handleCollapse,
    expand: handleExpand,
    stop: handleStop
  }))

  return (
    <div
      ref={rootRef}
      style={style}
      className={DOMUtil.classNames(
        'lyrixi-audiorecorder-main',
        expanded ? 'lyrixi-audiorecorder-main-panel' : 'lyrixi-audiorecorder-main-float',
        className
      )}
    >
      {expanded ? (
        <Panel
          title={title}
          duration={duration}
          maxDuration={maxDuration}
          volume={volume}
          status={status}
          viewType={viewType}
          transcriptEnabled={!!createSpeechRecognizer}
          transcript={transcript}
          onViewTypeChange={setViewType}
          onPause={handlePauseOrStart}
          onStart={handleStart}
          onStop={handleStop}
          onCancel={onCancel ? handleCancel : undefined}
          onReset={handleReset}
          onCollapse={handleCollapse}
        />
      ) : (
        <Float
          currentTime={duration}
          animated={status === 'recording'}
          onExpand={handleExpand}
          onStop={handleStop}
        />
      )}
    </div>
  )
})

export default Main
