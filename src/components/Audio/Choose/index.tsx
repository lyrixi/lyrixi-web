import React, { forwardRef, useImperativeHandle, type MouseEvent } from 'react'
import Button from './Button'
import { formatChooseItem } from './formatChooseItem'

import type { AudioChooseProps, AudioChooseRef } from './Audio.Choose.types'

// 内库使用-start
import type { AudioRecorderResult } from '../../../utils/AudioRecorderUtil'
import type { TranscriptItem } from '../../../types/File.types'
import AudioRecorder from './../../AudioRecorder'
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import Toast from './../../Toast'
// 内库使用-end

/* 测试使用-start
import { AudioRecorder, DOMUtil, LocaleUtil, Toast } from 'lyrixi-web'
测试使用-end */

const Choose = forwardRef<AudioChooseRef, AudioChooseProps>(
  (
    {
      recorderConfig,
      disabled,
      className,
      chooseRender,
      uploadingRender,
      onBeforeChoose,
      onChoose
    }: AudioChooseProps,
    ref: React.ForwardedRef<AudioChooseRef>
  ) => {
    function handleRecorderComplete(
      result: AudioRecorderResult,
      options?: { transcript?: TranscriptItem[] }
    ) {
      const newItem = formatChooseItem(result, {
        transcript: options?.transcript
      })

      if (!newItem) {
        if (result.status === 'error') {
          Toast.open({
            content:
              result.message ||
              String(LocaleUtil.locale('录音失败', 'lyrixi_33ca1fff62bdbb05a02513afae7739e0'))
          })
        }
        return
      }

      void Promise.resolve(onChoose?.([newItem], { action: 'choose' }))
    }

    function choose() {
      if (disabled) {
        Toast.open({
          content: String(
            LocaleUtil.locale('此控件无录音功能', 'lyrixi_b0a459861a7f3afaa251f43c00df3280')
          )
        })
        return
      }

      AudioRecorder.open({
        ...recorderConfig,
        onComplete: handleRecorderComplete
      })
    }

    async function handleRecordClick(e: MouseEvent<HTMLDivElement>) {
      e.persist?.()
      e.stopPropagation()

      const target = e.currentTarget
      if (target.classList.contains('lyrixi-disabled')) {
        return
      }

      if (typeof onBeforeChoose === 'function') {
        const goOn = await onBeforeChoose(e)
        if (goOn === false) {
          return
        }
      }

      choose()
    }

    function renderChoose() {
      if (typeof chooseRender === 'function') {
        return chooseRender({ uploadingType: 'choose' })
      }
      return <Button disabled={disabled} uploadingRender={uploadingRender} />
    }

    useImperativeHandle(ref, () => ({
      choose
    }))

    return (
      <div
        className={DOMUtil.classNames(
          'lyrixi-audio-choose',
          disabled ? 'lyrixi-disabled' : '',
          className
        )}
        onClick={handleRecordClick}
      >
        {renderChoose()}
      </div>
    )
  }
)

export default Choose
