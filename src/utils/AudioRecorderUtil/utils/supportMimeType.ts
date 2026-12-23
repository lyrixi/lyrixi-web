/** 解析当前环境可用的 MediaRecorder MIME */
function supportMimeType(preferred?: string): string {
  const candidates = preferred
    ? [preferred, 'audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']
    : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']

  if (typeof MediaRecorder === 'undefined') {
    return candidates[0] ?? 'audio/webm'
  }

  for (const mimeType of candidates) {
    if (MediaRecorder.isTypeSupported(mimeType)) {
      return mimeType
    }
  }
  return ''
}

export default supportMimeType
