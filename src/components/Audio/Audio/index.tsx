import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

import List from './../List'
import Choose from './../Choose'

import type { AudioProps, AudioRef } from '../types'
import type { AudioChooseRef } from './../Choose/Audio.Choose.types'

// 内库使用-start
import type { FileItem } from '../../../types/File.types'
import AudioPlayer from './../../AudioPlayer'
import AssetUtil from './../../../utils/AssetUtil'
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import Toast from './../../Toast'
import Media from './../../Media'
// 内库使用-end

/* 测试使用-start
import { AudioRecorder, AudioPlayer, DOMUtil, LocaleUtil, Toast, Media } from 'lyrixi-web'
测试使用-end */

const Audio = forwardRef<AudioRef, AudioProps>(
  (
    {
      // Value & Display Value
      list = [],
      maxCount,
      recorderConfig,
      uploadPlacement = 'end',

      // Status
      disabled,
      allowChoose = false,
      allowClear = false,
      async = false,
      reUpload = true,

      // Style
      style,
      className,
      itemStyle,
      itemClassName,

      // Elements
      children,
      chooseRender,
      uploadingRender,

      // Events
      onBeforeChoose,
      onChoose,
      onUpload,
      onChange,
      onPreview
    }: AudioProps,
    ref: React.ForwardedRef<AudioRef>
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null)
    const chooseRef = useRef<AudioChooseRef | null>(null)
    const onChangeRef = useRef<AudioProps['onChange']>(undefined)
    onChangeRef.current = onChange
    // eslint-disable-next-line
    const [updateStatus, setUpdateStatus] = useState(0)

    let chooseVisible = allowChoose
    if (typeof maxCount === 'number' && list.length >= maxCount) {
      chooseVisible = false
    }

    function _showLoading(params?: { content?: string; index?: number }) {
      Media.showLoading(rootRef.current, params ?? {})
    }

    function _hideLoading(params?: { failIndexes?: number[] }) {
      Media.hideLoading(rootRef.current, params ?? {})
    }

    async function uploadList(
      newList: FileItem[] | null | undefined,
      { action }: { action?: string } = {}
    ) {
      if (!newList) {
        newList = [...list]
      }
      if (!newList) {
        return [] as FileItem[]
      }

      let hasUploaded = false
      _showLoading({
        content: String(LocaleUtil.locale('上传中', 'lyrixi_fc09a73e52b76f697cff129b4dddecd1'))
      })

      for (let index = 0; index < newList.length; index++) {
        const item = newList[index]
        if (item.status === 'choose') {
          newList[index] = (await Media.uploadItem(item, {
            onUpload
          })) as FileItem
          hasUploaded = true
        }
      }
      _hideLoading()

      if (!reUpload) {
        let failCount = 0
        newList = newList.filter((row) => {
          if (row.status === 'error' || row.status === 'choose' || row.status === 'uploading') {
            failCount++
            return false
          }
          return true
        })
        if (failCount) {
          Toast.open({
            content: `${LocaleUtil.locale(
              '网络异常，上传失败',
              'lyrixi_18904cde640c2efd37bc6ed3e9dedc77'
            )}${failCount}`
          })
        }
      }

      if (hasUploaded && onChangeRef.current) {
        onChangeRef.current(newList, { action: action || 'upload' })
      }

      return newList
    }

    // 重新上传
    async function handleReUpload(item: FileItem, { index }: { index: number }) {
      let newList = [...list]
      // 开始上传
      _showLoading({ index })
      newList[index] = (await Media.uploadItem(item as unknown as FileItem, {
        onUpload: onUpload as unknown as ((item: FileItem) => unknown) | undefined
      })) as FileItem
      _hideLoading(newList[index].status === 'error' ? { failIndexes: [index] } : undefined)

      onChangeRef.current?.(newList, { action: 'reUpload' })
    }

    async function handleChoose(chosenList: FileItem[], options?: { action?: string }) {
      _showLoading()

      let currentList = chosenList
      if (typeof onChoose === 'function') {
        const r = await Promise.resolve(onChoose(chosenList, options))
        if (Array.isArray(r)) {
          currentList = r
        }
      }

      if (!Array.isArray(currentList) || !currentList.length) {
        _hideLoading()
        return
      }

      if (typeof maxCount === 'number' && Media.getRemainCount(maxCount, list.length) <= 0) {
        _hideLoading()
        Toast.open({
          content: String(
            LocaleUtil.locale(
              `总数不能大于${maxCount}`,
              'lyrixi_2d5162e5511eccd2b3d50796122c6e6e',
              [maxCount]
            )
          ),
          maskClickable: true
        })
        return
      }

      let newList: FileItem[]
      if (uploadPlacement === 'start') {
        newList = [...currentList, ...list]
      } else {
        newList = [...list, ...currentList]
      }

      if (async) {
        _hideLoading()
        onChangeRef.current?.(newList, { action: 'choose' })
        return
      }

      _hideLoading()
      await uploadList(newList, { action: 'upload' })
    }

    async function handlePreview(item: FileItem, { index }: { index: number }) {
      if (typeof onPreview === 'function') {
        const goOn = await onPreview(item, { index })
        if (goOn === false) {
          return
        }
        if (goOn === 'browser' || goOn === 'nativeFile' || goOn === 'nativeMedia') {
          return
        }
      }

      const source = item.fileUrl
      if (!source) {
        Toast.open({
          content: String(
            LocaleUtil.locale('暂无音频可播放', 'lyrixi_12af3665f5df422a0d1d2ec45fe7488a')
          )
        })
        return
      }

      AudioPlayer.open({
        title: AssetUtil.getFileDisplayName(item),
        source,
        transcript: item.transcript
      })
    }

    function renderChoose() {
      if (!chooseVisible || (typeof onChange !== 'function' && typeof onChoose !== 'function')) {
        return null
      }

      return (
        <Choose
          ref={chooseRef}
          recorderConfig={recorderConfig}
          disabled={disabled}
          className={className}
          chooseRender={chooseRender}
          uploadingRender={uploadingRender}
          onBeforeChoose={
            typeof onBeforeChoose === 'function'
              ? async (e) => {
                  _showLoading()
                  const isOk = await onBeforeChoose(e)
                  _hideLoading()
                  return isOk
                }
              : undefined
          }
          onChoose={handleChoose}
        />
      )
    }

    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        },
        updateStatus: () => {
          setUpdateStatus((s) => s + 1)
        },
        choose: () => {
          chooseRef.current?.choose()
        },
        uploadList,
        showLoading: _showLoading,
        hideLoading: _hideLoading
      }
    })

    void updateStatus

    return (
      <div ref={rootRef} style={style} className={DOMUtil.classNames('lyrixi-audio', className)}>
        {uploadPlacement === 'start' && allowChoose && renderChoose()}

        {children ?? (
          <List
            list={list}
            allowClear={allowClear}
            reUpload={reUpload}
            itemStyle={itemStyle}
            itemClassName={itemClassName}
            uploadingRender={uploadingRender}
            onChange={onChangeRef.current}
            onReUpload={reUpload ? handleReUpload : undefined}
            onPreview={handlePreview}
          />
        )}

        {uploadPlacement === 'end' && allowChoose && renderChoose()}
      </div>
    )
  }
)

export default Audio
