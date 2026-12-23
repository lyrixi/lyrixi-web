import React from 'react'
import { AudioRecorder, AudioRecorderUtil, Button, Card, Page, Toast } from 'lyrixi-web'

import type { AudioRecorderResult, TranscriptItem } from 'lyrixi-web'

import getWebSocketUrl from './getWebSocketUrl'

export default function AudioRecorderApiDemo() {
  return (
    <Page>
      <Page.Header className="lyrixi-text-center">命令式录音 API</Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Button
              className="lyrixi-flex"
              color="primary"
              onClick={() => {
                AudioRecorder.open({
                  title: '示例录音',
                  maxDuration: 5 * 60 * 1000,
                  createSpeechRecognizer: ({ resultType, onChange, onComplete, onError }) => {
                    return new AudioRecorderUtil.providers.TencentSpeechRecognizer({
                      getWebSocketUrl,
                      resultType,
                      onChange,
                      onComplete,
                      onError
                    })
                  },
                  onComplete: (
                    result: AudioRecorderResult,
                    options?: { transcript?: TranscriptItem[] }
                  ) => {
                    console.log('onComplete', result, options?.transcript)
                    if (result.status === 'success') {
                      Toast.open({
                        content: `录音完成 ${Math.round((result.data?.duration || 0) / 1000)}s`
                      })
                      return
                    }
                    Toast.open({
                      content: result.message || '录音失败'
                    })
                  },
                  onClose: () => {
                    console.log('onClose')
                    Toast.open({ content: '已关闭' })
                  },
                  onError: (error) => {
                    console.log('onError', error)
                    Toast.open({ content: '录音出错' })
                  }
                })
              }}
            >
              打开录音
            </Button>
            <Button
              className="lyrixi-flex"
              color="default"
              onClick={() => {
                AudioRecorder.close()
              }}
            >
              关闭录音
            </Button>
          </div>
        </Card>
      </Page.Main>
    </Page>
  )
}
