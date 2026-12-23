export type VolumeAnalyserParams = {
  onVolumeChange: (volume: number) => void
}

type AnalyserTimeDomainData = Parameters<AnalyserNode['getByteTimeDomainData']>[0]

/** 将麦克风流转为 0–1 音量并通过回调推送 */
class VolumeAnalyser {
  private onVolumeChange: VolumeAnalyserParams['onVolumeChange']
  private audioContext: AudioContext | null = null
  private analyser: AnalyserNode | null = null
  private source: MediaStreamAudioSourceNode | null = null
  private frameId: number | null = null
  private timeDomainData: AnalyserTimeDomainData | null = null

  constructor(params: VolumeAnalyserParams) {
    this.onVolumeChange = params.onVolumeChange
  }

  setStream(stream: MediaStream): void {
    this.destroy()

    const AudioContextCtor =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined
    if (!AudioContextCtor) {
      return
    }

    this.audioContext = new AudioContextCtor()
    void this.audioContext.resume()

    this.analyser = this.audioContext.createAnalyser()
    this.analyser.fftSize = 2048
    this.analyser.smoothingTimeConstant = 0.8

    this.source = this.audioContext.createMediaStreamSource(stream)
    this.source.connect(this.analyser)

    // getByteTimeDomainData 缓冲：时域波形，Uint8 为 0–255，128 表示静音
    this.timeDomainData = new Uint8Array(new ArrayBuffer(this.analyser.fftSize))
  }

  start(): void {
    this.stop()

    if (!this.analyser || !this.timeDomainData) {
      return
    }

    const tick = () => {
      if (!this.analyser || !this.timeDomainData) {
        return
      }
      this.onVolumeChange(this.getVolume(this.analyser, this.timeDomainData))
      this.frameId = requestAnimationFrame(tick)
    }

    this.frameId = requestAnimationFrame(tick)
  }

  stop(): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId)
      this.frameId = null
    }
  }

  destroy(): void {
    this.stop()
    this.source?.disconnect()
    this.source = null
    this.analyser?.disconnect()
    this.analyser = null
    this.timeDomainData = null

    if (this.audioContext && this.audioContext.state !== 'closed') {
      void this.audioContext.close()
    }
    this.audioContext = null
  }

  private getVolume(analyser: AnalyserNode, data: AnalyserTimeDomainData): number {
    analyser.getByteTimeDomainData(data)

    let sumSquares = 0
    for (let i = 0; i < data.length; i++) {
      const normalized = (data[i] - 128) / 128
      sumSquares += normalized * normalized
    }

    const rms = Math.sqrt(sumSquares / data.length)
    return Math.min(1, rms * 2.5)
  }
}

export default VolumeAnalyser
