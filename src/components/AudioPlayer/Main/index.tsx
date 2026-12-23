import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

import type { AudioPlayerMainProps, AudioPlayerMainRef } from '../types'
import type { AudioPlayerStatus } from './../../../utils/AudioPlayerUtil'

import Panel from './Panel'

// 内库使用-start
import AudioPlayerUtil from './../../../utils/AudioPlayerUtil'
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import Toast from './../../Toast'
// 内库使用-end

/* 测试使用-start
import { AudioPlayerUtil, DOMUtil, LocaleUtil, Toast } from 'lyrixi-web'
测试使用-end */

const locale = LocaleUtil.locale
const RATE_LIST = [1, 1.5, 2] as const

const Main = forwardRef<AudioPlayerMainRef, AudioPlayerMainProps>((props, ref) => {
  const {
    // Value & Display Value
    title,
    source,
    channelData,
    transcript,

    // Style
    style,
    className,

    // Events
    onClose,
    onDelete,
    onRename,
    onError
  } = props

  const rootRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<InstanceType<typeof AudioPlayerUtil> | null>(null)

  const [status, setStatus] = useState<AudioPlayerStatus>('idle')
  const [currentTime, setCurrentTime] = useState(0)
  let [duration, setDuration] = useState(0)
  let [rate, setRate] = useState(1)
  let [volumes, setVolumes] = useState<number[]>([])

  useEffect(() => {
    if (!source) {
      Toast.open({
        content: locale('无音频源', 'lyrixi_fbbf2b1b4a7eb40671a91a0253781576') as string
      })
      onError?.({
        status: 'error',
        message: locale('无音频源', 'lyrixi_fbbf2b1b4a7eb40671a91a0253781576') as string
      })
      return
    }

    const player = new AudioPlayerUtil({
      onStatusChange: (nextStatus) => {
        setStatus(nextStatus)
      },
      onTimeChange: (nextTime) => {
        setCurrentTime(nextTime)
      },
      onError: (result) => {
        onError?.(result)
      }
    })
    playerRef.current = player

    // load 完成前卸载时 audio 尚未挂上，promise 回来后再 destroy 一次
    void player.loadSource(source).then((result) => {
      if (result.status !== 'success') {
        return
      }
      // eslint-disable-next-line
      rate = player.getRate()
      setRate(rate)
      // eslint-disable-next-line
      duration = player.getDuration()
      setDuration(duration)
      // 按总时长每秒一段采样振幅；失败则保持空数组，Track 再按轨宽重采样
      const volumeCount = Math.max(1, Math.ceil(duration / 1000))
      if (channelData?.length) {
        setVolumes(AudioPlayerUtil.getChannelVolumes(channelData, volumeCount))
      } else {
        setVolumes(Array(volumeCount).fill(0))
        void player.getAudioVolumes(volumeCount).then((nextVolumes) => {
          if (!nextVolumes) return
          setVolumes(nextVolumes)
        })
      }
    })

    return () => {
      player.destroy()
      playerRef.current = null
    }
    // 仅挂载初始化；open 入参创建时固定
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useImperativeHandle(ref, () => ({
    get element() {
      return rootRef.current
    }
  }))

  const handlePlay = async () => {
    try {
      await playerRef.current?.play()
    } catch (error) {
      onError?.(error)
    }
  }

  const handlePause = () => {
    playerRef.current?.pause()
  }

  const handleSeek = (time: number) => {
    playerRef.current?.seek(time)
  }

  const handleRateChange = () => {
    const player = playerRef.current
    if (!player) return
    if (status === 'idle' || status === 'loading') return
    const currentRate = player.getRate()
    const currentIndex = RATE_LIST.findIndex((item) => item === currentRate)
    const nextRate = RATE_LIST[(currentIndex + 1) % RATE_LIST.length] ?? 1
    player.setRate(nextRate)
    setRate(player.getRate())
  }

  return (
    <div
      ref={rootRef}
      style={style}
      className={DOMUtil.classNames('lyrixi-audioplayer-main', className)}
    >
      <Panel
        // Value & Display Value
        title={title}
        currentTime={currentTime}
        duration={duration}
        rate={rate}
        volumes={volumes}
        transcript={transcript}
        // Status
        status={status}
        // Events
        onClose={onClose}
        onDelete={onDelete}
        onRename={onRename}
        onPlay={handlePlay}
        onPause={handlePause}
        onSeek={handleSeek}
        onRateChange={handleRateChange}
      />
    </div>
  )
})

export default Main
