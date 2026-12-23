import OSS from 'ali-oss'

import type { OssAuthorization } from './types'

// 用 STS 凭证实例化 `ali-oss` 客户端；字段不全时返回 `null`
export default function createOssClient(token: OssAuthorization) {
  const { region, endpoint, bucket, stsAccessKeyId, stsAccessKeySecret, stsToken } = token
  if (!region || !bucket || !stsAccessKeyId || !stsAccessKeySecret || !stsToken) {
    return null
  }
  return new OSS({
    region,
    bucket,
    endpoint,
    accessKeyId: stsAccessKeyId,
    accessKeySecret: stsAccessKeySecret,
    stsToken,
    secure: true
  })
}
