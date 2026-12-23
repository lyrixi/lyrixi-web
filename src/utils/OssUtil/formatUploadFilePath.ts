import formatUploadPath from './formatUploadPath'

// 生成 OSS 对象键：`{上传目录}/{UUID}_{文件名}`(不带后缀)
export default function formatUploadFilePath(uploadPath: string, fileName: string): string {
  const validUploadPath = formatUploadPath(uploadPath)
  // 去掉敏感字符, 合法化文件名
  const validFileName = (fileName?.trim() || 'file').replace(/[/\\]/g, '_').replace(/\.\./g, '_')
  // 返回`{上传目录}/{UUID}_{文件名}`
  return `${validUploadPath}/${crypto.randomUUID()}_${validFileName}`
}
