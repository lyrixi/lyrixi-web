import type { ErrorResult, SuccessResult, TranscriptItem } from '../../../types'

export type AudioRecorderStatus = 'idle' | 'recording' | 'paused'

export type LoadRecorderResultData = {
  recorder: MediaRecorder
  stream: MediaStream
  mimeType: string
  duration: number
}

export type LoadRecorderResult = SuccessResult<LoadRecorderResultData> | ErrorResult

export type AudioRecorderResultData = {
  blob: Blob
  mimeType: string
  duration: number
  // 录音开始时间（时间戳，毫秒）
  startAt: number
  // 录音结束时间（时间戳，毫秒）
  endAt: number
}

// `stop()` 返回的录音结果
export type AudioRecorderResult = SuccessResult<AudioRecorderResultData> | ErrorResult

// 实时语音识别参数。resultType 为 text / list 时回调字符串或分段列表，否则透传识别结果
export interface SpeechRecognizerParams {
  resultType?: 'text' | 'list'
  onChange?: ((result: string | TranscriptItem[] | unknown) => void) | null
  onComplete?: ((result: string | TranscriptItem[] | unknown) => void) | null
  onError?: ((error: unknown) => void) | null
  [key: string]: any
}

/**
 * 实时语音识别适配器，例如 `AudioRecorderUtil.providers.TencentSpeechRecognizer`。
 * 录音 `start` / `pause` / `resume` / `stop` 时转调同名方法，PCM 分片写入 `write`。
 */
export interface SpeechRecognizer {
  start: () => void | Promise<void>
  pause: () => void | Promise<void>
  resume?: () => void | Promise<void>
  stop: () => void | Promise<void>
  write: (data: Int16Array) => void
}

export interface AudioRecorderParams {
  mimeType?: string
  speechRecognizer?: SpeechRecognizer
  onStatusChange?: (status: AudioRecorderStatus) => void
  onTimeChange?: (time: number) => void
  // 录音中麦克风音量，取值 0–1；暂停或未录音时不回调
  onVolumeChange?: (volume: number) => void
  onPcmData?: (data: Int16Array) => void
}
