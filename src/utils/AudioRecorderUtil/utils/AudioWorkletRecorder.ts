interface AudioWorkletRecorderParams {
  onPcmData?: (data: Int16Array) => void
}

const processorCode = `
  class PcmProcessor extends AudioWorkletProcessor {
    constructor() {
      super()
      this.samples = []
      this.position = 0
    }
  
    process(inputs, outputs) {
      const input = inputs[0]?.[0]
      const output = outputs[0]?.[0]
  
      // 输出静音，避免麦克风声音回放
      if (output) output.fill(0)
  
      if (input) {
        const ratio = 16000 / sampleRate
  
        for (let i = 0; i < input.length; i++) {
          this.position += ratio
  
          if (this.position >= 1) {
            this.position -= 1
  
            const sample = Math.max(-1, Math.min(1, input[i]))
            this.samples.push(
              sample < 0 ? sample * 0x8000 : sample * 0x7fff
            )
          }
        }
  
        // 1600 个采样点约等于 100ms
        while (this.samples.length >= 1600) {
          const samples = this.samples.splice(0, 1600)
          const data = new Int16Array(samples)
  
          this.port.postMessage(data.buffer, [data.buffer])
        }
      }
  
      return true
    }
  }
  
  registerProcessor('pcm-processor', PcmProcessor)
  `

class AudioWorkletRecorder {
  private audioContext: AudioContext | null = null
  private source: MediaStreamAudioSourceNode | null = null
  private workletNode: AudioWorkletNode | null = null
  private onPcmData?: AudioWorkletRecorderParams['onPcmData']

  constructor(params: AudioWorkletRecorderParams = {}) {
    this.onPcmData = params.onPcmData
  }

  async start(stream: MediaStream): Promise<void> {
    const audioContext = new AudioContext()
    this.audioContext = audioContext

    const blob = new Blob([processorCode], {
      type: 'text/javascript'
    })
    const url = URL.createObjectURL(blob)

    try {
      await audioContext.audioWorklet.addModule(url)
    } finally {
      URL.revokeObjectURL(url)
    }

    this.source = audioContext.createMediaStreamSource(stream)

    this.workletNode = new AudioWorkletNode(audioContext, 'pcm-processor', {
      numberOfInputs: 1,
      numberOfOutputs: 1,
      outputChannelCount: [1]
    })

    this.workletNode.port.onmessage = (event) => {
      this.onPcmData?.(new Int16Array(event.data))
    }

    this.source.connect(this.workletNode)
    this.workletNode.connect(audioContext.destination)

    if (audioContext.state === 'suspended') {
      await audioContext.resume()
    }
  }

  async pause(): Promise<void> {
    if (this.audioContext?.state === 'running') {
      await this.audioContext.suspend()
    }
  }

  async resume(): Promise<void> {
    if (this.audioContext?.state === 'suspended') {
      await this.audioContext.resume()
    }
  }

  async destroy(): Promise<void> {
    this.workletNode?.port.close()
    this.workletNode?.disconnect()
    this.source?.disconnect()

    this.workletNode = null
    this.source = null

    if (this.audioContext) {
      await this.audioContext.close()
      this.audioContext = null
    }
  }
}

export default AudioWorkletRecorder
