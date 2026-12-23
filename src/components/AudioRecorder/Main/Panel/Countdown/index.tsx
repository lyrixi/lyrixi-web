import React, { useEffect, useRef } from 'react'

// 内库使用-start
import Message from './../../../../Message'
import LocaleUtil from './../../../../../utils/LocaleUtil'
import Text from './../../../../Text'
// 内库使用-end

/* 测试使用-start
import { LocaleUtil, Message, Text } from 'lyrixi-web'
测试使用-end */

type CountdownProps = {
  duration?: number
  maxDuration: number
  onPause?: () => void
  onStop?: () => void
}

// 还有剩余但不足 1 分钟时向上取整，录满后显示 0
function getRemainingMinutes(duration: number, maxDuration: number) {
  const remaining = Math.max(maxDuration - duration, 0)
  return Math.ceil(remaining / 60000)
}

export default function Countdown({ duration = 0, maxDuration, onPause, onStop }: CountdownProps) {
  const locale = LocaleUtil.locale
  const maxDurationReachedRef = useRef(false)
  const onPauseRef = useRef(onPause)
  const onStopRef = useRef(onStop)

  onPauseRef.current = onPause
  onStopRef.current = onStop

  // 到达最大时长：先 onPause，再弹窗；确认后 onStop
  useEffect(() => {
    if (duration < maxDuration) {
      maxDurationReachedRef.current = false
      return
    }
    if (maxDurationReachedRef.current) return

    maxDurationReachedRef.current = true
    onPauseRef.current?.()

    void Message.open({
      title: locale('本段录音已达时长上限', 'lyrixi_005645197a5358326d70af283732b9f6'),
      content: locale(
        '录音已自动保存，即将返回录音字段',
        'lyrixi_cd8d1b4dbc0a34039f6652b9ab0de97d'
      ),
      maskClosable: false,
      buttons: [
        {
          name: locale('确定', 'lyrixi_38cf16f2204ffab8a6e0187070558721') as string,
          color: 'primary',
          onClick: () => {
            onStopRef.current?.()
          }
        }
      ]
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, maxDuration])

  useEffect(() => {
    return () => {
      if (maxDurationReachedRef.current) {
        Message.close()
      }
    }
  }, [])

  const minutes = getRemainingMinutes(duration, maxDuration)

  return (
    <Text className="lyrixi-audiorecorder-panel-countdown" color="tertiary" fontSize="s">
      {locale('剩余录制时间 {0} 分钟', 'lyrixi_cde6a738dfbd136e5c221a592e04cc85', [minutes])}
    </Text>
  )
}
