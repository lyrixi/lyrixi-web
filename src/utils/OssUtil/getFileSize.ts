// 内库使用-start
import type { LocalFile } from '../../types'
// 内库使用-end

export default function getFileSize(localFile: LocalFile): number {
  if (typeof localFile.fileSize === 'number' && localFile.fileSize > 0) {
    return localFile.fileSize
  }
  if (localFile.file instanceof File && localFile.file.size > 0) {
    return localFile.file.size
  }
  return 0
}
