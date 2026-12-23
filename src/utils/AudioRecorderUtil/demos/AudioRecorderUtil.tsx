import React, { useEffect, useRef, useState } from 'react'
import { Button, Card, Flex, Page, Progress, Text, Debugger } from 'lyrixi-web'

import AudioPlayerUtil from '../../AudioPlayerUtil'
import AudioRecorderUtil from '../index'

Debugger.open()

export default function AudioRecorderDemo() {
  const recorderRef = useRef<InstanceType<typeof AudioRecorderUtil> | null>(null)
  const playerRef = useRef<InstanceType<typeof AudioPlayerUtil> | null>(null)
  const [status, setStatus] = useState('idle')
  const [time, setTime] = useState(0)
  const [volume, setVolume] = useState(0)
  const [pcmChunkCount, setPcmChunkCount] = useState(0)
  const [pcmLastLength, setPcmLastLength] = useState(0)
  const [source, setSource] = useState<Record<string, unknown> | null>(null)
  const [playStatus, setPlayStatus] = useState('idle')
  const [playTime, setPlayTime] = useState(0)
  const [playDuration, setPlayDuration] = useState(0)
  const [playError, setPlayError] = useState('')

  useEffect(() => {
    recorderRef.current = new AudioRecorderUtil({
      onStatusChange: setStatus,
      onTimeChange: setTime,
      onVolumeChange: setVolume,
      onPcmData: (data) => {
        setPcmChunkCount((count) => count + 1)
        setPcmLastLength(data.length)
      }
    })

    playerRef.current = new AudioPlayerUtil({
      onStatusChange: setPlayStatus,
      onTimeChange: setPlayTime,
      onDurationChange: setPlayDuration,
      onError: (error) => setPlayError(error.message ?? '')
    })
  }, [])

  const handleStart = async () => {
    setPcmChunkCount(0)
    setPcmLastLength(0)
    await recorderRef.current?.start()
  }

  const handleStop = async () => {
    const result = await recorderRef.current?.stop()
    if (!result) return

    if (result.status === 'error') {
      setPlayError(result.message ?? '')
      return
    }
    if (result.status === 'success' && result.data) {
      let fileUrl = URL.createObjectURL(result.data.blob)
      debugger
      setSource({
        fileSize: result.data.blob.size,
        fileUrl: fileUrl
      })
      setPlayError('')
    }
  }

  const handleLoad = async () => {
    setPlayError('')
    setPlayTime(0)
    setPlayDuration(0)
    if (!source) {
      setPlayError('请先结束录音获取音频')
      return
    }
    playerRef.current?.destroy()
    let result = await playerRef.current?.loadSource(source.fileUrl as string)
    console.log('result:', result)
    if (result?.status === 'success' && result.data?.duration !== undefined) {
      setPlayDuration(result.data.duration)
    }
  }

  const handlePlay = async () => {
    setPlayError('')
    try {
      await playerRef.current?.play()
    } catch (error) {
      setPlayError(error instanceof Error ? error.message : String(error))
    }
  }

  return (
    <Page>
      <Card>
        <Flex direction="vertical" gap={8}>
          <Text>录音状态：{status}</Text>
          <Text>时长（ms）：{time}</Text>
          <Text>音量：{volume.toFixed(2)}</Text>
          <Progress.Bar percent={Math.round(volume * 100)} />
          <Text>PCM 分片数：{pcmChunkCount}</Text>
          <Text>最近 PCM 长度：{pcmLastLength}</Text>
          {source ? <Text>上次大小（byte）：{source?.fileSize as number}</Text> : null}
          {source ? <Text>上次source：{source?.fileUrl as string}</Text> : null}
          <Button onClick={handleStart}>开始</Button>
          <Button onClick={() => recorderRef.current?.pause()}>暂停</Button>
          <Button onClick={() => recorderRef.current?.resume()}>继续</Button>
          <Button onClick={handleStop}>结束</Button>
        </Flex>
      </Card>
      {source ? (
        <Card>
          <Flex direction="vertical" gap={8}>
            <Text>播放状态：{playStatus}</Text>
            <Text>当前（ms）：{playTime}</Text>
            <Text>总长（ms）：{playDuration}</Text>
            {playError ? <Text>{playError}</Text> : null}
            <Button onClick={handleLoad}>加载</Button>
            <Button onClick={handlePlay}>播放</Button>
            <Button onClick={() => playerRef.current?.pause()}>暂停</Button>
            <Button onClick={() => playerRef.current?.destroy()}>销毁</Button>
          </Flex>
        </Card>
      ) : null}
    </Page>
  )
}
