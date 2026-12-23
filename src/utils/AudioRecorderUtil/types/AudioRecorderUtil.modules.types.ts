import _AudioRecorderUtil from '../AudioRecorderUtil'
import TencentSpeechRecognizer from '../providers/TencentSpeechRecognizer'

export type AudioRecorderUtilProviders = {
  TencentSpeechRecognizer: typeof TencentSpeechRecognizer
}

export type AudioRecorderUtilComponents = typeof _AudioRecorderUtil & {
  providers: AudioRecorderUtilProviders
}
