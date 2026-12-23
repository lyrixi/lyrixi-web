export interface TencentSpeechRecognizerSentenceItem {
  sentence?: string
  sentence_id?: number
  sentence_type?: number
  speaker_id?: number
  start_time?: number
  end_time?: number
}

export interface TencentSpeechRecognizerSentences extends TencentSpeechRecognizerSentenceItem {
  voice_text_str?: string
  sentence_list?: TencentSpeechRecognizerSentenceItem[]
}

/** 经典实时识别 result 字段（非 result_mod=1 时可能返回） */
export interface TencentSpeechRecognizerClassicResult {
  voice_text_str?: string
  slice_type?: number
  index?: number
  start_time?: number
  end_time?: number
}

export interface TencentSpeechRecognizerResponse {
  code: number
  message?: string
  voice_id?: string
  message_id?: string
  final?: number
  sentences?: TencentSpeechRecognizerSentences
  result?: TencentSpeechRecognizerClassicResult
}

export type TencentSpeechRecognizerMessageHandler = (
  result: TencentSpeechRecognizerResponse
) => void
export type TencentSpeechRecognizerErrorHandler = (error: unknown) => void

export interface SpeechRecognizerV2Params {
  getWebSocketUrl: () => Promise<string | null>
  onRecognitionStart?: TencentSpeechRecognizerMessageHandler
  onRecognitionChange?: TencentSpeechRecognizerMessageHandler
  onRecognitionComplete?: TencentSpeechRecognizerMessageHandler
  onError?: TencentSpeechRecognizerErrorHandler
}
