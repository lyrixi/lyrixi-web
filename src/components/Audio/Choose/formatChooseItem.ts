// 内库使用-start
import AssetUtil from '../../../utils/AssetUtil'
// 内库使用-end

import createFileName from './../utils/createFileName'

import type { FileItem, TranscriptItem } from '../../../types/File.types'
import type { AudioRecorderResult } from '../../../utils/AudioRecorderUtil'

export function formatChooseItem(
  result: AudioRecorderResult,
  options?: { fileAlias?: string; fileName?: string; transcript?: TranscriptItem[] }
): FileItem | null {
  if (result.status !== 'success' || !result.data) {
    return null
  }
  const { blob, mimeType, duration, startAt, endAt } = result.data
  const fileAlias = options?.fileAlias ?? options?.fileName ?? createFileName()
  const objectUrl = URL.createObjectURL(blob)
  const fileExtension = AssetUtil.getFileExtensionByMimeType(mimeType)
  const fileName = options?.fileName ?? createFileName()

  return {
    status: 'choose',
    fileAlias,
    fileName,
    fileUrl: objectUrl,
    duration,
    startAt,
    endAt,
    transcript: options?.transcript,
    localFile: {
      fileUrl: objectUrl,
      blob,
      file: new File([blob], fileName, { type: mimeType }),
      fileType: 'audio',
      fileSize: blob.size,
      fileName,
      mimeType,
      fileExtension
    }
  }
}
