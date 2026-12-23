import _AudioRecorderUtil from './AudioRecorderUtil'
import TencentSpeechRecognizer from './providers/TencentSpeechRecognizer'

import type { AudioRecorderUtilComponents } from './types/AudioRecorderUtil.modules.types'

const AudioRecorderUtil = _AudioRecorderUtil as AudioRecorderUtilComponents
AudioRecorderUtil.providers = {
  TencentSpeechRecognizer
}

export default AudioRecorderUtil

export * from './types'
