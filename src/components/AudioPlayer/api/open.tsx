import React from 'react'

import type { AudioPlayerOpenParams } from '../types'

import Main from '../Main'
import audioPlayerInstance from './AudioPlayerInstance'
import close from './close'
import destroy from './destroy'
import { audioPlayerOpenHistoryParam, audioPlayerOpenId } from './constants'

// 内库使用-start
import { createRoot } from '../../../utils/ReactDOMClientCompat'
import HistoryUtil from '../../../utils/HistoryUtil'
// 内库使用-end

// 打开播放器；参数透传给 Main。全局仅允许一个，已存在则直接 return
export default function open(params: AudioPlayerOpenParams): HTMLDivElement | null {
  if (audioPlayerInstance.rootElement || document.getElementById(audioPlayerOpenId)) {
    return audioPlayerInstance.rootElement
  }

  const { portal: externalPortal, ...playerProps } = params
  const portal = externalPortal || document.getElementById('root') || document.body
  const rootElement = document.createElement('div')
  rootElement.id = audioPlayerOpenId
  portal.appendChild(rootElement)

  const root = createRoot(rootElement)
  audioPlayerInstance.root = root
  audioPlayerInstance.rootElement = rootElement
  // 外部的onClose统一放close函数里回调
  audioPlayerInstance.onClose = playerProps.onClose || null

  root.render(
    <Main
      {...playerProps}
      onClose={() => {
        close()
      }}
    />
  )

  // 增加历史回退功能
  HistoryUtil.navigate(audioPlayerOpenHistoryParam, {
    onBack: () => {
      destroy()
    }
  })

  return rootElement
}
