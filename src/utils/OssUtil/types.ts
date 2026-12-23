import type { CommonResult, FileItem, LocalFile } from '../../types'

/** 直传 OSS 所需的 STS 凭证（由业务侧调用 `getOssToken` 等接口获取后传入）。 */
export type OssAuthorization = {
  region?: string
  endpoint?: string
  bucket?: string
  stsAccessKeyId?: string
  stsAccessKeySecret?: string
  stsToken?: string
}

/** 直传 OSS 单文件上传入参。 */
export type OssUploadFileParams = {
  localFile: LocalFile
  uploadPath: string
  authorization: OssAuthorization
  // 上传进度 0～1
  onProgress?: (percent: number) => void
  // 分片大小（字节Byte），默认 1024 * 1024 = 1MB
  partSize?: number
  // 并行上传分片数，默认 4
  parallel?: number
  onSuccess?: (result: CommonResult<FileItem>) => void
  onError?: (result: CommonResult<FileItem>) => void
}
