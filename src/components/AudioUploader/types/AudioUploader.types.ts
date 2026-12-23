import type { CSSProperties, ReactNode } from 'react'

import type { AudioProps } from '../../Audio'
import type { FileItem } from '../../../types/File.types'
import type { BridgeUploadFileParams } from '../../../utils/Bridge'

export interface AudioUploaderProps {
  // Value & Display Value
  list?: FileItem[]
  maxCount?: number
  recorderConfig?: AudioProps['recorderConfig']
  uploadPlacement?: 'start' | 'end'

  // Status
  disabled?: boolean
  allowClear?: boolean
  allowChoose?: boolean
  async?: boolean
  reUpload?: boolean

  // Style
  style?: CSSProperties
  className?: string

  // Elements
  children?: ReactNode
  chooseRender?: AudioProps['chooseRender']
  uploadingRender?: AudioProps['uploadingRender']

  getUploadUrl?: BridgeUploadFileParams['getUploadUrl']
  formatHeaders?: BridgeUploadFileParams['formatHeaders']
  formatPayload?: BridgeUploadFileParams['formatPayload']
  formatResponse?: BridgeUploadFileParams['formatResponse']

  // Events
  onBeforeChoose?: AudioProps['onBeforeChoose']
  /** 录音完成后回调，入参已为完整 FileItem */
  onChoose?: AudioProps['onChoose']
  onChange?: AudioProps['onChange']
  onPreview?: AudioProps['onPreview']
}
