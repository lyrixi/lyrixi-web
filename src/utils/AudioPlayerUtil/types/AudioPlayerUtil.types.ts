import type { ErrorResult, SuccessResult } from '../../../types'

/**
 * idle：未加载完成、加载失败无 audio，或 destroy 后；
 * ready：音源已加载，可播放（暂停以外的未播放态）；
 * paused：仅从 playing 经 pause 进入。
 */
export type AudioPlayerStatus = 'idle' | 'loading' | 'ready' | 'playing' | 'paused' | 'ended'

/** AudioPlayerUtil 错误码
  MEDIA_ERR_ABORTED: '用户主动中止加载'
  MEDIA_ERR_NETWORK: '网络错误'
  MEDIA_ERR_DECODE: '音频解码失败'
  MEDIA_ERR_SRC_NOT_SUPPORTED: '音频格式不支持或资源不可用'
*/
export type LoadAudioResultCode =
  | 'MEDIA_ERR_ABORTED'
  | 'MEDIA_ERR_NETWORK'
  | 'MEDIA_ERR_DECODE'
  | 'MEDIA_ERR_SRC_NOT_SUPPORTED'

export type LoadAudioResultData = {
  source: string
  audio: HTMLAudioElement
  // 音频缓冲区，用于计算音量、获取音频时长等
  audioBuffer: AudioBuffer | null
  // 音频时长
  duration?: number
}

export type LoadAudioResult = SuccessResult<LoadAudioResultData> | ErrorResult

export interface AudioPlayerParams {
  onStatusChange?: (status: AudioPlayerStatus) => void
  onTimeChange?: (currentTime: number) => void
  onDurationChange?: (duration: number) => void
  onEnded?: () => void
  onError?: (result: LoadAudioResult) => void
}
