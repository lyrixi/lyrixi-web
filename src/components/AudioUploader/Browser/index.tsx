import React, { forwardRef, useImperativeHandle, useRef } from 'react'

import type { AudioUploaderBrowserProps } from './AudioUploader.Browser.types'
import type { AudioRef } from '../../Audio'

// 内库使用-start
import type { FileItem } from '../../../types/File.types'
import Audio from './../../Audio'
import MediaUploader from './../../MediaUploader'
// 内库使用-end

/* 测试使用-start
import { Audio, MediaUploader } from 'lyrixi-web'
测试使用-end */

const Browser = forwardRef<AudioRef, AudioUploaderBrowserProps>(
  (
    {
      list = [],
      maxCount,
      recorderConfig,
      uploadPlacement,
      disabled,
      allowClear = true,
      allowChoose = true,
      async = false,
      reUpload = true,
      style,
      className,
      children,
      chooseRender,
      uploadingRender,
      getUploadUrl,
      formatHeaders,
      formatPayload,
      formatResponse,
      onBeforeChoose,
      onChoose,
      onChange,
      onPreview
    },
    ref
  ) => {
    const audioRef = useRef<AudioRef | null>(null)

    useImperativeHandle(ref, (): AudioRef => {
      const base = audioRef.current
      return {
        get element() {
          return base?.element ?? null
        },
        updateStatus: () => {
          base?.updateStatus()
        },
        choose: () => {
          base?.choose()
        },
        uploadList: (newList, options) =>
          base ? base.uploadList(newList, options) : Promise.resolve([]),
        showLoading: (options) => {
          base?.showLoading(options)
        },
        hideLoading: (options) => {
          base?.hideLoading(options)
        }
      }
    })

    async function uploadItem(item: FileItem) {
      const newItem = await MediaUploader.uploadItem(item, {
        getUploadUrl,
        formatHeaders,
        formatPayload,
        formatResponse,
        platform: 'browser'
      })
      return newItem
    }

    return (
      <Audio
        ref={audioRef}
        list={list}
        maxCount={maxCount}
        recorderConfig={recorderConfig}
        uploadPlacement={uploadPlacement}
        disabled={disabled}
        allowClear={allowClear}
        allowChoose={allowChoose}
        async={async}
        reUpload={reUpload}
        style={style}
        className={className}
        chooseRender={chooseRender}
        uploadingRender={uploadingRender}
        onBeforeChoose={onBeforeChoose}
        onChoose={onChoose}
        onUpload={uploadItem}
        onChange={onChange}
        onPreview={onPreview}
      >
        {children}
      </Audio>
    )
  }
)

export default Browser
