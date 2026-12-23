// 内库使用-start
import LocaleUtil from '../LocaleUtil'
import type { LocalFile } from '../../types'
// 内库使用-end

const locale = LocaleUtil.locale

// 判断是否为文件
function isFile(value: LocalFile['file']): value is File {
  return typeof value === 'object' && value !== null && 'size' in value
}

// 从文件描述中解析出可供 OSS 上传的二进制体，文件直接返回
export default async function formatFile(file: LocalFile['file']): Promise<Blob | File> {
  if (isFile(file)) {
    return file
  }

  const source = typeof file === 'string' ? file.trim() : ''
  if (!source) {
    throw new Error(
      locale(
        '缺少可上传的文件来源（file 或 fileUrl）',
        'lyrixi_bd18de71a672fd4b14b31267c9ed86b8'
      ) as string
    )
  }

  if (
    source.startsWith('blob:') ||
    source.startsWith('http://') ||
    source.startsWith('https://') ||
    source.startsWith('data:')
  ) {
    const res = await fetch(source)
    if (!res.ok) {
      throw new Error(
        locale('读取本地文件失败', 'lyrixi_d243f22fa24643690b09577d8f756f53') as string
      )
    }
    return res.blob()
  }

  throw new Error(
    locale('暂不支持该文件路径格式', 'lyrixi_f6831c5464a4ae73fa7ec68691d0e1de') as string
  )
}
