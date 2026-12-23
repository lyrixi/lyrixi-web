// 内库使用-start
import type { LocalFile } from '../../types'
// 内库使用-end

// 格式化文件名，如果文件路径是 File 对象，则返回文件名，否则返回文件名和扩展名
export default function formatFileName(localFile: LocalFile): string {
  if (localFile.file instanceof File && localFile.file.name.trim()) {
    return localFile.file.name.trim()
  }
  const fileName = localFile.fileName
  if (typeof fileName === 'string' && fileName.trim()) {
    return fileName.trim()
  }
  const extension = localFile.fileExtension?.replace(/^\./, '')
  if (extension) {
    return `file.${extension}`
  }
  return 'file'
}
