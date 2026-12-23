import React, { useRef, useState } from 'react'

import { Audio, AudioRecorderUtil, Page, Card, Button, Toast } from 'lyrixi-web'

import type { AudioRef, FileItem } from 'lyrixi-web'

import getWebSocketUrl from '../../AudioRecorder/demos/getWebSocketUrl'

const recorderConfig: NonNullable<React.ComponentProps<typeof Audio>['recorderConfig']> = {
  title: '示例录音',
  createSpeechRecognizer: ({ resultType, onChange, onComplete, onError }) => {
    return new AudioRecorderUtil.providers.TencentSpeechRecognizer({
      getWebSocketUrl,
      resultType,
      onChange,
      onComplete,
      onError
    })
  }
}

export default function AudioDemo() {
  const asyncAudioRef = useRef<AudioRef | null>(null)
  const syncAudioRef = useRef<AudioRef | null>(null)
  const [list, setList] = useState<FileItem[]>([
    {
      id: 'choose',
      status: 'choose',
      fileName: '11月10日 16点01分',
      duration: 36000
    },
    {
      id: 'uploading',
      status: 'uploading',
      fileName: '11月10日 15点52分',
      duration: 28000
    },
    {
      id: 'error',
      status: 'error',
      fileName: '11月10日 15点52分',
      duration: 88000,
      fileUrl: ''
    },
    {
      id: 'success',
      status: 'success',
      fileName: '11月10日 15点52分',
      duration: 28000,
      fileUrl:
        'https://dn801701.us.archive.org/0/items/signofthecross_1309_librivox/signofthecross_01_gaume_64kb.mp3'
    }
  ])

  async function handleAsyncUpload() {
    const isOK = Audio.validateListStatus(list)
    if (isOK !== true) {
      Toast.open({
        content: typeof isOK === 'string' ? isOK : String(isOK ?? '')
      })
      const el = asyncAudioRef.current
      if (el) {
        const result = await el.uploadList(undefined, { action: 'upload' })
        console.log('上传结果：', result)
      }
      return
    }
  }

  const sharedProps = {
    list,
    maxCount: 9,
    allowChoose: true,
    allowClear: true,
    reUpload: true,
    uploadPlacement: 'end' as const,
    recorderConfig,
    onChoose: (chosenList: FileItem[], options?: { action?: string }) => {
      console.log('onChoose:', chosenList, options)
    },
    onChange: (newList: FileItem[], options?: { action?: string }) => {
      console.log('onChange:', newList, options)
      setList(newList)
    },
    onUpload: async (item: FileItem) => {
      console.log('onUpload:', item)
      await new Promise((resolve) => {
        setTimeout(resolve, 3000)
      })
      let status = Math.random() > 0.3 ? 'success' : 'error'
      return {
        ...item,
        status: status,
        message: status === 'error' ? '上传失败' : '上传成功'
      }
    }
  }

  return (
    <Page className="lyrixi-full lyrixi-bg-white">
      <Page.Main style={{ padding: '0 16px' }}>
        <Card>
          <Card.Header>Async Audio</Card.Header>
          <Card.Main>
            <Audio ref={asyncAudioRef} async={true} {...sharedProps} />
          </Card.Main>
        </Card>

        <Card>
          <Card.Header>Sync Audio</Card.Header>
          <Card.Main>
            <Audio ref={syncAudioRef} async={false} {...sharedProps} />
          </Card.Main>
        </Card>
      </Page.Main>
      <Page.Footer>
        <Button className="lyrixi-flex" color="primary" onClick={handleAsyncUpload}>
          Upload Async Audio
        </Button>
      </Page.Footer>
    </Page>
  )
}
