// 内库使用-start
import LocaleUtil from '../LocaleUtil'
// 内库使用-end

const locale = LocaleUtil.locale

// 去掉首尾斜杠、校验路径 traversal，空目录时回退为 `files`
export default function formatUploadPath(uploadPath: string): string {
  let trimmed = uploadPath.trim()
  while (trimmed.startsWith('/')) {
    trimmed = trimmed.slice(1)
  }
  while (trimmed.endsWith('/')) {
    trimmed = trimmed.slice(0, -1)
  }
  if (!trimmed) {
    return 'files'
  }
  if (trimmed.includes('..') || trimmed.includes('\\')) {
    throw new Error(locale('上传目录不合法', 'lyrixi_665dd2396b25a96bd7a1a5e7c7f94ae3') as string)
  }
  return trimmed
}
