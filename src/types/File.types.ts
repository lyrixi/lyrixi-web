// 本地上传中间态，字段可能未齐
export interface LocalFile {
  // 文件（File/Blob/本地文件路径/localId），用于上传文件
  file?: File | string
  // 文件地址: createObjectURL、localId、各端临时链接
  fileUrl?: string
  // 本地预览缩略图（如微信 base64）；与 FileItem.fileThumbnail 层级不同
  fileThumbnail?: string
  // 文件名称(不是别名)
  fileName?: string
  // 文件大小
  fileSize?: number
  fileType?: FileType
  // 原始 MIME（如 audio/webm），与 fileType 语义不同
  mimeType?: string
  // 文件扩展名
  fileExtension?: string
  [key: string]: unknown
}

// 列表项上传态，Attach、Media、Audio 等共用
export type FileItemStatus = 'choose' | 'uploading' | 'error' | 'success'

// 语音识别分段；startTime / endTime 为毫秒
export interface TranscriptItem {
  id?: number | string
  name?: string
  startTime: number
  endTime: number
  content: string
}

// 文件/媒体列表单项基础类型，Attach、Media、Audio 共用
export interface FileItem {
  id?: string
  status?: FileItemStatus | string
  // 文件别名
  fileAlias?: string
  // 文件名称(不是别名)
  fileName?: string
  // 展示/预览用地址（选择期：blob、localId、各端临时链；成功后：多为远端 http）
  fileUrl?: string
  fileType?: FileType
  // 各端本地文件描述，Bridge.uploadFile 入参；预览可回落 localFile.fileUrl / localFile.fileThumbnail
  localFile?: LocalFile
  fileSize?: number
  // 选择期上传句柄（File/Blob/路径/localId）；成功后可能被 formatResponse 写成服务端路径
  filePath?: File | string
  className?: string
  fileThumbnail?: string
  // 上传失败等说明；Media.uploadItem 失败时会 Toast 展示
  message?: string
  // 音频时长（毫秒）
  duration?: number
  // 录音开始时间（时间戳，毫秒）
  startAt?: number
  // 录音结束时间（时间戳，毫秒）
  endAt?: number
  // 语音识别分段（录音列表、AudioPlayer）
  transcript?: TranscriptItem[]
  // 图片加载失败, 可以更新此属性的值重新加载图片
  reloadKey?: unknown
  [key: string]: unknown
}

/**
 * 文件业务类型：与 HTML `<input accept>` 大类、Attach `sourceType` / `getAccept` 对齐。
 * 不含笼统的 `file`；未识别时由 {@link inferFileType} 归入最接近的一类（常为 `archive`）。
 */
export type FileType =
  | 'image'
  | 'video'
  | 'audio'
  | 'pdf'
  | 'word'
  | 'excel'
  | 'ppt'
  | 'text'
  | 'archive'
