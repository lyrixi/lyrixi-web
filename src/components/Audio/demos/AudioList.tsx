import React from 'react'

import { Audio, Page } from 'lyrixi-web'

import type { FileItem } from 'lyrixi-web'

const list: FileItem[] = [
  {
    status: 'success',
    fileName: '11月10日 15点52分',
    duration: 28000,
    fileUrl:
      'https://dn801701.us.archive.org/0/items/signofthecross_1309_librivox/signofthecross_01_gaume_64kb.mp3'
  }
]

export default function AudioListDemo() {
  return (
    <Page>
      <Page.Main style={{ padding: '0 16px' }}>
        <Audio.List list={list} allowClear onChange={() => {}} />
      </Page.Main>
    </Page>
  )
}
