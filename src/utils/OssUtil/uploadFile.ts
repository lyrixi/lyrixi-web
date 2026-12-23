// 内库使用-start
import LocaleUtil from '../LocaleUtil'
// 内库使用-end

import formatUploadFilePath from './formatUploadFilePath'
import createOssClient from './createOssClient'
import formatErrorResult from './formatErrorResult'
import getOssErrorMessage from './getOssErrorMessage'
import formatSuccessResult from './formatSuccessResult'
import formatFile from './formatFile'
import formatFileName from './formatFileName'
import getFileSize from './getFileSize'
import validateAuthorization from './validateAuthorization'
import type { OssUploadFileParams } from './types'

const locale = LocaleUtil.locale

/**
 * 校验入参 → 直传 OSS（小文件 put，大文件分片）；STS 由业务侧取得后通过 `authorization` 传入。
 * 成功时返回库内半路径 `filePath`；播放地址由业务侧 `queryFileAccessUrl` 获取。
 */
export default async function uploadFile(params: OssUploadFileParams) {
  const {
    localFile,
    uploadPath,
    authorization,
    partSize = 1024 * 1024,
    parallel = 4,
    onProgress,
    onSuccess,
    onError
  } = params

  const handleError = (message: string) => {
    const result = formatErrorResult(message)
    onError?.(result)
    return result
  }

  // 文件及目录校验
  if (!uploadPath?.trim()) {
    return handleError(
      locale('上传目录不能为空', 'lyrixi_3b4d7e94deb475f7660052410b9dd19b') as string
    )
  }
  let fileSize = getFileSize(localFile)
  if (!localFile.file) {
    return handleError(
      locale('缺少可上传的文件来源', 'lyrixi_f5a9b8db0021aea4359f6a5314b5f4ac') as string
    )
  }
  if (fileSize <= 0) {
    return handleError(locale('文件不能为空', 'lyrixi_6e69656ffb626c2f108cb70f960e58c1') as string)
  }

  // 授权校验
  const authErrorMessage = validateAuthorization(authorization)
  if (typeof authErrorMessage === 'string') {
    return handleError(authErrorMessage)
  }

  // 创建 OSS 客户端
  const fileName = formatFileName(localFile)
  const client = createOssClient(authorization)
  if (!client) {
    return handleError(
      locale('OSS 凭证不完整', 'lyrixi_fee33f4fe02edd847a47f8bcba0d5bfe') as string
    )
  }

  // 构建入参
  const uploadFilePath = formatUploadFilePath(uploadPath, fileName)
  const mime = localFile.mimeType?.trim() || undefined

  let file: Blob | File
  try {
    file = await formatFile(localFile.file)
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : (locale('读取本地文件失败', 'lyrixi_d243f22fa24643690b09577d8f756f53') as string)
    return handleError(message)
  }

  if (!fileSize && file.size > 0) {
    fileSize = file.size
  }

  let fileUrl: string | undefined
  try {
    // 直接上传
    if (fileSize <= partSize) {
      const putResult = await client.put(uploadFilePath, file, { mime })
      fileUrl = putResult.url
    }
    // 分片上传
    else {
      await client.multipartUpload(uploadFilePath, file, {
        partSize,
        parallel,
        // 上传进度回调
        progress: (p: number) => {
          onProgress?.(p)
        },
        mime
      })
      // 生成文件 URL，正常OSS不会开放无权限的文件URL，所以需要请求后台接口拿到带权限的URL(?Expires=&OSSAccessKeyId=&Signature=)
      fileUrl =
        typeof client.generateObjectUrl === 'function'
          ? client.generateObjectUrl(uploadFilePath)
          : undefined
    }
    onProgress?.(1)
  } catch (err) {
    return handleError(getOssErrorMessage(err))
  }

  let message = locale(
    '上传成功，若当前fileUrl无权限访问，请求后台获取此文件的有效地址',
    'lyrixi_978c5adf7cfd0b576a1f4d05eb12d471'
  ) as string
  const result = formatSuccessResult(
    {
      localFile,
      fileName,
      fileType: localFile.fileType,
      fileSize,
      filePath: uploadFilePath,
      fileUrl: fileUrl,
      message: message
    },
    message
  )
  onSuccess?.(result)
  return result
}
