import postMultipart from '../postMultipart'

import type { FileAccessUrlData } from './types'

const QUERY_FILE_ACCESS_URL = '/files/queryFileAccessUrl.do'

/** 按库内半路径换取带签名的访问地址（播放 / 预览）。 */
function queryFileAccessUrl(filePath: string) {
  const form = new FormData()
  form.append('filePath', filePath)
  return postMultipart<FileAccessUrlData>(QUERY_FILE_ACCESS_URL, form)
}

export default queryFileAccessUrl
