import React from 'react'

import type { AudioUploadingProps } from '../types'

// 内库使用-start
import Loading from './../../Loading'
import DOMUtil from './../../../utils/DOMUtil'
// 内库使用-end

/* 测试使用-start
import { Loading } from 'lyrixi-web'
测试使用-end */

const Uploading = ({
  // Value & Display Value
  id,
  uploadingType,
  className,
  uploadingRender
}: AudioUploadingProps) => {
  function renderUploading() {
    if (typeof uploadingRender === 'function') {
      return uploadingRender({ uploadingType: uploadingType ?? 'choose' })
    }
    return (
      <div id={id} className="lyrixi-audio-uploading-icon">
        <Loading.Ouroboros className="lyrixi-audio-uploading-icon-loading" />
      </div>
    )
  }

  return (
    <div className={DOMUtil.classNames('lyrixi-audio-uploading', className)}>
      {renderUploading()}
    </div>
  )
}

export default Uploading
