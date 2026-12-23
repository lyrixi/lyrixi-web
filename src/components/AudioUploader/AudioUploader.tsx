import React, { forwardRef } from 'react'

import type { AudioRef } from './../Audio'

import Browser from './Browser'

import type { AudioUploaderProps } from './types'

const AudioUploader = forwardRef<AudioRef, AudioUploaderProps>((props, ref) => {
  const {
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
  } = props

  return (
    <Browser
      ref={ref}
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
      getUploadUrl={getUploadUrl}
      formatHeaders={formatHeaders}
      formatPayload={formatPayload}
      formatResponse={formatResponse}
      onBeforeChoose={onBeforeChoose}
      onChoose={onChoose}
      onChange={onChange}
      onPreview={onPreview}
    >
      {children ?? null}
    </Browser>
  )
})

export default AudioUploader
