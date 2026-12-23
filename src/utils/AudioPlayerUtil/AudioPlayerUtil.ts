import loadAudio from './utils/loadAudio'
import getAudioVolumes from './utils/getAudioVolumes'
// 工具类
import getChannelVolumes from './utils/getChannelVolumes'

// 内库使用-start
import MathUtil from './../MathUtil'
import LocaleUtil from './../LocaleUtil'
import Toast from './../../components/Toast'
// 内库使用-end

import type {
  AudioPlayerParams,
  AudioPlayerStatus,
  LoadAudioResult,
  LoadAudioResultCode
} from './types/AudioPlayerUtil.types'

class AudioPlayerUtil {
  // 工具类
  // 按段从 channel 采样，供波形条渲染 (当网络地址跨域无法获取audioBuffer时，后台可直接给前端channelData数据)
  static getChannelVolumes = getChannelVolumes

  private onStatusChange?: AudioPlayerParams['onStatusChange']
  private onTimeChange?: AudioPlayerParams['onTimeChange']
  private onDurationChange?: AudioPlayerParams['onDurationChange']
  private onEnded?: AudioPlayerParams['onEnded']
  private onError?: AudioPlayerParams['onError']

  private status: AudioPlayerStatus = 'idle'
  private audio: HTMLAudioElement | null = null
  private audioBuffer: AudioBuffer | null = null
  private duration: number | undefined = undefined
  // loadSource 成功后保留，供 getAudioVolumes 复用
  private source: string = ''
  // 仅 Blob 转 Object URL 时赋值，destroy 时 revoke
  private timer: ReturnType<typeof setInterval> | null = null
  private volume = 1
  private rate = 1

  constructor(params: AudioPlayerParams = {}) {
    this.onStatusChange = params.onStatusChange
    this.onTimeChange = params.onTimeChange
    this.onDurationChange = params.onDurationChange
    this.onEnded = params.onEnded
    this.onError = params.onError
  }

  // 加载音频源（URL、blob: 或 Blob）；失败走 onError，并返回 LoadAudioResult
  async loadSource(source: string): Promise<LoadAudioResult> {
    if (!source) {
      return {
        status: 'error',
        message: LocaleUtil.locale('无音频源', 'lyrixi_fbbf2b1b4a7eb40671a91a0253781576') as string
      }
    }
    if (this.audio) {
      return {
        status: 'error',
        message: LocaleUtil.locale(
          '请先destroy上个音频, 才能加载新音频',
          'lyrixi_1bc2dee05746ab00862970459150cee8'
        ) as string
      }
    }

    this.setStatus('loading')

    const result = await loadAudio(source, {
      volume: this.volume,
      rate: this.rate
    })
    if (result.status === 'success' && result.data?.audio) {
      this.audio = result.data.audio
      this.audioBuffer = result.data.audioBuffer
      this.duration = result.data.duration
      this.source = source
      this.setStatus('ready')
      this.onDurationChange?.(this.getDuration())
      this.audio.addEventListener('durationchange', this.handleDurationChange)
      this.audio.addEventListener('ended', this.handleEnded)
      this.audio.addEventListener('error', this.handleError)
      return result
    }

    this.setStatus('idle')
    this.onError?.(result)
    return result
  }

  // 基于已 loadSource 的音源采样振幅峰值；未加载则返回 null
  getAudioVolumes(volumeCount?: number): Promise<number[] | null> {
    if (!this.audioBuffer || !this.source) {
      return Promise.resolve(null)
    }
    return getAudioVolumes(this.audioBuffer || this.source, volumeCount)
  }

  // 开始播放
  async play(): Promise<void> {
    if (!this.audio) {
      Toast.open({
        content: LocaleUtil.locale(
          '音频未加载完成',
          'lyrixi_121861c8e800d76b62b24c9a361a8d25'
        ) as string
      })
      return
    }

    if (this.status === 'playing') {
      return
    }

    try {
      await this.audio?.play()
      this.startTimer()
      this.setStatus('playing')
    } catch (error) {
      Toast.open({
        content: LocaleUtil.locale(
          '无法开始播放',
          'lyrixi_0f84f33058e597444118b532eb53ed2f'
        ) as string
      })
    }
  }

  // 暂停播放
  pause(): void {
    if (this.status !== 'playing') {
      return
    }

    this.audio?.pause()
    this.stopTimer()
    this.setStatus('paused')
  }

  // 指定播放位置（毫秒）
  seek(time: number): void {
    if (!this.audio) {
      return
    }

    const duration = this.getDuration()
    if (duration <= 0) {
      return
    }

    const seekTime = MathUtil.clamp(time, 0, duration)
    this.audio.currentTime = seekTime / 1000
    this.onTimeChange?.(seekTime)
  }

  // 销毁播放器
  destroy(): void {
    if (!this.audio) return
    this.setStatus('idle')

    this.stopTimer()
    this.audio.pause()
    this.audio?.removeEventListener('durationchange', this.handleDurationChange)
    this.audio?.removeEventListener('ended', this.handleEnded)
    this.audio?.removeEventListener('error', this.handleError)
    this.audio.currentTime = 0
    this.audio.src = ''
    // this.audio.duration = 0
    this.onTimeChange?.(0)
    this.onDurationChange?.(0)
    this.audio = null
    this.audioBuffer = null
    this.duration = undefined
    this.source = ''
  }

  private handleDurationChange = (): void => {
    this.onDurationChange?.(this.getDuration())
  }

  private handleEnded = (): void => {
    this.stopTimer()
    this.setStatus('ended')
    this.onTimeChange?.(this.getCurrentTime())
    this.onEnded?.()
  }

  private handleError = (error: ErrorEvent): void => {
    this.onError?.({
      status: 'error',
      code: error.error?.code as LoadAudioResultCode,
      message: error.error?.message ?? ''
    })
  }

  getStatus(): AudioPlayerStatus {
    return this.status
  }

  // 音频总时长
  getDuration(): number {
    if (this.duration) {
      return this.duration
    }
    if (!this.audio) {
      return 0
    }
    const duration = this.audio.duration
    if (!Number.isFinite(duration) || duration <= 0) {
      return 0
    }
    return Math.round(duration * 1000)
  }

  // 当前播放时间（毫秒）
  getCurrentTime(): number {
    if (!this.audio) {
      return 0
    }
    const currentTime = this.audio.currentTime
    if (!Number.isFinite(currentTime) || currentTime < 0) {
      return 0
    }
    return Math.round(currentTime * 1000)
  }

  // 音量
  getVolume(): number {
    return this.volume
  }
  setVolume(volume: number): void {
    this.volume = MathUtil.clamp(volume, 0, 1)
    if (this.audio) {
      this.audio.volume = this.volume
    }
  }

  // 播放速度
  getRate(): number {
    return this.rate
  }

  setRate(rate: number): void {
    if (!this.audio) return
    this.rate = MathUtil.clamp(rate, 0.5, 3)
    this.audio.playbackRate = this.rate
  }

  // 启动定时器
  private startTimer(): void {
    this.stopTimer()
    this.timer = setInterval(() => {
      this.onTimeChange?.(this.getCurrentTime())
    }, 50)
    this.onTimeChange?.(this.getCurrentTime())
  }

  // 停止定时器
  private stopTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
  }

  // 设置状态
  private setStatus(status: AudioPlayerStatus): void {
    this.status = status
    this.onStatusChange?.(status)
  }
}

export default AudioPlayerUtil
