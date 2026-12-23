import React, { useEffect, useState, useRef } from 'react'
import { Card, Toast, Page, Divider, Bridge, Button, Attach } from 'lyrixi-web'
import type { FileItem, AttachRef } from 'lyrixi-web'

export default function AttachDemo() {
  const uploadRef = useRef<AttachRef | null>(null)
  const [list, setList] = useState<FileItem[]>([
    {
      fileName: 'lyrixi.txt',
      fileSize: 240,
      fileType: 'text',
      fileUrl: 'blob:http://localhost:8000/55e311e3-bf5e-4aaa-ba64-be4a6e7a0d08',
      status: 'error'
    },
    {
      fileName: '1',
      fileUrl: 'https://lyrixi.github.io/lyrixi/assets/images/logo.png',
      status: 'error'
    },
    {
      fileName: '2',
      fileUrl: 'https://lyrixi.github.io/lyrixi/assets/images/logo.png',
      status: 'success'
    }
  ])

  const [customList, setCustomList] = useState<FileItem[]>([])

  useEffect(() => {
    Bridge.load({ onSuccess: () => console.log('加载桥接') })
  }, [])

  function handleFileChange(newList: FileItem[]) {
    console.log('onFileChange:', newList)
    return newList
  }

  function handleListChange(newList: FileItem[]) {
    console.log('onChange:', newList)
    setList(newList)
  }

  async function handleUpload(item: FileItem) {
    console.log('onUpload:', item)
    await new Promise((resolve) => {
      setTimeout(resolve, 3000)
    })
    return {
      ...item,
      status: Math.random() > 0.3 ? 'success' : 'error'
    }
  }

  const demoAttachProps = {
    reUpload: true,
    allowChoose: true,
    allowClear: true,
    uploadPlacement: 'start' as const,
    maxSize: 300 * 1024 * 1024,
    list,
    maxCount: 9,
    onFileChange: handleFileChange,
    onChange: handleListChange,
    onUpload: handleUpload
  }

  // 异步上传
  async function handleAsyncUpload() {
    const isOK = Attach.validateListStatus(list)
    if (isOK !== true) {
      Toast.open({
        content: typeof isOK === 'string' ? isOK : String(isOK ?? '')
      })
      const el = uploadRef.current
      if (el) {
        const result = await el.uploadList(undefined, { action: 'upload' })
        console.log('上传结果：', result)
      }
      return
    }
  }

  return (
    <Page className="lyrixi-full lyrixi-bg-white">
      <Page.Main>
        <Card>
          <Card.Header>Async Attach</Card.Header>
          <Card.Main>
            <Attach ref={uploadRef} async {...demoAttachProps} />
          </Card.Main>
        </Card>

        <Card>
          <Card.Header>Sync Attach</Card.Header>
          <Card.Main>
            <Attach ref={uploadRef} async={false} {...demoAttachProps} />
          </Card.Main>
        </Card>

        <Divider>Custom Attach</Divider>
        <Attach
          className="custom-upload"
          reUpload={false}
          allowChoose
          allowClear
          uploadPlacement="start"
          maxSize={300 * 1024 * 1024}
          list={customList}
          maxCount={9}
          onChange={(newList) => {
            console.log('修改:', newList)
            setCustomList(newList)
          }}
          onUpload={(item) => {
            console.log(item)
            return item
          }}
        >
          {Array.isArray(customList) && customList.length ? (
            <Attach.List
              list={customList}
              onPreview={() => {
                console.log('preview')
                return false
              }}
            />
          ) : (
            'Custom Attach Render'
          )}
        </Attach>
      </Page.Main>
      <Page.Footer>
        <Button className="lyrixi-flex" color="primary" onClick={handleAsyncUpload}>
          Sync Attach
        </Button>
      </Page.Footer>
    </Page>
  )
}
