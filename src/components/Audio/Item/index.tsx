import React from 'react'

import Statuses from './Statuses'

import type { AudioItemProps } from './Audio.Item.types'
import type { FileItem } from '../../../types/File.types'

// 内库使用-start
import AssetUtil from './../../../utils/AssetUtil'
import DOMUtil from './../../../utils/DOMUtil'
import DateUtil from './../../../utils/DateUtil'
import Icon from './../../Icon'
import Input from './../../Input'
import Text from './../../Text'
import List from './../../List'
import Icons from '../../../icons'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, DateUtil, Icon, List, Icons } from 'lyrixi-web'
测试使用-end */

function getDurationMs(item: AudioItemProps['item']): number {
  const duration = item.duration
  return typeof duration === 'number' && duration > 0 ? duration : 0
}

function getDescription(item: FileItem) {
  return (
    <div className="lyrixi-audio-item-meta">
      <Statuses />
      <span className="lyrixi-audio-item-duration">
        <Icon svg={Icons.TriangleRight} size="12px" color="tertiary" />
        <Text color="tertiary">{DateUtil.formatDuration(getDurationMs(item), 'mm:ss')}</Text>
      </span>
    </div>
  )
}

const Item = ({
  // Value & Display Value
  item,
  index,

  // Status
  reUpload,

  // Style
  style,
  className,

  // Events
  onDelete,
  onReUpload,
  onPreview
}: AudioItemProps) => {
  const reUploadVisible =
    Boolean(reUpload) && item.status === 'error' && typeof onReUpload === 'function'
  const uploadPendingVisible = item.status === 'choose' && typeof onReUpload === 'function'

  // 有操作按钮, 则显示列表箭头，标题箭头隐藏
  const hasAction = Boolean(onDelete) || reUploadVisible || uploadPendingVisible

  function _titleRender() {
    return (
      <span className="lyrixi-audio-item-title">
        <span className="lyrixi-audio-item-title-text">{AssetUtil.getFileDisplayName(item)}</span>
        {hasAction && <Input.IconRightArrow />}
      </span>
    )
  }

  function _actionRender() {
    return (
      <div className="lyrixi-audio-item-actions">
        {uploadPendingVisible && (
          <Icon
            className="lyrixi-audio-upload"
            svg={Icons.Upload}
            size="16px"
            color="secondary"
            onClick={(e) => {
              e.stopPropagation()
              onReUpload?.(item, { index })
            }}
          />
        )}
        {reUploadVisible && (
          <Icon
            className="lyrixi-audio-reload"
            svg={Icons.Upload}
            size="16px"
            color="secondary"
            onClick={(e) => {
              e.stopPropagation()
              onReUpload?.(item, { index })
            }}
          />
        )}
        {onDelete && (
          <Icon
            className="lyrixi-audio-delete"
            svg={Icons.Trash}
            size="16px"
            color="danger"
            onClick={(e) => {
              e.stopPropagation()
              onDelete(item, { index })
            }}
          />
        )}
      </div>
    )
  }

  return (
    <List.Item
      id={typeof item.id === 'string' ? item.id : undefined}
      data-index={index}
      _raw={item}
      iconRender={() => (
        <Icon svg={Icons.Adjuster} size="m" color="info" className="lyrixi-audio-item-type-icon" />
      )}
      title={_titleRender()}
      description={getDescription(item)}
      divider={null}
      style={style}
      className={DOMUtil.classNames(
        'lyrixi-audio-item',
        className,
        item.className,
        `lyrixi-${item.status}`
      )}
      actionRender={hasAction ? _actionRender : undefined}
      arrowVisible={!hasAction}
      onChange={async () => {
        if (typeof onPreview !== 'function') {
          return
        }
        const goOn = await onPreview(item, { index })
        if (goOn === false) {
          return
        }
      }}
    />
  )
}

export default Item
