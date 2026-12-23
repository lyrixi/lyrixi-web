import React, { useRef, useImperativeHandle, forwardRef } from 'react'
import Uploading from './../Uploading'

import type { AudioButtonProps, AudioButtonRef } from '../types/Audio.Button.types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import Button from './../../Button'
import type { ButtonRef } from './../../Button'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, LocaleUtil, Button } from 'lyrixi-web'
测试使用-end */

const RecordButton = forwardRef<AudioButtonRef, AudioButtonProps>(
  ({ uploadingRender, style, className, disabled }, ref) => {
    const buttonRef = useRef<ButtonRef | null>(null)

    useImperativeHandle(ref, () => {
      return {
        get element() {
          return buttonRef.current?.element ?? null
        }
      }
    })

    return (
      <Button
        ref={buttonRef}
        style={style}
        className={DOMUtil.classNames('lyrixi-audio-choose-button', className)}
        variant="filled"
        disabled={disabled}
      >
        <Uploading
          uploadingType="choose"
          uploadingRender={uploadingRender}
          className="lyrixi-audio-choose-icon"
        />

        <Button.Text>
          {LocaleUtil.locale('去录音', 'lyrixi_6528a6dfe30395629a0faa583e99a595')}
        </Button.Text>
      </Button>
    )
  }
)

export default RecordButton
