/** 由 MIME（如 audio/webm;codecs=opus）解析扩展名，不含点号 */
function getFileExtensionByMimeType(mimeType: string): string {
  const normalized = mimeType.split(';')[0]?.trim().toLowerCase() ?? ''
  const subtype = normalized.split('/')[1]?.trim() ?? ''
  return subtype || 'webm'
}

export default getFileExtensionByMimeType
