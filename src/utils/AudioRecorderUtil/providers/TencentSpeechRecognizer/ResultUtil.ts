import type { TranscriptItem } from '../../../../types/File.types'
import type { TencentSpeechRecognizerResponse, TencentSpeechRecognizerSentenceItem } from './types'

/**
 * 腾讯识别结果文本 / 分段拼接器。
 * 1.0：非稳态只临时接在已定稿后面，slice_type === 2 才写入已定稿。
 * 2.0：同一 sentence_id 覆盖（sentence_type 0 刷新、1 定稿），再按 id 顺序拼接。
 * 分段字段仅透传官方 start_time / end_time（毫秒）与 sentence / voice_text_str，不做自定义切分。
 */
class ResultUtil {
  private committed = ''
  private committedList: TranscriptItem[] = []
  private sentences = new Map<number, TranscriptItem>()
  private pending = ''
  private pendingItem: TranscriptItem | null = null

  reset(): void {
    this.committed = ''
    this.committedList = []
    this.sentences.clear()
    this.pending = ''
    this.pendingItem = null
  }

  /** 新连接的 sentence_id 会从 0 重计，先把当前文本定稿，避免被下一段覆盖。 */
  commitSession(): void {
    this.committed = this.readText()
    this.committedList = this.readList()
    this.sentences.clear()
    this.pending = ''
    this.pendingItem = null
  }

  /** 把一次腾讯识别回调并进已有文本，返回当前完整文本。 */
  toText(response: TencentSpeechRecognizerResponse): string {
    this.merge(response)
    return this.readText()
  }

  /** 把一次腾讯识别回调并进已有分段，返回 [{ startTime, endTime, content }]。 */
  toList(response: TencentSpeechRecognizerResponse): TranscriptItem[] {
    this.merge(response)
    return this.readList()
  }

  private merge(response: TencentSpeechRecognizerResponse): void {
    const list = this.getSentenceList(response)
    if (list.length > 0) {
      this.pending = ''
      this.pendingItem = null
      list.forEach((item) => {
        if (typeof item.sentence_id !== 'number') return
        this.sentences.set(
          item.sentence_id,
          this.toListItem(item.sentence, item.start_time, item.end_time, item.sentence_id)
        )
      })
      return
    }

    const piece = response.result?.voice_text_str
    if (typeof piece === 'string') {
      const listItem = this.toListItem(
        piece,
        response.result?.start_time,
        response.result?.end_time,
        response.result?.index
      )
      if (response.result?.slice_type === 2) {
        this.committed += piece
        this.committedList.push(listItem)
        this.pending = ''
        this.pendingItem = null
      } else {
        this.pending = piece
        this.pendingItem = listItem
      }
    }
  }

  private readText(): string {
    const current = Array.from(this.sentences.keys())
      .sort((left, right) => left - right)
      .map((id) => this.sentences.get(id)?.content ?? '')
      .join('')
    return `${this.committed}${current}${this.pending}`
  }

  private readList(): TranscriptItem[] {
    const current = Array.from(this.sentences.keys())
      .sort((left, right) => left - right)
      .map((id) => {
        const item = this.sentences.get(id)
        return {
          id,
          startTime: item?.startTime ?? 0,
          endTime: item?.endTime ?? 0,
          content: item?.content ?? ''
        }
      })
    const list = [...this.committedList, ...current]
    if (this.pendingItem) {
      list.push(this.pendingItem)
    }
    return list
  }

  private toListItem(
    content: string | undefined,
    startTime?: number,
    endTime?: number,
    id?: number | string
  ): TranscriptItem {
    return {
      id,
      startTime: this.toTime(startTime),
      endTime: this.toTime(endTime),
      content: content ?? ''
    }
  }

  private toTime(value?: number): number {
    return typeof value === 'number' ? value : 0
  }

  private getSentenceList(
    response: TencentSpeechRecognizerResponse
  ): TencentSpeechRecognizerSentenceItem[] {
    const sentences = response.sentences
    if (!sentences) return []
    if (sentences.sentence_list && sentences.sentence_list.length > 0) {
      return sentences.sentence_list
    }
    if (typeof sentences.sentence_id === 'number') {
      return [sentences]
    }
    return []
  }
}

export default ResultUtil
