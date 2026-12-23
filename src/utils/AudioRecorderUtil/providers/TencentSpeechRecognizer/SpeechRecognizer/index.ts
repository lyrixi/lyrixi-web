import type {
  SpeechRecognizerV2Params,
  TencentSpeechRecognizerErrorHandler,
  TencentSpeechRecognizerMessageHandler,
  TencentSpeechRecognizerResponse
} from '../types'

/** 腾讯云实时语音识别 2.0 WebSocket 客户端（自定义 PCM 数据源） */
export default class SpeechRecognizerV2 {
  private socket: WebSocket | null = null
  // 签名成功标志
  private isSign = false
  // 识别完成标志
  private isRecognizeComplete = false
  // 是否可以发送数据标志
  private canWrite = false

  private getWebSocketUrl: () => Promise<string | null>
  private onRecognitionStart: TencentSpeechRecognizerMessageHandler
  private onRecognitionChange: TencentSpeechRecognizerMessageHandler
  private onRecognitionComplete: TencentSpeechRecognizerMessageHandler
  private onError: TencentSpeechRecognizerErrorHandler

  constructor(params: SpeechRecognizerV2Params) {
    this.getWebSocketUrl = params.getWebSocketUrl
    this.onRecognitionStart = params.onRecognitionStart ?? (() => undefined)
    this.onRecognitionChange = params.onRecognitionChange ?? (() => undefined)
    this.onRecognitionComplete = params.onRecognitionComplete ?? (() => undefined)
    this.onError = params.onError ?? (() => undefined)
  }

  async start(): Promise<void> {
    this.socket = null

    this.isSign = false

    this.isRecognizeComplete = false

    this.canWrite = false

    const webSocketUrl = await this.getWebSocketUrl()
    if (!webSocketUrl) {
      this.onError('请确认是否填入账号信息')
      return
    }

    await new Promise<void>((resolve, reject) => {
      const socket = new WebSocket(webSocketUrl)
      this.socket = socket

      let settled = false
      const settleOk = () => {
        if (settled) return
        settled = true
        resolve()
      }
      const settleErr = (error: unknown) => {
        if (settled) return
        settled = true
        reject(error instanceof Error ? error : new Error(String(error)))
      }

      socket.onopen = () => {
        // 握手成功以首包 code===0 为准；open 仅表示 TCP/WS 已连上
      }

      socket.onmessage = (event) => {
        try {
          const response = JSON.parse(String(event.data)) as TencentSpeechRecognizerResponse
          if (response.code !== 0) {
            if (socket.readyState === WebSocket.OPEN) {
              socket.close()
            }
            this.canWrite = false
            this.onError(response)
            settleErr(response.message || `ASR error code ${response.code}`)
            return
          }

          if (!this.isSign) {
            this.isSign = true
            this.canWrite = true
            this.onRecognitionStart(response)
            settleOk()
          }

          if (response.final === 1) {
            this.isRecognizeComplete = true
            this.canWrite = false
            this.onRecognitionComplete(response)
            if (socket.readyState === WebSocket.OPEN) {
              socket.close(1000)
            }
            return
          }

          this.onRecognitionChange(response)
        } catch (error) {
          console.log('[TencentSpeechRecognizer] onmessage parse error', error)
        }
      }

      socket.onerror = (event) => {
        if (this.isRecognizeComplete) return
        this.canWrite = false
        this.onError(event)
        settleErr('WebSocket error')
      }

      socket.onclose = (event) => {
        this.canWrite = false
        if (!this.isRecognizeComplete && !settled) {
          this.onError(event)
          settleErr('WebSocket closed before recognition start')
        }
      }
    })
  }

  // PCM数据写入
  write(data: Int16Array): void {
    const socket = this.socket
    // 增加open的判断，是为了确保WebSocket在触发stop时会有延迟，导致canWrite延迟
    if (!this.canWrite || !socket || socket.readyState !== WebSocket.OPEN) return
    // Int16Array 是 PCM 采样视图；WebSocket 发送同一段内存的 ArrayBuffer 字节
    const { buffer, byteOffset, byteLength } = data
    if (!(buffer instanceof ArrayBuffer)) {
      return
    }
    socket.send(
      byteOffset === 0 && byteLength === buffer.byteLength
        ? buffer
        : buffer.slice(byteOffset, byteOffset + byteLength)
    )
  }

  stop(): void {
    const socket = this.socket
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: 'end' }))
      this.isRecognizeComplete = true
      this.canWrite = false
    }
  }

  close(): void {
    this.canWrite = false
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.close(1000)
    }
    this.socket = null
  }
}
