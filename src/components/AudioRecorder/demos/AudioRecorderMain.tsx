import React, { useState } from 'react'

import { AudioRecorder, AudioRecorderUtil, Button, Card, LocaleUtil, Page, Toast } from 'lyrixi-web'

import type { AudioRecorderResult, TranscriptItem } from 'lyrixi-web'

import getWebSocketUrl from './getWebSocketUrl'

const locale = LocaleUtil.locale

function localeText(remark: string, key: string): string {
  const value = locale(remark, key)
  return typeof value === 'string' ? value : remark
}

export default function AudioRecorderMainDemo() {
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    setOpen(true)
  }

  const handleComplete = (
    result: AudioRecorderResult,
    options?: { transcript?: TranscriptItem[] }
  ) => {
    console.log('onComplete', result, options?.transcript)
    setOpen(false)
    if (result.status === 'success') {
      const durationText = locale('录音完成 {0}s', 'lyrixi_audiorecorder_demo_complete', [
        Math.round((result.data?.duration || 0) / 1000)
      ])
      Toast.open({
        content: typeof durationText === 'string' ? durationText : ''
      })
      return
    }
    Toast.open({
      content: result.message || localeText('录音失败', 'lyrixi_audiorecorder_demo_fail')
    })
  }

  const handleCancel = () => {
    console.log('onCancel')
    setOpen(false)
    Toast.open({ content: localeText('已取消', 'lyrixi_audiorecorder_demo_cancel') })
  }

  const handleError = (error: unknown) => {
    console.log('onError', error)
    Toast.open({ content: localeText('录音出错', 'lyrixi_audiorecorder_demo_error') })
  }

  return (
    <Page>
      <Page.Header className="lyrixi-text-center">
        {localeText('录音页', 'lyrixi_audiorecorder_demo_page')}
      </Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <Card>
          <Button className="lyrixi-flex" color="primary" onClick={handleOpen}>
            {localeText('打开录音', 'lyrixi_audiorecorder_demo_open')}
          </Button>
        </Card>
      </Page.Main>
      {open ? (
        <div style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
          <AudioRecorder.Main
            style={{ pointerEvents: 'auto' }}
            title={localeText('示例录音', 'lyrixi_audiorecorder_demo_title')}
            maxDuration={10 * 60 * 1000}
            createSpeechRecognizer={({ resultType, onChange, onComplete, onError }) => {
              return new AudioRecorderUtil.providers.TencentSpeechRecognizer({
                getWebSocketUrl,
                resultType,
                onChange,
                onComplete,
                onError
              })
            }}
            onComplete={handleComplete}
            onCancel={handleCancel}
            onError={handleError}
          />
        </div>
      ) : null}
    </Page>
  )
}
