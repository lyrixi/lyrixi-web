import type { FileItem } from '../../types/File.types'

// 展示用文件名：优先 `fileAlias`，其次 `fileName`，最后 `fileUrl`
function getFileDisplayName(item?: FileItem | null): string {
  if (!item) {
    return ''
  }
  const fileAlias = typeof item.fileAlias === 'string' ? item.fileAlias.trim() : ''
  if (fileAlias) {
    return fileAlias
  }
  const fileName = typeof item.fileName === 'string' ? item.fileName.trim() : ''
  if (fileName) {
    return fileName
  }
  const fileUrl = item.fileUrl
  if (typeof fileUrl === 'string' && fileUrl.trim()) {
    return fileUrl.trim()
  }
  return ''
}

export default getFileDisplayName
