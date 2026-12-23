// 内库使用-start
import LocaleUtil from '../LocaleUtil'
// 内库使用-end

import type { OssAuthorization } from './types'

const locale = LocaleUtil.locale

const requiredFields: { key: keyof OssAuthorization; label: string }[] = [
  { key: 'region', label: 'region' },
  { key: 'bucket', label: 'bucket' },
  { key: 'stsAccessKeyId', label: 'stsAccessKeyId' },
  { key: 'stsAccessKeySecret', label: 'stsAccessKeySecret' },
  { key: 'stsToken', label: 'stsToken' }
]

// 校验凭证是否齐全，齐全返回true，否则返回可读错误文案
export default function validateAuthorization(authorization?: OssAuthorization): string | true {
  if (!authorization || typeof authorization !== 'object') {
    return locale(
      '缺少 OSS 凭证（authorization）',
      'lyrixi_3de351436f098e8a84ecdb4c563bb5cf'
    ) as string
  }

  const missing = requiredFields
    .filter(({ key }) => {
      const value = authorization[key]
      return typeof value !== 'string' || !value.trim()
    })
    .map(({ label }) => label)

  if (missing.length === 0) {
    return true
  }
  return locale('OSS 凭证不完整，缺少：{0}', 'lyrixi_b003f80279644797396e198c4cc5472d', [
    missing.join('、')
  ]) as string
}
