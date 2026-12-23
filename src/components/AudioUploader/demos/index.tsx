import React, { useState } from 'react'

import { Page, AudioUploader, type FileItem } from 'lyrixi-web'

export default function AudioUploaderDemo() {
  const [list, setList] = useState<FileItem[]>([])

  return (
    <Page>
      <Page.Header className="lyrixi-text-center">音频上传</Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <AudioUploader
          list={list}
          maxCount={9}
          allowChoose
          allowClear
          async
          onChoose={(chosenList) => {
            console.log('onChoose:', chosenList)
          }}
          onChange={(newList) => {
            console.log('onChange:', newList)
            setList(newList)
          }}
        />
      </Page.Main>
    </Page>
  )
}
