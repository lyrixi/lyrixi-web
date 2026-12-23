import React, { useEffect, useRef, useState } from 'react'
import { AssetUtil, Button, LocaleUtil, Page, Progress, Text, Toast } from 'lyrixi-web'

import type { FileType } from '../../../types'

import OssUtil from '../index'
import { getOssToken, OSS_DEMO_UPLOAD_DIR, queryFileAccessUrl } from './api'

const locale = LocaleUtil.locale

export default function OssUtilDemo() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [percent, setPercent] = useState(0)
  const [filePath, setFilePath] = useState<string>()
  const [uploadedFileType, setUploadedFileType] = useState<FileType>()
  const [previewUrl, setPreviewUrl] = useState<string>()
  const [loadingPreview, setLoadingPreview] = useState(false)

  useEffect(() => {
    if (!filePath) {
      setPreviewUrl(undefined)
      return
    }
    let cancelled = false
    setLoadingPreview(true)
    queryFileAccessUrl(filePath)
      .then((res) => {
        if (cancelled) {
          return
        }
        if (res.status === 'success' && res.data?.fileUrl) {
          setPreviewUrl(res.data.fileUrl)
        } else {
          setPreviewUrl(undefined)
          Toast.open({ content: (res.message || locale('无法加载预览')) as string })
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingPreview(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [filePath])

  const handlePickClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) {
      return
    }

    setUploading(true)
    setPercent(0)
    setFilePath(undefined)
    setUploadedFileType(undefined)
    setPreviewUrl(undefined)

    const tokenRes = await getOssToken(OSS_DEMO_UPLOAD_DIR)
    if (tokenRes.status !== 'success' || !tokenRes.data) {
      setUploading(false)
      Toast.open({ content: (tokenRes.message || locale('获取 OSS 凭证失败')) as string })
      return
    }

    const fileType = AssetUtil.getFileType(file.type, file.name)
    const res = await OssUtil.uploadFile({
      uploadPath: OSS_DEMO_UPLOAD_DIR,
      authorization: tokenRes.data,
      localFile: {
        file,
        fileSize: file.size,
        fileType,
        mimeType: file.type
      },
      onProgress: (p) => {
        setPercent(Math.round(p * 100))
      }
    })

    setUploading(false)

    const uploadedPath = res.data?.filePath
    if (res.status === 'success' && typeof uploadedPath === 'string') {
      setFilePath(uploadedPath)
      setUploadedFileType(fileType)
      Toast.open({ content: locale('上传成功') as string })
    } else {
      Toast.open({ content: (res.message || locale('上传失败')) as string })
    }
  }

  return (
    <Page>
      <Page.Header className="lyrixi-text-center">{locale('OSS 直传示例')}</Page.Header>
      <Page.Main className="lyrixi-bg-white" style={{ padding: 12 }}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <Button disabled={uploading} onClick={handlePickClick}>
          {locale('选择文件并上传')}
        </Button>
        {uploading ? (
          <div style={{ marginTop: 12 }}>
            <Progress.Bar percent={percent} />
          </div>
        ) : null}
        {filePath ? (
          <Text block style={{ marginTop: 12 }}>
            {filePath}
          </Text>
        ) : (
          <Text block color="secondary" style={{ marginTop: 12 }}>
            {locale('尚未上传')}
          </Text>
        )}
        {loadingPreview && filePath ? (
          <Text block color="secondary" style={{ marginTop: 8 }}>
            {locale('加载预览…')}
          </Text>
        ) : null}
        {previewUrl && uploadedFileType === 'image' ? (
          <img
            src={previewUrl}
            alt=""
            style={{ width: '100%', maxHeight: 240, marginTop: 12, objectFit: 'contain' }}
          />
        ) : null}
        {previewUrl && uploadedFileType === 'video' ? (
          <video
            src={previewUrl}
            controls
            style={{ width: '100%', maxHeight: 240, marginTop: 12, background: '#000' }}
          />
        ) : null}
      </Page.Main>
    </Page>
  )
}
