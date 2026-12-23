// 内库使用-start
import type { ErrorResult, FileItem } from '../../types'
// 内库使用-end

export default function formatErrorResult(message: string): ErrorResult<FileItem> {
  return { status: 'error', code: '0', message }
}
