import type { LoadRecorderResult } from '../types/AudioRecorderUtil.types'

import supportMimeType from './supportMimeType'

// 内部使用-start
import LocaleUtil from '../../LocaleUtil'
import Toast from '../../../components/Toast'
// 内部使用-end

// 初始化录音机
async function loadRecorder({ mimeType }: { mimeType?: string } = {}): Promise<LoadRecorderResult> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    const isHttps = typeof window.location !== 'undefined' && window.location.protocol === 'https:'
    const message = isHttps
      ? LocaleUtil.locale('当前环境不支持录音', 'lyrixi_aae18ebc25e3cf06ed87b9ab87619b7d')
      : LocaleUtil.locale(
          'http不支持录音, 请使用https域名',
          'lyrixi_a984b1d610ab7ffcc498da28829251b3'
        )
    Toast.open({
      content: message as string
    })

    return {
      status: 'error',
      message: message as string
    }
  }

  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const currentMimeType = supportMimeType(mimeType)

  const recorder =
    currentMimeType && MediaRecorder.isTypeSupported(currentMimeType)
      ? new MediaRecorder(stream, { mimeType: currentMimeType })
      : new MediaRecorder(stream)

  return {
    status: 'success',
    data: {
      recorder,
      stream,
      mimeType: recorder.mimeType || currentMimeType,
      duration: 0
    }
  }
}

export default loadRecorder
