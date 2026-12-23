import React, { useEffect, useRef, useState } from 'react'
import { Button, Card, Divider, Flex, Input, Page, Text } from 'lyrixi-web'
import AudioPlayerUtil from '../index'

import type { LoadAudioResult } from 'lyrixi-web'

const DEFAULT_URL = 'https://www.w3schools.com/html/horse.ogg'

export default function AudioPlayerDemo() {
  const playerRef = useRef<InstanceType<typeof AudioPlayerUtil> | null>(null)
  const [url, setUrl] = useState(DEFAULT_URL)
  const [status, setStatus] = useState('idle')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [rate, setRate] = useState(1)
  const [seek, setSeek] = useState('3000')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    playerRef.current = new AudioPlayerUtil({
      onStatusChange: setStatus,
      onTimeChange: setCurrentTime,
      onDurationChange: setDuration,
      onError: (error: LoadAudioResult) => setErrorMessage(error.message ?? '')
    })

    return () => {
      playerRef.current?.destroy()
      playerRef.current = null
    }
  }, [])

  const handleLoad = async () => {
    setErrorMessage('')
    setCurrentTime(0)
    setDuration(0)
    const trimmedUrl = url.trim()
    if (!trimmedUrl) {
      setErrorMessage('请输入音频 URL')
      return
    }
    const result = await playerRef.current?.loadSource(trimmedUrl)
    if (result?.status === 'success' && result.data?.duration !== undefined) {
      console.log('result:', result)
      setDuration(result.data.duration)
    }
  }

  const handlePlay = async () => {
    setErrorMessage('')
    try {
      await playerRef.current?.play()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : String(error))
    }
  }

  const handleSeek = (timeMs?: number) => {
    const ms = timeMs ?? Number(seek)
    if (!Number.isFinite(ms)) {
      return
    }
    playerRef.current?.seek(ms)
    setSeek(String(ms))
  }

  return (
    <Page>
      <Card>
        <Flex direction="vertical" gap={8}>
          <Text>状态：{status}</Text>
          <Text>当前（ms）：{currentTime}</Text>
          <Text>总长（ms）：{duration}</Text>
          <Text>音量：{volume.toFixed(2)}</Text>
          <Text>倍速：{rate.toFixed(2)}</Text>
          {errorMessage ? <Text>{errorMessage}</Text> : null}
          <Input.Text value={url} onChange={setUrl} placeholder="音频 URL" />
          <Button onClick={handleLoad}>加载</Button>
          <Button onClick={handlePlay}>播放</Button>
          <Button onClick={() => playerRef.current?.pause()}>暂停</Button>
          <Button
            onClick={() => {
              playerRef.current?.destroy()
            }}
          >
            销毁
          </Button>
          <Divider>seek（毫秒）</Divider>
          <Flex gap={8}>
            <Button onClick={() => handleSeek(0)}>起点</Button>
            <Button onClick={() => handleSeek(3000)}>3s</Button>
            <Button disabled={duration <= 0} onClick={() => handleSeek(Math.round(duration / 2))}>
              中间
            </Button>
            <Button
              disabled={duration <= 0}
              onClick={() => handleSeek(Math.max(0, duration - 1000))}
            >
              末尾前 1s
            </Button>
          </Flex>
          <Button
            onClick={() => {
              playerRef.current?.setVolume(0.5)
              setVolume(playerRef.current?.getVolume() ?? 0.5)
            }}
          >
            音量 50%
          </Button>
          <Button
            onClick={() => {
              playerRef.current?.setRate(2)
              setRate(playerRef.current?.getRate() ?? 2)
            }}
          >
            倍速 2x
          </Button>
        </Flex>
      </Card>
    </Page>
  )
}
