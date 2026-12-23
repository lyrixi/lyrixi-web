import React from 'react'

import { AudioPlayer, Button, Card, LocaleUtil, Page, Toast } from 'lyrixi-web'

import transcriptData from './transcriptData'

const locale = LocaleUtil.locale

const DEMO_URL =
  'https://dn801701.us.archive.org/0/items/signofthecross_1309_librivox/signofthecross_01_gaume_64kb.mp3'
const INVALID_URL =
  'https://dn801701.us.archive.org/0/items/signofthecross_1309_librivox/signofthecross_01_gaume_64kb.mp3'

function localeText(remark: string, key: string): string {
  const value = locale(remark, key)
  return typeof value === 'string' ? value : remark
}

export default function AudioPlayerApiDemo() {
  const handleClose = () => {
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
        {localeText('命令式播放 API', 'lyrixi_audioplayer_demo_api_page')}
      </Page.Header>
      <Page.Main className="lyrixi-bg-white">
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Button
              className="lyrixi-flex"
              color="primary"
              onClick={() => {
                AudioPlayer.open({
                  title: localeText('11月10日 15点52分', 'lyrixi_audioplayer_demo_title'),
                  source: DEMO_URL,
                  transcript: transcriptData,
                  onClose: handleClose,
                  onDelete: handleDelete,
                  onRename: handleRename,
                  onError: handleError
                })
              }}
            >
              {localeText('打开播放（含文字）', 'lyrixi_audioplayer_demo_open_transcript')}
            </Button>
            <Button
              className="lyrixi-flex"
              color="default"
              onClick={() => {
                AudioPlayer.open({
                  title: localeText('无文字示例', 'lyrixi_audioplayer_demo_waveform_title'),
                  source: DEMO_URL,
                  onClose: handleClose
                })
              }}
            >
              {localeText('打开播放（仅波形）', 'lyrixi_audioplayer_demo_open_waveform')}
            </Button>
            <Button
              className="lyrixi-flex"
              onClick={() => {
                AudioPlayer.open({
                  title: localeText('仅删除', 'lyrixi_audioplayer_demo_delete_only_title'),
                  source: DEMO_URL,
                  onClose: handleClose,
                  onDelete: handleDelete
                })
              }}
            >
              {localeText('打开播放（仅删除）', 'lyrixi_audioplayer_demo_open_delete_only')}
            </Button>
            <Button
              className="lyrixi-flex"
              onClick={() => {
                AudioPlayer.open({
                  title: localeText('无菜单示例', 'lyrixi_audioplayer_demo_no_menu_title'),
                  source: DEMO_URL,
                  onClose: handleClose
                })
              }}
            >
              {localeText('打开播放（无菜单）', 'lyrixi_audioplayer_demo_open_no_menu')}
            </Button>
            <Button
              className="lyrixi-flex"
              onClick={() => {
                AudioPlayer.open({
                  title: localeText('错误音频', 'lyrixi_audioplayer_demo_error_title'),
                  source: INVALID_URL,
                  onClose: handleClose,
                  onError: handleError
                })
              }}
            >
              {localeText('打开播放（错误音频）', 'lyrixi_audioplayer_demo_open_error')}
            </Button>
            <Button className="lyrixi-flex" onClick={() => AudioPlayer.close()}>
              {localeText('关闭播放', 'lyrixi_audioplayer_demo_close')}
            </Button>
          </div>
        </Card>
      </Page.Main>
    </Page>
  )
}
