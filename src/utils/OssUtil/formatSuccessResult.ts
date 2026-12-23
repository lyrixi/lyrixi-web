// 内库使用-start
import type { FileItem, SuccessResult } from '../../types'
// 内库使用-end

export default function formatSuccessResult(
  data: FileItem,
  message = 'Success'
): SuccessResult<FileItem> {
  return { status: 'success', code: '1', message, data }
}
