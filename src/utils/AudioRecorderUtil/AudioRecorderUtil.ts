import type {
  AudioRecorderParams,
  AudioRecorderStatus,
  AudioRecorderResult,
  SpeechRecognizer
} from './types/AudioRecorderUtil.types'
import AudioWorkletRecorder from './utils/AudioWorkletRecorder'
import loadRecorder from './utils/loadRecorder'
import VolumeAnalyser from './utils/VolumeAnalyser'

// 内库使用-start
import LocaleUtil from './../LocaleUtil'
import Toast from './../../components/Toast'
// 内库使用-end

class AudioRecorderUtil {
  private mimeType: string
  private onStatusChange?: AudioRecorderParams['onStatusChange']
  private onTimeChange?: AudioRecorderParams['onTimeChange']
  private onVolumeChange?: AudioRecorderParams['onVolumeChange']
  private volumeAnalyser: VolumeAnalyser | null = null

  // 实时语音识别
  private speechRecognizer?: SpeechRecognizer
  // PCM 数据回调
  private onPcmData?: AudioRecorderParams['onPcmData']
  private audioWorkletRecorder: AudioWorkletRecorder | null = null

  private status: AudioRecorderStatus = 'idle'
  // 媒体流, 需要通过流初始化recorder
  private stream: MediaStream | null = null
  // 媒体录制器
  private recorder: MediaRecorder | null = null
  // 录制数据
  private recorderBlobs: Blob[] = []
  // 计时器
  private timer: ReturnType<typeof setInterval> | null = null
  // 启动时间（用于时长累计，暂停后 resume 会重置）
  private startTime = 0
  // 录音开始时间戳（首次 start 写入，resume 不重置）
  private startAt = 0
  // 累计时长
  private duration = 0

  constructor(params: AudioRecorderParams = {}) {
    this.mimeType = params.mimeType ?? ''
    this.onStatusChange = params.onStatusChange
    this.onTimeChange = params.onTimeChange
    this.onVolumeChange = params.onVolumeChange
    if (this.onVolumeChange) {
      this.volumeAnalyser = new VolumeAnalyser({ onVolumeChange: this.onVolumeChange })
    }

    // 实时语音识别与 PCM 分片共用 AudioWorklet
    this.speechRecognizer = params.speechRecognizer
    this.onPcmData = params.onPcmData
    if (this.onPcmData || this.speechRecognizer) {
      this.audioWorkletRecorder = new AudioWorkletRecorder({
        onPcmData: (data) => {
          this.onPcmData?.(data)
          this.speechRecognizer?.write(data)
        }
      })
    }
  }

  // 申请麦克风，启动 recorder
  async start(): Promise<void> {
    if (this.recorder) return

    // 初始化录音机
    const result = await loadRecorder({
      mimeType: this.mimeType || undefined
    })
    if (result.status === 'error' || !result.data?.recorder || !result.data?.stream) {
      return
    }
    this.recorder = result.data.recorder
    this.stream = result.data.stream
    this.mimeType = result.data.mimeType
    this.recorderBlobs = []
    this.duration = 0
    // 分片回调
    this.recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        this.recorderBlobs.push(event.data)
      }
    }
    this.recorder.start(1000)

    // 音量分析器
    this.volumeAnalyser?.setStream(this.stream)
    this.volumeAnalyser?.start()

    // PCM 数据回调
    if (this.audioWorkletRecorder) {
      await this.audioWorkletRecorder.start(this.stream)
    }

    // 启动计时器
    this.startTime = Date.now()
    this.startAt = this.startTime
    this.startTimer()
    this.setStatus('recording')
    await this.speechRecognizer?.start()
  }

  async pause(): Promise<void> {
    if (this.status !== 'recording') {
      return
    }

    this.duration = this.getDuration()
    this.recorder?.pause()
    // 停止计时器
    this.stopTimer()
    // 停止音量分析器
    this.volumeAnalyser?.stop()
    // 停止 PCM 数据回调
    this.audioWorkletRecorder?.pause()
    await this.speechRecognizer?.pause()

    this.setStatus('paused')
  }

  async resume(): Promise<void> {
    if (this.status !== 'paused') {
      return
    }

    this.startTime = Date.now()
    this.recorder?.resume()
    // 启动计时器
    this.startTimer()
    // 启动音量分析器
    this.volumeAnalyser?.start()
    // 启动 PCM 数据回调
    this.audioWorkletRecorder?.resume()
    await this.speechRecognizer?.resume?.()

    this.setStatus('recording')
  }

  // 获取录音机状态
  getStatus(): AudioRecorderStatus {
    return this.status
  }

  // 更新内部状态并通知 onStatusChange
  private setStatus(status: AudioRecorderStatus): void {
    this.status = status
    this.onStatusChange?.(status)
  }

  // 结束录音并释放资源；返回完整音频 Blob 与时长（毫秒）
  async stop(): Promise<AudioRecorderResult | null> {
    if (!this.recorder) {
      let message = LocaleUtil.locale(
        '当前未在录音',
        'lyrixi_93056cb427bd593dda41364e6bbaa594'
      ) as string
      Toast.open({
        content: message
      })
      return {
        status: 'error',
        message: message
      }
    }

    const duration = this.getDuration()
    const mimeType = this.recorder.mimeType
    const startAt = this.startAt
    const endAt = Date.now()

    // 停止计时器
    this.stopTimer()
    // 先结束识别，再释放录音，避免最终结果被提前掐断
    await this.speechRecognizer?.stop()

    await this.stopRecorder()
    // 停止音量分析器
    this.volumeAnalyser?.destroy()
    // 停止 PCM 数据回调
    this.audioWorkletRecorder?.destroy()
    // 停止麦克风轨道
    this.stopStream()

    const blob = new Blob(this.recorderBlobs, { type: mimeType })

    this.recorder = null
    this.recorderBlobs = []
    this.duration = 0
    this.startTime = 0
    this.startAt = 0
    this.setStatus('idle')

    return {
      status: 'success',
      data: {
        mimeType,
        blob,
        duration,
        startAt,
        endAt
      }
    }
  }

  // 停止麦克风轨道
  private stopStream(): void {
    this.stream?.getTracks().forEach((track) => track.stop())
    this.stream = null
  }

  // 等待 MediaRecorder stop 事件后再继续（保证 chunks 收齐）
  private stopRecorder(): Promise<void> {
    const recorder = this.recorder
    if (!recorder || recorder.state === 'inactive') {
      return Promise.resolve()
    }

    return new Promise((resolve) => {
      recorder.addEventListener('stop', () => resolve(), { once: true })
      recorder.stop()
    })
  }

  // 已录时长（毫秒）；暂停期间不递增
  private getDuration(): number {
    if (this.status === 'paused') {
      return this.duration
    }
    return this.duration + (Date.now() - this.startTime)
  }

  // 定时器开始，触发 onTimeChange
  private startTimer(): void {
    this.stopTimer()
    this.timer = setInterval(() => this.onTimeChange?.(this.getDuration()), 50)
    this.onTimeChange?.(this.getDuration())
  }

  // 停止时长定时器
  private stopTimer(): void {
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
  }
}

export default AudioRecorderUtil
