import React, { createRef } from 'react'

import type { AudioRecorderMainRef, AudioRecorderOpenParams } from '../types'

import Main from '../Main'
import audioRecorderInstance from './AudioRecorderInstance'
import { audioRecorderOpenHistoryParam, audioRecorderOpenId } from './constants'
import close from './close'
import destroy from './destroy'

// 内库使用-start
import { createRoot } from '../../../utils/ReactDOMClientCompat'
import HistoryUtil from '../../../utils/HistoryUtil'
// 内库使用-end

// 打开录音；参数透传给 Main。全局仅允许一个，已存在则直接 return
export default function open(params: AudioRecorderOpenParams = {}): HTMLDivElement | null {
  if (audioRecorderInstance.rootElement || document.getElementById(audioRecorderOpenId)) {
    return audioRecorderInstance.rootElement
  }

  const { portal: externalPortal, ...recorderProps } = params
  const portal = externalPortal || document.getElementById('root') || document.body
  const rootElement = document.createElement('div')
  rootElement.id = audioRecorderOpenId
  portal.appendChild(rootElement)

  const root = createRoot(rootElement)
  audioRecorderInstance.root = root
  audioRecorderInstance.rootElement = rootElement
  const mainRef = createRef<AudioRecorderMainRef>()
  audioRecorderInstance.mainRef = mainRef
  // 外部的 onClose 统一在 close 函数里回调
  audioRecorderInstance.onClose = recorderProps.onClose || null

  const addHistory = () => {
    HistoryUtil.navigate(audioRecorderOpenHistoryParam, {
      onBack: (params?: Record<string, unknown>) => {
        // close方法需要销毁实例
        if (params?.destroy) {
          destroy()
        }
        // 手动收起悬浮条
        else if (params?.isCollapse) {
          console.log('已经手动收起悬浮条, 无需再收起')
        }
        // 浏览器返回时收起为悬浮条
        else {
          audioRecorderInstance.mainRef?.current?.collapse()
        }
      }
    })
  }

  root.render(
    <Main
      ref={mainRef}
      {...recorderProps}
      onClose={() => {
        close()
      }}
      onExpand={addHistory}
      onCollapse={() => {
        HistoryUtil.back({ isCollapse: true })
      }}
    />
  )

  // 增加历史回退功能：浏览器返回时收起为悬浮条，不销毁实例
  addHistory()

  return rootElement
}
