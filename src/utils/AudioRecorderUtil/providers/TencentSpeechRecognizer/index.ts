import type { SpeechRecognizer, SpeechRecognizerParams } from '../../types/AudioRecorderUtil.types'
import type { TencentSpeechRecognizerResponse, TencentSpeechRecognizerSentenceItem } from './types'

import ResultUtil from './ResultUtil'
import SpeechRecognizerV2 from './SpeechRecognizer'

interface TencentSpeechRecognizerParams extends SpeechRecognizerParams {
  getWebSocketUrl: () => Promise<string | null>
}

export type { TencentSpeechRecognizerResponse, TencentSpeechRecognizerSentenceItem }

/**
 * 腾讯云实时语音识别 2.0 适配器。
 * 作为 AudioRecorderUtil 的 speechRecognizer 传入后，由录音转调 start / pause / resume / stop，并把 PCM 写入 write()。
 * resultType 为 text / list 时分别返回拼接文本或官方分段列表，否则原样透传腾讯结果。
 */
export default class TencentSpeechRecognizer implements SpeechRecognizer {
  private recognizer: SpeechRecognizerV2 | null = null
  private recognizing = false
  private resultUtil = new ResultUtil()
  private getWebSocketUrl: () => Promise<string | null>
  private resultType: SpeechRecognizerParams['resultType']
  private onError: SpeechRecognizerParams['onError']
  /** 内部统一吃腾讯原始结果，再按 resultType 转成对外回调入参 */
  private onChange: SpeechRecognizerParams['onChange']
  private onComplete: SpeechRecognizerParams['onComplete']

  constructor(params: TencentSpeechRecognizerParams) {
    const {
      getWebSocketUrl,
      resultType = 'text',
      onChange = null,
      onComplete = null,
      onError = null
    } = params
    this.getWebSocketUrl = getWebSocketUrl
    this.onError = onError
    this.resultType = resultType
    this.onChange = onChange
    this.onComplete = onComplete
  }

  async start(): Promise<void> {
    if (this.recognizer || this.recognizing) {
      return
    }

    // 新连接的 sentence_id 从 0 重计，先把上一段文本定稿，避免覆盖
    if (this.resultType === 'text' || this.resultType === 'list') {
      this.resultUtil.commitSession()
    }

    this.recognizing = true
    const recognizer = new SpeechRecognizerV2({
      getWebSocketUrl: this.getWebSocketUrl,
      onRecognitionChange: (result) => {
        if (this.resultType === 'text') {
          this.onChange?.(this.resultUtil.toText(result))
        } else if (this.resultType === 'list') {
          this.onChange?.(this.resultUtil.toList(result))
        } else {
          this.onChange?.(result)
        }
      },
      onRecognitionComplete: (result) => {
        if (this.resultType === 'text') {
          this.onComplete?.(this.resultUtil.toText(result))
        } else if (this.resultType === 'list') {
          this.onComplete?.(this.resultUtil.toList(result))
        } else {
          this.onComplete?.(result)
        }

        if (this.recognizer === recognizer) {
          this.recognizer = null
        }
      },
      onError: (error) => {
        if (this.recognizer === recognizer) {
          this.recognizer = null
        }
        this.onError?.(error)
      }
    })
    this.recognizer = recognizer

    try {
      await recognizer.start()
    } catch (error) {
      if (this.recognizer === recognizer) {
        this.recognizer = null
      }
      this.onError?.(error)
      throw error
    } finally {
      this.recognizing = false
    }
  }

  write(data: Int16Array): void {
    this.recognizer?.write(data)
  }

  // 与 stop 共用结束流程，等 final 触发 onComplete；文本保留给 resume 续拼
  async pause(): Promise<void> {
    await this.complete()
  }

  async resume(): Promise<void> {
    await this.start()
  }

  async stop(): Promise<void> {
    await this.complete()
    // onComplete 之后再清空，避免最终回调拿到空文本；下次新开录音从空开始
    this.resultUtil.reset()
  }

  // 发 end、等 final 包触发 onRecognitionComplete / onComplete，再关连接
  private async complete(): Promise<void> {
    const recognizer = this.recognizer
    if (!recognizer) {
      return
    }
    recognizer.stop()

    // 等待一小段时间让 final 包回来；随后关闭
    await new Promise((resolve) => {
      setTimeout(resolve, 300)
    })
    recognizer.close()
    if (this.recognizer === recognizer) {
      this.recognizer = null
    }
  }
}
