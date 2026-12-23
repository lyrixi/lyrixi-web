import React, { useState } from 'react'

import { AudioPlayer, Button, Card, LocaleUtil, Page, Toast } from 'lyrixi-web'

import transcriptData from './transcriptData'

const locale = LocaleUtil.locale

const DEMO_URL =
  'https://dn801701.us.archive.org/0/items/signofthecross_1309_librivox/signofthecross_01_gaume_64kb.mp3'

function localeText(remark: string, key: string): string {
  const value = locale(remark, key)
  return typeof value === 'string' ? value : remark
}

export default function AudioPlayerMainDemo() {
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
    Toast.open({ content: localeText('已关闭', 'lyrixi_audioplayer_demo_closed') })
  }

  const handleDelete = () => {
    Toast.open({ content: localeText('触发删除', 'lyrixi_audioplayer_demo_deleted') })
  }

  const handleRename = (newTitle: string) => {
    const renamedText = locale('重命名: {0}', 'lyrixi_audioplayer_demo_renamed', [newTitle])
    Toast.open({
      content: typeof renamedText === 'string' ? renamedText : ''
    })
  }

  const handleError = () => {
    Toast.open({ content: localeText('播放出错', 'lyrixi_audioplayer_demo_error') })
  }

  return (
    <Page>
      <Page.Header className="lyrixi-text-center">
        {localeText('播放页', 'lyrixi_audioplayer_demo_page')}
      </Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <Card>
          <Button className="lyrixi-flex" color="primary" onClick={handleOpen}>
            {localeText('打开播放', 'lyrixi_audioplayer_demo_open')}
          </Button>
        </Card>
      </Page.Main>
      {open ? (
        <div style={{ position: 'fixed', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
          <AudioPlayer.Main
            style={{ pointerEvents: 'auto' }}
            title={localeText('11月10日 15点52分', 'lyrixi_audioplayer_demo_title')}
            source={DEMO_URL}
            transcript={transcriptData}
            onClose={handleClose}
            onDelete={handleDelete}
            onRename={handleRename}
            onError={handleError}
          />
        </div>
      ) : null}
    </Page>
  )
}
