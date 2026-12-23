import postMultipart from '../postMultipart'

import type { OssAuthorization } from '../../../types'

const GET_OSS_TOKEN_URL = '/files/getOssToken.do'

/** 获取 STS 凭证，供 `OssUtil.uploadFile` 使用。 */
function getOssToken(uploadPath?: string) {
  const form = new FormData()
  if (uploadPath) {
    form.append('uploadPath', uploadPath)
  }
  return postMultipart<OssAuthorization>(GET_OSS_TOKEN_URL, form)
}

export default getOssToken
